# R6-5 readiness sheets RECONSTRUCTION

These sheets reconstruct the readiness findings from the Round 6 bundle and use the repository to identify the current acceptance rows. They are scoped to the invoice-only release. The original R2-1 sheets and the R5-1 execution record are unavailable. `git fetch --no-tags origin b52efd0` returned `fatal: couldn't find remote ref b52efd0`. A ref search found no matching branch or PR head. The repo and available records did not establish a Round 5 branch, commit, or test manifest for R5-1.

| Verified statement in the bundle                       | Reconstruction                                                                                                                                                                         |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Both contractors fail launch readiness                 | Saul 2 Paul Builders LLC and Cunningham Construction each remain **FAIL** for launch. Current gaps are itemized below.                                                                 |
| Payment-gated items were listed in the original sheets | Payment rows below come from the repository's first-contractor and sandbox acceptance documents and the merchant state in the bundle. The original row list is unavailable under SG-3. |
| Local readiness suites pass on disposable PostgreSQL   | Run selected current repository suites against a separate PostgreSQL 17 instance and record their checks and counts independently.                                                     |
| R5-1 216/222 PASS; six browser checks did not execute  | Preserve the precise historical count and execution state. Its manifest and per-contractor attribution were unavailable under SG-3.                                                    |

Readiness row authorities are [first-contractor launch acceptance](../FIRST_CONTRACTOR_LAUNCH_ACCEPTANCE.md) and [sandbox activation readiness](../SANDBOX_ACTIVATION_READINESS.md). The coordination branch's `f637e5a7a16806eb56af4d84080fdcf47565cb8f` establishes Saul's canonical DBA as **Saul 2 Paul Builders and Gutters** and registered legal entity as **Saul 2 Paul Builders LLC**. The name decision is resolved.

## Per-contractor sheet

| Required item                                                       | Saul 2 Paul Builders LLC                                                                                     | Cunningham Construction                                                                                      | Classification and clearing action                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tenant and merchant onboarding                                      | Active NMI gateway reported in the bundle; EPX processor confirmation pending                                | Active NMI gateway reported in the bundle; separate EPX processor confirmation pending                       | PAYMENT-GATED, AG-5 for the payment-source binding. Merchant-record holder confirms each tenant's exact separate processing source, approved capabilities, credentials under private custody, and settlement destination.                                                                                                           |
| Staff/customer Auth, MFA, revocation and tenant access              | Genuine connected acceptance pending                                                                         | Genuine connected acceptance pending                                                                         | ACCESS-GATED, AG-1 for connected runtime and dedicated test identity, AG-2 for candidate preview. Provision the connected app and test each contractor's current AAL2, revocation and tenant boundaries on its own fixture. The local synthetic Vite surface at exact PR #424 served HTTP 200 in the round's independent app check. |
| Invoice issuance, save/reopen, receipt and customer delivery/status | Synthetic draft create/revise/reopen verified; operational writer and assembled send/track candidate pending | Synthetic draft create/revise/reopen verified; operational writer and assembled send/track candidate pending | LOCAL candidate acceptance follows R6-2/R6-3. ACCESS-GATED, AG-2 for hosted verification of that candidate after it exists.                                                                                                                                                                                                         |
| Card entry/capture and financial custody                            | Payment path remains outside Release 1.0; no accepted provider binding                                       | Payment path remains outside Release 1.0; no accepted provider binding                                       | PAYMENT-GATED for any later scoped release. Separate merchant binding and operator/custody acceptance followed by authorized sandbox-only proofs.                                                                                                                                                                                   |
| Webhook, exact UNKNOWN and provider-backed receipt                  | Synthetic receiver checks pass; genuine provider evidence pending                                            | Synthetic receiver checks pass; genuine provider evidence pending                                            | PAYMENT-GATED, AG-5 at genuine provider/source binding. Each merchant supplies its own approved event and receipt evidence without replaying UNKNOWN.                                                                                                                                                                               |
| Reconciliation, settled refund and exceptions                       | Synthetic/native tests pass; genuine hosted refund verification pending                                      | Synthetic/native tests pass; genuine hosted refund verification pending                                      | PAYMENT-GATED, AG-5 at settled-source confirmation; ACCESS-GATED, AG-4 at hosted verification. Confirm each separate source and run the dedicated approved hosted proof.                                                                                                                                                            |
| Recovery and release                                                | Exact operational custody decisions and gated release evidence pending                                       | Exact operational custody decisions and gated release evidence pending                                       | ACCESS-GATED, AG-2 and AG-6 at candidate preview and hosted canonical CI. Custody is separately waiting on D1, D2 and D3 under R6-6. Production approval remains David's.                                                                                                                                                           |

The fixtures used by local suites represent fictional tenant roles 0 and 1. Passing those fixtures provides evidence for both scenario positions. Neither fixture identifies or signs into a contractor's real account.

## Round 6 native and application readiness evidence

Executed at PR #424 head `5699489e3015207f7a167b350776c129ae294198` using Node 24.22.3 and a disposable PostgreSQL 17.12. Initial failures were checkout-related. The historical source object `96b654ee16c229653cb1c046c579af77573b045a` was fetched directly from GitHub, which restored its dependent source lineage. Four source checks then identified worktree permissions of 0600 where the repository expected 0644. Restoring 2,404 files with Git mode 100644 to physical mode 0644 in the disposable worktree cleared those failures. No source, fixture content, or test predicate was changed.

