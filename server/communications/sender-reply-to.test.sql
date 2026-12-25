-- Contractor TEST only. Run transactionally on the verified development project.
-- Preserve the existing release command signature, ACL, owner and actor locks.
set local lock_timeout='2s';
set local statement_timeout='30s';
do $guard$
begin
 if (select encode(sha256(convert_to(prosrc,'UTF8')),'hex') from pg_proc
     where oid='private.release_command(uuid,text,jsonb)'::regprocedure)
    is distinct from 'e339af2c3758cb3bf2f8a92dc509d6e97e81da7d79273f48254a655de4fe9330'
 then raise exception 'Unexpected release command revision'; end if;
end $guard$;

-- The unbound TEST configuration has no recipient, tenant or delivery permission.
create table private.contractor_test_receipt_sender (
 scope text primary key check(scope='unbound-test'),
 sender_name text not null check(sender_name='Saul 2 Paul Builders and Gutters'),
 sender_email text not null check(sender_email='billing@saul2paulgutters.com'),
 domain text not null check(domain='saul2paulgutters.com'),
 reply_to text not null check(reply_to='info@saul2paulgutters.com'),
 status text not null default 'unverified' check(status='unverified'),
 send_enabled boolean not null default false check(not send_enabled),
 saved_at timestamptz not null default clock_timestamp()
);
alter table private.contractor_test_receipt_sender enable row level security;
revoke all on private.contractor_test_receipt_sender from public,anon,authenticated,service_role;
insert into private.contractor_test_receipt_sender(scope,sender_name,sender_email,domain,reply_to)
values ('unbound-test','Saul 2 Paul Builders and Gutters','billing@saul2paulgutters.com','saul2paulgutters.com','info@saul2paulgutters.com');

alter table public.company_email_profiles
  add column reply_to text,
  add constraint company_email_profile_reply_to_domain check (
    reply_to is null or (
      char_length(reply_to) <= 254
      and reply_to ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
      and split_part(reply_to,'@',2)=domain
    )
  );

