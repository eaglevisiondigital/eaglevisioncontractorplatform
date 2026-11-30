# Round 8 Stage 2 and local matrix evidence

**FAIL, Stage 2 source admission (SG-1).** GitHub advertised the admitted successor `codex/pr424-canonical-ci-fix` at `d3592659004ae787966452d3fc1b2db8c6f34678`. Its sole parent is the current PR #424 head `5699489e3015207f7a167b350776c129ae294198`. GitHub advertised `codex/r7-2` at `bbf0ef00f1ee98611e307c3c9aeff5f3b62cc883`, and comparing the successor with that head returned only the added Round 7 evidence document. GitHub's independent commit endpoint resolved all three objects at those values. Round 8 compared that same executable source with the exact PR parent. [Admitted successor](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Round 7 Stage 2 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/bbf0ef00f1ee98611e307c3c9aeff5f3b62cc883/docs/program/R7_2_STAGE_2_EVIDENCE.md)

## Application group

The Round 7 exact-candidate application logs name four failed assertions and five collection denials. Every named denial reproduced in a focused run on the admitted successor's executable source. The Round 8 focus and the full Round 7 candidate application matrix have separate scopes. [Round 7 candidate logs and matrix](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785/docs/release/R7-4_CANDIDATE_GATE_RECORD.md)

| Round 7 shard | Suite and exact assertion                                                                                                                                             | Round 8 local failure output                                                                                                                                   | Diagnosis and closing action                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1             | `tests/v1-next-native-source.test.ts` · `actual original C17 consumer accepts exact Field successor`                                                                  | `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` · `Complete exact current C17 test/doc bundle required`                                   | In-repo C17 bundle mismatch. SG-1 supplies the approved exact changed test and documentation binding. |
| 5             | `tests/launch-caller-payment-integration.test.ts` · `composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`                               | In-repo ordinary-CI trigger source mismatch. SG-1 supplies the approved exact changed binding.        |
| 7             | `tests/program/cycle22-ci-delta-review.test.ts` · `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | `Expected: "92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb"`, `Received: "08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26"` | In-repo Cycle 22 correction-file mismatch. SG-1 supplies the approved exact history binding.          |
| 8             | `tests/program/cycle17-feature-evidence.test.ts` · `binds all six exact authored packages and independent review`                                                     | `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` · `Complete exact current C17 test/doc bundle required`                                   | Same in-repo C17 bundle mismatch as application shard 1.                                              |

All five collection denials emitted `AssertionError: Exact complete legacy or integrated C17 bundle required` before executing any cases. The retained fixture compares five exact endpoint files against the established legacy and fully integrated shapes. The Stage 2 checkout matches four integrated endpoints and supplies changed bytes for the fifth, `tests/cycle17-integration.test.ts`. The generic suite-level denial and both named C17 assertions resolve to this one mismatch after the runner has the full retained history and correct file modes.

| Round 7 shard | Round 8 locally reproduced collection denial          |
| ------------- | ----------------------------------------------------- |
| 1             | `tests/c17-current-launch-preparation.test.ts`        |
| 5             | `tests/c17-current-checker-proposal.test.ts`          |
| 5             | `tests/c17-current-closeout-consumer.test.ts`         |
| 6             | `tests/c17-launch-integration-proposal.test.ts`       |
| 6             | `tests/cycle33-c17-closeout-source-admission.test.ts` |

These were the direct SHA-256 observations from `git show <sha>:<path> | sha256sum`. The Stage 2 commit replaces each file's active workflow read with the original-workflow helper. The retained checks compare the test sources themselves to reviewed bytes.

| Path                                      | PR #424 SHA-256                                                    | Admitted Stage 2 SHA-256                                           |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

**SG-1 clearing action.** David or the Round 2 record holder supplies the original approved patch or its exact three-binding manifest and diff. R8-5 owns provenance verification and application, and R8-4 owns the successor's rerun against the exact reviewed binding. The observed three denied paths give the cause, while the original approved changes remain unavailable. This branch records evidence and leaves the approval predicates intact. [Round 7 admission record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ede0afce3325902a06f03b3f56fab7ce9545af4e/docs/program/R7_5_PROMOTION_AND_CI_ADMISSION.md#sg-1-and-stage-2-admission)

### Paired runner and verbatim terminal results

Use Node `v24.22.3`, the identical package lock at both heads, Vitest `5.0.5`, and default tracked file modes. The lock install returned `added 259 packages in 8s`. The initial mode and history mismatch produced `Regular finite companion required`, `Exact retained launch fixture required` and `fatal: bad object 72a5228b029a0fc52c06d9635f4e89ca096a76eb`. Restoring Git-index-derived modes on the clean worktrees, using `umask 022`, and fetching the 615 remote heads resolved those setup issues before the results below.

```bash
umask 022
./node_modules/.bin/vitest run --maxWorkers=2 \
  tests/program/cycle17-feature-evidence.test.ts \
  tests/program/cycle22-ci-delta-review.test.ts \
  tests/v1-next-native-source.test.ts \
  tests/launch-caller-payment-integration.test.ts \
  -t 'binds all six exact authored packages and independent review|independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow|actual original C17 consumer accepts exact Field successor|composes exact approved authors and NMI evidence without promotion or optional-source drift'
```

```text
PR #424
 Test Files  4 passed (4)
      Tests  4 passed | 80 skipped (84)
   Duration  3.49s

Stage 2 executable source
 Test Files  4 failed (4)
      Tests  4 failed | 80 skipped (84)
   Duration  2.91s
