# Round 9 Stage 2 and local matrix evidence

Stage 2 source admission remains **FAIL**. PR #424 at
`5699489e3015207f7a167b350776c129ae294198` passes the four focused retained-source
assertions. The admitted Stage 2 source at
`d3592659004ae787966452d3fc1b2db8c6f34678`, its sole child, fails all four and
denies five files at collection. The R9-4 branch carries these unchanged
executable bytes under the evidence-only R8-4 parent. R9-5 owns the exact
approved source-binding input at SG-1. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Admitted Stage 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [R8-4 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/78ba46dc0dd78dd0d06de36b0c33318967993f7f/docs/program/R8_4_STAGE_2_EVIDENCE.md)

## Application matrix

The Round 8 consolidated local record names the eight failures behind
`12,468 passed / 8 assertion failures / 348 skipped / 5 suites denied`. Its
four Stage 2 failures also appear in the hosted candidate scope of
`12,472 passed / 4 assertion failures / 348 skipped / 5 suites denied`. The
four additional closing failures are the two App 2 cases, one App 5 case and
one App 7 case below. Those four account for the pass-to-fail difference
between the interim and final local counts. The recovered final record gives
their actual failure output and environmental causes. It does not preserve
the interim attempt's raw logs or precise update order. [Round 8 closing matrix](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md#round-8-test-matrix)

| Shard | Assertion                                                                                                                                                             | Evidence, cause and disposition                                                                                                                                                                                                                                                                                                                                                                |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `tests/v1-next-native-source.test.ts` · `actual original C17 consumer accepts exact Field successor`                                                                  | `Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` with `Complete exact current C17 test/doc bundle required`. In-repo retained C17 bundle mismatch. **Diagnosed and owned** by R9-5 and the approved source holder, SG-1.                                                                                                                                                   |
| 2     | `tests/cycle14-integration.test.ts` · `brand 2 preserves one exact job through six explicit source-bound workflows without business side effects`                     | Round 8 `expected 'EXPIRED' to be 'PREPARED_REVIEW_ONLY'`. The checked-in test creates a deadline with `Date.now() + 60_000`; late preparation under the loaded local runner expired it. **Diagnosed and fixed in the focused environment** with one worker, intended 60-second fixture intact. `Tests  1 passed \| 46 skipped (47)`, `Duration  47.92s`. The full matrix is a separate scope. |
| 2     | `tests/property-p1-mailbox.test.ts` · `rejects a readable-by-others or symlinked receipt without following it`                                                        | `AssertionError: promise resolved "{}" instead of rejecting`. `0077` masks the intentionally readable `0644` fixture to `0600`. **Diagnosed and fixed in the focused environment** using `0022` for the local test subprocess.                                                                                                                                                                 |
| 5     | `tests/launch-caller-payment-integration.test.ts` · `composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. The in-repo CI trigger source bytes differ. **Diagnosed and owned** by R9-5 for binding admission and R9-2 for payment-admission rerun, SG-1.                                                                                                                |
| 5     | `tests/workflows/aws-sdk-transport.test.ts` · `independent OS processes share the two-wire cap and a lost process leaves durable quarantine`                          | Round 8 generated bundle SHA changed when Rolldown used a symlink-relative `node_modules` path. Round 8 synthetic generator recorded `cloudCalls: 0`. **Diagnosed and fixed in the focused environment** with a physical lockfile installation, identical predicates. `Tests  1 passed \| 70 skipped (71)`, `Duration  1.95s`.                                                                 |
| 7     | `tests/property-p1-executor.test.ts` · `journal rejects unsafe directories and corrupt receipts rather than recovering by replay`                                     | `AssertionError: expected [Function] to throw an error`. `0077` reduces the deliberately public `0755` fixture to `0700`. **Diagnosed and fixed in the focused environment** using `0022` for the local test subprocess.                                                                                                                                                                       |
| 7     | `tests/program/cycle22-ci-delta-review.test.ts` · `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | Expected SHA-256 `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb`, received `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` for `tests/program/test-git-history.test.ts`. In-repo Cycle 22 source mismatch. **Diagnosed and owned** by R9-5 and the approved source holder, SG-1.                                                                         |
| 8     | `tests/program/cycle17-feature-evidence.test.ts` · `binds all six exact authored packages and independent review`                                                     | Same C17 mismatch as App 1. **Diagnosed and owned** by R9-5 and the approved source holder, SG-1.                                                                                                                                                                                                                                                                                              |

The Stage 2 clone inherited process umask `0077`. Applying the tracked index
modes to 2,412 regular files corrected checkout-only modes before the paired
run. Both runs used Node `24.22.3`, Vitest `5.0.5`, full reference history,
the lockfile, and `--maxWorkers=2`. The 80 reporter skips were filter
deselections.