-- Only the configure_email arm and its local variable differ from the installed command.
create or replace function private.release_command(p_org uuid,p_action text,p_input jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
 declare offer public.release_offers;contract public.release_contracts;invoice public.release_invoices;authz public.release_authorizations;ev public.release_payment_events;prior public.release_payment_events;
 v public.estimate_versions;result uuid;doc jsonb;amount bigint;paid bigint;num integer;is_staff boolean;is_customer boolean;cust uuid;target uuid;reply_to_address text;
 begin
 perform private.release_lock_actor(p_org);is_staff:=private.release_staff(p_org);is_customer:=private.release_test(p_org,'customer');
 if not is_staff and not is_customer then raise exception 'Internal release access denied' using errcode='42501';end if;
 if p_action='link_customer' then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;perform private.est_object(p_input,array['customer_id','user_id','active']);
 cust:=private.est_id(p_input->'customer_id');target:=private.est_id(p_input->'user_id');
 if not exists(select 1 from private.release_test_users g join auth.users u on u.id=g.user_id where g.organization_id=p_org and g.user_id=target and g.actor='customer' and g.expires_at>now() and u.email_confirmed_at is not null) then raise exception 'Approved internal customer identity required';end if;
 if jsonb_typeof(p_input->'active')<>'boolean' then raise exception 'Explicit active state required';end if;
 insert into public.portal_identities values(p_org,cust,target,(p_input->>'active')::boolean) on conflict(organization_id,customer_id,user_id) do update set active=excluded.active;return 'null'::jsonb;
 elsif p_action='publish_offer' then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;perform private.est_object(p_input,array['version_id']);
 select * into v from public.estimate_versions where organization_id=p_org and id=private.est_id(p_input->'version_id') and status='issued';
 if v.id is null then raise exception 'Current issued version required';end if;
 perform 1 from public.estimates where organization_id=p_org and id=v.estimate_id and current_version_id=v.id and status<>'archived' for update;if not found then raise exception 'Current issued version required';end if;
 if exists(select 1 from public.release_decisions d join public.release_offers o on o.organization_id=d.organization_id and o.id=d.offer_id join public.estimate_versions accepted on accepted.organization_id=o.organization_id and accepted.id=o.version_id where d.organization_id=p_org and d.decision='accepted' and accepted.estimate_id=v.estimate_id) then raise exception 'Accepted scope requires an authorized change order, not duplicate full-contract billing';end if;
 if (v.payload->>'expires_on')::date<current_date then raise exception 'Estimate expired';end if;
 insert into public.release_offers(organization_id,customer_id,version_id,snapshot,expires_at) values(p_org,v.customer_id,v.id,private.release_snapshot(p_org,v.id),least(now()+interval '7 days',((v.payload->>'expires_on')::date+1)::timestamp at time zone 'UTC')) returning id into result;
 insert into public.release_messages(organization_id,customer_id,offer_id,subject,body) values(p_org,v.customer_id,result,'Internal estimate preview · '||(v.company_snapshot->>'name'),'Synthetic delivery to internal sink only. Sign in through the protected customer portal to review the exact issued estimate. No email was sent.');return to_jsonb(result);
 elsif p_action='decide_offer' then
 perform private.est_object(p_input,array['offer_id','decision','note','consent']);
 select * into offer from public.release_offers where organization_id=p_org and id=private.est_id(p_input->'offer_id') for update;
 perform 1 from public.portal_identities where organization_id=p_org and customer_id=offer.customer_id and user_id=auth.uid() and active for share;
 if offer.id is null or not private.release_customer(p_org,offer.customer_id) then raise exception 'Customer access denied' using errcode='42501';end if;
 perform 1 from public.estimate_versions issued join public.estimates e on e.organization_id=issued.organization_id and e.id=issued.estimate_id where issued.organization_id=p_org and issued.id=offer.version_id and e.current_version_id=issued.id and e.status<>'archived' for update of e;
 if not found or offer.expires_at<=now() then raise exception 'Offer expired or superseded';end if;
 if p_input->'consent' is distinct from 'true'::jsonb then raise exception 'Explicit internal test consent required';end if;
 insert into public.release_decisions(organization_id,customer_id,offer_id,decision,note,consent_version) values(p_org,offer.customer_id,offer.id,p_input->>'decision',private.est_text(p_input->'note',0,2000),'internal-test-v1') returning id into result;return to_jsonb(result);
 elsif p_action='create_contract' then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;perform private.est_object(p_input,array['offer_id','terms','legal_reference']);
 select * into offer from public.release_offers where organization_id=p_org and id=private.est_id(p_input->'offer_id') for update;
 if offer.id is null or not exists(select 1 from public.release_decisions where organization_id=p_org and offer_id=offer.id and decision='accepted') then raise exception 'Accepted estimate required';end if;
 doc:=jsonb_build_object('internal_test',true,'scope',offer.snapshot,'terms',private.est_text(p_input->'terms',20,20000),'legal_reference',private.est_text(p_input->'legal_reference',8,1000));
 insert into public.release_contracts(organization_id,customer_id,offer_id,terms,legal_reference,document,document_hash) values(p_org,offer.customer_id,offer.id,doc->>'terms',doc->>'legal_reference',doc,encode(sha256(convert_to(doc::text,'UTF8')),'hex')) returning id into result;return to_jsonb(result);
 elsif p_action='sign_contract' then
 perform private.est_object(p_input,array['contract_id','typed_name','document_hash','consent']);
 select * into contract from public.release_contracts where organization_id=p_org and id=private.est_id(p_input->'contract_id') for update;
 perform 1 from public.portal_identities where organization_id=p_org and customer_id=contract.customer_id and user_id=auth.uid() and active for share;
 if contract.id is null or not private.release_customer(p_org,contract.customer_id) then raise exception 'Customer access denied' using errcode='42501';end if;
 if p_input->'consent' is distinct from 'true'::jsonb or p_input->>'document_hash' is distinct from contract.document_hash then raise exception 'Exact document and explicit consent required';end if;
 insert into public.release_signatures(organization_id,customer_id,contract_id,typed_name,document_hash,consent_version) values(p_org,contract.customer_id,contract.id,private.est_text(p_input->'typed_name',2,160),contract.document_hash,'internal-test-v1') returning id into result;return to_jsonb(result);
 elsif p_action='create_invoice' then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;perform private.est_object(p_input,array['contract_id']);
 select * into contract from public.release_contracts where organization_id=p_org and id=private.est_id(p_input->'contract_id') for update;
 if contract.id is null or not exists(select 1 from public.release_signatures where organization_id=p_org and contract_id=contract.id) then raise exception 'Signed internal contract required';end if;
 insert into private.release_counters(organization_id,next_invoice) values(p_org,2) on conflict(organization_id) do update set next_invoice=private.release_counters.next_invoice+1 returning next_invoice-1 into num;
 doc:=contract.document->'scope';amount:=private.est_int(doc->'total_minor',1,9000000000000);
 insert into public.release_invoices(organization_id,customer_id,contract_id,invoice_number,currency,total_minor,snapshot) values(p_org,contract.customer_id,contract.id,'TEST-INV-'||lpad(num::text,6,'0'),doc->>'currency',amount,doc) returning id into result;
 if amount-(doc->>'tax_minor')::bigint>0 then insert into public.release_ledger_entries(organization_id,customer_id,invoice_id,currency,debit_account,credit_account,amount_minor) values(p_org,contract.customer_id,result,doc->>'currency','receivable','sales',amount-(doc->>'tax_minor')::bigint);end if;
 if (doc->>'tax_minor')::bigint>0 then insert into public.release_ledger_entries(organization_id,customer_id,invoice_id,currency,debit_account,credit_account,amount_minor) values(p_org,contract.customer_id,result,doc->>'currency','receivable','tax_payable',(doc->>'tax_minor')::bigint);end if;return to_jsonb(result);
 elsif p_action='authorize_payment' then
 perform private.est_object(p_input,array['invoice_id','amount_minor','consent']);
 select * into invoice from public.release_invoices where organization_id=p_org and id=private.est_id(p_input->'invoice_id') for update;
 perform 1 from public.portal_identities where organization_id=p_org and customer_id=invoice.customer_id and user_id=auth.uid() and active for share;
 if invoice.id is null or not private.release_customer(p_org,invoice.customer_id) then raise exception 'Customer access denied' using errcode='42501';end if;
 if p_input->'consent' is distinct from 'true'::jsonb then raise exception 'Explicit authorization required';end if;
 select coalesce(sum(case when kind='synthetic_capture' then amount_minor else -amount_minor end),0) into paid from public.release_payment_events where organization_id=p_org and invoice_id=invoice.id;
 amount:=private.est_int(p_input->'amount_minor',1,invoice.total_minor-paid);
 insert into public.release_authorizations(organization_id,customer_id,invoice_id,amount_minor,currency,scope,expires_at) values(p_org,invoice.customer_id,invoice.id,amount,invoice.currency,'one-time-synthetic-payment',now()+interval '30 minutes') returning id into result;return to_jsonb(result);
 elsif p_action in ('synthetic_capture','synthetic_refund') then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;perform private.est_object(p_input,array['invoice_id','authorization_id','amount_minor','idempotency_key','adjusts_event_id']);
 select * into invoice from public.release_invoices where organization_id=p_org and id=private.est_id(p_input->'invoice_id') for update;
 if invoice.id is null then raise exception 'Invoice unavailable';end if;
 amount:=private.est_int(p_input->'amount_minor',1,9000000000000);
 select * into prior from public.release_payment_events where organization_id=p_org and idempotency_key=private.est_id(p_input->'idempotency_key');
 if prior.id is not null then
 if prior.invoice_id<>invoice.id or prior.kind<>p_action or prior.amount_minor<>amount or prior.authorization_id<>private.est_id(p_input->'authorization_id') or prior.adjusts_event_id is distinct from private.est_id(p_input->'adjusts_event_id',true) then raise exception 'Idempotency conflict';end if;return to_jsonb(prior.id);end if;
 select * into authz from public.release_authorizations where organization_id=p_org and id=private.est_id(p_input->'authorization_id') and invoice_id=invoice.id;
 if authz.id is null or authz.currency<>invoice.currency then raise exception 'Matching authorization required';end if;
 if p_action='synthetic_capture' then
 select coalesce(sum(case when kind='synthetic_capture' then amount_minor else -amount_minor end),0) into paid from public.release_payment_events where organization_id=p_org and invoice_id=invoice.id;
 if authz.expires_at<=now() or amount<>authz.amount_minor or amount>invoice.total_minor-paid or exists(select 1 from public.release_payment_events where organization_id=p_org and authorization_id=authz.id and kind='synthetic_capture') then raise exception 'Authorization expired, consumed or exceeds balance';end if;
 else
 select * into ev from public.release_payment_events where organization_id=p_org and id=private.est_id(p_input->'adjusts_event_id') and invoice_id=invoice.id and authorization_id=authz.id and kind='synthetic_capture';
 select coalesce(sum(amount_minor),0) into paid from public.release_payment_events where organization_id=p_org and adjusts_event_id=ev.id and kind='synthetic_refund';
 if ev.id is null or amount>ev.amount_minor-paid then raise exception 'Refund exceeds matching capture';end if;
 end if;
 insert into public.release_payment_events(organization_id,customer_id,invoice_id,authorization_id,amount_minor,currency,kind,adjusts_event_id,idempotency_key) values(p_org,invoice.customer_id,invoice.id,authz.id,amount,invoice.currency,p_action,private.est_id(p_input->'adjusts_event_id',true),private.est_id(p_input->'idempotency_key')) returning id into result;
 insert into public.release_ledger_entries(organization_id,customer_id,invoice_id,event_id,currency,debit_account,credit_account,amount_minor) values(p_org,invoice.customer_id,invoice.id,result,invoice.currency,case when p_action='synthetic_capture' then 'sandbox_clearing' else 'receivable' end,case when p_action='synthetic_capture' then 'receivable' else 'sandbox_clearing' end,amount);return to_jsonb(result);
 elsif p_action='configure_email' then
 if not is_staff then raise exception 'Denied' using errcode='42501';end if;
 perform private.est_object(p_input,array['sender_name','sender_email','domain','reply_to']);
 if lower(split_part(p_input->>'sender_email','@',2)) is distinct from lower(p_input->>'domain') then raise exception 'Sender must match configured domain';end if;
 if p_input ? 'reply_to' and p_input->'reply_to' <> 'null'::jsonb then
   reply_to_address:=private.est_text(p_input->'reply_to',3,254);
   if reply_to_address !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
      or lower(split_part(reply_to_address,'@',2)) is distinct from lower(p_input->>'domain') then
     raise exception 'Reply-To must match configured domain';
   end if;
   reply_to_address:=split_part(reply_to_address,'@',1)||'@'||lower(split_part(reply_to_address,'@',2));
 end if;
 insert into public.company_email_profiles(organization_id,sender_name,sender_email,domain,reply_to)
 values(p_org,private.est_text(p_input->'sender_name',1,160),lower(private.est_text(p_input->'sender_email',3,254)),lower(private.est_text(p_input->'domain',3,253)),reply_to_address)
 on conflict(organization_id) do update set
   sender_name=excluded.sender_name,sender_email=excluded.sender_email,domain=excluded.domain,
   reply_to=case
     when p_input ? 'reply_to' then excluded.reply_to
     when company_email_profiles.domain=excluded.domain then company_email_profiles.reply_to
     else null
   end,
   status='unverified',verification_reference=null;
 return 'null'::jsonb;
 else raise exception 'Unsupported internal release action';end if;
 end$$;
