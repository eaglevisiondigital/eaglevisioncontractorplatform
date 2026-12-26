create table private.contractor_test_designations(
 organization_id uuid primary key references public.organizations(id),
 owner_name text not null,owner_email text not null,admin_name text not null,
 required_aal text not null default 'aal2' check(required_aal='aal2'),
 recorded_at timestamptz not null default now());
alter table private.contractor_test_designations enable row level security;
revoke all on private.contractor_test_designations from public,anon,authenticated,service_role;
