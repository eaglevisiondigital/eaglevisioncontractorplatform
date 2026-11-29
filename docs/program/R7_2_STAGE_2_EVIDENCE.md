# Round 7 Stage 2 evidence

Stage 2 remains red. The exact PR #424 source is
`5699489e3015207f7a167b350776c129ae294198`. Its admitted Stage 2 successor,
`d3592659004ae787966452d3fc1b2db8c6f34678`, has that PR commit as its sole parent.
The source-binding checks are intact. The verified patch or exact three-binding manifest
and diff is still needed at SG-1 before a source admission fix can be applied.

[PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)
[Stage 2 source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

## Round 6 native-application inventory

GitHub's `codex/r6-4-ci-admission` branch and commit
`f1afdad2c419a5950cee42a3f4770c8acb6a4091` resolve and contain both terminal
reports, including the complete case lists and exact timings. These are Foundation
native application partitions.

| Application shard | Round 6 native case output                      | Test and verifier exits |
| ----------------- | ----------------------------------------------- | ----------------------- |
| 1                 | `13 failed \| 1572 passed \| 33 skipped (1618)` | 1 and 1                 |
| 2                 | `29 failed \| 1558 passed \| 82 skipped (1669)` | 1 and 1                 |

The historical hosted Coverage run is separately scoped. It reported 22 application
failures across shards 2, 3, 6 and 8 under four workers. Its aggregate refused the
failed application dependency with `Incomplete or changed native Foundation evidence`.
The Round 6 PostgreSQL report separately counted
`1 failed | 739 passed | 1 skipped (741)`. Its only failing case stopped at missing
Chromium setup. Browser 1–3 and native PostgreSQL browser provisioning are carried
under R7-3. The hosted canonical Foundation and Coverage completion remains AG-6.

[Round 6 exact native-application case list and log excerpts](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md#native-application-terminal-records)
[Historical Coverage run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213)

### Diagnosis by recorded error

Every case in the linked terminal record maps to one row below. The error text classifies
the immediate cause. Timings alone do not attribute a timeout to source code or a
specific runner resource.

| Shard | Recorded error                                                       | Cases | Diagnosis                                                                                                                                                                                                                                                         |
| ----- | -------------------------------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `Test timed out in 30000ms.`                                         | 12    | Unchanged test budget exceeded. The Round 6 Cycle15 focused failure reproduced on both heads. The three Cycle31 focuses varied across both heads without changed source inputs. Individual underlying costs for the remaining timeouts are unestablished.         |
| 1     | `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` | 1     | Deterministic in-repo source-binding mismatch. The application check consumes the exact C17 test/doc endpoint. SG-1 gates admission repair.                                                                                                                       |
| 2     | `Test timed out in 30000ms.`                                         | 22    | Unchanged test budget exceeded. All three Cycle17 add-on cases passed on unchanged isolated rerun in Round 6. One Cycle14 drill-down case failed in isolation on both heads in Round 6. Individual underlying costs for the remaining timeouts are unestablished. |
| 2     | `Terminal handoff; exact read only`                                  | 4     | The Cycle14 fixture starts a 60-second expiry and these cases completed in 66.8–85.9 seconds. The existing guard correctly denied expired custody. All four passed in the unchanged Round 6 isolated rerun.                                                       |
| 2     | `expected undefined to be defined`                                   | 3     | Cycle18 same-brand retained fixture was unset after the corresponding setup timed out. This is test-fixture coupling. Resolving the setup budget remains necessary to determine whether a downstream assertion has an independent failure.                        |

Shard 1 also had a failed file during collection with
`Exact complete legacy or integrated C17 bundle required`. That collection failed
before case execution and is separate from the 13 failed cases in the terminal count.

## Round 7 paired source tests

Both checkouts used Node v24.22.3, Vitest 5.0.5 and the same npm lock contents. The
default npm cache failed to create its directory. Repeating the lock install with a
writable scratch cache completed with `added 259 packages in 16s`.

```sh
./node_modules/.bin/vitest run --maxWorkers=2 tests/program/cycle17-feature-evidence.test.ts tests/program/cycle22-ci-delta-review.test.ts
./node_modules/.bin/vitest run --maxWorkers=2 tests/v1-next-native-source.test.ts -t 'actual original C17 consumer accepts exact Field successor'
```

| Checkout | Two-file focus                                                | Sixth retained check                                           |
| -------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| PR #424  | `Test Files 2 passed (2)`, `Tests 26 passed (26)`             | `Test Files 1 passed (1)`, `Tests 1 passed \| 41 skipped (42)` |
| Stage 2  | `Test Files 2 failed (2)`, `Tests 2 failed \| 24 passed (26)` | `Test Files 1 failed (1)`, `Tests 1 failed \| 41 skipped (42)` |

- Cycle17 feature check `binds all six exact authored packages and independent review`
  and the sixth check `actual original C17 consumer accepts exact Field successor`
  both emitted `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`
  with cause `Complete exact current C17 test/doc bundle required`. The allowed PR
  endpoint has SHA-256 `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a`
  and the successor's test source has SHA-256
  `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129`.
  The successor changed its workflow read to the historical workflow helper. The
  exact author endpoint consumed by the C17 validator has no matching admission for
  those active test bytes. The Round 6 record names five earlier focused protected
  checks and identifies this application assertion as an additional failing
  consumer. The additional collection denial is counted separately.
- Cycle22 check `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow`
  checks the active correction files before the historical workflow digest. The
  edited `tests/program/test-git-history.test.ts` changed from SHA-256
  `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb`
  to `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26`, which
  fails the reviewed-byte equality check even though the historical workflow source
  is still present.

David can clear SG-1 by supplying the original verified patch bytes or the exact
Round 2 three-binding manifest and diff through the project evidence channel.
The exact Cycle17 test/doc binding and Cycle22 reviewed correction-file binding
must both be demonstrably consistent with that supplied record. The current
successor and admission gate remain unchanged in this evidence-only handoff.

## Round 7 isolated timing evidence

These unchanged Stage 2 cases ran with one worker and their original budgets. The table
quotes wall-clock duration and terminal counts. All five cases passed in isolation
here, including the two that previously timed out on both source heads. These are
focused diagnostics rather than full application partition reruns.

| Check selection                                                                    | Output                                | Duration |
| ---------------------------------------------------------------------------------- | ------------------------------------- | -------- |
| Cycle14 financial source drill-down preserves exact invoice/event/posting identity | `Tests 1 passed \| 46 skipped (47)`   | 15.85s   |
| Cycle15 brand 2 binds actual immutable event/posting content                       | `Tests 1 passed \| 25 skipped (26)`   | 13.21s   |
| Cycle17 add-on brand 2 trade plus explicit offline and voice lifecycle cases       | `Tests 3 passed \| 105 skipped (108)` | 35.48s   |

No functional fix was made from these timing samples. The existing source-binding
failure reproduced deterministically and is pending SG-1. The remaining historical
partition timeouts and downstream fixture failures require terminal candidate
partition evidence to close.