```text
 Test Files  16 passed (16)
      Tests  222 passed (222)
   Duration  62.91s (tests 94%, import 5%, transform 1%)
```

Reproduce with `EV_TEST_PG_SOCKET=/tmp/r65pgsock node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color` followed by the following 16 paths. The socket fixture setup is documented in the [Track 03 reconstruction](R6-5_TRACK_03_RECONSTRUCTION.md).

| Executed suite                                                       | PASS |
| -------------------------------------------------------------------- | ---: |
| `tests/command-authority.test.ts`                                    |   21 |
| `tests/commercial-invoice-client-reconciliation.test.ts`             |    3 |
| `tests/commercial-invoice-client.test.ts`                            |   19 |
| `tests/customer-closed-auth.test.ts`                                 |    5 |
| `tests/database/commercial-invoice-caller-proposal.test.ts`          |   10 |
| `tests/database/commercial-invoice-draft-auth-compatibility.test.ts` |    9 |
| `tests/database/commercial-invoice-draft-final-deadline.test.ts`     |    5 |
| `tests/database/commercial-invoice-drafts.test.ts`                   |   31 |
| `tests/database/provider-activation-probe.test.ts`                   |    6 |
| `tests/invoice-caller-admission-proposal.test.ts`                    |   24 |
| `tests/invoice-promotion-context.test.ts`                            |    9 |
| `tests/launch-caller-payment-integration.test.ts`                    |   16 |
| `tests/launch-invoice-payment-source.test.ts`                        |    8 |
| `tests/payment-ack-source-admission.test.ts`                         |   16 |
| `tests/provider-activation-plan.test.ts`                             |   14 |
| `tests/provider-readiness.test.ts`                                   |   26 |

The selected non-browser suites total 222. The historical 216/222 Round 5 gate includes six browser cases and its exact selection is unavailable. These are distinct counts. The native draft suite produced separate fixture evidence for both positions:

```text
✓ tests/database/commercial-invoice-drafts.test.ts > tenant 0 creates, revises and reopens source-bound draft with immutable command receipts
✓ tests/database/commercial-invoice-drafts.test.ts > tenant 1 creates, revises and reopens source-bound draft with immutable command receipts
✓ tests/database/commercial-invoice-drafts.test.ts > fictional tenant 0 draft receipt cannot authorize a sandbox payment
✓ tests/database/commercial-invoice-drafts.test.ts > fictional tenant 1 draft receipt cannot authorize a sandbox payment
```

## Browser remainder

The current repo enumerates the following six release scenarios. Playwright listing was executed, with output `Total: 6 tests in 1 file`. Round 5's six historical identifiers cannot be established from the count alone. This is the current repository test selection, with two scenarios across three projects.

| Scenario in `tests/browser/release.spec.ts`                                    | Project | Status                       |
| ------------------------------------------------------------------------------ | ------- | ---------------------------- |
| Internal approval, signature, invoicing, deposit and refund                    | desktop | PINNED BROWSER SETUP PENDING |
| Internal approval, signature, invoicing, deposit and refund                    | tablet  | PINNED BROWSER SETUP PENDING |
| Internal approval, signature, invoicing, deposit and refund                    | mobile  | PINNED BROWSER SETUP PENDING |
| Internal workflow accessibility and ordinary-workspace live feature visibility | desktop | PINNED BROWSER SETUP PENDING |
| Internal workflow accessibility and ordinary-workspace live feature visibility | tablet  | PINNED BROWSER SETUP PENDING |
| Internal workflow accessibility and ordinary-workspace live feature visibility | mobile  | PINNED BROWSER SETUP PENDING |

R6-1 owns the network action for the pinned Chromium and headless shell downloads through `cdn.playwright.dev` and `storage.googleapis.com`, with package-manager domains preserved. The installed Chromium build differed from the lock. The scope was granted during the round and the download hosts continued to return proxy HTTP 403. These cases have no test result. R6-1's gate pack gives the clearing action and the runnable commands.

## Remaining readiness items by contractor

- **Saul 2 Paul Builders LLC**. Payment-gated: per-merchant EPX and payment-source binding, settlement and refund/report acceptance for a later payment-authorized release. Access-gated: connected Auth/MFA (AG-1), candidate preview and hosted delivery/receipt acceptance (AG-2), genuine hosted refund verification (AG-4), canonical hosted CI (AG-6). Tooling: pinned browser unavailable after access grant; six currently enumerated release browser cases remain unexecuted. Other: R6-2/R6-3 local integration and writer evidence, exact historic row attribution under SG-3, and custody and ship decisions.
- **Cunningham Construction**. Payment-gated: independent EPX and payment-source binding, settlement and refund/report acceptance for a later payment-authorized release. Access-gated: connected Auth/MFA (AG-1), candidate preview and hosted delivery/receipt acceptance (AG-2), genuine hosted refund verification (AG-4), canonical hosted CI (AG-6). Tooling: pinned browser unavailable after access grant; six currently enumerated release browser cases remain unexecuted. Other: R6-2/R6-3 local integration and writer evidence, exact historic row attribution under SG-3, and custody and ship decisions.
- **SG-3** remains open at matching the reconstruction to the authoritative 222-row check manifest and per-contractor Round 5 outputs. Supply the R2-1 sheet and R5-1 exact command or result record to reconcile the totals and browser IDs.
