# Round 13 test failure disposition

## Recorded Round 12 scope

The Round 12 committed local application matrix contains **12,470 passed / 6 failed / 348 skipped / 5 collection denials** across eight native Vitest shards. It names all six assertion failures. The Round 13 bundle carries a separate task-summary count of **12,470 passed / 6 failed / 2 skipped**, with one failure attributed to handoff R12-4 and five failures and two skips to R12-6. The committed record does not map the native partitions to that handoff split. The standalone Round 12 task route returned `HTTP 403` in R13-1. The local closing record, the R12-2 focused diagnostics, and the R12-4 promotion record contain no identity or reason attributable to either of the two task-summary skips. The Round 12 hosted artifact inventory covers the separate hosted workflow. DT or the original Round 12 task holder owns the record gap and can clear it by returning the original final reply and its raw handoff-shard reports, including skip identities and reasons. [Round 12 local matrix](../release/R12_6_FINAL_ACCEPTANCE.md#local-application-matrix) · [Round 12 source checks](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#four-source-binding-checks-and-five-collection-denials)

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

The name filter left 80 assertions outside this focused selection. The five collection denials occurred in `c17-current-checker-proposal`, `c17-current-closeout-consumer`, `c17-current-launch-preparation`, `c17-launch-integration-proposal` and `cycle33-c17-closeout-source-admission`. The payment-admission scope returned `1 failed | 52 passed (53)` at exit `1`. The archive recovery remains the clearing action for all four failures. [R13-3 gate evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/tree/codex/r13-3)
