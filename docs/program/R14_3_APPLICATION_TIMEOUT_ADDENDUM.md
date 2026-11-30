# R14-3 local application shard 2 timeout

The Round 14 native shard 2 run on `c605271989c3d10c3aa1fac89740e774e37850ee` returned `Tests 1 failed | 1586 passed | 82 skipped (1669)`. The Round 13 run on that exact source returned `Tests 1587 passed | 82 skipped (1669)` in both local and hosted scopes. The GitHub job shows `success` for the complete application partition and the executed-partition verification step. [Round 13 results](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/506f27e1f0c594586bbb0587128de11c81d06bf0/docs/program/R13_2_TEST_FAILURES.md#native-application-partition-reconciliation) · [Round 13 hosted shard 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068305)

The complete Round 14 native matrix reported all 472 planned files and finished at **12,472 passed / 5 failed / 348 skipped / 5 collection denials**. The change from Round 13 is one pass moving to failure in shard 2. The four SG-1 assertions, 348 native skips and five collection denials are unchanged.

The sole added failure is `tests/cycle14-integration.test.ts:728` → `a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job`. Native results measured `30644.95ms` for the test. The terminal error was `Error: Test timed out in 30000ms.` The Foundation reporter records `testTimeout: 30000`, `hookTimeout: 30000`, `maxWorkers: 2`, and `retry: 0`. This case initializes four local operating-source fixtures, runs five in-memory synthetic release commands, then checks ledger balance, exact event and posting identities, sibling-job exclusion and preservation of the source snapshot. The test and its configuration are unchanged from the prior run, and the failure output names no assertion or interrupted phase. [Exact test](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/tests/cycle14-integration.test.ts#L728)

The `cycle17-addon-task-desk.test.ts` workload overlapped the entire 306.68-second Cycle 14 module and ran for 535.42 seconds. This establishes concurrent work. Timing data cannot distinguish load sensitivity, accumulated suite state or a case-specific slow phase. No source, test or budget changed.

The isolated one-worker control ran on the same candidate in a clean process environment, with the original 30,000ms limit and zero retries. It exited 0. Vitest's 46 skips are cases excluded by the name filter.

```text
✓ tests/cycle14-integration.test.ts > a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job 11951ms
Test Files  1 passed (1)
     Tests  1 passed | 46 skipped (47)
  Duration  13.32s (tests 91%, transform 8%, import 2%)
```

The full unchanged module then ran alone with one worker, the same 30,000ms budget and no name filter. It also exited 0, and the affected test completed in 11,512ms.

```text
✓ tests/cycle14-integration.test.ts > a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job 11512ms
Test Files  1 passed (1)
     Tests  47 passed (47)
  Duration  170.54s (tests 100%)
```

**DIAGNOSED-AND-OWNED.** The case completes under the original deadline when selected alone and when run in the full isolated module. The observed shard 2 failure remains in the whole-matrix result. The exact slow phase and reason remain unestablished. The application test owner and Foundation CI maintainer can close that remainder by capturing source-bound phase timing for fixture preparation, synthetic command execution and canonical drill-down under the original shard scheduling and timeout, then validating any correction on the complete shard.

```sh
env -i PATH="$PATH" LANG=C.UTF-8 node_modules/.bin/vitest run \
  --maxWorkers=1 --no-color --reporter=verbose tests/cycle14-integration.test.ts \
  -t '^a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job$'
```

The complete-module control used the same command without the `-t` selection. The checkout readback yielded `c605271989c3d10c3aa1fac89740e774e37850ee`, tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. The selected test file and Vitest configuration matched the index.
