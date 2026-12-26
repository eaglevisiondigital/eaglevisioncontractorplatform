-- Internal TEST database only. Scope is resolved once, never from caller metadata.
create table private.contractor_test_checkout(
 organization_id uuid primary key references private.contractor_test_designations,
 merchant_id uuid not null, checkout_enabled boolean not null default false,
 worker_id uuid unique not null default gen_random_uuid(),
 foreign key(organization_id,merchant_id) references private.merchant_configurations(organization_id,id)
);
alter table private.contractor_test_checkout enable row level security;
revoke all on private.contractor_test_checkout from public,anon,authenticated,service_role;

do $$
declare org uuid;
begin
 insert into private.contractor_test_checkout(organization_id,merchant_id)
 select o.id,m.id from public.organizations o join private.merchant_configurations m on o.id=m.organization_id
 where o.slug='saul-2-paul-test' and o.business_info->>'environment'='TEST' and o.status='onboarding'
 and m.environment='sandbox' and m.status='pending_review' and m.provider='nmi'
 and m.merchant_reference='partner-24673-parent-1370122-test-pending'
 returning organization_id into strict org;
end $$;

-- Distinguish operator intent from authorization. No application grant.
create view private.contractor_checkout_state with (security_invoker=true) as
select o.id organization_id,c.merchant_id,c.checkout_enabled,
 case when not c.checkout_enabled then 'disabled'
 when o.business_info->>'environment' is distinct from 'TEST' or o.slug<>'saul-2-paul-test' then 'wrong_scope'
 when not p.enabled or not i.enabled then 'module_disabled'
 when m.provider<>'nmi' or m.environment<>'sandbox' or m.status<>'approved'
 or m.merchant_reference not like 'partner-24673-parent-1370122-test-%' or m.merchant_reference like '%pending%' then 'sandbox_unapproved'
 when o.status<>'active' or not exists(select 1 from public.memberships u where u.organization_id=o.id and u.active and u.role='owner') then 'onboarding'
 else 'eligible' end as gate
from private.contractor_test_checkout c
join public.organizations o on c.organization_id=o.id
join private.merchant_configurations m on m.organization_id=o.id and m.id=c.merchant_id
join public.company_modules p on p.organization_id=o.id and p.module='payments'
join public.company_modules i on i.organization_id=o.id and i.module='invoices';
revoke all on private.contractor_checkout_state from public,anon,authenticated,service_role;
create function private.set_test_checkout(org uuid, requested boolean) returns text
language plpgsql security invoker set search_path='' as $$
declare answer text;
begin
 update private.contractor_test_checkout set checkout_enabled=requested where organization_id=org;
 select gate into strict answer from private.contractor_checkout_state where organization_id=org;
 if requested and answer<>'eligible' then raise exception 'TEST checkout blocked: %',answer using errcode='42501';end if;
 return answer;
end $$;
revoke all on function private.set_test_checkout(uuid,boolean) from public,anon,authenticated,service_role;
