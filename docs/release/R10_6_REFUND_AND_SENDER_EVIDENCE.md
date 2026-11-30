# Round 10 refund and sender evidence

## Tested source and carried record

The local checks used `codex/r9-6` at `9cfcce3d42dc6f5992eab9a2c22026638897ba3f`. Compared with the Round 9 executable candidate, the only delta was `docs/release/R9_6_FINAL_ACCEPTANCE.md`. `git diff --exit-code` returned 0 for the retained SG-3 and SG-4 reconstruction paths against `codex/r6-5-readiness-refunds`. [Round 9 final acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/docs/release/R9_6_FINAL_ACCEPTANCE.md) · [Round 10 establishment](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9f904a59ee0d40fd1c3bc6de3acf9c815b515ebd/docs/program/R10_1_FAILURE_REGISTER.md)

The Round 9 internal invoice witness closed `3/3` with `INTERNAL_TEST_ONLY`, `delivered_to_internal_sink` and `EXTERNAL REQUESTS: 0`. The connected release still consumes AG-2 for the exact preview and David-held operational writer acceptance. [Round 9 invoice witness](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md#round-9-invoice-proof)

## Current refund replay

On Node 24.22.3 with lockfile dependencies, start a disposable PostgreSQL 17 container with `--network none`, empty `listen_addresses` and a local Unix socket on port 55477. Install the repository's three synthetic roles in that fixture. The image digest was `sha256:97fb53376be3e4fb1a8a61421daa69dcc3bf2fa39bda3259f5245f9a455af1a9`; PostgreSQL returned `17.12 (Debian 17.12-1.pgdg13+1)`. The execution environment contained the system executable path and that fixture socket. The worker used no provider environment configuration.

```sh
env -i PATH="$PATH" EV_TEST_PG_SOCKET=/tmp/ev-r10-6-pg-socket3 \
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
  Duration  4.74s (tests 85%, transform 7%, import 7%, worker 1%)
```

The verbose output contained exactly 12 passing `tests/database/nmi-refund-unknown-composition.test.ts` cases. This reproduces Round 9's selected current replay and compatibility counts. The historical Track 03 receiver line remains `63/63 synthetic` and `6/6 PostgreSQL`, as recorded in the retained labeled reconstruction. Fresh GitHub exact `"Track 03"` commit search returned `{"commits":[]}`. The fetched history yields the reconstruction records only. **SG-4** stops at selecting and applying the original Track 03 source and case manifest. The original task record holder supplies the source or patch, exact 63+6 suite selection and run output. **AG-4** stops at the approved genuine hosted sign-in, held by David. **AG-5** stops at confirming the independent eligible payment source, held by the merchant-record owner. [Track 03 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)

## Invoice email configuration

A local disposable tenant harness executed `public.release_command(..., 'configure_email', ...)` through the normal staff authorization and read the resulting `email_profile` through `public.release_workspace(...)`. After configuration, it confirmed the exact approved invoice display name and From address, `status=unverified`, and `verification_reference=null`. Submitting the approved address in the `reply_to` field returned `Unexpected estimate fields`. The workspace returned the same stored profile fields after denial. The current `company_email_profiles` schema and command support display name, From and domain. The server-side preparation path accepts an injected `TenantSenderProfile.replyTo` but has no reviewed persistent input path for it. [Release command/schema](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Communication preparation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/server/communications/preparation.ts)

The offline invoice-message harness used its own `invoice-preview@example.test` capture address and verified the exact approved From display/address and Reply-To. The run emitted `delivery=disabled`, `providerRequest=null` and `externalRequests=0`. Its combined selection included `tests/communications-preparation.test.ts` and `tests/provider-readiness.test.ts`.

```text
Test Files  3 passed (3)
     Tests  52 passed (52)
  Duration  8.80s (tests 88%, transform 6%, import 5%)
```

**Platform sender configuration — FAIL.** The live tenant and authorized provider account and tenant/domain binding are absent from this environment. A reviewed persistent Reply-To path is required by the approved complete sender profile. The platform owner and David own provisioning and stored-profile readback, on the exact approved preview under AG-2 and with separately authorized live verification under AG-3.

**Generated DNS and publication — EXTERNAL STEP.** The connected Resend read-only inventory returned `Found 3 domains:` and zero exact matches for the tenant's approved domain. Resend requires tenant-domain verification. Its published examples show the legacy default SPF include `include:amazonses.com`, a configurable Return-Path and provider-generated DKIM. This tenant's actual provider record set and key are absent. In the documented bare `p=...` DKIM layout, the current verifier's required `v=DKIM1;` prefix would fail. The platform owner verifies compatibility after obtaining the actual record set. David coordinates the account holder's exact export and the domain owner's final DMARC policy and reporting mailbox. The domain holder publishes the reviewed records. The actual inbox authentication and placement checks consume a verified DNS record set, verified provider domain and a real controlled inbox. [Resend domain requirements](https://resend.com/docs/dashboard/domains/introduction) · [Resend domain record examples](https://resend.com/docs/api-reference/domains/get-domain) · [Platform TXT verifier](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/server/communications/dns.ts)

The release package contains the approved sender values, launch checklist, rollback and post-release verification. Round 10 did not execute it. This handoff opened no approval card.

## Selected candidate readiness

The Round 9 closing scope was the 16-file **Selected candidate readiness**, `1 failed | 221 passed (222)`. Its contractor lines follow from the closing record.

| Contractor                                                     | Launch | Payment-gated                                                                                                                                                          | Access-gated                                                                                                                                                                                                                 | Card-pending                                                            | Other                                                                                                                 |
| -------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | FAIL   | Separate EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope.    | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None. Lock-exact browser access remains application-provisioning owned. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions. |
| Cunningham Construction                                        | FAIL   | Independent EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope. | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None. Lock-exact browser access remains application-provisioning owned. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions. |

SG-3's labeled readiness reconstruction was verified on `codex/r6-5-readiness-refunds` and matches the candidate copy. Original `b52efd0` and the exact historical 216/222 browser-inclusive manifest and row mapping remain unavailable. The historical browser-inclusive count and the Round 9 16-file Vitest count have separate scopes. [Readiness sheets reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

The Round 10 test selected the same 16 files using the disposable native PostgreSQL profile described above. Initial checkout modes were `0600` for some tracked `100644` files and exact historic source objects were unavailable in the initial narrow fetch. That setup produced `Reviewed payment fixture required` and `Exact retained launch fixture required` collection denials plus two historical object/path assertions. Refetching the complete available source history recovered the required `96b654e…` commit and exact `44955c2…:docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json` path. Aligning tracked file modes with the Git index and executing with umask `0022` cleared those setup failures and produced this fresh result.

```text
Test Files  1 failed | 15 passed (16)
     Tests  1 failed | 221 passed (222)
  Duration  42.25s (tests 93%, import 6%, transform 1%)
```

```text
FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
```

**DIAGNOSED-AND-OWNED.** The retained comparison expects the reviewed `tests/launch-foundation-trigger.test.ts` content. The candidate reads the changed Stage 2 trigger-input bytes. SG-1 consumes the exact author-approved patch or reviewed three bindings from R10-2 and the original record holder. The exact historical SG-3 216-of-222 browser-inclusive manifest and per-contractor mapping remain with the historical record holder. [Round 9 readiness close](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/docs/release/R9_6_FINAL_ACCEPTANCE.md#candidate-readiness-and-contractor-state) · [SG-3 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)
