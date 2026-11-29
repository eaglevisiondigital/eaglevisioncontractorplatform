# Round 7 refund, readiness, and custody evidence

The Round 6 readiness and refund reconstructions and the custody status are retrievable. A fresh GitHub reference query returned `codex/r6-5-readiness-refunds` at `c41be0c463fb64b6f59f85a7f6354db6f7547fab` and `codex/r6-6-custody` at `51a446f540c952c04d23257507e2776074b2308b`. The GitHub commits endpoint independently resolved both objects. Each has the PR #424 source head as its direct parent. The R6-5 change consists of the two reconstruction documents. The R6-6 change consists of the custody status document.

## Refund rehearsal

The run used Node 24.22.3, the npm lockfile, and PostgreSQL 17.12 in an isolated Docker container with a local Unix socket and fictional tenants. The source tree matched PR #424 below the inherited documentation commit. The package install returned `added 259 packages in 6s` using a writable npm cache. The database startup returned `/var/run/postgresql:55477 - accepting connections`, and creation of `anon`, `authenticated`, and `service_role` returned `CREATE ROLE` for each.

```sh
EV_TEST_PG_SOCKET=/tmp/codex-r76-pg-run node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
  tests/payments-refunds.test.ts \
  tests/provider-webhooks.test.ts \
  tests/payments-webhook-ack.test.ts \
  tests/payments-webhook-composition.test.ts \
  tests/database/nmi-refund-unknown-composition.test.ts \
  tests/database/payment-provider-store.test.ts
```

```text
 Test Files  6 passed (6)
      Tests  86 passed (86)
   Duration  1.46s (tests 82%, import 9%, transform 8%, worker 1%)
```

The six-file run included 12/12 retained refund compatibility checks in `tests/database/nmi-refund-unknown-composition.test.ts`. The current scope totals 52 synthetic cases and 34 native cases, including the 12 compatibility cases. The historical Track 03 receiver counts were 63/63 synthetic and 6/6 native. The [Track 03 reconstruction](R6-5_TRACK_03_RECONSTRUCTION.md) carries those historical results. SG-4 remains open at reproducing the exact historical receiver scope. The clearing input is the Track 03 source or patch, exact test selection, and original output. No live refund was attempted. AG-4 applies at genuine hosted refund verification and AG-5 applies at confirming the separately bound settled payment source.

## Readiness

The [readiness reconstruction](R6-5_READINESS_SHEETS_RECONSTRUCTION.md) gave a reproducible 16-file selection. Round 7 repeated it using the disposable PostgreSQL fixture above, `--maxWorkers 2`, and the same lockfile. Checked-out file modes were set to the Git index values to satisfy file-mode assertions. The source content matched the Git tree.

```text
 Test Files  16 passed (16)
      Tests  222 passed (222)
   Duration  26.86s (tests 95%, import 3%, transform 2%)
```

These are Vitest cases. Separately, the historical R5 result was 216 checks passed of 222, with six browser cases unexecuted. SG-3 remains open at mapping the original sheets and selection to individual results. Supply the original R2-1 sheets and exact R5-1 selection or result record to reconcile the totals and fixture attribution.

| Contractor                                                     | Launch | Payment-gated                                                                                                                              | Access-gated                                                                                                                                                                              | Other                                                                                                                                                                                 |
| -------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | FAIL   | Separate EPX confirmation and settled source binding (AG-5), settlement and refund/report acceptance after a separate payment decision.    | Connected Auth/MFA and tenant acceptance (AG-1), candidate preview and delivery/receipt acceptance (AG-2), genuine hosted refund verification (AG-4), fresh hosted canonical gate (AG-6). | Browser tooling and browser case disposition are recorded by R7-3. Candidate integration and writer acceptance are recorded by R7-4 and R7-5. Custody and ship decisions remain open. |
| Cunningham Construction                                        | FAIL   | Independent EPX confirmation and settled source binding (AG-5), settlement and refund/report acceptance after a separate payment decision. | Connected Auth/MFA and tenant acceptance (AG-1), candidate preview and delivery/receipt acceptance (AG-2), genuine hosted refund verification (AG-4), fresh hosted canonical gate (AG-6). | Browser tooling and browser case disposition are recorded by R7-3. Candidate integration and writer acceptance are recorded by R7-4 and R7-5. Custody and ship decisions remain open. |

## Custody prep and outstanding inputs

GitHub resolved `refs/pull/424/head` and `refs/heads/codex/payment-reviewed-launch-integration` to `5699489e3015207f7a167b350776c129ae294198`. The isolated R7-5 promotion review leaves the PR source branch at that head. The GitHub lookup for the original custody prep returned `GitHub API error 422` with `No commit found for SHA: 71e2b05`. Direct Git fetch returned `fatal: couldn't find remote ref 71e2b05`. Direct prep-currency verification waits for the original prep and blocker sheet. Git tree comparison showed no changes between the current PR and the retrievable R6-6 head in `docs/program/CYCLE33_V1_D1_RETURN_FORM.md`, `docs/program/CYCLE33_V1_OWNER_DECISION.md`, or `docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json`. The current D1 form still marks the accountable owner `UNASSIGNED` and the target reference `NOT SUPPLIED`.

| Item | Closing input                                                                                                    | Holder and route                                               |
| ---- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| D1   | Completed private return with exact scope, named duty assignments, independence, and installed writer evidence.  | David delivers the return through his private channel to DT.   |
| D2   | Private decision on the exact design with named operating authorities.                                           | David delivers the decision through his private channel to DT. |
| D3   | Private independent-fence and matched-recovery packet with named custodians and the sanitized duplicate outcome. | David delivers the packet through his private channel to DT.   |

The task supplies no completed D1, D2, or D3 return. Custody acceptance is pending for each item. AG-3 production access is held by David and applies at separately authorized production verification. He enters any required secret himself in the environment's secrets settings or runs the packaged verification in his own session. AG-4 hosted credentials are entered by David himself in the environment's secrets settings or used in his own signed-in session.

ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage).

The hosted GitHub holder clears AG-6 by returning the fresh complete run. If David is the holder, he runs HG-1 within his own hosted session. Historical [Foundation cancellation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) and [Coverage failure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) remain the evidence at the observed PR head.
