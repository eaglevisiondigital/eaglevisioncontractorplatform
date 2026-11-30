# R15-5 invoice sender close-out

| Gate                          | Round 14 closing state                                                                | Round 15 closing state                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Platform sender configuration | FAIL pending connected readback, exact preview and tenant-to-Resend account binding   | **FAIL.** The release candidate persists all three approved identity fields in a synthetic tenant with a separate authenticated readback. The hosting provisioner and platform owner own the exact candidate connected readback under AG-2. David owns the separate operational readback under AG-3. David and the designated Resend account holder own the binding and same-account provider readback. |
| Invoice sender DNS            | EXTERNAL STEP with the client-side DNS holder, after the bound provider record export | **EXTERNAL STEP.** The client-side DNS holder publishes through David after the designated Resend account holder returns the exact bound records and the domain owner confirms the DMARC policy and reporting choice. Live DNS answers, Resend verification, authentication headers and inbox placement remain outstanding.                                                                             |

## Opening evidence

GitHub `git ls-remote` separately returned `6958020a38e0e71354abb5f59bc00510fe4e15d2 refs/heads/codex/r14-5`. GitHub `fetch_commit` resolved the same commit. The committed Round 14 evidence blob is `77719c81d4466ae2b331f3d844d8b30296e53c4b`. The standalone task route returned HTTP 403 in R15-1. The opening state here comes from the verified handoff record. [Round 14 sender record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md)

