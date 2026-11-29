# R6-5 Track 03 RECONSTRUCTION

This is a reconstruction from the verified results in the Round 6 bundle. The original Track 03 artifacts and a Round 5 branch, commit, or execution log for R5-3 were unavailable. The GitHub branch and PR head listings had no Round 5 or Track 03 ref. The older `codex/nmi-refund-native-boundaries` head `2d39359299a091456cf47196cef6f3257dddec9d` is a separate historical refund boundary change, outside the PR #424 head ancestry. R5-3 landing is **NOT ESTABLISHED**.

| Verified statement in the bundle                      | Reconstruction and permitted use                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| R2-3 receiver reconstruction passed 63/63 synthetic   | Preserve 63/63 as historical receiver evidence. Its test selection, source snapshot and output are unavailable.                                                                                                                                                                                        |
| R2-3 receiver reconstruction passed 6/6 PostgreSQL    | Preserve 6/6 as a distinct historical native receiver count. Its fixture and command are unavailable.                                                                                                                                                                                                  |
| Retained refund compatibility fell from 12/12 to 3/12 | Preserve the historical regression and its denominator. The bundle identifies no failing case names or failure output.                                                                                                                                                                                 |
| Nine cases failed after the receiver reconstruction   | The nine case names, before/after source delta and case outputs cannot be reconstructed from the supplied counts. **SG-4 remains open** at historical per-case diagnosis. Retrieve the Track 03 source and original receiver and compatibility run logs to map the nine cases and diagnose each delta. |

## Round 6 baseline verification

Executed at PR #424 head `5699489e3015207f7a167b350776c129ae294198` with Node 24.22.3 and Docker PostgreSQL 17.12 on a private local Unix socket, using fictional fixtures. Install from the lockfile with `npm ci` and a writable cache. Initialize the repo test roles (`anon`, `authenticated`, `service_role`) in the disposable cluster. The local DB test config expects user `ev_test`, port 55477, and a temporary socket directory.

```sh
EV_TEST_PG_SOCKET=/tmp/r65pgsock node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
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
   Duration  4.47s (tests 78%, transform 12%, import 9%, worker 2%)
```

| Executed suite                                          | PASS |
| ------------------------------------------------------- | ---: |
| `tests/payments-refunds.test.ts`                        |   20 |
| `tests/provider-webhooks.test.ts`                       |   13 |
| `tests/payments-webhook-ack.test.ts`                    |    9 |
| `tests/payments-webhook-composition.test.ts`            |   10 |
| `tests/database/nmi-refund-unknown-composition.test.ts` |   12 |
| `tests/database/payment-provider-store.test.ts`         |   22 |

The twelve current native cases all passed. The suite names them as follows, with each merchant case exercised separately.

| In-repo compatibility case                                                                            | Current result |
| ----------------------------------------------------------------------------------------------------- | -------------- |
| Fictional merchant 0 persists uncertain refund capacity without a replacement dispatch                | PASS           |
| Fictional merchant 1 persists uncertain refund capacity without a replacement dispatch                | PASS           |
| Identical command IDs across fictional merchants preserve distinct captures                           | PASS           |
| Signed settled callback for fictional merchant 0 cannot resolve UNKNOWN or create refund capacity     | PASS           |
| Signed settled callback for fictional merchant 1 cannot resolve UNKNOWN or create refund capacity     | PASS           |
| Signed inbox acknowledgment loss commits only exact event identity and retains replay-denial evidence | PASS           |
| Simultaneous signed callbacks, merchant 0 duplicate, retain one event and no financial transition     | PASS           |
| Simultaneous signed callbacks, merchant 0 conflict, retain one event and no financial transition      | PASS           |
| Simultaneous signed callbacks, merchant 1 duplicate, retain one event and no financial transition     | PASS           |
| Simultaneous signed callbacks, merchant 1 conflict, retain one event and no financial transition      | PASS           |
| Settlement gate and explicit refund decline for merchant 0 retain evidence and bounded capacity       | PASS           |
| Settlement gate and explicit refund decline for merchant 1 retain evidence and bounded capacity       | PASS           |

The current run covers 52 selected synthetic checks and 34 native checks. The historical Track 03 selection and failing snapshot are necessary to establish the requested exact 63/63 plus 6/6 proof or identify what would need fixing on that snapshot. No current compatible test failed, so no refund source change was made.

- **SG-4** stops at identifying and applying the historical receiver delta. The clearing input is the exact Track 03 source or patch together with its manifest and run logs.
- **AG-4** applies at genuine hosted verification, after the local compatibility checks. David performs the approved check in his signed-in session or enters dedicated hosted credentials through the environment's secrets settings.
- **AG-5** applies at verifying the original settled payment source. The merchant-record holder privately confirms the source binding and its accepted capability for that merchant. This round ran no genuine refund command.
