# R14-5 invoice sender close-out

| Gate                          | Round 13 closing state          | Round 14 closing state                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Platform sender configuration | FAIL pending connected readback | **FAIL**. The exact candidate retains the Reply-To persistence proposal and it passes locally. The platform owner needs the provisioner's exact, authorized preview and must obtain an independent persisted tenant readback there under AG-2. Operational readback remains AG-3 with David. The separate account-to-tenant binding is still required. |
| Invoice sender DNS            | EXTERNAL STEP                   | **EXTERNAL STEP**. The client-side DNS holder publishes the bound provider records through David. The authorized Resend account holder must first establish the binding, return the exact DNS records, and enable verification.                                                                                                                        |

## Opening record and release candidate

GitHub returned the branch and commit separately. `git ls-remote origin refs/heads/codex/r13-5` returned `e00a44050cedca53826e2492bde9e20d8c904cf5 refs/heads/codex/r13-5`. GitHub `fetch_commit` returned the same full SHA and `fetch_file` returned blob `6cb2791fd34aeaa9981027bc04ca9102dc4d5337` for the sender record. [Round 13 commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/e00a44050cedca53826e2492bde9e20d8c904cf5) · [Round 13 sender record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md)

- Platform opening state from the record. “The platform sender gate is **FAIL** pending connected readback. The reviewed source proposal persisted all approved sender fields in disposable PostgreSQL.” Its quoted readback was `{"status": "unverified", "fixture": "native disposable PostgreSQL", "secondConnection": true, "senderNameMatches": true, "approvedFromMatches": true, "approvedDomainMatches": true, "verificationReference": null, "approvedReplyToMatches": true}`. [Round 13 cause, fix and readback](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#cause-fix-and-readback)
- Persistent Reply-To opening state. The prior installed staff command rejected the new input with `Unexpected estimate fields`. It accepted display name, From and domain. The stored profile lacked a Reply-To column. The Round 13 forward proposal adds that column and one narrow configuration path, preserves the same-tenant and role controls, and resets the independent verification state when settings change. Connected acceptance stayed open. [Installed routine](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Forward SQL proposal](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/sender-reply-to.proposed.sql)
- Provider and DNS opening state. Round 13 recorded `Found 3 domains:` with zero exact-name matches in the connected account. It held the target account, domain registry status and generated records as unverified. It supplied record sources and an owner-confirmation DMARC candidate. The exact publishable set remained open. [Round 13 Resend and DNS](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#resend-and-dns-record-set)
- Delivery opening state. Round 13 reported a local envelope construction check for `invoice-preview@example.test` and `networkRequests: 0`. Its connected tenant readback, generated-record review, public lookup, controlled send, receiving authentication headers and inbox placement remained packaged. [Round 13 deliverability verification](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#deliverability-verification)

The candidate tested here is `c605271989c3d10c3aa1fac89740e774e37850ee`. In both it and the Round 13 sender evidence head, Git resolves the proposed SQL blob to `c858cc6f24e9d9db978b91a45507300455137534` and the sender regression blob to `bf924b06b3542834299525507e2957ce350a8676`. The candidate already contains both files and the SQL is outside its installed migration directory. [Candidate commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)

## Round 14 local execution

The sender scope was executed in a fresh native PostgreSQL container with `--network none`, TCP listening disabled, no port bindings, a temporary Unix socket and synthetic staff and tenant fixtures. The exact candidate supplied the migrations, forward proposal and tests. The command was:

```sh
env -i PATH="$PATH" EV_TEST_PG_SOCKET="$DISPOSABLE_PG_SOCKET" \
  node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
  tests/database/release-sender-reply-to.test.ts \
  tests/database/release.test.ts \
  tests/communications-preparation.test.ts \
  tests/provider-readiness.test.ts
```

```text
network=none ports={}
postgres (PostgreSQL) 17.12 (Debian 17.12-1.pgdg13+1)
✓ tests/provider-readiness.test.ts > sender DNS verification requires exact approved records and rejects duplicate SPF and monitor-only DMARC 8ms
✓ tests/communications-preparation.test.ts > prepares tenant-branded escaped HTML and text but cannot send an email 27ms
✓ tests/database/release-sender-reply-to.test.ts > persists same-tenant Reply-To without inheriting another domain or claiming verification 33ms
 Test Files  4 passed (4)
      Tests  80 passed (80)
   Duration  1.68s (tests 82%, transform 10%, import 7%, worker 1%)
```

`npm run migrations:check`, `npm run customer:check` and `npm run customer:requests:check` each returned exit 0. The checks reported “One pending customer migration verified; thirteen historical files unchanged; hosted execution NOT AUTHORIZED.”, “Customer discovery/estimate proposal integrity PASS”, and “Customer4B proposal/dependency integrity PASS.”

A second disposable PostgreSQL run loaded the candidate's bootstrap and installed migrations, then reproduced the old command's rejection with the exact approved identity. It applied the forward SQL proposal in that same disposable database, ran the command in an explicit transaction as the synthetic AAL2 staff owner, asserted the null response and committed. A separately authenticated connection read `release_workspace(tenant)->'email_profile'` and returned the following comparisons against the approved inputs.

```text
network=none ports={}
{"installedCommand":"Unexpected estimate fields"}
{"fixture":"disposable PostgreSQL 17.12","secondConnection":true,"senderNameMatches":true,"approvedFromMatches":true,"approvedDomainMatches":true,"approvedReplyToMatches":true,"status":"unverified","verificationReference":null}
```

## Connected platform and provider remainders

1. The hosting provisioner supplies the route and deployment binding for the exact authorized candidate under AG-2. The platform owner reviews the forward proposal against that target and uses the signed-in staff client to configure the exact approved sender fields. The public branch records equality of the approved values so the mailbox values stay in the authorized tenant record. The owner runs a separate `release_workspace` read, captures the deployment and tenant binding, sender revision, timestamp and the three identity matches, and records initial mail verification as independent from the configuration write. The first output expected from an authorized target is all three identity matches on that exact tenant. For the separately authorized operational target under AG-3, David uses the secure secret-settings route or his authorized session. [Exact write and readback procedure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#cause-fix-and-readback)
2. A fresh read-only Resend `list_domains(limit=100)` returned `Found 3 domains:` with zero exact-name matches for the approved invoice domain. This is the connected-account inventory result. The Round 13 record and candidate verifier have no authoritative evidence binding that Resend account to this tenant. David routes the approved tenant-to-Resend account binding through the authorized account holder. The holder locates the exact domain in the bound account, creates it there if absent, and returns the same-account `GET /domains/{id}` readback for name, status, sending capability and records. This is the stopping step for real Resend creation, generated values and current domain status. [Candidate binding requirement](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/preparation.ts) · [Resend domain read](https://resend.com/docs/api-reference/domains/get-domain)

## DNS requirements and format verification

| Record                     | Name and full-value source                                                                                                                                                                                                                                      | Owner and open item                                                                                                                                        |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPF TXT                    | Exact Return-Path host and complete TXT value, including the provider include and policy, from the bound account's returned `records`. Where the provider uses CNAMEs, retain its exact host and targets.                                                       | Authorized Resend account holder supplies account-specific names, record types and values.                                                                 |
| DKIM TXT                   | The bound account supplies the selector FQDN and complete public-key TXT content.                                                                                                                                                                               | Authorized Resend account holder supplies the generated record. Platform owner verifies the candidate can validate the returned format before publication. |
| DMARC TXT                  | `_dmarc` at the approved invoice domain. The carried owner-confirmation candidate is `v=DMARC1; p=quarantine; aspf=r; adkim=r`, with `rua=mailto:<owner-confirmed-mailbox>` if reporting is approved. A matching existing stronger policy can satisfy the gate. | Client-side DNS holder confirms policy, alignment and reporting address with David. The final value and reporting decision remain open.                    |
| Required provider MX/CNAME | Exact generated host, target and MX priority. Review all account-specific sending records, including a sibling Return-Path CNAME if returned.                                                                                                                   | Authorized Resend account holder supplies the records. Client-side DNS holder preserves unrelated inbound routing.                                         |

The DNS record inventory therefore carries the Round 13 state forward with no proposed record-value delta. Resend's current documentation shows standard SPF TXT and MX, a bare `p=` DKIM TXT example and account-dependent CNAME layouts. Resend suggests monitor mode for an initial DMARC rollout. The candidate's verifier requires an enforcing `p=quarantine` or `p=reject` policy, and the owner approves a compatible policy before publication. [Resend domain records](https://resend.com/docs/api-reference/domains/get-domain) · [Resend Return-Path](https://resend.com/docs/dashboard/domains/custom-return-path) · [Resend DMARC](https://resend.com/docs/dashboard/domains/dmarc)

The exact candidate verifier was exercised locally with a stub TXT resolver on synthetic records. It accepts exact versioned DKIM with enforcing DMARC and rejects the bare DKIM layout before any DNS call. The owner must test the account-bound record format against the verifier before handing a record set to the DNS holder. If the provider's exact format fails, the platform owner reviews and verifies a compatibility fix on the candidate. The readback of that exact format is still pending. [Candidate verifier](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/dns.ts)

```json
{"case":"versioned DKIM and enforcing DMARC","spf":true,"dkim":true,"dmarc":true,"resolverCalls":3}
{"case":"bare DKIM and enforcing DMARC","error":"Approved authenticated DNS configuration required","resolverCalls":0}
{"case":"versioned DKIM and monitor-only DMARC","error":"Approved authenticated DNS configuration required","resolverCalls":0}
```

## Deliverability procedure

**Executed locally.** A body-only `jq` builder constructed the provider envelope from the approval fields and the controlled non-routable fixture. A separate `jq -e` assertion captured the single destination and checked the From and Reply-To against the ruled inputs. The process exited 0. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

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

**Packaged in launch order.**

1. The platform owner returns the connected tenant profile readback, the bound Resend account holder returns the exact provider record inventory, and the platform owner returns the candidate verifier compatibility result from those exact values. David hands the authenticated record set to the domain DNS holder.
2. The client's DNS holder publishes the approved records, confirms the values and returns a timestamp. The Resend account holder verifies the same bound domain and returns `status=verified` with sending enabled. Once the client DNS holder reports publication, QA runs the commands below for each provisioned host. Each TXT record must match the full approved content when its DNS character strings are concatenated. Each MX answer must match approved priority and target. Each CNAME answer must match its approved target, allowing the DNS display's terminal dot.

   ```sh
   dig +short TXT "${SPF_FQDN:?}"
   dig +short TXT "${DKIM_FQDN:?}"
   dig +short TXT "${DMARC_FQDN:?}"
   dig +short MX "${RETURN_PATH_MX_FQDN:?}"
   dig +short CNAME "${RETURN_PATH_CNAME_FQDN:?}"
   ```

   Run the MX and CNAME checks for the record types and hosts the provider actually returns. For a managed CNAME authentication layout, require the provider's full compatibility and verified-domain evidence before a send.

3. David or authorized QA confirms a real controlled QA inbox for this deployment. The sender operator runs the body-only builder below using the approved connected readback, then submits one controlled, invoice-free probe to `POST /emails` from the bound Resend account. The operator records the provider message ID, sender revision and timestamp. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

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

4. The inbox holder returns inbox placement and quotes the receiver's `Authentication-Results` and the sender headers. Require `spf=pass` for the approved envelope identity and aligned Return-Path, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved From domain. Require the approved From/display and Reply-To and inbox placement. The live invoice remains held until that evidence passes.

Round 14 sender activity consisted of candidate verification, read-only provider inventory, provider documentation review, and local PostgreSQL and message-envelope work. No approval card appeared in R14-5.
