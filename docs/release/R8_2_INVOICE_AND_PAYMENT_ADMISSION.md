# R8-2 invoice candidate and payment admission

## Verified predecessor and receipt

GitHub advertised `refs/heads/codex/r7-4` at `0ec2415d8733c7a8fa4d2111db154e65f19c6eae` and `refs/heads/codex/r7-6` at `0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785`. Independent GitHub commit lookups returned the matching objects. The candidate descends from the admitted Stage 2 successor and includes the Issue #388 promotion reconstruction. [Candidate source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0ec2415d8733c7a8fa4d2111db154e65f19c6eae) · [Round 7 candidate record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785/docs/release/R7-4_CANDIDATE_GATE_RECORD.md)

> The recovered UI invokes the existing release invoice create command, sends through the candidate's internal recipient inbox and reads the outcome back from IndexedDB on reload.

The candidate's `Create test invoice` button invokes the release preview command for its synthetic invoice. Its `Send test invoice` button invokes `InvoiceRehearsalInbox.send`, which validates the synthetic recipient and commits the message and outcome together. The delivery-status panel reads `InvoiceRehearsalInbox.track` from the `recipient-inbox` object store in `propel-invoice-rehearsal`, keyed by organization, customer, and invoice. Round 7's persisted receipt was this candidate's own delivery-status row in its separate internal test entry. [Candidate create/send entry](../../src/components/release/InvoiceRehearsal.tsx) · [Candidate delivery persistence](../../src/domain/release/invoice-rehearsal.ts)

## Round 8 invoice create, send, and persisted read-back

**PASS in INTERNAL_TEST_ONLY.** Playwright ran the existing invoice witness for desktop, tablet, and mobile against loopback Vite at `127.0.0.1:4206`, with one worker and system Chromium `156.0.8078.79`. The witness invokes the candidate buttons, reloads the page, opens IndexedDB directly, and reads the same keyed delivery row that backs the candidate UI. The evidence change prints the actual fields returned by that independent read. All three projects found zero payment/card/deposit links and buttons and recorded zero external requests. [Browser witness](../../tests/browser/invoice-rehearsal.spec.ts)

```text
CREATE: TEST-INV-000001 (INTERNAL_TEST_ONLY)
SEND: synthetic recipient customer@example.test (internal inbox)
TRACK: {"invoiceNumber":"TEST-INV-000001","recipient":"customer@example.test","subject":"Invoice TEST-INV-000001","totalLine":"Total: $8,185.60","outcome":"delivered_to_internal_sink","mode":"INTERNAL_TEST_ONLY","sentAt":"2026-11-30T02:15:07.149Z"}
EXTERNAL REQUESTS: 0
```

The quoted record is the desktop read-back. Tablet and mobile returned the same fields with their own timestamps. The runner reported `3 passed (11.2s)`. This is local test-mode proof using system Chromium. Canonical pinned browser evidence is carried by R8-4.

**ACCESS-GATED under AG-2.** Hosted connected delivery stops at the exact candidate's provisioned preview URL and genuine delivery-status read-back. The authorized hosting holder supplies the candidate preview. The commercial writer remains `INTERNAL_TEST_ONLY`. R8-5 owns the source-promotion disposition and the separately required exact source/target-bound operational writer decision, installed permissions, Auth/MFA, custody, receipt, and recovery acceptance. [Invoice authority boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [Round 7 writer disposition](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ede0afce3325902a06f03b3f56fab7ce9545af4e/docs/program/R7_5_PROMOTION_AND_CI_ADMISSION.md)

## Payment admission and candidate readiness

The Round 7 full candidate matrix reported four failed assertions. The payment-admission case is the only one in the payment caller integration suite. App shard 5 recorded `composes exact approved authors and NMI evidence without promotion or optional-source drift` in `tests/launch-caller-payment-integration.test.ts`. [Round 7 candidate App 5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105/job/141490732249)

Round 8 restored physical modes to the checked-in Git modes before testing. An initial four-file run returned `2 failed | 51 passed (53)` because a local checkout lacked the original commercial invoice draft source object in addition to the reproduced caller assertion. Retrieving the exact original commits referenced in the checked-in composition record resolved the checkout failure. The final four-file scope comprised `tests/launch-caller-payment-integration.test.ts`, `tests/launch-invoice-payment-source.test.ts`, `tests/payment-ack-source-admission.test.ts`, and `tests/invoice-caller-migration-source.test.ts`.

```text
FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]

Test Files  1 failed | 3 passed (4)
     Tests  1 failed | 52 passed (53)
  Duration  9.52s (tests 96%, import 3%, transform 1%)
```

The 16-suite readiness selection from the labeled SG-3 reconstruction ran against a disposable PostgreSQL 17.12 Unix socket. Its single failure is the same caller integration assertion. [Reconstructed readiness selection](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

```text
Test Files  1 failed | 15 passed (16)
     Tests  1 failed | 221 passed (222)
  Duration  34.89s (tests 93%, import 4%, transform 2%)
```

R8-4 independently ran only the 16-case caller integration suite on the base PR and the admitted Stage 2 successor with its Round 7 evidence document. The exact PR passed `Tests  16 passed (16)`. The successor returned `Tests  1 failed | 15 passed (16)` with the same byte assertion. The caller test source is unchanged between those checkouts. [Base PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Stage 2 successor](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

## Failure dispositions

All three candidate denials are deterministic in-repository source-binding failures introduced by Stage 2. The 26-case two-file source-integrity comparison is separate from the payment and readiness selections.

| Named failure                                                                                                                                             | Cause and evidence                                                                                                                                                                                                                                                                                                                                                                                                                                     | Closing action and owner                                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Payment admission and readiness. `composes exact approved authors and NMI evidence without promotion or optional-source drift`                            | `tests/launch-foundation-trigger.test.ts` now imports `originalFoundationWorkflow` and reads it in two checks. The caller integration verifier compares its current bytes to the reviewed ordinary-CI artifact at line 143. Exact PR #424 bytes and the original yield SHA-256 `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f`. Stage 2 and the candidate yield `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b`. | **FAIL, SG-1.** R8-4 owns the shared trigger-binding diagnosis. R8-5 needs the approved patch or original exact source-binding manifest and diff from its holder before admission repair. R8-2 reruns both selections against the resulting candidate. |
| Cycle 17 feature evidence. `binds all six exact authored packages and independent review`                                                                 | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. The admission cause is `Complete exact current C17 test/doc bundle required`. Stage 2's historical workflow reader alters the exact retained C17 test bytes.                                                                                                                                                                                                              | **FAIL, SG-1.** R8-4 owns the Cycle 17 consistency line. R8-5 owns approved binding admission.                                                                                                                                                         |
| Cycle 22 independent CI delta review. `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | `tests/program/test-git-history.test.ts` changed under the Stage 2 historical workflow reader. Exact expected SHA-256 `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb`, received `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26`.                                                                                                                                                                                 | **FAIL, SG-1.** R8-4 owns the shared binding diagnosis. R8-5 owns approved binding admission.                                                                                                                                                          |

```text
Test Files  2 failed (2)
     Tests  2 failed | 24 passed (26)
  Duration  3.31s (transform 56%, tests 30%, import 15%)
```

The 26-case focus ran `tests/program/cycle17-feature-evidence.test.ts` and `tests/program/cycle22-ci-delta-review.test.ts`. Historical inputs are preserved. Closure requires the approved change under SG-1 and a passing rerun on the resulting candidate. The current invoice proof and the red readiness gate each apply to the same application source.