```

The reporter's 80 skips are the deliberate `-t` deselection. The separate complete `tests/launch-caller-payment-integration.test.ts` run reported `Test Files  1 passed (1)`, `Tests  16 passed (16)`, and `Duration  26.16s` on the PR head. Stage 2 reported `Test Files  1 failed (1)`, `Tests  1 failed | 15 passed (16)`, and `Duration  22.12s`. The sole failure was the ordinary-CI Buffer comparison above.

Running the five named C17 suites together with `vitest run --maxWorkers=2` on Stage 2 returned the following lines.

```text
 Test Files  5 failed (5)
      Tests  no tests
   Duration  1.80s
```

The Round 6 complete Stage 2 application shards reported `13 failed | 1572 passed | 33 skipped (1618)` and `29 failed | 1558 passed | 82 skipped (1669)`. The named case list retains the immediate unchanged 30-second test-budget failures, expired 60-second synthetic handoffs, and unpopulated setup fixtures. Round 7's matched exact-candidate application run reached all eight terminal shards. Shards 2–4 passed, and its 4 assertions and 5 collection denials are the deterministic source failures above. The old Round 6 timeout and fixture results remain historical scope. [Round 6 named native terminal cases](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md#native-application-terminal-records) · [Round 7 terminal candidate matrix](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785/docs/release/R7-4_CANDIDATE_GATE_RECORD.md#local-canonical-candidate-application)

## Browser and PostgreSQL group

**ACCESS-GATED, local pinned browser.** The companion pack records two installed browser paths and exact versions, the lock installation and policy evidence, and the ready-to-run authenticated commands. Local Stage 2 planners selected 201, 189 and 189 cases, with zero declared skips. Native local browser assertions and the browser-bearing PostgreSQL section stop before launch at the same pinned Chromium dependency. The environment holder can restore this local prerequisite by provisioning Chromium and headless shell `156.0.8078.4` or applying the two exact managed egress entries. Round 7's exact candidate passed 582 cases using the pin in the hosted browser group. Its hosted PostgreSQL emitted `Test Files  29 passed (29)` and `Tests  740 passed | 1 skipped (741)`. [Round 8 browser pack](../release/ROUND8_BROWSER_GATE_PACK.md) · [Round 7 hosted candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105)

## Foundation and Coverage group

Round 7's hosted candidate Foundation workflow `46308965105` reported `PREFLIGHT: success`, `APPLICATION: failure`, and `BROWSER: success`. The aggregate exited 1. Its application failures are the nine named items above. The historical PR-head Coverage run `46126994213` reported 22 failures on four-worker application shards 2, 3, 6 and 8. Its aggregate returned `Incomplete or changed native Foundation evidence`. The source-linked historical record lists the 22 case names, their 19 timeouts and 3 downstream unset-fixture assertions. Repeat the hosted canonical and Coverage gates under AG-6 after exact source admission is available. [Candidate aggregate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105/job/141496561722) · [Historical Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) · [Historical named Coverage failure list](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md)

## R7-5 local matrix remainder

The verified R7-5 promotion and admission record states that its two 13-command preflights passed and quotes the separate source-guard recovery. The Round 7 final acceptance document names the candidate's eight local Foundation shards and exact source failures under the candidate scope above. The R8-1 search found no additional local item list in the verified Round 7 branches, relevant GitHub comments, or available task records. The direct task URL returned HTTP 403.

**Record gap, R7-5 local matrix inventory.** The Round 7 task or evidence holder supplies the itemized matrix and terminal logs, including the tested head and commands. R8-4 owns the local rerun of any recovered items. SG-1 separately gates each identified source mismatch. AG-6 gates the hosted counterpart only. [R7-5 landing and preflight record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ede0afce3325902a06f03b3f56fab7ce9545af4e/docs/program/R7_5_PROMOTION_AND_CI_ADMISSION.md) · [Round 7 final acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785/docs/release/R7-6_FINAL_ACCEPTANCE.md)

### Stage 2 local preflight

The identifiable Stage 2 preflight from R7-5 ran using the checked-in workflow commands. These are the local terminal lines for the first ten commands and source check declaration.

```text
requireCheckScript exit 0
format:check exit 0
All matched files use Prettier code style!
lint exit 0
✖ 2 problems (0 errors, 2 warnings)
typecheck exit 0
types:check exit 0
migrations:check exit 0
property:check exit 0
customer:check exit 0
customer:requests:check exit 0
customer:broker:check exit 0
features:check exit 0
Feature evidence: 25 records; 1639 source files inventoried.
Approved design: 5 exact files; 13 source bindings.
```

The recovery command initially reported `Ran 105 tests in 7.158s` and `FAILED (errors=1)` from the synthetic case `test_tls_verification_fixed_hostname_and_no_proxy_or_redirect`. The fail-closed adapter reported `Unapproved TLS environment; no connection attempted` because the test process inherited `SSL_CERT_FILE`. The same mock-based test command ran under Python `3.13.16` and the canonical locked packages with that variable omitted for the test process.

```text
Ran 105 tests in 6.736s

OK
SYNTHETIC DEPENDENCIES VERIFIED: cryptography 48.0.1 / cffi 2.1.1 / pycparser 3.11
```

The final two commands completed with these terminal lines. The recovery rerun brings the local preflight to 13 of 13 commands with exit zero.

```text
build exit 0
✓ built in 1.76s
staging:plan exit 0
"hostedActions": "NONE"
```
