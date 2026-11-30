# Round 10 local PostgreSQL consolidation check

The complete `tests/database` selection contains 29 files. The check ran from verified Round 9 candidate `codex/r9-6`, with Round 10's application inputs unchanged. The candidate used the lockfile dependencies and Node 24.22.3. The PostgreSQL image was `postgres:17.12@sha256:97fb53376be3e4fb1a8a61421daa69dcc3bf2fa39bda3259f5245f9a455af1a9`. The disposable container published PostgreSQL only on `127.0.0.1:5432`; `select version()` returned `PostgreSQL 17.12 (Debian 17.12-1.pgdg13+1)`. The repo's `scripts/prepare-ci-db.mjs` installed the synthetic roles. The test workers used the clean repository CI fixture environment, one worker, priority `nice -n 10`, and umask `0022`.

```sh
env -i PATH="$PATH" CI=true EV_TEST_PG_CI=true node scripts/prepare-ci-db.mjs
nice -n 10 env -i PATH="$PATH" CI=true EV_TEST_PG_CI=true \
  EV_CUSTOMER_REQUEST_BROWSER=false node_modules/.bin/vitest run \
  --maxWorkers 1 --reporter=verbose --no-color tests/database
```

The first scratch socket-only invocation reached the maintenance service's local fixture check and emitted `Error: Disposable local service configuration required.` The suite's maintenance process expects `/tmp/propel-maintenance-pg-<alphanumeric>`. The customer request child process expects `/tmp/propel-customer-pg-*` or the local loopback. The full suite requires the ordinary CI connection profile to satisfy both fixture checks in a single invocation. The socket run was interrupted and its fixture removed. The completion counts below apply to the fresh loopback CI run. [Maintenance fixture](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/tests/helpers/maintenance-command-process.ts) · [Customer fixture](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9cfcce3d42dc6f5992eab9a2c22026638897ba3f/tests/helpers/customer-request-process.mjs)

## Declared skips

- `tests/database/customer-requests.test.ts > actual native customer form to persisted staff queue is responsive and accessible across all brands`. This case requires the local pinned Chromium under AG-1 and `EV_CUSTOMER_REQUEST_BROWSER=true`. The exact browser access request did not complete confirmation. The already separate hosted browser/native evidence has its own scope.
- `tests/database/commercial-invoice-drafts.test.ts > terminated backend rolls uncommitted draft and receipt back without a replacement command`. The existing test selects only `EV_TEST_PG_SOCKET` and declares a skip in the ordinary CI database profile. It passed in the earlier independently executed Round 10 16-file socket readiness run.

This is disposable local scope. AG-3 live PostgreSQL evidence and HG-1 exact hosted PostgreSQL evidence are separate gates.

## Completed result

The Vitest command exited 0. The terminal output was

```text
Test Files  29 passed (29)
     Tests  739 passed | 2 skipped (741)
  Duration  237.25s (tests 96%, import 3%, transform 1%)
```

Shell wall time was `241.899 s`. The prior independent 16-file socket readiness run recorded the declared socket-only test as a pass in `95ms`. Both disposable containers were removed. The worktree finished clean.
