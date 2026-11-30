# Round 8 refund, readiness and custody state carry

## Refund and readiness replay

Round 8 ran the six-file refund compatibility selection and the 16-file readiness selection from the checked-in Round 6 reconstructions. The suites used Node 24.22.3, the repository lockfile, two Vitest workers, and disposable PostgreSQL 17.12. The selected refund and readiness runs used a Unix socket in an isolated Docker container with no network. The candidate native PostgreSQL run used a separate loopback-only container with the repository's CI fixture setup. Both containers were removed after the runs.

The verified predecessor, `codex/r7-6`, returned the results below. The first readiness attempt ran while the environment was fetching historical sources and denied an exact invoice source path. The rerun had the full source history with that path available. Tracked-file modes in the disposable worktree matched Git index modes throughout the reported runs.

```text
Selected refund compatibility
Test Files  6 passed (6)
     Tests  86 passed (86)
  Duration  2.76s

Selected readiness
Test Files  16 passed (16)
     Tests  222 passed (222)
  Duration  24.20s
```

The Round 8 candidate combines the verified `codex/r7-4` invoice source with the Round 7 carry records and the R8-2 witness output. Tests read the integrated candidate at `c067fbb390cedb90aa1ce31dd8e05da6614edd54`. The payment and readiness execution selected the same files and configuration as the predecessor.

```text
Selected refund compatibility
Test Files  6 passed (6)
     Tests  86 passed (86)
  Duration  12.04s

Selected readiness
Test Files  1 failed | 15 passed (16)
     Tests  1 failed | 221 passed (222)
  Duration  58.83s
```

All 12 retained individual refund compatibility cases passed, with 52 synthetic and 34 native tests in the combined six-file run. The historical Track 03 receiver line remains **63/63 synthetic and 6/6 PostgreSQL**. Searching the fetched public history found its retained reconstruction. Exact replay stops at **SG-4** for the Track 03 source or patch, the test selection and original output. Genuine verification stops at **AG-4** for David's approved hosted session and **AG-5** for each independently confirmed eligible settled source. [Retained Track 03 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)

The candidate readiness assertion was `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`. Its ordinary-CI trigger check printed `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. The candidate consumes changed `tests/launch-foundation-trigger.test.ts` bytes. The exact approved fix consumes **SG-1**. The earlier Round 5 216-of-222 browser-inclusive scope remains separate under **SG-3**. [R8-2 payment and invoice evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/1415fd6bf12d586e5e1220a91dfc193a5b209753/docs/release/R8_2_INVOICE_AND_PAYMENT_ADMISSION.md) · [Retained readiness reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

Round 8 local native PostgreSQL used `CI=true EV_TEST_PG_CI=true EV_CUSTOMER_REQUEST_BROWSER=false` and two workers to run the whole `tests/database` selection on the candidate. The pin was unavailable locally after R8-4-NET-1 cleared. One skip is the browser-bearing case; one is the declared ordinary native skip.

```text
Test Files  29 passed (29)
     Tests  739 passed | 2 skipped (741)
  Duration  198.45s
```

The fresh hosted R8-3 candidate PostgreSQL log shows Chromium and headless shell 156.0.8078.4 installed and `Test Files  29 passed (29)`, `Tests  740 passed | 1 skipped (741)`, `Duration  72.11s`. That scope uses the synthetic GitHub job against the R8-3 test input. AG-3 on live evidence and AG-6 on the canonical PR #424 job remain separate. [Fresh hosted PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299/job/141588313521)

| Contractor                                                     | Launch | Payment-gated                                                                                                                              | Access-gated                                                                                                                                                                                                                    | Other                                                                                                               |
| -------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | FAIL   | Separate EPX and settled-source acceptance, AG-5. Genuine payments and refund/report acceptance require separate payment authorization.    | Connected Auth/MFA and tenant acceptance AG-1, public preview and connected invoice receipt AG-2, genuine hosted refund AG-4, exact canonical hosted run AG-6. Local browser lock fetch remained denied after its card cleared. | SG-1 exact source acceptance, SG-3 historic sheets, test-only writer status, David-held custody and ship decisions. |
| Cunningham Construction                                        | FAIL   | Independent EPX and settled-source acceptance, AG-5. Genuine payments and refund/report acceptance require separate payment authorization. | Connected Auth/MFA and tenant acceptance AG-1, public preview and connected invoice receipt AG-2, genuine hosted refund AG-4, exact canonical hosted run AG-6. Local browser lock fetch remained denied after its card cleared. | SG-1 exact source acceptance, SG-3 historic sheets, test-only writer status, David-held custody and ship decisions. |

## Custody prep and outstanding inputs

GitHub commit lookup returned HTTP 422 with `No commit found for SHA: 71e2b05`. It also remained absent from the fetched public branch and PR head history. Verification of the original R2-6 prep consumes the original prep or blocker sheet. The retrievable forms were compared after R8-5 landed. `git diff --exit-code` returned `0` without changes for each of PR #424, the R6-6 custody branch and R8-5 against the integrated candidate on `docs/program/CYCLE33_V1_D1_RETURN_FORM.md`, `docs/program/CYCLE33_V1_OWNER_DECISION.md` and `docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json`. The form still carries `UNASSIGNED`, `NOT SUPPLIED`, and `PENDING`. [Retained custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/51a446f540c952c04d23257507e2776074b2308b/docs/ROUND_6_CUSTODY_STATUS.md) · [R8-5 promotion and admission](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/624b3c50d3cdb1609c675d4e6939f4e03163c857/docs/program/R8_5_PROMOTION_AND_CI_ADMISSION.md)

| Item | State and exact missing input                                                                                                       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------- |
| D1   | Waiting on David's completed private return with exact scope, named duty assignments, independence and installed writer evidence.   |
| D2   | Waiting on David's private design decision on the exact design with named operating authorities.                                    |
| D3   | Waiting on David's private independent-fence and matched-recovery packet with named custodians and the sanitized duplicate outcome. |

David delivers each return through his private channel to DT. No completed custody input was supplied in the task attachments or workspace input directories.
