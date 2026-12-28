-- Isolated Contractor TEST database only, after designations, checkout and invoices.
-- Install transactionally. No caller can provision a membership or create a scope.
-- Existing staff and commercial invoice policies remain unchanged.
begin;
create table private.contractor_test_staff_scope (
  organization_id uuid not null references private.contractor_test_checkout,
  user_id uuid primary key,
  customer_id uuid not null,
  project_ref text not null check (project_ref ~ '^[a-z]{20}$'),
  run_id uuid unique not null default gen_random_uuid(),
  created_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null,
  check (isfinite(created_at) and created_at <= clock_timestamp()),
  check (isfinite(expires_at) and expires_at <= created_at + interval '1 hour'),
  foreign key (organization_id,user_id) references public.memberships(organization_id,user_id),
  foreign key (organization_id,customer_id) references public.customers(organization_id,id)
);
alter table private.contractor_test_staff_scope enable row level security;
revoke all on private.contractor_test_staff_scope from public,anon,authenticated,service_role;

-- Never accept organization, customer, staff identity or document number as input.
-- Serialize this operator's work. Each action has exactly one durable slot.
create function private.contractor_test_staff(p_command jsonb) returns jsonb
language plpgsql security definer set search_path='' as $staff$
declare
  a private.contractor_test_staff_scope;
  org uuid;
  contact uuid;
  claims jsonb := auth.jwt();
  company text;
  op text := p_command->>'action';
  suffix text;
  work text;
  qty integer;
  price integer;
  amount integer;
  payload jsonb;
  calc jsonb;
  eid uuid;
  vid uuid;
  source jsonb;
  converted jsonb;
  direct jsonb;
