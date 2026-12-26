-- Non-posting TEST invoices. No fake signatures, identities, authorizations or payments.
create table private.contractor_test_invoices (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references private.contractor_test_checkout,
 customer_id uuid not null,estimate_id uuid,version_id uuid,
 invoice_number text not null check(invoice_number like 'TEST-%'),
 total_minor bigint not null check(total_minor between 1 and 9000000000000),
 currency text not null default 'USD' check(currency='USD'),
 issued_at timestamptz not null default now(),
 check((estimate_id is null)=(version_id is null)),
 unique(organization_id,invoice_number),unique(organization_id,estimate_id),
 foreign key(organization_id,customer_id) references public.customers(organization_id,id),
 foreign key(organization_id,estimate_id,version_id) references public.estimate_versions(organization_id,estimate_id,id)
);
alter table private.contractor_test_invoices enable row level security;
revoke all on private.contractor_test_invoices from public,anon,authenticated,service_role;
create trigger immutable_record before update or delete on private.contractor_test_invoices for each row execute function private.release_immutable();
create function private.issue_contractor_test_invoice(org uuid,customer uuid,number text,estimate uuid,direct_minor bigint)
returns uuid language plpgsql security invoker set search_path='' as $$
declare v uuid;amount bigint;result uuid;
begin
 if (estimate is null)=(direct_minor is null) then raise exception 'One source required';end if;
 perform 1 from private.contractor_test_checkout c join public.organizations o on o.id=c.organization_id
 where c.organization_id=org and o.business_info->>'environment'='TEST' and o.slug='saul-2-paul-test' and o.status='onboarding' and not c.checkout_enabled for share;
 if not found then raise exception 'TEST onboarding only'; end if;
 if estimate is not null then
 select e.current_version_id,e.total_minor into strict v,amount from public.estimates e
 join public.estimate_versions ev on ev.organization_id=e.organization_id and ev.estimate_id=e.id and ev.id=e.current_version_id and ev.customer_id=e.customer_id
 where e.organization_id=org and e.id=estimate and e.customer_id=customer and e.currency='USD' and e.status='issued' and ev.status='issued'
 and (ev.calculation->>'total_minor')::bigint=e.total_minor for share;
 else amount:=direct_minor;end if;
 insert into private.contractor_test_invoices(organization_id,customer_id,invoice_number,estimate_id,version_id,total_minor)
 values(org,customer,number,estimate,v,amount) returning id into result;
 return result;
end $$;
revoke all on function private.issue_contractor_test_invoice(uuid,uuid,text,uuid,bigint) from public,anon,authenticated,service_role;
