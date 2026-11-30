# Round 12 refund, readiness and sender evidence

The selected checks used the runtime of the established Round 11 release line. `git diff` between the [Round 11 tested source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/a4340959a7a171500387ecde07888172b416facd) and its acceptance tip listed only three release evidence Markdown files. The [Round 12 hosted kickoff](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46418052426) used the acceptance tip's tree. The local checks used Node `24.22.3`, the unchanged npm lock (`added 259 packages in 8s`), and a disposable private Unix-socket fixture. Its image digest was `sha256:97fb53376be3e4fb1a8a61421daa69dcc3bf2fa39bda3259f5245f9a455af1a9`. The container reported `PostgreSQL 17.12 (Debian 17.12-1.pgdg13+1)`, `NetworkMode=none` and no published ports. Child workers received only `PATH` and the disposable socket path.

## Selected local refund replay

The Round 11 close recorded `Tests  86 passed (86)` and `Exactly 12 verbose passing lines belonged to tests/database/nmi-refund-unknown-composition.test.ts`. The same six candidate suites and original predicates ran in Round 12. [Round 11 source record](R11_6_REFUND_AND_SENDER_EVIDENCE.md#current-refund-replay)

```sh
env -i PATH="$PATH" EV_TEST_PG_SOCKET="$DISPOSABLE_PG_SOCKET" \
  node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
  tests/payments-refunds.test.ts \
  tests/provider-webhooks.test.ts \
  tests/payments-webhook-ack.test.ts \
  tests/payments-webhook-composition.test.ts \
  tests/database/nmi-refund-unknown-composition.test.ts \
  tests/database/payment-provider-store.test.ts
```

```text
 Test Files  6 passed (6)
      Tests  86 passed (86)
   Duration  4.25s (tests 90%, import 6%, transform 4%, worker 1%)
```

`rg -c '✓ tests/database/nmi-refund-unknown-composition'` returned `12`. The current replay comprises 52 synthetic and 34 native checks. It used synthetic fixtures and a network-disabled database.

**SG-4 stops at selecting the original Track 03 receiver suites.** The Round 11 record carries historical `63/63 synthetic` and `6/6 PostgreSQL` from the labeled reconstruction. Comparing the two reconstruction paths on `codex/r6-5-readiness-refunds` and this candidate with `git diff --exit-code` returned 0. Searching the fetched branch and PR history for `Track 03`, `track03` and `receiver reconstruction` yielded two Round 6 reconstruction commits. `git ls-remote` found no Track 03 or R2-3 branch under the searched names. The original task holder returns the bound source, suite manifest, fixtures and logs. Genuine hosted refund verification stops at signed-in access (AG-4, David) and independent eligible merchant source binding (AG-5, merchant-record owner with David and the processor). [Track 03 reconstruction](R6-5_TRACK_03_RECONSTRUCTION.md)

## Tenant sender readback and Resend domain

On the candidate's disposable database, a synthetic AAL2 owner used `public.release_command(..., 'configure_email', ...)` to configure the approved sender display name, From and domain. `public.release_workspace(...)->'email_profile'` read the stored synthetic tenant row after writing, then read the same row again after the attempted Reply-To write. Both reads agreed. The exact business addresses are in the restricted sender ruling. [Staff command and readback source](../../supabase/migrations/20261016024502_release_1_internal_workflow.sql)

```json
{
  "fixture": "native disposable PostgreSQL",
  "sender_name": "Saul 2 Paul Builders and Gutters",
  "approvedFromMatches": true,
  "approvedDomainMatches": true,
  "status": "unverified",
  "verificationReference": null,
  "replyToWrite": "Unexpected estimate fields",
  "replyToPersisted": false
}
```

The existing command permits `sender_name`, `sender_email` and `domain`. The current release source lacks a reviewed persistent Reply-To input. The account-bound `TenantSenderProfile` accepts all three identity values in the preparation port. A fixture with the exact approved values supplied a synthetic provider read and DNS evidence, then captured the resulting invoice preparation payload at controlled local sink `invoice-preview@example.test`. [Sender preparation source](../../server/communications/preparation.ts)

```json
{
  "capture": "invoice-preview@example.test",
  "approvedFromMatches": true,
  "approvedReplyToMatches": true,
  "approvedDisplayNameMatches": true,
  "delivery": "disabled",
  "providerRequest": null,
  "mockedProviderReads": 1,
  "externalRequests": 0
}
```

The release package's `jq` probe-body builder also ran with a synthetic identity and that same capture address. It emitted `{"captured":"invoice-preview@example.test","replyToMatches":true,"callerSubjectMatches":true}`. Submission remains a separate operator step after verified DNS and a confirmed controlled real inbox. [Probe-body procedure](R12_6_INVOICES_ONLY_RELEASE_PACKAGE.md#sender-prerequisites-and-deliverability)

The verification review compared the shipped verifier with a documented provider bare `p=...` DKIM example. It requires a `v=DKIM1;` prefix and an enforcing DMARC policy, currently `p=quarantine` or `p=reject`. The bare example failed before a resolver was invoked. Compatibility with tenant records remains an exact generated-record review step. [Verifier source](../../server/communications/dns.ts) · [Resend generated records](https://resend.com/docs/api-reference/domains/get-domain)

```json
{
  "bareDkimExample": "Approved authenticated DNS configuration required",
  "mockedDnsReads": 0
}
```

The three disposable witnesses ran together with `tests/communications-preparation.test.ts` and `tests/provider-readiness.test.ts`.

```text
 Test Files  3 passed (3)
      Tests  53 passed (53)
   Duration  3.87s (tests 82%, transform 12%, import 6%, worker 1%)
```

The connected Resend account's inventory returned `Found 3 domains:` and zero matches on the approved invoice domain. It returned no domain ID, per-domain status or generated records for it. The exact app-to-tenant Resend account binding remains unverified. The authorized account holder, coordinated by David, verifies that binding, establishes whether the domain exists in the intended account, adds it there if needed and exports the exact generated records. Public-recursive DNS probes returned `ECONNREFUSED` from the environment. That output establishes a resolver-access failure and leaves authoritative publication unverified.

The platform configuration gate is **FAIL**. The platform owner owns the reviewed persistent Reply-To route and supplies a three-field readback for the authorized preview (AG-2), then the authorized live configuration (AG-3) under the release package. The DNS publication gate is **EXTERNAL STEP** with the client-side domain DNS owner, coordinated by David. The exact reporting mailbox and DMARC policy remain owner fields. The controlled capture remained local. No external probe or invoice was sent. [Verification procedure and release package](R12_6_INVOICES_ONLY_RELEASE_PACKAGE.md)

## Selected candidate readiness

Round 11 closed its exact 16-file scope with `Test Files  1 failed | 15 passed (16)` and `Tests  1 failed | 221 passed (222)`, after a checkout-history correction and private socket replay. Its sole remaining assertion was the approved CI-trigger byte comparison (SG-1). This is a different scope from the historical SG-3 browser-inclusive `216/222`. [Round 11 selected readiness](R11_6_REFUND_AND_SENDER_EVIDENCE.md#selected-candidate-readiness)

Both contractors carry **FAIL** launch readiness from the Round 11 record. Cunningham's disposition is carried as recorded. The SG-3 source sheets and original 216/222 case manifest and attribution belong to their original holder. The retained [labeled SG-3 reconstruction](R6-5_READINESS_SHEETS_RECONSTRUCTION.md) supplies the current 16-file manifest and these closing rows.

| Contractor                                                     | Payment-gated                                                                                                                                                          | Access-gated                                                                                                                                                                                                                 | Card-pending                      | Other                                                                                                                                                                                 |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | Separate EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope.    | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None recorded for the contractor. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions. This round carries the invoice platform identity and DNS gates. |
| Cunningham Construction                                        | Independent EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope. | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None recorded for the contractor. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions.                                                                 |

Round 12 fetched 640 branch refs and 595 pull heads. The initial local execution, before file permission correction, emitted `Tests  2 failed | 180 passed (182)` and two collection denials. Its exact-source guards require working-tree mode `0644`. The checkout's restricted umask wrote those inputs at `0600`, including `tests/fixtures/first-launch-merchants.ts` and the finite payment response files. Restoring 2,431 checkout modes to their Git index modes left `git diff --quiet` at exit 0. The corrected run retained the original 16 paths, test predicates, socket, and one worker.

```text
 Test Files  1 failed | 15 passed (16)
      Tests  1 failed | 221 passed (222)
   Duration  47.58s (tests 93%, import 6%, transform 1%)
```

All 16 files collected. The sole failing case was `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`, with `expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. Its checked input is the approved Stage 2 trigger source. The candidate mismatch consumes the original source binding under SG-1. The previously timing-sensitive backend-termination assertion passed in `78ms` using the private socket. [Round 12 SG-1 closing action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md)

## Local disposable PostgreSQL matrix

Native child-process fixtures require different safe Unix socket names. The first one-socket run reached the maintenance service with `Disposable local service configuration required.` After supplying its `/tmp/propel-maintenance-pg-*` socket shape, the customer child-process cases returned `test operation unavailable` because the customer fixture requires `/tmp/propel-customer-pg-*`. The corrected test selection used two private aliases to the same exact network-disabled PostgreSQL server. Each production-candidate database test file ran under its applicable existing profile. [Maintenance child-process rule](../../tests/helpers/maintenance-command-process.ts) · [Customer child-process rule](../../tests/helpers/customer-request-process.mjs)

```sh
mapfile -t maintenance_and_standard < <(git ls-files 'tests/database/*.test.ts' \
  | rg -v '/customer-(broker|requests)\.test\.ts$')
env -i PATH="$PATH" EV_TEST_PG_SOCKET="$MAINTENANCE_SOCKET" \
  node_modules/.bin/vitest run --maxWorkers 1 --reporter=verbose --no-color \
  "${maintenance_and_standard[@]}"
env -i PATH="$PATH" EV_TEST_PG_SOCKET="$CUSTOMER_SOCKET" \
  node_modules/.bin/vitest run --maxWorkers 1 --reporter=verbose --no-color \
  tests/database/customer-broker.test.ts tests/database/customer-requests.test.ts
```

```text
 Test Files  27 passed (27)
      Tests  650 passed (650)
   Duration  209.27s (tests 96%, import 4%)

 Test Files  2 passed (2)
      Tests  90 passed | 1 skipped (91)
   Duration  37.66s (tests 98%, import 1%)
```

The JSON results matched a disjoint union of all 29 tracked database test files. The combined counts were **740 passed / 0 failed / 1 skipped / 0 collection denials**. The named local skip under AG-1 was `tests/database/customer-requests.test.ts > actual native customer form to persisted staff queue is responsive and accessible across all brands`, which consumes the separately packaged lock-pinned browser. The hosted pinned PostgreSQL job exercised the browser-dependent path and skipped the local socket-only backend-termination case. [Round 12 hosted PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46418052426/job/141845723169)
