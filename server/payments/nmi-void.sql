-- TEST only. No grants or principals are provisioned here.
create table private.nmi_test_void (
 organization_id uuid not null, merchant_id uuid not null, capture_key uuid not null,
 transaction_id text not null, invoice_id uuid not null, amount_minor bigint not null,
 state text not null default 'reserved' check(state in ('reserved','unknown','voided')),
 action_id text, requested_at timestamptz not null default clock_timestamp(), finished_at timestamptz,
 primary key(organization_id,capture_key), unique(organization_id,merchant_id,transaction_id),
 foreign key(organization_id,capture_key) references private.sandbox_gateway_attempts(organization_id,idempotency_key),
 check((state='voided')=(action_id is not null))
);
alter table private.nmi_test_void enable row level security;
revoke all on private.nmi_test_void from public,anon,authenticated,service_role;
create function private.nmi_test_void_control(org uuid,merchant uuid,cap uuid,invoice uuid,tx text,amount bigint,op text,aid text)
returns boolean language plpgsql security definer set search_path='' as $$
declare changed integer;
begin
 perform private.require_provider_workload(org,merchant,'payment');
 perform 1 from private.merchant_configurations m where m.organization_id=org and m.id=merchant and m.provider='nmi' and m.environment='sandbox' and m.status='approved' for update;
 if not found then return false; end if;
 perform 1 from private.sandbox_gateway_attempts a where a.organization_id=org and a.merchant_id=merchant and a.idempotency_key=cap and a.invoice_id=invoice and a.kind='capture' and a.status='succeeded' and a.amount_minor=amount and a.result->>'transactionId'=tx and a.result->>'provider'='nmi' and a.result->>'mode'='sandbox' for update;
 if not found then return false; end if;
 if op='claim' and aid is null then
  if exists(select from private.sandbox_gateway_settlements s where s.organization_id=org and s.capture_key=cap)
   or exists(select from private.sandbox_gateway_attempts a where a.organization_id=org and a.capture_key=cap)
   then return false; end if;
  insert into private.nmi_test_void(organization_id,merchant_id,capture_key,invoice_id,transaction_id,amount_minor)
   values(org,merchant,cap,invoice,tx,amount) on conflict do nothing;
 elsif (op='unknown' and aid is null) or (op='voided' and aid ~ '^[a-zA-Z0-9_-]{1,100}$' and aid<>'0') then
  update private.nmi_test_void v set state=op,action_id=aid,finished_at=clock_timestamp()
   where v.organization_id=org and v.merchant_id=merchant and v.capture_key=cap and v.state='reserved' and v.transaction_id=tx and v.invoice_id=invoice and v.amount_minor=amount
   and (op='unknown' or not exists(select from private.sandbox_gateway_settlements s where s.organization_id=org and s.capture_key=cap));
 else return false; end if;
 get diagnostics changed = row_count;
 perform private.require_provider_workload(org,merchant,'payment');
 return changed=1;
end $$;
revoke all on function private.nmi_test_void_control(uuid,uuid,uuid,uuid,text,bigint,text,text) from public,anon,authenticated,service_role;
