# R16-5 invoice sender close-out

| Gate                          | Round 15 closing state                                                                                                                                                                                   | Round 16 closing state                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Platform sender configuration | FAIL. The local synthetic sender profile persisted all approved fields. The exact-candidate connected readback, separate operational readback, and authoritative provider account binding remained open. | **FAIL.** The installed routine still rejects `reply_to` on the consolidated source. The existing forward proposal passes independent local readback. The hosting provisioner and platform owner own the connected preview readback under AG-2. David owns the operational readback under AG-3. David and the designated Resend account holder own the tenant-to-provider binding and same-account readback. |
| Invoice sender DNS            | EXTERNAL STEP. The client-side DNS holder publishes via David following the bound provider export and domain-owner approval of DMARC policy and reporting.                                               | **EXTERNAL STEP.** Same owner and prerequisites. The publish-ready record inventory and resulting authentication and placement evidence are outstanding.                                                                                                                                                                                                                                                     |

## Round 15 evidence carried forward

GitHub resolved `codex/r15-5` and its commit at `3d3561e69bf75ed7a486e13d9849c68be7b78235`. The committed record states `Unexpected estimate fields` on the installed path, all four equality checks true on a disposable PostgreSQL readback using the forward proposal, and `81 passed (81)` in the sender verification scope. The independent readback left the profile `unverified`. The connected Resend inventory said `Found 3 domains:` with zero exact matches and no authoritative tenant-to-account binding. The sender owner therefore had no account-generated DNS set to publish. Local offline envelope construction and the documented versionless DKIM example were exercised. Connected readback, exact generated-record review, DNS answers, a controlled send, authentication headers, and inbox placement were packaged. [Round 15 sender record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3d3561e69bf75ed7a486e13d9849c68be7b78235/docs/release/R15_5_INVOICE_SENDER.md)

## Round 16 configuration verification

The consolidated runtime is `b4bda8ff5e163081334c815a7ad575e5943b2f22`. The installed command allowlist and profile schema omit `reply_to`. The consolidated tree contains the reviewed forward proposal in `server/communications/sender-reply-to.proposed.sql`. It accepts the field for the same domain, preserves tenant and staff checks, and resets the verification fields on a configuration write. The deployment state of that proposal remains subject to the target's reviewed migration procedure. [Consolidated runtime](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/b4bda8ff5e163081334c815a7ad575e5943b2f22) · [Installed routine](../../supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Forward proposal](../../server/communications/sender-reply-to.proposed.sql)

The verification created a synthetic tenant in disposable socket-only native PostgreSQL, ran the installed migrations, reproduced the rejection, and applied the forward proposal solely in that database. A synthetic AAL2 staff connection committed the ruled identity under its own tenant. A separate authenticated connection read `public.release_workspace(p_org)->'email_profile'` and used those returned values to build a body for the offline sink. The retained equality evidence avoids adding the private tenant's approved mailboxes to the repository.

```text
postgres (PostgreSQL) 17.12 (Debian 17.12-0+deb13u1)
{"socketOnly" : true, "tcpListenAddresses" : ""}
{"installedCommand":"Unexpected estimate fields"}
{"independentConnection":true,"senderNameMatches":true,"approvedFromMatches":true,"approvedDomainMatches":true,"approvedReplyToMatches":true,"status":"unverified","verificationReference":null}
{"capture":"invoice-preview@example.test","controlledLocalSink":true,"fromMatches":true,"replyToMatches":true,"noInvoiceAttached":true,"networkRequests":0}
```

The native run used `vitest run --maxWorkers 2 --reporter=verbose --no-color` on four checked-in files (`tests/database/release-sender-reply-to.test.ts`, `tests/database/release.test.ts`, `tests/communications-preparation.test.ts`, `tests/provider-readiness.test.ts`) plus the single scratch independent-readback rehearsal. That extra rehearsal explains the increase from Round 15's 81.

```text
✓ tests/provider-readiness.test.ts > accepts the exact versionless provider DKIM key and rejects changed, duplicate or revoked keys 1ms
✓ tests/database/release-sender-reply-to.test.ts > persists same-tenant Reply-To without inheriting another domain or claiming verification 30ms
 Test Files  5 passed (5)
      Tests  82 passed (82)
   Duration  1.92s (tests 84%, transform 8%, import 8%, worker 1%)
```

The body-only `jq` builder also ran against the ruled identity and the same offline sink.

```json
{
  "builder": "jq",
  "capture": "invoice-preview@example.test",
  "controlledLocalSink": true,
  "fromMatches": true,
  "replyToMatches": true,
  "noInvoiceAttached": true,
  "networkRequests": 0
}
```

Netlify's ready staging deploy list returned `No deploys found for this project.` The unfiltered list returned one `deploy-preview` with `error` and `Deploy canceled`. The individual deploy had a null commit reference and the project requires team SSO. AG-2 stops at the exact candidate's authorized preview URL and tenant binding. AG-3 stops independently at the operational readback in David's authorized session.

## Provider and DNS records

