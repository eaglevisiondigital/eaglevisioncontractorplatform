# Round 10 SG-1 and payment admission

**SG-1 OPEN, DIAGNOSED-AND-OWNED.** The evidence confirms three exact source changes at the admitted Stage 2 successor. Reconstruction stops at the required line-by-line equivalence comparison. David or the original R2-5 record holder needs to supply the approved patch `a48c6b81` or its exact path-to-digest manifest and complete diff. Source application and an after-fix admission run remain pending.

**Candidate payment admission FAIL, NO PROGRESS.** The Round 10 four-file selection returned `Tests  1 failed | 52 passed (53)` at the Round 9 release candidate source. The separate exact PR #424 comparator returned `Tests  53 passed (53)`. The failure and its source-owner disposition are below.

## Retrieval

- The GitHub commit API returned `HTTP 422` with `No commit found for SHA: a48c6b81`. `git fetch origin a48c6b81` exited 128 with `fatal: couldn't find remote ref a48c6b81`. After fetching every advertised branch and PR head, `git rev-parse --verify 'a48c6b81^{commit}'` also exited 128 with `fatal: Needed a single revision`.
- The repository advertised 627 branch refs, 595 PR head refs and zero tags during retrieval. `git rev-list --all --count` returned `1131` unique commits after fetching these refs. The branch inventory exposed the exact Stage 2 branch `codex/pr424-canonical-ci-fix`, the rehearsal branch `ci/pr424-rehearsal-ubuntu24`, and the available Round 6–9 branches. No separately named Round 2–5 handoff heads were advertised. The rehearsal source resolves at `4b5fa2bad7a5c276630537208cf4052f9d8e20f6`. [Stage 2 branch](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/tree/codex/pr424-canonical-ci-fix) · [Rehearsal branch](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/tree/ci/pr424-rehearsal-ubuntu24)
- `git log --all -G 'a48c6b81' --name-only -- .` located nine unique evidence documents across R6-4, R7-5, R8-1, R8-5, R8-6, R9-1, R9-3, R9-5 and R9-6. The R9-5 outcome was “The Round 6 and Round 8 records carry no retrievable patch reconstruction.” The R9-3 record states that “The observed expected and actual input hashes establish the mismatch but leave the approved resulting source mapping and diff unidentified.” No source artifact bearing this identifier was found in the reachable Git history. [R6-4](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md) · [R9-3](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/36c20b53fad4091aa42397f5353db1836e63f61c/docs/release/R9-3_FOUNDATION_SHARDS.md) · [R9-5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md)
- GitHub searches for `a48c6b81` across this repository's issues and commit search returned zero results. The PR #424 discussion returned zero entries. Issue #388 returned two comments, neither identifying the patch. The original R2-5 task artifact was absent from the supplied files. [Issue #388 conversation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388) · [PR #424 conversation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

## Reconstruction comparison

The tested release-line source was `codex/r9-6` at `9cfcce3d42dc6f5992eab9a2c22026638897ba3f`. Its parent is the Round 9 tested `codex/r8-6` candidate, and the closing commit adds only the Round 9 evidence file. The GitHub-resolved Stage 2 source `d3592659004ae787966452d3fc1b2db8c6f34678` is a child of exact PR #424 head `5699489e3015207f7a167b350776c129ae294198`. The following fresh SHA-256 comparisons cover the exact current mismatch inputs. The candidate and Stage 2 have identical bytes at all four paths. [Round 9 candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/9cfcce3d42dc6f5992eab9a2c22026638897ba3f) · [Stage 2 source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

| Path                                      | Exact PR #424 SHA-256                                              | Stage 2 and release candidate SHA-256                              |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
| `.github/workflows/ci.yml`                | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |

| Verified R2-5 basis                                   | Round 10 comparison                                                                                                                                                                                                       | Equivalence disposition                                                                                                                                            |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Python recovery `105/105`                             | The unmodified red candidate used the hash-locked recovery dependencies and returned `Ran 105 tests in 5.319s` and `OK`.                                                                                                  | The total already passes before any approved source fix.                                                                                                           |
| TypeScript rehearsal `9/9`                            | The unmodified red candidate ran `tests/property-p1-backup.test.ts` and `tests/property-p1-mailbox.test.ts` and returned `Test Files  2 passed (2)` and `Tests  9 passed (9)`.                                            | This total also passes before any approved source fix.                                                                                                             |
| Three source bindings for five retained-source checks | The three measured active paths above were first changed by Stage 2 to read `originalFoundationWorkflow()` in place of the live workflow. The logs below tie these inputs to four assertions and five collection denials. | The original R2-5 target bytes, approved binding manifest, which exact cases comprised the historical five-check selection, and complete delta remain unavailable. |