```text
PR #424
 Test Files  4 passed (4)
      Tests  4 passed | 80 skipped (84)
   Duration  6.36s (tests 62%, transform 27%, import 11%, worker 1%)

Stage 2
 Test Files  4 failed (4)
      Tests  4 failed | 80 skipped (84)
   Duration  5.34s (tests 70%, transform 15%, import 14%, worker 1%)

Stage 2 under umask 0077, two original file-mode cases selected
 Test Files  2 failed (2)
      Tests  2 failed | 16 skipped (18)
   Duration  1.29s (tests 48%, import 34%, transform 17%, worker 2%)

Stage 2 under umask 0022, both full file-mode suites
 Test Files  2 passed (2)
      Tests  18 passed (18)
   Duration  2.42s (tests 80%, transform 14%, import 5%)
```

The complete application matrix belongs to the consolidated candidate
execution in R9-6. That candidate contains the invoice witness files in
addition to Stage 2. These paired and focused outputs retain their own
scope. [Round 8 integrated candidate record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md)

### Collection denials and Cycle 17

| Shard | File                                                  | Local reason                                                              |
| ----- | ----------------------------------------------------- | ------------------------------------------------------------------------- |
| 1     | `tests/c17-current-launch-preparation.test.ts`        | `AssertionError: Exact complete legacy or integrated C17 bundle required` |
| 5     | `tests/c17-current-checker-proposal.test.ts`          | Same assertion                                                            |
| 5     | `tests/c17-current-closeout-consumer.test.ts`         | Same assertion                                                            |
| 6     | `tests/c17-launch-integration-proposal.test.ts`       | Same assertion                                                            |
| 6     | `tests/cycle33-c17-closeout-source-admission.test.ts` | Same assertion                                                            |

```text
 Test Files  5 failed (5)
      Tests  no tests
   Duration  2.83s (worker 99%, environment 1%)
```

The one inconsistency is a partial match to the five-file retained integrated
C17 bundle. Four endpoint files match and the Stage 2 workflow helper change
supplies different bytes for `tests/cycle17-integration.test.ts`. The
five suites executed zero cases, so their underlying assertions remain
unknown and uncounted in the ordinary assertion total. The same discrepancy
explains both focused C17 assertion failures. R9-5 confirmed GitHub returns
HTTP 422 for the original approved patch. The verified failing current and
expected bytes identify the mismatch. SG-1 requires the approved successor
patch or its exact path-to-digest manifest and complete diff, from David or
the original Round 2 record holder. Apply that exact input and rerun the two
C17 assertions and all five denied suites, the C22 history assertion, and the
CI-trigger binding once. [Prior approved-source gap](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/624b3c50d3cdb1609c675d4e6939f4e03163c857/docs/program/R8_5_PROMOTION_AND_CI_ADMISSION.md#sg-1-comparison-and-exact-stage-2-source)

| Checked path                              | PR #424 SHA-256                                                    | Admitted Stage 2 SHA-256                                           |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

## Browser and PostgreSQL group

**ENVIRONMENTAL-OWNED, AG-1** at local Chromium installation. The Round 8
candidate hosted browser scope passed 582 and hosted native PostgreSQL
reported 740 passing and one skipped. The separate Stage 2 hosted Browser
scope passed 579. The three fresh local Stage 2 planners wrote
`full: 579` and selected 201, 189 and 189 respectively. Local Stage 2 browser
assertions, the native PostgreSQL browser case and browser-bearing readiness
stop at the locked install. The browser pack records the pin, test commands,
and the specific enforced-proxy discrepancy. [Round 8 candidate run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299) · [Round 8 Stage 2 run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46340585022) · [Round 9 browser gate pack](../release/ROUND9_BROWSER_GATE_PACK.md)

## Foundation and Coverage group

Round 8 Stage 2 hosted Foundation rejected application shards 1, 5, 6, 7 and 8. The candidate Foundation aggregate separately emitted
`PREFLIGHT: success`, `APPLICATION: failure`, and `BROWSER: success`.
The paired Round 9 local run isolates the repeated source denials above.
R9-3 owns the hosted per-shard reconciliation. The historical PR-head Coverage
run's 22 failed cases on application shards 2, 3, 6 and 8 were a four-worker
scope with 19 timeouts and three unset-fixture assertions. Its Coverage
validator emitted `Incomplete or changed native Foundation evidence`.
The historical Round 6 Stage 2 application groups reported 13 and 29
failures under their own native time budgets. Existing logs retain those
historical counts. AG-6 is consumed at the exact hosted canonical and
Coverage rerun on PR #424 for HG-1. [Stage 2 hosted result](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46340585022) · [Candidate Foundation aggregate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299/job/141595131146) · [Historical Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) · [Round 6 named native and Coverage results](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md)