begin
  perform private.property_connected_session();
  if claims->>'aal' is distinct from 'aal2'
     or claims->>'role' is distinct from 'authenticated'
     or claims->>'email' is distinct from 'saul-staff-613@example.invalid'
     or claims->'is_anonymous' is distinct from 'false'::jsonb
  then raise exception 'Verified TEST staff required' using errcode='42501'; end if;

  select * into a from private.contractor_test_staff_scope
   where user_id=auth.uid() and expires_at>clock_timestamp() for update;
  if not found or claims->>'iss' is distinct from ('https://'||a.project_ref||'.supabase.co/auth/v1')
  then raise exception 'TEST scope required' using errcode='42501'; end if;
  org := a.organization_id;
  contact := a.customer_id;
  suffix := upper(replace(a.run_id::text,'-',''));

  select o.name into company
  from public.organizations o
  join public.memberships m on m.organization_id=o.id and m.user_id=a.user_id
  join auth.users u on u.id=m.user_id
  join public.customers c on c.organization_id=o.id and c.id=contact
  join public.company_modules mod on mod.organization_id=o.id and mod.module='estimates'
  join private.contractor_test_checkout t on t.organization_id=o.id
  join private.contractor_checkout_state s on s.organization_id=o.id and s.merchant_id=t.merchant_id
  where o.id=org and o.slug='saul-2-paul-test' and o.status='onboarding'
    and o.business_info->>'environment'='TEST' and o.name='Saul 2 Paul Builders and Gutters'
    and m.active and m.role='staff' and m.staff_type='estimator' and mod.enabled
    and u.email='saul-staff-613@example.invalid' and u.email_confirmed_at is not null
    and not u.is_anonymous and u.deleted_at is null
    and (u.banned_until is null or u.banned_until<=clock_timestamp())
    and c.display_name='Internal TEST no contact' and c.email is null and c.phone is null
    and t.checkout_enabled is false and s.checkout_enabled is false and s.gate='disabled'
    for share of o,m,u,c,mod,t;
  if not found or a.expires_at<=clock_timestamp() or exists(
    select from public.portal_identities where organization_id=org and customer_id=contact and active)
  then raise exception 'TEST workspace closed' using errcode='42501'; end if;

  if op='estimate' then
    perform private.est_object(p_command,array['action','description','quantity','unit_minor']);
    work := private.est_text(p_command->'description',1,100);
    if work<>btrim(work) or work !~ '^[a-zA-Z0-9 ]+$' then raise exception 'Invalid TEST description'; end if;
    qty := private.est_int(p_command->'quantity',1,100)::integer;
    price := private.est_int(p_command->'unit_minor',1,10000)::integer;
    amount := qty * price;
    if amount>10000 then raise exception 'TEST amount exceeds limit'; end if;

    -- Compact TEST version only, with no commercial issue, contract or receivable.
    payload := jsonb_build_object('scope','TEST','description',work,'quantity',qty,'unit_minor',price);
    calc := jsonb_build_object('currency','USD','tax_minor',0,'total_minor',amount);
    insert into public.estimates(organization_id,estimate_number,project_name,customer_id,
      currency,creation_key,creation_hash,total_minor)
    values(org,'TEST-EST-'||suffix,'TEST '||work,contact,'USD',a.run_id,
      sha256(convert_to(payload::text,'UTF8')),amount) returning id into strict eid;
    insert into public.estimate_versions(organization_id,estimate_id,version_number,customer_id,
      payload,calculation,company_snapshot,customer_snapshot,created_by,issued_by,issued_at,status)
    values(org,eid,1,contact,payload,calc,jsonb_build_object('name',company),
      jsonb_build_object('display_name','Internal TEST no contact'),a.user_id,a.user_id,clock_timestamp(),'issued')
    returning id into strict vid;
    update public.estimates set current_version_id=vid,status='issued',updated_at=clock_timestamp()
     where organization_id=org and id=eid and status='draft';
    if not found then raise exception 'Missing TEST estimate'; end if;
  elsif op='convert' then
    perform private.est_object(p_command,array['action','estimate_id','version_id']);
  elsif op='direct' then
    perform private.est_object(p_command,array['action','total_minor']);
    amount := private.est_int(p_command->'total_minor',1,10000)::integer;
    perform private.issue_contractor_test_invoice(org,contact,'TEST-DIRECT-'||suffix,null,amount::bigint);
  elsif op='read' then
    perform private.est_object(p_command,array['action']);
  else
    raise exception 'Unknown TEST action';
  end if;

  select jsonb_build_object('id',e.id,'number',e.estimate_number,'version_id',v.id,
    'description',v.payload->'description','quantity',v.payload->'quantity',
    'unit_minor',v.payload->'unit_minor','total_minor',e.total_minor) into source
  from public.estimates e
  join public.estimate_versions v on v.organization_id=e.organization_id and v.estimate_id=e.id
    and v.id=e.current_version_id and v.customer_id=e.customer_id
  where e.organization_id=org and e.customer_id=contact and e.creation_key=a.run_id
    and e.estimate_number='TEST-EST-'||suffix and e.status='issued' and v.status='issued'
    and v.created_by=a.user_id and v.issued_by=a.user_id and v.version_number=1
    and e.currency='USD' and v.calculation->>'currency'='USD' and v.payload->>'scope'='TEST'
    and e.creation_hash=sha256(convert_to(v.payload::text,'UTF8'))
    and e.total_minor between 1 and 10000 and e.total_minor=(v.calculation->>'total_minor')::bigint
    and e.total_minor=(v.payload->>'quantity')::bigint*(v.payload->>'unit_minor')::bigint
  for share of e,v;
  if source is null and (op in ('estimate','convert') or exists(
     select from public.estimates where organization_id=org and creation_key=a.run_id))
  then raise exception 'Missing or changed TEST estimate'; end if;
  if op='convert' then
    if p_command->'estimate_id' is distinct from source->'id'
      or p_command->'version_id' is distinct from source->'version_id'
    then raise exception 'TEST estimate changed'; end if;
    perform private.issue_contractor_test_invoice(org,contact,'TEST-CONVERT-'||suffix,
      (source->>'id')::uuid,null);
  end if;

  select jsonb_build_object('id',id,'number',invoice_number,'total_minor',total_minor,
    'estimate_id',estimate_id,'version_id',version_id) into converted
  from private.contractor_test_invoices
  where organization_id=org and customer_id=contact and invoice_number='TEST-CONVERT-'||suffix
    and estimate_id=(source->>'id')::uuid and version_id=(source->>'version_id')::uuid
    and total_minor=(source->>'total_minor')::bigint and currency='USD';
  select jsonb_build_object('id',id,'number',invoice_number,'total_minor',total_minor,
    'estimate_id',estimate_id,'version_id',version_id) into direct
  from private.contractor_test_invoices
  where organization_id=org and customer_id=contact and invoice_number='TEST-DIRECT-'||suffix
    and estimate_id is null and version_id is null and currency='USD' and total_minor between 1 and 10000;

  if (op='convert' and converted is null) or (op='direct' and direct is null)
     or exists (select from private.contractor_test_invoices where organization_id=org and
       ((converted is null and invoice_number='TEST-CONVERT-'||suffix) or
        (direct is null and invoice_number='TEST-DIRECT-'||suffix)))
  then raise exception 'Unverified TEST invoice'; end if;
  perform private.property_connected_session();
  if a.expires_at<=clock_timestamp() or not exists(
    select from private.contractor_checkout_state where organization_id=org
      and not checkout_enabled and gate='disabled')
  then raise exception 'TEST scope closed' using errcode='42501'; end if;
  return jsonb_build_object('company',company,'checkout_enabled',false,'gate','disabled',
    'estimate',source,'converted',converted,'direct',direct);
end
$staff$;
revoke all on function private.contractor_test_staff(jsonb) from public,anon,authenticated,service_role;
create function public.contractor_test_staff(p_command jsonb) returns jsonb
language sql security invoker set search_path='' as $$
  select private.contractor_test_staff(p_command)
$$;
revoke all on function public.contractor_test_staff(jsonb) from public,anon,authenticated,service_role;
grant execute on function private.contractor_test_staff(jsonb),public.contractor_test_staff(jsonb) to authenticated;
commit;