An isolated, detached counterexample kept Stage 2's `.github/workflows/ci.yml` and restored only the three PR #424 test files to their retained hashes. It then ran the four existing assertions that read the Foundation workflow. Output was `Test Files  3 failed (3)`, `Tests  4 failed | 98 skipped (102)`, and `Duration  7.38s`. The Cycle 17 and git-history assertions both emitted `AssertionError: expected 'e00bae6f47721393d56e3073b47644849ba2f…' to be 'df337433bfde1768ccbe396326793559f2111…' // Object.is equality`. The two trigger assertions, `collects the launch successor through the existing supplement with every job byte unchanged` and `collects the exact invoice checker launch base with all path and job bytes unchanged`, both emitted `AssertionError: expected 'name: Foundation checks\non:\n  push:…' to be 'name: Foundation checks\non:\n  push:…' // Object.is equality`. This verifies that retaining the three admitted test-file bytes without a corresponding, authorized workflow compatibility change creates four independent live-workflow denials.

Together these facts establish incompatible source requirements for a three-file rollback and leave the approved repair underdetermined by the available record. No reconstruction is submitted or applied, and no test expectation or reviewed digest is changed. R10-2 owns the source repair and candidate admission reverification once David or the original R2-5 record holder provides the exact patch or manifest and diff. R10-4 owns the dependent promotion record.

## Candidate source-binding checks

The Round 10 nine-file focus at exact `codex/r9-6` returned the following. Node was `24.22.3`, Vitest was `5.0.5`, and Git-index file modes were restored before running with two workers and `umask 0022`.

```text
 Test Files  9 failed (9)
      Tests  4 failed | 80 passed (84)
   Duration  39.92s (tests 96%, transform 2%, import 1%)
```

Each row is **DIAGNOSED-AND-OWNED, SG-1**. No fix SHA or passing after-fix run exists because equivalence is blocked before application.

| Foundation shard and check                                                                                                                                             | Named cause                                                                                                                                                                                      | Round 10 focused output                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1. `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor`                                                                  | Retained Cycle 17 consumer compares the expected integrated `tests/cycle17-integration.test.ts` bytes with the Stage 2 substitute above.                                                         | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              |
| 5. `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | The verifier requires byte equality for `tests/launch-foundation-trigger.test.ts` with reviewed ordinary-CI author `5108f01369fc9d81e7cba3e8cb9100070e654aa6`. The Stage 2 trigger file differs. | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`         |
| 7. `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | The independent historical review binds the working `tests/program/test-git-history.test.ts` to the recorded original SHA-256. Stage 2's source has the different `08cc…` digest.                | `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality` |
| 8. `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review`                                                     | Independent Cycle 17 inventory rejects the same changed `tests/cycle17-integration.test.ts` input.                                                                                               | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              |

Five suites separately denied collection with `AssertionError: Exact complete legacy or integrated C17 bundle required`. They were `tests/c17-current-launch-preparation.test.ts`, `tests/c17-current-checker-proposal.test.ts`, `tests/c17-current-closeout-consumer.test.ts`, `tests/c17-launch-integration-proposal.test.ts`, and `tests/cycle33-c17-closeout-source-admission.test.ts`. The retained Cycle 17 bundle comparison consumes the same changed input. [Previous hosted source-binding jobs](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462)

## Payment admission

Both checkouts ran the same four files under the same lockfile.

```sh
npm test -- --maxWorkers=2 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

Exact release candidate at `9cfcce3d42dc6f5992eab9a2c22026638897ba3f`, exit 1:

```text
 FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
 ❯ verify tests/launch-caller-payment-integration.test.ts:143:31
 Test Files  1 failed | 3 passed (4)
      Tests  1 failed | 52 passed (53)
   Duration  6.94s (tests 95%, import 3%, transform 2%)
```

Exact PR #424 comparator at `5699489e3015207f7a167b350776c129ae294198`, exit 0:

```text
 Test Files  4 passed (4)
      Tests  53 passed (53)
   Duration  6.96s (tests 96%, import 3%, transform 1%)
```

Both checkouts have verifier Git blob `6ae6472991a28f7aa993504bef06b23767ceaa01`. Line 143 compares the active trigger-file bytes with the reviewed ordinary-CI author. The separately quoted comparison, changed trigger bytes and unchanged verifier tie the candidate's single denial to SG-1. The candidate remains at **52/53**. The 53/53 comparator independently verifies the pinned PR scope. [Round 9 paired comparison](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md)
