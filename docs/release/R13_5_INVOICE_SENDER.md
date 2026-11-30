# Round 13 invoice sender close-out

The platform sender gate is **FAIL** pending connected readback. The reviewed source proposal persisted all approved sender fields in disposable PostgreSQL. The client DNS publication row is **EXTERNAL STEP**, owned by the client-side domain DNS holder and coordinated by David.

## Round 12 opening state

The Round 12 sender evidence reported `"replyToWrite": "Unexpected estimate fields"`, `"replyToPersisted": false` and `"status": "unverified"` after the tenant command and readback. The preparation fixture separately reported `"approvedReplyToMatches": true`, `"delivery": "disabled"`, `"providerRequest": null` and `"externalRequests": 0`. The connected Resend inventory yielded `Found 3 domains:` and zero matches, with the tenant-to-account binding unverified. The published closing table carried platform configuration as FAIL and DNS as EXTERNAL STEP. [Round 12 sender evidence](R12_6_REFUND_AND_SENDER_EVIDENCE.md#tenant-sender-readback-and-resend-domain) · [Round 12 closing table](R12_6_FINAL_ACCEPTANCE.md#release-gate-table)

## Cause, fix and readback

`private.release_command` allowed `sender_name`, `sender_email` and `domain` for `configure_email`. The `company_email_profiles` row lacked a Reply-To column. The forward SQL proposal adds a nullable same-domain `reply_to` column and changes that command's email-configuration branch. It uses the existing actor and tenant locks, preserves Reply-To for legacy same-domain updates and clears it for domain changes or explicit null. Configuration still resets the independent verification state. The authorization, non-email command definitions, historical migrations and migration manifests are unchanged. [Installed command](../../supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Forward proposal](../../server/communications/sender-reply-to.proposed.sql)

A synthetic AAL2 owner wrote the exact approved Saul 2 Paul display name, From, domain and Reply-To through `public.release_command(tenant, 'configure_email', values)` using that proposal. The write returned `null` and committed. `public.release_workspace(tenant)->'email_profile'` read the stored `public.company_email_profiles` row through an independent PostgreSQL connection. The JSON output compares the exact fields against the approved inputs without reproducing the held addresses on the public branch.

```text
network=none ports={}
PostgreSQL 17.12 (Debian 17.12-1.pgdg13+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 14.2.0-19) 14.2.0, 64-bit
null
{"status": "unverified", "fixture": "native disposable PostgreSQL", "secondConnection": true, "senderNameMatches": true, "approvedFromMatches": true, "approvedDomainMatches": true, "verificationReference": null, "approvedReplyToMatches": true}
```

```sh
env -i PATH="$PATH" EV_TEST_PG_SOCKET="$DISPOSABLE_PG_SOCKET" \
  node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
  tests/database/release-sender-reply-to.test.ts \
  tests/database/release.test.ts \
  tests/communications-preparation.test.ts \
  tests/provider-readiness.test.ts
```

```text
✓ tests/database/release-sender-reply-to.test.ts > persists same-tenant Reply-To without inheriting another domain or claiming verification 45ms
Test Files  4 passed (4)
Tests  80 passed (80)
Duration  2.18s (tests 90%, import 5%, transform 5%)
```

`npm run migrations:check`, `npm run customer:check`, and `npm run customer:requests:check` returned exit 0. A source comparison confirmed that the SQL command copy changes the `configure_email` branch and one local variable. The new regression checks persisted readback, explicit clearing, same-domain legacy updates, off-domain denial, cross-tenant denial, tenant domain changes and independent verification. [Database regression](../../tests/database/release-sender-reply-to.test.ts)

The first integration attempt modified `tests/database/release.test.ts`, which the invoice composition manifest pins byte-for-byte. The correction restored the predecessor blob `fa3c1015e9deaab7eb292f6517113d9ce37252c8` and moved sender coverage to the new test file. The protected manifest and checks retain their original bytes. [Invoice composition manifest](../LAUNCH_INVOICE_PAYMENT_COMPOSITION.json)

On the corrected R13-5 checkout, Git-index file modes restored the environment's required `0644`. The retained Issue #388 guard returned `Test Files  2 passed (2)` and `Tests  21 passed (21)`. The separate four-file payment-admission run returned `Test Files  1 failed | 3 passed (4)` and `Tests  1 failed | 52 passed (53)`. Its sole remaining failure was `composes exact approved authors and NMI evidence without promotion or optional-source drift` with the carried SG-1 trigger-byte mismatch. [Round 12 admission scope and diagnosis](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#full-payment-admission)

**Step that remains on the platform.** The platform owner reviews the forward proposal for the exact authorized preview, obtains its route and deployment binding from the provisioner (AG-2), configures the intended tenant through the existing staff command and returns independent readback. Verification against the operational target remains AG-3 under David's authorized session or secure provisioning route. For the readback, use the approved tenant identifier and actor in the existing staff session. Keep the held inputs in that session. The client below represents the already initialized authorized staff client.

```ts
const { error: writeError } = await client.rpc('release_command', {
  p_org: approvedTenantId,
  p_action: 'configure_email',
  p_input: {
    sender_name: 'Saul 2 Paul Builders and Gutters',
    sender_email: approvedFrom,
    domain: approvedDomain,
    reply_to: approvedReplyTo,
  },
});
if (writeError) throw writeError;
const { data, error: readError } = await client.rpc('release_workspace', {
  p_org: approvedTenantId,
});
if (readError) throw readError;
const p = data?.email_profile;
if (
  p?.organization_id !== approvedTenantId ||
  p.sender_name !== 'Saul 2 Paul Builders and Gutters' ||
  p.sender_email !== approvedFrom ||
  p.reply_to !== approvedReplyTo ||
  p.domain !== approvedDomain ||
  p.status !== 'unverified' ||
  p.verification_reference !== null
) {
  throw new Error('Configured sender readback mismatch');
}
```

Record the authorized target, tenant, release SHA and timestamp with the identity readback. Retain the exact values in the authorized record and return the equality results. Two fields remain independently necessary for delivery preparation: the approved provider account/domain binding and its verified state. [Staff client](../../src/lib/release.ts) · [Provider preparation boundary](../../server/communications/preparation.ts)

## Resend and DNS record set

The Round 13 connected Resend list operation with `limit=100` completed without API error and read back `Found 3 domains:`. Exact-name matches for the approved invoice domain were zero. The target account binding remains unverified, so the expected domain's existence, verification status, sending capability and generated records in that account are **unverified**. David coordinates with the authorized Resend account holder to establish that binding, then the holder locates or creates the domain in the confirmed account and reads back its `id`, `name`, `status`, sending capability and `records` from the same account. [Resend domain read](https://resend.com/docs/api-reference/domains/get-domain)

| Record                                        | Exact host and value source                                                                                                                                                                                                                              | Owner and open item                                                                                                         |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| SPF TXT                                       | Use the exact Return-Path FQDN and complete SPF value from the bound Resend `records` field, including its specified provider include.                                                                                                                   | The Resend account holder returns both strings.                                                                             |
| DKIM TXT                                      | Use the exact provider selector FQDN at `._domainkey.<approved-domain>` and its full TXT public-key record from the bound account.                                                                                                                       | The Resend account holder returns both strings. The platform owner tests whether it uses a bare `p=...` value.              |
| DMARC TXT                                     | Host `_dmarc.<approved-domain>`. The verification source accepts `p=quarantine` or `p=reject`. An explicit candidate for owner review is `v=DMARC1; p=quarantine; aspf=r; adkim=r` with `rua=mailto:<owner-confirmed-mailbox>` if reporting is approved. | Client-side DNS holder confirms policy, alignment and reporting mailbox through David. The full value awaits that decision. |
| Provider Return-Path MX or CNAME, if returned | Use the exact provider host and target and the reported MX priority where applicable.                                                                                                                                                                    | The Resend account holder returns the record. The DNS holder preserves existing inbound routing.                            |

The generated-record format review stops at the missing account readback. The shipped verifier requires `v=DKIM1;` and an enforcing DMARC policy. Round 12's bare DKIM example returned `Approved authenticated DNS configuration required` with zero DNS reads. The platform owner must compare the provider's exact returned values to this verifier. If the account returns bare `p=...` or another unsupported layout, validate and review verifier support before publishing the set. A publish-ready record set remains open until these exact values are obtained. [Platform DNS verifier](../../server/communications/dns.ts) · [Provider requirements](https://resend.com/docs/dashboard/domains/introduction)

## Deliverability verification

The local controlled preparation used `invoice-preview@example.test`. The body builder emitted the payload locally and a separate `jq` check confirmed the capture address, expected headers and absence of an attachment. It invoked no external transport. The deployment's real controlled inbox is still to be confirmed by David or authorized QA. The reserved `.test` capture is suitable for the local harness.

```json
{
  "capture": "invoice-preview@example.test",
  "controlledLocalSink": true,
  "fromMatches": true,
  "replyToMatches": true,
  "noInvoiceAttached": true,
  "networkRequests": 0
}
```

After connected sender readback and generated-record review, execute the following in order.

1. David routes the approved exact SPF, DKIM, DMARC and any provider Return-Path records to the client-side DNS holder. The holder publishes them and returns the active values and publication timestamp.
2. Authorized QA loads the exact FQDNs and expected values from that record and runs the lookups below. TXT answers must match the approved complete values, joining the segments within each record. MX or CNAME, when returned by the provider, must match the approved target and priority. The authorized Resend account holder reads back the same domain as `verified` with sending enabled.

   ```sh
   dig +short TXT "${SPF_FQDN:?}"
   dig +short TXT "${DKIM_FQDN:?}"
   dig +short TXT "${DMARC_FQDN:?}"
   dig +short MX "${RESEND_RETURN_PATH_FQDN:?}"
   dig +short CNAME "${RESEND_RETURN_PATH_FQDN:?}"
   ```

3. David confirms the exact controlled QA inbox. The authorized sender operator builds the authentication probe with the saved display name, From and Reply-To and sends one probe from the correctly bound Resend account to that inbox after DNS verification. Record the provider message ID, timestamp and sender revision while invoice dispatch is held. The body-only command is executable without invoking delivery. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

   ```sh
   jq -en \
     --arg from "${INVOICE_SENDER_NAME:?} <${INVOICE_FROM_ADDRESS:?}>" \
     --arg reply_to "${INVOICE_REPLY_TO:?}" \
     --arg inbox "${CONFIRMED_CONTROLLED_INBOX:?}" \
     --arg reference "${DELIVERABILITY_PROBE_REFERENCE:?}" \
     '{from: $from, reply_to: $reply_to, to: [$inbox],
       subject: ("Invoice sender authentication probe " + $reference),
       text: "Controlled mail authentication probe. No invoice is attached."}'
   ```

4. The inbox holder records inbox placement and quotes the receiving `Authentication-Results`, the From/display and the Reply-To. Require `spf=pass` for the approved envelope identity and Return-Path, `dkim=pass` for the approved aligned signing domain, `dmarc=pass` for the approved From domain, the expected From and Reply-To and placement in the controlled inbox. Return that evidence before the first live invoice.

No invoice, probe email, client contact or DNS action occurred during this handoff. The provider and connected tenant configuration steps and the postpublication verification remain in the launch package.