- Platform close was “**FAIL**. The exact candidate retains the Reply-To persistence proposal and it passes locally.” The committed record says the installed command rejected `reply_to` with `Unexpected estimate fields`, and a separate disposable-PostgreSQL read confirmed all three approved identity values after applying the proposal locally. Connected preview and operational readbacks remained open. The 80/80 test count was the sender suite scope. [Round 14 platform record](R14_5_INVOICE_SENDER.md#round-14-local-execution)
- Round 14 provider inventory returned `Found 3 domains:` with zero matching sender domains in the connected account. Its named stop was the authoritative tenant-to-account binding. Creation, generated records and verification status in the intended account remained unverified. The record carried a DMARC policy candidate for the domain owner to confirm and no publish-ready record set. [Round 14 provider and DNS record](R14_5_INVOICE_SENDER.md#connected-platform-and-provider-remainders)
- Round 14 executed local envelope construction into `invoice-preview@example.test` with zero external requests. Connected readback, generated-record compatibility review, public DNS answers, controlled sending, authentication headers and placement were packaged. [Round 14 deliverability procedure](R14_5_INVOICE_SENDER.md#deliverability-procedure)

## Local configuration and readback

The Round 14 release candidate `c605271989c3d10c3aa1fac89740e774e37850ee` retains proposal blob `c858cc6f24e9d9db978b91a45507300455137534`. The installed migration's input allowlist and the profile schema omit `reply_to`. The existing forward proposal supplies the same-tenant input and column, preserves the staff authorization, and resets verification on a profile write. Round 15 executed the installed migration path first, loaded the forward proposal only into disposable PostgreSQL, wrote the exact ruled identity as a synthetic AAL2 staff owner, committed, disconnected, and read `release_workspace(tenant)->'email_profile'` as the staff owner from a new session. The source of the write values was David's restricted ruling. The readback quotes equality so the approved mailboxes stay in the authorized tenant record. [Installed routine](../../supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Forward SQL proposal](../../server/communications/sender-reply-to.proposed.sql)

```text
postgres (PostgreSQL) 17.12 (Debian 17.12-0+deb13u1)
{"socketOnly":true,"tcpListenAddresses":""}
{"installedCommand":"Unexpected estimate fields"}
{"fixture":"synthetic tenant on native disposable PostgreSQL 17.12","secondConnection":true,"senderNameMatches":true,"approvedFromMatches":true,"approvedDomainMatches":true,"approvedReplyToMatches":true,"status":"unverified","verificationReference":null}
```

The connected Netlify staging project returned `No deploys found for this project.` with the `ready` filter. The unfiltered result had one `deploy-preview` in `error` with `Deploy canceled` and `deployUrl: null`. AG-2 stops at the authorized deployment binding and URL for the exact release candidate. No exact preview exists in the returned inventory. AG-3 stops at the separately authorized operational readback with David. [Connected staging project](https://app.netlify.com/projects/eaglevision-contractor-staging) · [Canceled preview](https://app.netlify.com/sites/757117d4-e660-40f2-8076-ddd207237006/deploys/6ad21fa5d00779389b042b97)

## Resend inventory and verifier compatibility

Round 15 Resend `list_domains(limit=100)` returned `Found 3 domains:` and zero exact matches to the approved domain on the opening and closing reads. The only retrievable evidence covers the connected account. There is no tenant-to-Resend account mapping from the release-candidate profile or the authorization record. The current verifier requires a versioned tenant profile carrying `organizationId`, `providerAccountId` and `domainId`, and checks the credential's organization and provider-account identifiers before requesting that domain. The platform cannot establish the intended Resend domain state, exact record values, or verification status from inventory alone. Creation stops at David and the authorized account holder returning the exact account binding. After binding, use the same-account domain readback for name, status, sending capability and generated records. Verification requires the DNS owner to publish the applicable generated records. [Account-bound sender verifier](../../server/communications/preparation.ts) · [Resend domain reader](https://resend.com/docs/api-reference/domains/get-domain)

Resend's current domain reader documents a versionless DKIM TXT value of the form `p=<base64 public key>`. This is a provider format example. The old candidate rejected a synthetic value in that format before querying DNS. Commit `e4db30403b70e573618c514f560ba257b73fb699` accepts the documented bare layout, preserves exact content matching across TXT fragments and rejects duplicate keys across the versioned and versionless layouts, changed values, and a second revoked key. The enforcing DMARC requirement remains in place. Exact account-generated TXT, MX and any CNAME layout still need review when the account holder returns them. [Resend domain record examples](https://resend.com/docs/api-reference/domains/get-domain) · [DKIM standard](https://www.rfc-editor.org/rfc/rfc6376.html#section-3.6.1) · [Candidate DNS verifier](../../server/communications/dns.ts)

```text
Before the fix (exit 1):
{"error":"Approved authenticated DNS configuration required","resolverCalls":0}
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
✓ tests/provider-readiness.test.ts > accepts the exact versionless provider DKIM key and rejects changed, duplicate or revoked keys 5ms
✓ tests/database/release-sender-reply-to.test.ts > persists same-tenant Reply-To without inheriting another domain or claiming verification 268ms
 Test Files  4 passed (4)
      Tests  81 passed (81)
   Duration  6.66s (tests 85%, transform 8%, import 6%, worker 1%)
```

The single additional test accounts for the delta from Round 14's 80/80. `npm run migrations:check`, `npm run customer:check` and `npm run customer:requests:check` exited 0 and printed `One pending customer migration verified; thirteen historical files unchanged; hosted execution NOT AUTHORIZED.`, `Customer discovery/estimate proposal integrity PASS` and `Customer4B proposal/dependency integrity PASS`. The commands checked repository proposal integrity.

ESLint and Prettier on the two runtime files and `npm run typecheck` exited 0. Prettier reported `All matched files use Prettier code style!`.

## Record inventory and named publication step

There is no verified publish-ready set to issue. The provider account holder must return the exact `records` field from the bound domain. The domain owner must confirm the DMARC policy and, if reporting is approved, supply the reporting mailbox. The carried policy candidate is unchanged. The platform parsing fix is the Round 15 delta. [Resend domain records](https://resend.com/docs/api-reference/domains/get-domain) · [Resend Return-Path](https://resend.com/docs/dashboard/domains/custom-return-path) · [Resend DMARC](https://resend.com/docs/dashboard/domains/dmarc)

| Type and purpose                         | Host                                                               | Full value and current status                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TXT SPF                                  | `SPF_FQDN`, exact Return-Path name from the bound Resend export    | Unavailable. Resend account holder returns the complete TXT string including its generated include and policy.                                                                                                                                                                                                                          |
| TXT DKIM                                 | `DKIM_FQDN`, exact selector FQDN from the same export              | Unavailable. Resend account holder returns the complete generated public-key TXT value.                                                                                                                                                                                                                                                 |
| TXT DMARC                                | `_dmarc.${INVOICE_DOMAIN}`                                         | Pending owner confirmation. Carried candidate `v=DMARC1; p=quarantine; aspf=r; adkim=r`. Append `rua=mailto:<owner-confirmed-mailbox>` only if reporting is approved and the domain owner supplies the monitored mailbox through David. Reconcile any existing enforcing policy before giving the DNS holder a single effective record. |
| MX or CNAME required by the bound sender | Exact Return-Path name and any applicable generated provider names | Unavailable. Resend account holder returns generated target, type, MX priority if applicable, and TTL. Preserve unrelated inbound mailbox routing.                                                                                                                                                                                      |

**EXTERNAL STEP.** The client-side holder of the approved sending domain's DNS publishes the reviewed record inventory and reports the publication time through David. David owns client contact. The round performed public resolver queries only. It made no client DNS management changes and sent no mail.

The local public resolver refused the requested TXT, MX and NS queries as `[Errno 111] Connection refused`. The Google, Cloudflare, Quad9 and OpenDNS DNS-over-HTTPS routes returned `Tunnel connection failed: 403 Forbidden`. The search connector reported the Google DNS-over-HTTPS result URL as `not accessible via this tool`. These are lookup transport results. They give no DNS record presence or absence observation. No Round 15 approval card appeared in this handoff.

## Deliverability procedure

**Executed locally.** The independent staff readback above supplied the exact From/display and Reply-To for an offline provider-body construction. The capture preserved the single approved test-only destination and required fields. Documentation review and the native suite exercised the provider's versionless DKIM TXT layout. The account-specific record review stops at the same-account readback above.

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

The packaged `jq` builder was also executed locally against the same exact ruling and test-only destination. It returned `{"builder":"jq","capture":"invoice-preview@example.test","controlledLocalSink":true,"fromMatches":true,"replyToMatches":true,"noInvoiceAttached":true,"networkRequests":0}`.

**Owner execution package, in order.**

1. The hosting provisioner returns the exact candidate commit, authorized preview URL, and tenant binding under AG-2. On that preview, the platform owner verifies that the approved `configure_email` path includes the forward Reply-To support and follows the target's reviewed migration process if it is absent. In the approved AAL2 staff session call `release_command` with `action=configure_email` and the ruling's `sender_name`, `sender_email`, `domain` and `reply_to`. Require the successful `null` JSON result. From a separate authenticated session read `release_workspace(tenant)->'email_profile'` and record the exact candidate, tenant, read timestamp, configuration revision or equivalent evidence reference, all three identity matches, and the independent verify state. David returns the separately authorized operational readback through his own authorized session or the secure Codex secret-settings route under AG-3.
2. David supplies the approved tenant-to-Resend account binding to the designated account holder. The holder lists domains and selects the exact name from the restricted ruling, creates a pending domain only if it is absent in that same bound account, and returns `GET /domains/{id}` name, verification status, sending capability and exact generated `records`. The platform owner verifies the exact returned format and required record types against the candidate verifier, including applicable MX/CNAME alongside TXT. David and the DNS holder approve the DMARC policy and reporting choice, then assemble the exact inventory with full values. [Create domain](https://resend.com/docs/api-reference/domains/create-domain) · [Retrieve domain](https://resend.com/docs/api-reference/domains/get-domain)
3. The client-side DNS holder publishes through David. After propagation the authorized release engineer captures the DNS answers from the commands below. Require each exact approved SPF, DKIM and DMARC TXT value, including the full value when fragments are joined in order. Check the exact generated MX priority and target or CNAME target where applicable, comparing targets with DNS display's optional trailing dot. The Resend account holder then verifies the same account-bound domain and returns `status=verified` and `sending=enabled`.

   ```sh
   dig +short TXT "${SPF_FQDN:?}"
   dig +short TXT "${DKIM_FQDN:?}"
   dig +short TXT "_dmarc.${INVOICE_DOMAIN:?}"
   dig +short MX "${RETURN_PATH_MX_FQDN:?}"
   dig +short CNAME "${RETURN_PATH_CNAME_FQDN:?}"
   ```

   Run each MX and CNAME command only for the corresponding generated type and host. Compare evidence with the approved record inventory from step 2.

4. David or authorized QA confirms a real inbox the release team controls. The sender operator uses the connected readback for `INVOICE_SENDER_NAME`, `INVOICE_FROM_ADDRESS`, and `INVOICE_REPLY_TO`. Use the following body-only builder and submit exactly one plain, invoice-free probe to the bound Resend account's `/emails` endpoint in its authorized session. Record provider message ID, sender configuration reference and timestamp. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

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

5. The controlled inbox holder quotes the receiver's `Authentication-Results` with `spf=pass` for the approved aligned envelope domain, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved From domain. Record the expected From/display and Reply-To headers, inbox placement and matching provider message ID. Require all evidence before the first live invoice.