Round 16's read-only Resend inventory returned `Found 3 domains:` and zero exact matches to the ruled sender domain. This is the connected account's scope. The candidate verifier associates the credential's organization and provider-account identifiers with the versioned tenant profile, then calls `GET /domains/{id}` and checks the returned domain ID, name, and verification status. The account mapping remains unavailable, so domain creation and exact generated-record review stop at the same authoritative tenant-to-account binding. No inventory result establishes the domain's status in the account the tenant should use. [Account-bound verifier](../../server/communications/preparation.ts) · [Resend domain readback](https://resend.com/docs/api-reference/domains/get-domain)

Review of Resend's current schema confirmed generated DKIM TXT, SPF TXT, and any generated MX or CNAME dependencies must be read from the bound account. The documented versionless `p=` format passes the carried candidate verifier test. The candidate requires an enforcing DMARC policy and one exact matching TXT value for each authentication record, with TXT parts joined in record order. The previous DMARC candidate remains the same. [Candidate DNS verifier](../../server/communications/dns.ts) · [Resend Return-Path](https://resend.com/docs/dashboard/domains/custom-return-path) · [Resend DMARC](https://resend.com/docs/dashboard/domains/dmarc)

| Record                | Host                                                            | Required readback or owner confirmation                                                                                                                                                                                                                                |
| --------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPF TXT               | `SPF_FQDN`, exact Return-Path name from the bound Resend export | Full generated string including the SPF include and terminator. Designated Resend account holder returns the value.                                                                                                                                                    |
| DKIM TXT              | `DKIM_FQDN`, exact selector and FQDN from the same export       | Full generated public-key TXT value. Designated Resend account holder returns the value.                                                                                                                                                                               |
| DMARC TXT             | `_dmarc.${INVOICE_DOMAIN}`                                      | Carried candidate `v=DMARC1; p=quarantine; aspf=r; adkim=r`. Domain owner confirms the actual enforcing policy and, if reporting is approved, the monitored address for `rua=mailto:<owner-confirmed-mailbox>`. Reconcile any existing policy into one approved value. |
| Generated MX or CNAME | Exact names in the bound export                                 | Generated target, type, applicable MX priority, and TTL. Preserve unrelated inbound routing.                                                                                                                                                                           |

The table records the required inputs for one publish-ready set. Exact provider values and the owner-approved DMARC choice remain open. The client-side DNS holder publishes the approved records through David and returns the publication time.

## Ordered owner execution

1. **AG-2, hosting provisioner and platform owner.** Return the exact candidate commit, authorized preview URL, and authorized tenant binding. Confirm that target's supported `configure_email` path includes the forward Reply-To support and follow the reviewed migration process if it is absent. An approved AAL2 staff session calls `public.release_command(p_org, p_action, p_input)` with `p_action=configure_email` and the exact ruling values in `sender_name`, `sender_email`, `domain`, and `reply_to`. Require JSON `null` on write. A separate authenticated staff session calls `public.release_workspace(p_org)` and reads `email_profile`. Record candidate, tenant, UTC read time, configuration revision, matches for all four fields, and independent verification state. **AG-3, David.** Return the separate operational readback from the authorized session or provide the secure access route. Retain an equality result and evidence reference for the restricted values.
2. **David and designated Resend account holder.** Confirm the approved tenant-to-Resend account binding and compare it to the candidate's organization/account identifiers. In that same account list domains for the exact sending domain and create a pending domain only if it is absent. Return `GET /domains/{id}` name, verification status, sending capability, and generated `records`. The platform owner compares the exact export against the candidate, including applicable MX/CNAME. The domain owner confirms DMARC policy and reporting through David, then the account holder completes the single publish-ready inventory. [Create domain](https://resend.com/docs/api-reference/domains/create-domain) · [Retrieve domain](https://resend.com/docs/api-reference/domains/get-domain)
3. **Client DNS holder through David, then authorized release engineer.** Publish the approved inventory. After propagation use the commands below and quote the answers. Require the exact approved SPF, DKIM, and DMARC TXT values, with any TXT fragments joined in sequence. For the corresponding generated extra type, verify its exact MX priority and target or CNAME target, ignoring only the display trailing dot. The Resend account holder verifies the same account-bound domain and returns `status=verified` and verified sending capability. [Verify domain](https://resend.com/docs/api-reference/domains/verify-domain)

   ```sh
   dig +short TXT "${SPF_FQDN:?}"
   dig +short TXT "${DKIM_FQDN:?}"
   dig +short TXT "_dmarc.${INVOICE_DOMAIN:?}"
   dig +short MX "${RETURN_PATH_MX_FQDN:?}"
   dig +short CNAME "${RETURN_PATH_CNAME_FQDN:?}"
   ```

4. **David or authorized QA and sender operator.** Confirm a real release-team-controlled inbox. Populate this body-only builder from the connected profile readback and the confirmed inbox. Submit one plain invoice-free authentication probe to the correctly bound Resend `/emails` endpoint from the authorized operator session. Capture provider message ID, configuration reference, and UTC timestamp. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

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

5. **Controlled-inbox holder.** Match the provider message and record the expected From display/address and Reply-To headers. Quote `Authentication-Results` with `spf=pass` for the approved aligned envelope domain, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved From domain. Record inbox placement. This evidence is required before the first live invoice.
