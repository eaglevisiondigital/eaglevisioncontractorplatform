# R14-3 Foundation and application failures

**Foundation verification FAIL.** The corrected candidate's Foundation `verify` step fails because application source checks reject the candidate under SG-1. The original R2-5 archive holder supplies the approved patch and binding manifest, coordinated by David. The protected-source maintainer applies and qualifies the verified correction once. The GitHub Actions holder returns `verify` passing on the resulting exact candidate.

**Retained test and skip gate FAIL.** The two permission tests passed on the exact candidate. Four exact-source assertions remain open under SG-1. The two skips in the separately summarized Round 12 handoff run remain unidentified. DT or the original Round 12 task holder owns that record return.

## Scope and predecessor evidence

- GitHub advertised `refs/heads/codex/r13-2` at `506f27e1f0c594586bbb0587128de11c81d06bf0` and `refs/heads/codex/r13-6` at `9837fbce2677139402f1586740649df8f4783f39`. The locally fetched R13-6 commit's parent is the tested release candidate, `c605271989c3d10c3aa1fac89740e774e37850ee`, tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. [R13-2 case record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/506f27e1f0c594586bbb0587128de11c81d06bf0/docs/program/R13_2_TEST_FAILURES.md) · [R13-6 acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md)
- Direct read-only requests to the Round 12 and 13 Codex task URLs each returned `HTTP 403`. Prior branch records checked for the skip identities and decisions were R13-1, R13-2, R13-6, R12-4 and R12-6. The Round 12 committed records describe the eight native Vitest partitions. The task-summary tally uses the six handoffs, with a 1-failure R12-4 line and a 5-failure/2-skip R12-6 line. The retrievable records contain no test-to-handoff mapping for that separate tally. [Round 12 task](https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e) · [Round 13 task](https://chatgpt.com/codex/tasks/6b0db7b9-5fc0-83ea-9472-44d55d2f200d) · [R12-4](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2f3921959e15a2b1a75dc12107e3591411d901a6/docs/program/R12_4_PROMOTION_AND_WRITER_ACCEPTANCE.md) · [R12-6](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/11262d898598723660264c7d2fc6b7175b1140ad/docs/release/R12_6_FINAL_ACCEPTANCE.md)

## Foundation diagnosis

The Round 13 acceptance record says, “The `verify` job concluded `failure` and logged `PREFLIGHT: success`, `APPLICATION: failure`, and `BROWSER: success`.” The public job page independently identifies the failed step as `Require all Foundation verification jobs to pass` and reports `Process completed with exit code 1.` This job is `142080278097`, run `46480100740`, on the corrected candidate above. Direct access to the public step-log endpoint returned HTTP 404. The three environment values here are quoted from the separately committed acceptance record. [Corrected candidate verify job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142080278097) · [Candidate record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#hosted-pinned-browser-evidence)

The separate PR #582 at `57d826efa6b101d99fb87abb43e4154a060c6bbf` has a successful dedicated C24/C33 scheduling run `44355824561`. Its `Foundation checks` run `44354079468` concluded `cancelled`. Its `verify` annotation says `The job has exceeded the maximum execution time of 45m0s` and `The operation was canceled.` That revision ran a monolithic `npm run check` in the 45-minute job. The specific meaning of DT's `PR #582 PREFLIGHT` reference is unavailable in the retrievable Round 13 records. The exact candidate did have a successful `preflight` job, `142065067943`. [PR #582](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/582) · [Dedicated scheduling run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/44355824561) · [PR #582 verify](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/44354079468/job/134977322117) · [Candidate preflight](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065067943)

The candidate's `.github/workflows/ci.yml` gate executes the following shell command. The local reproduction ran that exact extracted command against the recorded inputs and one control, changing only the `APPLICATION` result. [Exact candidate workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/.github/workflows/ci.yml#L197-L209)

```text
test "$PREFLIGHT" = success && test "$APPLICATION" = success && test "$BROWSER" = success
PREFLIGHT=success APPLICATION=failure BROWSER=success  -> exit 1
PREFLIGHT=success APPLICATION=success BROWSER=success  -> exit 0
```

The exact candidate's thirteen local preflight commands all exited 0. The candidate's workflow check-script binding also returned exit 0 before the commands ran. Local preflight and gate-control results have separate scopes.

```text
All matched files use Prettier code style!
EXIT format:check: 0
2 problems (0 errors, 2 warnings)
EXIT lint: 0
EXIT typecheck: 0
EXIT types:check: 0
EXIT migrations:check: 0
EXIT property:check: 0
EXIT customer:check: 0
EXIT customer:requests:check: 0
EXIT customer:broker:check: 0
EXIT features:check: 0
Ran 105 tests in 4.125s
OK
EXIT test:recovery: 0
588 modules transformed.
built in 1.30s
EXIT build: 0
EXIT staging:plan: 0
```

The verified cause is source under verification. The application validation checks reject three altered protected inputs. The per-path Git history from the exact PR #424 head to the candidate lists `d3592659004ae787966452d3fc1b2db8c6f34678 [skip netlify] Run canonical Foundation checks in bounded shards` as the sole writer of each named input and the associated workflow. Its diff shows changes to those inputs and canonical shard scheduling. The local gate control exits as specified. SG-1 owns the approved composition that retains the workflow correction and reconciles these inputs with their reviewed bindings. [Sole candidate-range writer](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [R13 SG-1 action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md)

| Source input                              | Exact PR #424 SHA-256                                              | Corrected candidate SHA-256                                        |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
| `.github/workflows/ci.yml`                | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |

## Disposition of the six assertions and two skips

| Round 12 native shard and test                                                                                                                                            | Round 13 closing state                                                                        | Fresh Round 14 evidence and disposition                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · `tests/v1-next-native-source.test.ts` · `actual original C17 consumer accepts exact Field successor`                                                                  | DIAGNOSED-AND-OWNED, C17 input differs from reviewed bytes.                                   | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. DIAGNOSED-AND-OWNED under SG-1.                                                              |
| 2 · `tests/property-p1-mailbox.test.ts` · `rejects a readable-by-others or symlinked receipt without following it`                                                        | Environment corrected. `0077` masked intended `0644` to `0600`.                               | `✓ tests/property-p1-mailbox.test.ts (3 tests)`. PASS reverified with a subprocess `umask 022`.                                                                           |
| 5 · `tests/launch-caller-payment-integration.test.ts` · `composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | DIAGNOSED-AND-OWNED, reviewed candidate trigger bytes differ. Moved to native shard 6 in R13. | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. DIAGNOSED-AND-OWNED under SG-1.         |
| 7 · `tests/program/cycle22-ci-delta-review.test.ts` · `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | DIAGNOSED-AND-OWNED, candidate history-test digest differs.                                   | `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality`. DIAGNOSED-AND-OWNED under SG-1. |
| 7 · `tests/property-p1-executor.test.ts` · `journal rejects unsafe directories and corrupt receipts rather than recovering by replay`                                     | Environment corrected. `0077` masked intended `0755` to `0700`.                               | `✓ tests/property-p1-executor.test.ts (15 tests)`. PASS reverified with a subprocess `umask 022`.                                                                         |
| 8 · `tests/program/cycle17-feature-evidence.test.ts` · `binds all six exact authored packages and independent review`                                                     | DIAGNOSED-AND-OWNED, independent inventory refuses altered C17 input.                         | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. DIAGNOSED-AND-OWNED under SG-1.                                                              |
| R12-6 task-summary skip 1                                                                                                                                                 | RECORD GAP, test and reason unestablished.                                                    | RECORD GAP. DT or original Round 12 task holder returns R12-6 raw shard output with the exact name, reason and handoff map.                                               |
| R12-6 task-summary skip 2                                                                                                                                                 | RECORD GAP, test and reason unestablished.                                                    | RECORD GAP. DT or original Round 12 task holder returns R12-6 raw shard output with the exact name, reason and handoff map.                                               |

An unchanged-code, clean-environment run used Node `v24.22.3`, Vitest `5.0.5`, and CPython `3.13.16` with hash-locked recovery packages. `npm ci --cache /workspace/work/r14/npm-cache --ignore-scripts --no-audit --no-fund` exited 0, reporting `added 259 packages in 6s`. The default npm cache failed because its path could not be written. Before rerunning the scope, Git objects were materialized from the full public checkout and 2,432 checkout modes were restored from `0600` to `0644`, with four restored from `0700` to `0755`, matching the Git index. The initial partial-checkout attempt could not load a pinned source blob from the isolated test process. With objects present, the initial checkout modes caused `Exact regular C17 source required`, `Regular finite companion required`, and `Exact retained launch fixture required`. Restoring the indexed modes resolved those setup errors. `git diff --exit-code` returned 0. No assertions or fixtures were modified.

```text
Same two selected permission tests and unchanged assertions, controlled umask
  077, exit 1: Tests 2 failed | 16 skipped (18)
  executor: AssertionError: expected [Function] to throw an error
  mailbox:  AssertionError: promise resolved "{}" instead of rejecting
  022, exit 0: Tests 2 passed | 16 skipped (18)

Permission fixture modules, 022 umask, unchanged source, exit 0
  ✓ tests/property-p1-executor.test.ts (15 tests)
  ✓ tests/property-p1-mailbox.test.ts (3 tests)
  Test Files  2 passed (2)
       Tests  18 passed (18)

Four retained SG-1 assertions plus five related collection files, exit 1
  Test Files  9 failed (9)
       Tests  4 failed | 80 skipped (84)
```

The retained `tests/launch-invoice-payment-source.test.ts` module also passed `Test Files  1 passed (1)` and `Tests  8 passed (8)` on the corrected candidate. Its formerly failing case `binds the combined sources to exact author objects and retains finite payment admission` passed in `2451ms`. This re-verifies the R13 sender-test separation fixing the additional trial-candidate regression. [R13 fix](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0eb4b3f13cd3c3abeabe6e2fbd1071d9e7da482f)

The five suites each denied collection with `AssertionError: Exact complete legacy or integrated C17 bundle required`. They were `tests/c17-current-checker-proposal.test.ts`, `tests/c17-current-closeout-consumer.test.ts`, `tests/c17-current-launch-preparation.test.ts`, `tests/c17-launch-integration-proposal.test.ts`, and `tests/cycle33-c17-closeout-source-admission.test.ts`. The 80 test-selection skips belong to the four-case name filter. The focused total is distinct from the eight-shard and six-handoff totals. The focused recurrence corroborates the source-gate diagnosis and adds no gate closure.

## Counts by scope

| Scope                           | Round 12                                                      | Round 13                                                          | Round 14                                                                                                                                              |
| ------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Six-handoff task summary        | 12,470 passed / 6 failed / 2 skipped                          | Record gap for name and handoff mapping                           | Record gap, authenticated task artifact required.                                                                                                     |
| Native local application matrix | 12,470 passed / 6 failed / 348 skipped / 5 collection denials | 12,473 passed / 4 failed / 348 skipped / 5 collection denials     | R14-6 owns the single joint eight-shard exact-candidate rerun and its terminal count.                                                                 |
| Hosted application matrix       | 12,472 passed / 4 failed / 348 skipped / 5 collection denials | 12,473 passed / 4 failed / 348 skipped / 5 collection denials     | No new hosted application matrix in R14-3. AG-6 at hosted execution.                                                                                  |
| Hosted Foundation verify        | PREFLIGHT success, APPLICATION failure, BROWSER failure       | PREFLIGHT success, APPLICATION failure, BROWSER success           | Exact local shell step reproduced exit 1. Hosted job status still failed on candidate. SG-1 required before a passing candidate run can be evidenced. |
| Hosted browser                  | 580 passed / 2 failed                                         | 582 passed using Chromium `156.0.8078.4`, Playwright build `1248` | Round 13 hosted evidence carried. Known local pinned-browser environment limitation remains.                                                          |

The R12-to-R13 native local delta is three additional passing assertions and two fewer failed assertions. Two assertions passed under the corrected umask, and the standalone sender test added one case. The hosted matrix adds the sender pass. Native skips and collection denials were unchanged in both matrices. [R13-2 matrix and deltas](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/506f27e1f0c594586bbb0587128de11c81d06bf0/docs/program/R13_2_TEST_FAILURES.md#native-application-partition-reconciliation)

No R14-3 approval card was posted. A passing exact-candidate gate requires the SG-1 correction and complete hosted evidence. The skip register requires the original task artifact.

[Full-matrix timeout and isolated control evidence](R14_3_APPLICATION_TIMEOUT_ADDENDUM.md)
