# Round 13 test failure disposition

## Recorded Round 12 scope

The Round 12 committed local application matrix contains **12,470 passed / 6 failed / 348 skipped / 5 collection denials** across eight native Vitest shards. It names all six assertion failures. The Round 13 bundle carries a separate task-summary count of **12,470 passed / 6 failed / 2 skipped**, with one failure attributed to handoff R12-4 and five failures and two skips to R12-6. The committed record does not map the native partitions to that handoff split. The standalone Round 12 task route returned `HTTP 403` in R13-1. The local closing record, the R12-2 focused diagnostics, and the R12-4 promotion record contain no identity or reason attributable to either of the two task-summary skips. The Round 12 hosted artifact inventory covers the separate hosted workflow. DT or the original Round 12 task holder owns the record gap and can clear it by returning the original final reply and its raw handoff-shard reports, including skip identities and reasons. [R13-1 establishment](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/720e6887e088c6ea275f19e6b9fcd39fffadbfd8/docs/program/R13_1_PREDECESSOR_AND_INVOICE.md) · [Round 12 local matrix](../release/R12_6_FINAL_ACCEPTANCE.md#local-application-matrix) · [Round 12 source checks](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#four-source-binding-checks-and-five-collection-denials)

## Six recorded assertion failures

| Native shard | Test and quoted failure                                                                                                                                                                                                                                                                                       | Cause and disposition                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1            | `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor`. `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                                                                                               | **DIAGNOSED-AND-OWNED.** The candidate Cycle 17 test input differs from the retained digest. R13-3 owns SG-1 with the R2-5 archive holder coordinated by David. Round 12 focused output.         |
| 2            | `tests/property-p1-mailbox.test.ts > rejects a readable-by-others or symlinked receipt without following it`. `AssertionError: promise resolved "{}" instead of rejecting`                                                                                                                                    | **Environment corrected in R13.** Umask `0077` created the intended `0644` file as `0600`. The unchanged assertion passed with the process-local `0022` correction below. Fresh R13 output.      |
| 5            | `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`. `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`                             | **DIAGNOSED-AND-OWNED.** The candidate launch-trigger file differs from the source author bytes. Same SG-1 owner and clearing action. Round 12 focused output.                                   |
| 7            | `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow`. `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality` | **DIAGNOSED-AND-OWNED.** The candidate git-history test has a different digest from the retained Cycle 22 binding. Same SG-1 owner and clearing action. Round 12 focused output.                 |
| 7            | `tests/property-p1-executor.test.ts > journal rejects unsafe directories and corrupt receipts rather than recovering by replay`. `AssertionError: expected [Function] to throw an error`                                                                                                                      | **Environment corrected in R13.** Umask `0077` created the intended `0755` directory as `0700`. The unchanged assertion passed with the process-local `0022` correction below. Fresh R13 output. |
| 8            | `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review`. `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                                                                                  | **DIAGNOSED-AND-OWNED.** The independent Cycle 17 inventory rejects the candidate input. Same SG-1 owner and clearing action. Round 12 focused output.                                           |

The single SG-1 clearing action is for the original archive holder to supply the approval-bound patch or reviewed complete diff and binding manifest, then for the designated source owner to apply the verified change once and quote the passing retained checks on the resulting release candidate. The five `Exact complete legacy or integrated C17 bundle required` collection denials have separate accounting and consume the same source correction. [Round 12 archive action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#sg-1-archive-intake-and-source-verification)

| Separately carried R12-6 task-summary skip | Recorded test name and reason | Disposition                                                                          |
| ------------------------------------------ | ----------------------------- | ------------------------------------------------------------------------------------ |
| First of two                               | Unestablished                 | **RECORD GAP.** DT or the Round 12 task holder returns the raw handoff-shard report. |
| Second of two                              | Unestablished                 | **RECORD GAP.** DT or the Round 12 task holder returns the raw handoff-shard report. |

## Fresh Round 13 environment evidence

Both mode assertions were run on a disposable checkout at the exact Round 12 kickoff, `aabc8399ba9fecc45699ead746facccbe0f289cd`, with Node `v24.22.3`, npm `11.19.1` and Vitest `5.0.5`. `npm ci --ignore-scripts --no-audit --no-fund` installed the 259 integrity-locked packages. Mode probes from temporary filesystem fixtures produced the following readback.

```text
umask 0077: receipt 600, journal 700
umask 0022: receipt 644, journal 755
```

The exact named assertions were run with this command at `077`, then at `022`.

```sh
(
  umask 022
  env -i PATH="$PATH" node_modules/.bin/vitest run --maxWorkers=1 \
    tests/property-p1-mailbox.test.ts tests/property-p1-executor.test.ts \
    -t 'rejects a readable-by-others or symlinked receipt without following it|journal rejects unsafe directories and corrupt receipts rather than recovering by replay'
)
```

```text
umask 0077, exit 1
Test Files  2 failed (2)
     Tests  2 failed | 16 skipped (18)

umask 0022, exit 0
Test Files  2 passed (2)
     Tests  2 passed | 16 skipped (18)
```

The 16 unselected cases in each focused run were selection-filter skips. The two complete modules then ran with `umask 022` and the same command with no `-t` filter.

```text
✓ tests/property-p1-mailbox.test.ts (3 tests)
✓ tests/property-p1-executor.test.ts (15 tests)
Test Files  2 passed (2)
     Tests  18 passed (18)
```

The scoped command changes only the disposable test subprocess environment. The fixture files and application source have no content changes for this correction.

## Shared SG-1 reproduction

R13-3 reran the four retained assertions with the five related collection files on the admitted runtime source `a4340959a7a171500387ecde07888172b416facd` after materializing the public Git history. Exit `1` and the fresh errors matched the four Round 12 strings in the table.

```text
Test Files  9 failed (9)
     Tests  4 failed | 80 skipped (84)
  Duration  2.91s
```

The name filter left 80 assertions outside this focused selection. The five collection denials occurred in `c17-current-checker-proposal`, `c17-current-closeout-consumer`, `c17-current-launch-preparation`, `c17-launch-integration-proposal` and `cycle33-c17-closeout-source-admission`. The payment-admission scope returned `1 failed | 52 passed (53)` at exit `1`. The archive recovery remains the clearing action for all four failures. [R13-3 gate evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md)

The same focused selection ran again on the corrected integrated candidate and quoted `Test Files  9 failed (9)` and `Tests  4 failed | 80 skipped (84)` in `5.22s`. All four diagnostics and five denials matched the table and collection record above. The final candidate payment-admission check quoted `Test Files  1 failed | 3 passed (4)` and `Tests  1 failed | 52 passed (53)` in `17.76s`. The SG-1 archive and approved postimages remain with their original holder.

Fresh Git blob SHA-256 checks on the PR and integrated Round 13 candidate identify the same three changed inputs that the retained assertions reject. `git diff --exit-code` between the exact Round 12 kickoff and the Round 13 candidate for all six assertion files returned `0` with empty output. [Exact PR head](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/5699489e3015207f7a167b350776c129ae294198)

| Source input                              | Exact PR #424 SHA-256                                              | Round 13 candidate SHA-256                                         |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
| `.github/workflows/ci.yml`                | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |

## Native application partition reconciliation

The integrated local application matrix runs `c605271989c3d10c3aa1fac89740e774e37850ee`, tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. The first candidate's interrupted shard processes produced no terminal matrix scores.

| Round 13 regression                                                                                                                                                                                                                                                | Cause and fix                                                                                                                                                                                                                                                                                                                             | Retest on the corrected candidate                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/launch-invoice-payment-source.test.ts > binds the combined sources to exact author objects and retains finite payment admission`. `AssertionError: expected false to be true // Object.is equality`. First payment run `Tests  2 failed \| 51 passed (53)`. | **DIAGNOSED-AND-FIXED.** The sender proposal changed exact `tests/database/release.test.ts` bytes. R13-5 separated the sender regression into a new file in `0eb4b3f13cd3c3abeabe6e2fbd1071d9e7da482f`. Both the original kickoff and corrected candidate identify the protected test as blob `fa3c1015e9deaab7eb292f6517113d9ce37252c8`. | `✓ tests/launch-invoice-payment-source.test.ts (8 tests) 7177ms`. Final payment suite `Tests  1 failed \| 52 passed (53)` retains the previously recorded trigger failure. |

[R13-5 sender change](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0eb4b3f13cd3c3abeabe6e2fbd1071d9e7da482f)

The Vitest native sequencer planned 471 files from the Round 12 checkout and 472 files from the corrected Round 13 candidate. Shards 1 through 4 retain their exact Round 12 file memberships. The new sender regression joins shard 5. Three existing files moved as a result of partitioning the larger file set.

| File                                               | Round 12 shard | Round 13 shard |
| -------------------------------------------------- | -------------- | -------------- |
| `tests/database/release-sender-reply-to.test.ts`   | New            | 5              |
| `tests/launch-caller-payment-integration.test.ts`  | 5              | 6              |
| `tests/domain.test.ts`                             | 6              | 7              |
| `tests/database/provider-activation-probe.test.ts` | 7              | 8              |

Both plans contain 59 files in each of shards 1 through 7. Shard 8 grows from 58 to 59 files.

The disposable worktree restored 2,432 tracked files to the indexed `0644` mode and four to `0755`. The two lanes used Python `3.13.16` with the hash-locked recovery dependencies, scoped `umask 022`, and two Vitest workers each. Each shard used the original application planner, a native Vitest JSON result, and the Foundation observations reporter.

```sh
node scripts/cycle33-foundation-evidence.mjs plan application "$shard"
npm test -- "--shard=$shard/8" --maxWorkers=2 \
  --reporter=default --reporter=json \
  --reporter=./scripts/cycle33-foundation-reporter.mjs \
  "--outputFile=artifacts/foundation/application-$shard/results.json"
```

| Native shard | Round 12 quoted tests                                 | Round 13 quoted tests                                 | Round 13 exit and collection denials |
| ------------ | ----------------------------------------------------- | ----------------------------------------------------- | ------------------------------------ |
| 1            | `Tests  1 failed \| 1584 passed \| 33 skipped (1618)` | `Tests  1 failed \| 1584 passed \| 33 skipped (1618)` | Exit `1`, one denial                 |
| 2            | `Tests  1 failed \| 1586 passed \| 82 skipped (1669)` | `Tests  1587 passed \| 82 skipped (1669)`             | Exit `0`, zero denials               |
| 3            | `Tests  1407 passed \| 106 skipped (1513)`            | `Tests  1407 passed \| 106 skipped (1513)`            | Exit `0`, zero denials               |
| 4            | `Tests  1647 passed \| 5 skipped (1652)`              | `Tests  1647 passed \| 5 skipped (1652)`              | Exit `0`, zero denials               |
| 5            | `Tests  1 failed \| 1592 passed \| 3 skipped (1596)`  | `Tests  1578 passed \| 3 skipped (1581)`              | Exit `1`, two denials                |
| 6            | `Tests  1466 passed \| 4 skipped (1470)`              | `Tests  1 failed \| 1479 passed \| 4 skipped (1484)`  | Exit `1`, two denials                |
| 7            | `Tests  2 failed \| 1489 passed \| 82 skipped (1573)` | `Tests  1 failed \| 1486 passed \| 82 skipped (1569)` | Exit `1`, zero denials               |
| 8            | `Tests  1 failed \| 1699 passed \| 33 skipped (1733)` | `Tests  1 failed \| 1705 passed \| 33 skipped (1739)` | Exit `1`, zero denials               |

Shard 1 reports the original C17 assertion with `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. Its separately denied suite is `tests/c17-current-launch-preparation.test.ts`. Shard 5 reports no assertion failure after the 16-assertion launch integration suite moves to shard 6 and one new sender assertion passes. The two known C17 denials remain `tests/c17-current-checker-proposal.test.ts` and `tests/c17-current-closeout-consumer.test.ts`. Shard 6 quotes the same launch integration buffer mismatch and the same two collection denials in `tests/c17-launch-integration-proposal.test.ts` and `tests/cycle33-c17-closeout-source-admission.test.ts`. Each run reports exactly its 59 planned files.

The shard 2 native JSON marks `rejects a readable-by-others or symlinked receipt without following it` as `passed`. The shard 7 native JSON marks `journal rejects unsafe directories and corrupt receipts rather than recovering by replay` as `passed`. The sole shard 7 assertion failure is the previously recorded C22 source digest mismatch.

Shard 8 reran `binds all six exact authored packages and independent review` and reproduced `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. It gained six passing provider-activation assertions when that suite moved from shard 7.

The eight native results cover **472 of 472 planned files**, with identical per-shard planned and observed membership and zero duplicates. Their aggregate is **12,473 passed / 4 failed / 348 skipped / 5 collection denials**. Compared with the committed Round 12 local scope, the two environment corrections moved two assertions from failed to passed, and the new sender test added one pass. The assertion count grew from 12,824 to 12,825. Rearranged suites account for the remaining movements between shard rows. The four retained source-binding failures and the five collection denials still require SG-1.

**R13-2 gate FAIL.** Four named cases require the original R2-5 archive holder and David's coordination. The two task-summary skips remain a record gap owned by DT or the original Round 12 task holder. No approval card was posted for this handoff.
