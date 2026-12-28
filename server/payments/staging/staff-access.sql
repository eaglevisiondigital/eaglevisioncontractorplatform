-- One operator-only, parameterized statement, after staff.sql. No client grant.
-- Bind $1 approved organization UUID, $2 fresh Auth Admin UID, $3 verified
-- project ref. Require one returned row. No upsert, role change or Auth writes.
with target as (
  select o.id org,u.id actor,c.id contact
  from public.organizations o
  join public.customers c on c.organization_id=o.id
  join public.company_modules mod on mod.organization_id=o.id and mod.module='estimates'
  join private.contractor_test_checkout t on t.organization_id=o.id
  join private.contractor_checkout_state s on s.organization_id=o.id and s.merchant_id=t.merchant_id
  join auth.users u on u.id=$2
  where o.id=$1 and o.name='Saul 2 Paul Builders and Gutters'
    and o.slug='saul-2-paul-test' and o.status='onboarding' and o.business_info->>'environment'='TEST'
    and mod.enabled and t.checkout_enabled is false and s.checkout_enabled is false and s.gate='disabled'
    and u.email='saul-staff-613@example.invalid' and u.email_confirmed_at is not null
    and not u.is_anonymous and u.banned_until is null and u.deleted_at is null
    and c.display_name='Internal TEST no contact' and c.email is null and c.phone is null
    and not exists(select from public.memberships where user_id=u.id)
    and not exists(select from private.platform_admins where user_id=u.id)
    and not exists(select from private.release_test_users where user_id=u.id)
    and not exists(select from public.portal_identities
       where user_id=u.id or (organization_id=o.id and customer_id=c.id and active))
    for share of o,c,u,mod,t
), added as (
  insert into public.memberships(organization_id,user_id,role,staff_type)
  select org,actor,'staff','estimator' from target where (select count(*) from target)=1
  returning organization_id,user_id
)
insert into private.contractor_test_staff_scope(organization_id,user_id,customer_id,project_ref,expires_at)
select org,actor,contact,$3,clock_timestamp()+interval '30 minutes' from target
join added on organization_id=org and user_id=actor
returning run_id,expires_at;
