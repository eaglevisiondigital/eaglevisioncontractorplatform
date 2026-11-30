# Round 9 consolidated acceptance

**NO-SHIP.** The GitHub PR read shows #424 open, draft and unmerged. Issue #388 remains open. David holds the ship decision. Release 1.0 is invoices-only and has no production authorization.

The tested invoice candidate is the verified `codex/r8-6` head `6159f80a4e1345db48d0650de7b1725fb1c7c03f`, tree `a5defad8374b4d98303f1adc5dbf514958562e0d`. The local application matrix used two physical checkouts of that exact tree, Node 24.22.3, Python 3.13.16 and its hash-locked dependency environment, physical lockfile dependencies and Git-index modes with a `0022` test subprocess umask. The application matrix used the ordinary CI database profile. The selected refund and readiness suites used separate disposable PostgreSQL 17.12 fixtures. `git diff --name-only` on each R9-1 through R9-5 branch against its verified predecessor listed only Markdown evidence records. The handoffs preserve the executable candidate inputs and carry their own application, hosted, Stage 2 and promotion scopes.

## Refund replay

The Round 8 close records 86/86, including 12/12 retained compatibility cases, with 52 synthetic and 34 native checks across six files. The separate Track 03 receiver reconstruction records 63/63 synthetic and 6/6 PostgreSQL. [Round 8 state carry](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_STATE_CARRY.md#refund-and-readiness-replay)

The Round 9 six-file selection ran on a Unix socket in a `--network none` PostgreSQL 17.12 container. PostgreSQL returned `17.12 (Debian 17.12-1.pgdg13+1)` and an empty `listen_addresses` value. Image digest `sha256:97fb53376be3e4fb1a8a61421daa69dcc3bf2fa39bda3259f5245f9a455af1a9`. The test process used a clean environment with the temporary socket and no provider configuration.

```text
Test Files  6 passed (6)
     Tests  86 passed (86)
  Duration  1.98s (tests 77%, transform 14%, import 8%, worker 1%)
```

| Exact suite                                             | Passed |
| ------------------------------------------------------- | -----: |
| `tests/payments-refunds.test.ts`                        |     20 |
| `tests/provider-webhooks.test.ts`                       |     13 |
| `tests/payments-webhook-ack.test.ts`                    |      9 |
| `tests/payments-webhook-composition.test.ts`            |     10 |
| `tests/database/nmi-refund-unknown-composition.test.ts` |     12 |
| `tests/database/payment-provider-store.test.ts`         |     22 |

The verbose output recorded all 12 retained cases in `tests/database/nmi-refund-unknown-composition.test.ts`. Both fictional merchant roles passed uncertainty retention, signed settled event denial, concurrent duplicate and conflict event handling, and explicit refund-decline evidence. The two shared cases passed separate same-ID capture binding and post-ACK-loss replay denial.

```text
✓ tests/database/nmi-refund-unknown-composition.test.ts > fictional merchant 0 persists uncertain refund capacity through actual adapter and SQL without a replacement dispatch 60ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > fictional merchant 1 persists uncertain refund capacity through actual adapter and SQL without a replacement dispatch 40ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > identical refund command UUIDs across the two fictional merchants remain separate and cannot borrow the other capture transaction 64ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > signed settled callback for fictional merchant 0 cannot resolve UNKNOWN or create refund capacity through actual SQL 68ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > signed settled callback for fictional merchant 1 cannot resolve UNKNOWN or create refund capacity through actual SQL 57ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > signed inbox ACK loss commits only exact event identity and preserves conflicting replay denial independently per merchant 38ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > native simultaneous signed callbacks merchant 0 duplicate retain one immutable event without a financial transition 57ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > native simultaneous signed callbacks merchant 0 conflict retain one immutable event without a financial transition 49ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > native simultaneous signed callbacks merchant 1 duplicate retain one immutable event without a financial transition 57ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > native simultaneous signed callbacks merchant 1 conflict retain one immutable event without a financial transition 63ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > settlement gate and explicit refund decline merchant 0 retain original evidence and bounded capacity 57ms
✓ tests/database/nmi-refund-unknown-composition.test.ts > settlement gate and explicit refund decline merchant 1 retain original evidence and bounded capacity 183ms
```

The GitHub reconstruction and its replayed copy match byte for byte. A fresh history read across the 1,216 fetched public branch and PR head refs yielded only the two reconstruction commits for `git log --all --grep='Track 03'`, a ref name search for Track 03, receiver and rounds 2–5 yielded no corresponding ref, and GitHub commit search for the exact phrase `"Track 03"` returned `{"commits":[]}`. **SG-4 stops at selecting and applying the historical receiver source**, its original 63 synthetic plus 6 PostgreSQL manifest and output. The concerned task record holder supplies those artifacts. **AG-4** applies at genuine hosted sign-in, held by David. **AG-5** applies at verifying the independent eligible settled source for each contractor, held by the merchant-record owner. [Track 03 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)

## Candidate readiness and contractor state

Round 8 closed `1 failed | 221 passed (222)` in the 16-file candidate readiness selection. Its missing item was `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`. Round 9 R9-2 established that this assertion expects the approved CI-trigger bytes and denies the changed `tests/launch-foundation-trigger.test.ts` bytes on the Stage 2 successor. The verifier exists at identical bytes in the passing exact PR comparator. The exact author-approved patch or reviewed three bindings remain SG-1, held by R9-5 with the original R2-5 record holder. The failure is **DIAGNOSED-AND-OWNED**, and R9-2 owns the readiness and payment reruns after approved repair. The passing standard is every one of the 222 selected cases. The R9-2 16-file test inputs match the consolidated application source. R9-6 also reran that selection on the exact consolidated tree. [R9-2 candidate evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md)

```text
Test Files  1 failed | 15 passed (16)
     Tests  1 failed | 221 passed (222)
  Duration  74.13s (tests 94%, import 4%, transform 2%)
```

| Contractor                                                     | Launch | Payment-gated                                                                                                                                                          | Access-gated                                                                                                                                                                                                                 | Card-pending                                                            | Other                                                                                                                 |
| -------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | FAIL   | Separate EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope.    | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None. Lock-exact browser access remains application-provisioning owned. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions. |
| Cunningham Construction                                        | FAIL   | Independent EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope. | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6. | None. Lock-exact browser access remains application-provisioning owned. | Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions. |

SG-3's labeled readiness reconstruction was verified on `codex/r6-5-readiness-refunds` and matches the candidate copy. Original `b52efd0` and the exact historical 216/222 browser-inclusive manifest and row mapping remain unavailable. The named historical count is distinct from this round's 16-file Vitest result. [Readiness sheets reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

## Custody

The Round 8 close marked D1, D2 and D3 “Waiting” and reports “No completed custody input was supplied in the task attachments or workspace input directories.” This round the accessible attachment, library, scratch and shared file inventory yielded the Round 9 bundle and no separate private input. The GitHub commit endpoint returned HTTP 422 with `No commit found for SHA: 71e2b05`. No matching object was found in the 1,216 fetched branch and PR head history. Currency of the exact R2-6 prep consumes the original prep commit or blocker sheet, held by the R2-6 task holder.

The retained forms are `docs/program/CYCLE33_V1_D1_RETURN_FORM.md`, `docs/program/CYCLE33_V1_OWNER_DECISION.md` and `docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json`. The verified R6-6 custody checkout and the R8-5 successor each returned empty `git diff --exit-code` against PR #424 for the three paths. The D1 form still reads `UNASSIGNED`, `NOT SUPPLIED` and `PENDING`. Fresh GitHub-fetched R9-5 also yielded empty diffs against PR #424 and the consolidated candidate for the same forms. [Retained custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/51a446f540c952c04d23257507e2776074b2308b/docs/ROUND_6_CUSTODY_STATUS.md)

| Item | State and exact missing input                                                                                                       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------- |
| D1   | Waiting on David's completed private return with exact scope, named duty assignments, independence, and installed writer evidence.  |
| D2   | Waiting on David's private decision on the exact design with named operating authorities.                                           |
| D3   | Waiting on David's private independent-fence and matched-recovery packet with named custodians and the sanitized duplicate outcome. |

## Consolidated candidate gate evidence

| Gate                                                  | State        | Scope and evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Payment admission                                     | FAIL         | Exact consolidated 52/53. Only the retained ordinary-CI trigger assertion failed, with the named SG-1 input-byte cause. R9-2's exact PR comparator returned 53/53. [R9-2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md)                                                                                                                            |
| Invoice create, send and persisted delivery read-back | PASS         | R9-2 3/3 across desktop, tablet and mobile on local system Chromium. `INTERNAL_TEST_ONLY`, `delivered_to_internal_sink`, `EXTERNAL REQUESTS: 0`. [R9-2 witness](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md#round-9-invoice-proof)                                                                                                                |
| Connected invoice delivery and receipt                | ACCESS-GATED | Exact candidate preview AG-2 and David-held writer acceptance.                                                                                                                                                                                                                                                                                                                                                                                                             |
| Selected candidate readiness                          | FAIL         | Exact consolidated 221/222. The same approved trigger source comparison denied the candidate input under SG-1. Each contractor's connected and broader operational items are listed separately.                                                                                                                                                                                                                                                                            |
| Selected refund replay                                | PASS         | Exact consolidated six-file 86/86, including 12/12 retained native compatibility. SG-4 historical Track 03 receiver replay and AG-4/AG-5 genuine refund remain separate.                                                                                                                                                                                                                                                                                                   |
| Local disposable native PostgreSQL                    | PASS         | Exact consolidated 29 files, 739 passed and two skipped, including the browser-bearing case and one ordinary skip.                                                                                                                                                                                                                                                                                                                                                         |
| Hosted disposable native PostgreSQL                   | PASS         | R9-3 candidate 29 files, 740 passed and one skipped. [Run 46350866462, PostgreSQL job 141623833663](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462/job/141623833663)                                                                                                                                                                                                                                                         |
| Live PostgreSQL criterion and evidence                | ACCESS-GATED | AG-3 at separately authorized exact-target verification and original Round 7 criterion. AG-6 at the exact hosted canonical PG job.                                                                                                                                                                                                                                                                                                                                         |
| Local Foundation application                          | FAIL         | Exact consolidated 12,472 passed, 4 assertion failures, 348 skipped and 5 collection denials. The four Round 8 environment-sensitive cases all passed.                                                                                                                                                                                                                                                                                                                     |
| Hosted Foundation application                         | FAIL         | Separate R9-3 run 46350866462. Exact hosted 12,472 passed, 4 assertion failures, 348 skipped and 5 collection denials.                                                                                                                                                                                                                                                                                                                                                     |
| Hosted candidate browser                              | PASS         | R9-3 Browser 1–3 passed 202, 186 and 194 cases on Chromium 156.0.8078.4.                                                                                                                                                                                                                                                                                                                                                                                                   |
| Local exact-pin browser                               | ACCESS-GATED | The managed runtime allowlist lacks the two approved lock-distribution hosts. Both returned CONNECT 403. R9-4 identified the named environment policy and published the browser gate pack. [R9-4 browser gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0d9c6f4ddac233da66e278ba8a613853ab80d6a0)                                                                                                                                        |
| Stage 2                                               | FAIL         | `d3592659` remains the admitted exact direct successor. R9-4 reproduced four focused source assertions and five collection denials. C17 test, C22 history test and ordinary CI trigger exact input bindings are diagnosed under SG-1. [R9-4 Stage 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0d9c6f4ddac233da66e278ba8a613853ab80d6a0)                                                                                                  |
| Issue #388 canonical gate validation                  | ACCESS-GATED | HG-1 AG-6 on the exact PR head. Historical Foundation `46126994231` was cancelled and historical Coverage `46126994213` failed. Fresh HG-1 remains outstanding.                                                                                                                                                                                                                                                                                                            |
| Issue #388 protected-source promotion                 | ACCESS-GATED | GitHub-retrievable development promotion record passed R9-5's selected 21/21 guard, 37/37 focused writer and 105/105 local recovery. PR-source advancement consumes SG-1 and ordered Stage 2 acceptance at `ACTION R9-5-LAND`. [R9-5 promotion](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#protected-source-promotion-and-operational-writer)       |
| Issue #388 operational writer acceptance              | ACCESS-GATED | David holds the exact source and target-bound decision, D1–D3 and operational writer installation and acceptance. The writer remains `INTERNAL_TEST_ONLY`.                                                                                                                                                                                                                                                                                                                 |
| Netlify branch protection                             | ACCESS-GATED | R9-5 read project SSO `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"` and `requiresPassword: false`. Original exact branch requirements and independent per-branch account-holder readback are outstanding. [R9-5 Netlify readback](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#netlify-postgresql-and-the-three-part-close) |

The R9-6 payment and readiness reruns independently printed the same diagnosis against the consolidated tree.

```text
FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
 ❯ verify tests/launch-caller-payment-integration.test.ts:143:31

Test Files  1 failed | 3 passed (4)
     Tests  1 failed | 52 passed (53)
  Duration  23.74s (tests 96%, import 3%, transform 1%)
```

The R9-6 native PostgreSQL suite used the standard CI roles and test profile in a temporary PostgreSQL 17.12 container with an explicit loopback-only host publish. The local lock-exact browser dependency consumed AG-1 and the declared local profile skipped that separate case. The candidate's hosted pinned-browser PG job passed one more case.

```text
Local PostgreSQL
Test Files  29 passed (29)
     Tests  739 passed | 2 skipped (741)
  Duration  173.29s (tests 96%, import 3%, transform 1%)

Hosted PostgreSQL
Test Files  29 passed (29)
     Tests  740 passed | 1 skipped (741)
  Duration  84.47s
```

The clean-environment exact consolidated candidate recovery command returned the following.

```text
Ran 105 tests in 3.854s

OK
SYNTHETIC DEPENDENCIES VERIFIED: cryptography 48.0.1 / cffi 2.1.1 / pycparser 3.11
```

## Hosted candidate matrix

R9-3 ran the isolated Foundation workflow against the candidate input at `25d86bcd641959df7599c0e4b97f4bd5c1b400b2`. The branch run ended **FAIL** at the four retained assertions and five collection denials. The app matrix finished **12,472 passed / 4 assertion failures / 348 skipped / 5 collection denials**. Applications 2, 3 and 4 passed. Applications 1, 5, 6, 7 and 8 carry the same named SG-1 exact input-byte denials. Hosted Browser 1–3 passed 582 cases on Chromium 156.0.8078.4. Hosted PG passed 740 and skipped one, reported above. [Hosted candidate run 46350866462](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462)

```text
PREFLIGHT: success
APPLICATION: failure
BROWSER: success
```

The verify job exited 1. The separate exact-PR canonical HG-1 is AG-6. [Hosted candidate verify job 141629900586](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462/job/141629900586) · [R9-3 per-shard evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/36c20b53fad4091aa42397f5353db1836e63f61c/docs/release/R9-3_FOUNDATION_SHARDS.md)

## Local candidate application matrix

The eight disjoint Vitest partitions used the unchanged Foundation plan and reporters. Every partition recorded exact Git-head and tree bindings, configured test and hook timeouts of 30,000 ms, zero retries, and two workers. The plan, native JSON file results and Foundation reporter independently matched on each partition. The exact full union contains 471 files. The canonical per-partition validator was also invoked on every reported run.

```sh
node scripts/cycle33-foundation-evidence.mjs plan application "$SHARD"
npm test -- --shard="$SHARD/8" --maxWorkers=2 --reporter=default --reporter=json \
  --reporter=./scripts/cycle33-foundation-reporter.mjs \
  --outputFile="artifacts/foundation/application-$SHARD/results.json"
```

| App shard | Quoted run summary                                                                                                                                         | Collection denials | Canonical per-shard validator exit |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -----------------: | ---------------------------------: |
| 1         | `Test Files  2 failed \| 55 passed \| 2 skipped (59)` · `Tests  1 failed \| 1584 passed \| 33 skipped (1618)` · `Duration  889.82s (tests 99%, import 1%)` |                  1 |                                  1 |
| 2         | `Test Files  58 passed \| 1 skipped (59)` · `Tests  1587 passed \| 82 skipped (1669)` · `Duration  998.09s (tests 100%)`                                   |                  0 |                                  0 |
| 3         | `Test Files  57 passed \| 2 skipped (59)` · `Tests  1407 passed \| 106 skipped (1513)` · `Duration  949.53s (tests 99%)`                                   |                  0 |                                  0 |
| 4         | `Test Files  58 passed \| 1 skipped (59)` · `Tests  1647 passed \| 5 skipped (1652)` · `Duration  731.15s (tests 99%)`                                     |                  0 |                                  0 |
| 5         | `Test Files  3 failed \| 56 passed (59)` · `Tests  1 failed \| 1592 passed \| 3 skipped (1596)` · `Duration  735.25s (tests 99%, import 1%)`               |                  2 |                                  1 |
| 6         | `Test Files  2 failed \| 57 passed (59)` · `Tests  1466 passed \| 4 skipped (1470)` · `Duration  940.13s (tests 99%)`                                      |                  2 |                                  1 |
| 7         | `Test Files  1 failed \| 57 passed \| 1 skipped (59)` · `Tests  1 failed \| 1490 passed \| 82 skipped (1573)` · `Duration  696.53s (tests 99%, import 1%)` |                  0 |                                  1 |
| 8         | `Test Files  1 failed \| 56 passed \| 1 skipped (58)` · `Tests  1 failed \| 1699 passed \| 33 skipped (1733)` · `Duration  956.71s (tests 99%)`            |                  0 |                                  1 |

**12,472 passed / 4 assertion failures / 348 skipped / 5 collection denials.** This is the fresh local application count. The hosted count comes from the separate R9-3 run.

| Shard | Assertion or collection denial                                                                                                                                      | Quoted failure                                                                                                                           | Round 9 disposition                                                                                                                                    |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1     | `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor`                                                                  | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              | DIAGNOSED-AND-OWNED. Retained Cycle 17 test source mismatch, SG-1. R9-5 owns the approved replacement binding and R9-3 owns Foundation acceptance.     |
| 1     | Collection of `tests/c17-current-launch-preparation.test.ts`                                                                                                        | `Exact complete legacy or integrated C17 bundle required`                                                                                | DIAGNOSED-AND-OWNED. C17 integrated inventory denies the changed retained test bytes. SG-1 with R9-5 and consistency replay with R9-4.                 |
| 5     | `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`         | DIAGNOSED-AND-OWNED. Retained CI-trigger source mismatch, SG-1. R9-5 owns the approved replacement binding and R9-2 owns payment/readiness acceptance. |
| 5     | Collection of `tests/c17-current-checker-proposal.test.ts`                                                                                                          | `Exact complete legacy or integrated C17 bundle required`                                                                                | DIAGNOSED-AND-OWNED. C17 integrated inventory denies the changed retained test bytes. SG-1 with R9-5 and consistency replay with R9-4.                 |
| 5     | Collection of `tests/c17-current-closeout-consumer.test.ts`                                                                                                         | `Exact complete legacy or integrated C17 bundle required`                                                                                | DIAGNOSED-AND-OWNED. C17 integrated inventory denies the changed retained test bytes. SG-1 with R9-5 and consistency replay with R9-4.                 |
| 6     | Collection of `tests/c17-launch-integration-proposal.test.ts`                                                                                                       | `Exact complete legacy or integrated C17 bundle required`                                                                                | DIAGNOSED-AND-OWNED. C17 integrated inventory denies the changed retained test bytes. SG-1 with R9-5 and consistency replay with R9-4.                 |
| 6     | Collection of `tests/cycle33-c17-closeout-source-admission.test.ts`                                                                                                 | `Exact complete legacy or integrated C17 bundle required`                                                                                | DIAGNOSED-AND-OWNED. C17 integrated inventory denies the changed retained test bytes. SG-1 with R9-5 and consistency replay with R9-4.                 |
| 7     | `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality` | DIAGNOSED-AND-OWNED. Retained Cycle 22 history source mismatch, SG-1. R9-5 owns the approved replacement binding and R9-3 owns Foundation acceptance.  |
| 8     | `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review`                                                     | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              | DIAGNOSED-AND-OWNED. Retained Cycle 17 test source mismatch, SG-1. R9-5 owns the approved replacement binding and R9-4 owns consistency acceptance.    |

For the four environment-sensitive Round 8 local-only failures, the full local run used the R9-4 diagnoses. The test subprocess started with `umask 0022` so the mailbox and executor mode cases could create the intended public fixture modes. The AWS test used a physical lockfile install to preserve the generated bundle paths. Two independent lanes with two workers each kept the Cycle 14 fixture within its deadline. R9-4 reports its focused reproduction and corrections.

| App shard | Round 8 local-only failure                                                                                                                      | Fresh full-run result | Correction                                                                                            |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------- |
| 2         | `tests/cycle14-integration.test.ts > brand 2 preserves one exact job through six explicit source-bound workflows without business side effects` | `passed`, `26652ms`   | DIAGNOSED-AND-FIXED. Two separate two-worker lanes preserved the original 60-second fixture deadline. |
| 2         | `tests/property-p1-mailbox.test.ts > rejects a readable-by-others or symlinked receipt without following it`                                    | `passed`, `119ms`     | DIAGNOSED-AND-FIXED. Subprocess umask 0022 preserved the intended public test receipt mode.           |
| 5         | `tests/workflows/aws-sdk-transport.test.ts > independent OS processes share the two-wire cap and a lost process leaves durable quarantine`      | `passed`, `1127ms`    | DIAGNOSED-AND-FIXED. Physical lockfile dependencies preserved the reviewed bundle path.               |
| 7         | `tests/property-p1-executor.test.ts > journal rejects unsafe directories and corrupt receipts rather than recovering by replay`                 | `passed`, `9ms`       | DIAGNOSED-AND-FIXED. Subprocess umask 0022 preserved the intended public test directory mode.         |

[R9-4 local environment diagnosis](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0d9c6f4ddac233da66e278ba8a613853ab80d6a0/docs/program/R9_4_STAGE_2_EVIDENCE.md)

## GitHub consolidation verification

At 2026-11-29 23:02:13 CST, R9-6 read the GitHub refs with `git ls-remote` and independently resolved every displayed SHA with the GitHub commit endpoint. The earlier document-only R9-2 publication was replaced in this report by its current branch head. The R9-3 workflow's independently resolved tested commit `25d86bcd641959df7599c0e4b97f4bd5c1b400b2` is the parent of its final evidence commit. The successor's actual GitHub branch is `codex/pr424-canonical-ci-fix`. R9-6's published report head is verified after publication and supplied with the final response.

| GitHub ref                                             | GitHub branch and commit endpoint SHA      |
| ------------------------------------------------------ | ------------------------------------------ |
| `refs/heads/ci/pr424-rehearsal-ubuntu24`               | `4b5fa2bad7a5c276630537208cf4052f9d8e20f6` |
| `refs/heads/codex/payment-reviewed-launch-integration` | `5699489e3015207f7a167b350776c129ae294198` |
| `refs/heads/codex/pr424-canonical-ci-fix`              | `d3592659004ae787966452d3fc1b2db8c6f34678` |
| `refs/heads/codex/r6-3-issue-388-promotion`            | `f01a8007cad5b44718d5e7869ce38a262bb92e6d` |
| `refs/heads/codex/r6-4-ci-admission`                   | `f1afdad2c419a5950cee42a3f4770c8acb6a4091` |
| `refs/heads/codex/r6-5-readiness-refunds`              | `c41be0c463fb64b6f59f85a7f6354db6f7547fab` |
| `refs/heads/codex/r6-6-custody`                        | `51a446f540c952c04d23257507e2776074b2308b` |
| `refs/heads/codex/r7-4`                                | `0ec2415d8733c7a8fa4d2111db154e65f19c6eae` |
| `refs/heads/codex/r7-6`                                | `0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785` |
| `refs/heads/codex/r8-1`                                | `4accffb41d4b90400ff467c94dd9c4bf87e0f61b` |
| `refs/heads/codex/r8-2`                                | `1415fd6bf12d586e5e1220a91dfc193a5b209753` |
| `refs/heads/codex/r8-3`                                | `56e908e282af3e743d179f7032b903b4888d4db8` |
| `refs/heads/codex/r8-4`                                | `78ba46dc0dd78dd0d06de36b0c33318967993f7f` |
| `refs/heads/codex/r8-5`                                | `624b3c50d3cdb1609c675d4e6939f4e03163c857` |
| `refs/heads/codex/r8-6`                                | `6159f80a4e1345db48d0650de7b1725fb1c7c03f` |
| `refs/heads/codex/r9-1`                                | `b8acdff6f2c0ec0f9e9c6a7629a6e15b7585c5f5` |
| `refs/heads/codex/r9-2`                                | `22d00c5db9c26753eba3e47aa8caade793d5df0c` |
| `refs/heads/codex/r9-3`                                | `36c20b53fad4091aa42397f5353db1836e63f61c` |
| `refs/heads/codex/r9-4`                                | `0d9c6f4ddac233da66e278ba8a613853ab80d6a0` |
| `refs/heads/codex/r9-5`                                | `912cdc79d156c3bd92f0e47ab1667d2f407ccb84` |
| `refs/pull/392/head`                                   | `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0` |
| `refs/pull/393/head`                                   | `8f498f2c657608c64d40a3527be13b47a189b7b7` |
| `refs/pull/395/head`                                   | `6063aea60588975bbe88c8ccf8b1d864721b7082` |
| `refs/pull/399/head`                                   | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` |
| `refs/pull/402/head`                                   | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` |
| `refs/pull/406/head`                                   | `2c63cfd8175fe23d6c7f80a7879af9c73b27dceb` |
| `refs/pull/424/head`                                   | `5699489e3015207f7a167b350776c129ae294198` |

## Ship statement

**NO-SHIP**

- **SG-1, FAIL**. R9-5 and the original R2-5 record holder supply the approved patch or exact reviewed diff and bindings. R9-2 reruns payment admission and readiness and R9-3/R9-4 rerun the app and Stage 2 scopes after the approved repair. The three input-byte denials are diagnosed and remain open. [R9-5 admission](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#sg-1-reconstruction-comparison-and-admission)
- **SG-1, ACCESS-GATED**. With the ordered Stage 2 gate accepted, the PR source holder executes `ACTION R9-5-LAND`, verifies the 21-check guard and returns the exact PR head for HG-1. [R9-5 promotion](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#protected-source-promotion-and-operational-writer)
- **AG-6, ACCESS-GATED**. The hosted GitHub access holder runs HG-1 and returns complete exact-head Foundation and Coverage outputs. [Historical Foundation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) · [Historical Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213)
- **AG-1, ACCESS-GATED**. Environment provisioning supplies the connected app, Auth configuration and dedicated test identities and provisions the pinned Chromium 156.0.8078.4 plus matching headless shell for local browser verification. [R9-4 browser gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/0d9c6f4ddac233da66e278ba8a613853ab80d6a0)
- **AG-2, ACCESS-GATED**. The authorized environment or hosting provisioner supplies the exact candidate's preview for connected invoice and delivery receipt verification. [R9-2 invoice evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md#round-9-invoice-proof)
- **AG-3, ACCESS-GATED**. David and the Round 7 record holder recover the exact live PostgreSQL criterion. David then supplies the separately authorized exact-target verification. [R9-5 live evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#netlify-postgresql-and-the-three-part-close)
- **AG-4, ACCESS-GATED**. David performs the approved hosted refund sign-in and verification or provides the dedicated hosted credential through the private environment secrets settings.
- **AG-5, ACCESS-GATED**. The merchant-record holder independently confirms each contractor's eligible settled payment source. Separate payment authorization remains outside the invoice release.
- **SG-3, RECORD GAP**. The historical readiness record holder supplies exact R2-1 sheets, Round 5 manifests and current per-contractor attribution. The labeled reconstruction is available below.
- **SG-4, RECORD GAP**. The Track 03 record holder supplies the source or patch, exact 63+6 manifest and output for exact receiver replay. The labeled reconstruction and current 86/86 replay are available above.
- **RECORD GAP, Netlify branch protection**. The Round 7 record holder supplies the named branches and exact expected protection. The Netlify account holder supplies the sanitized branch-by-branch settings read-back. [R9-5 readback](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md#netlify-postgresql-and-the-three-part-close)
- **RECORD GAP, historical 107-case development guard**. The Round 2 record holder supplies the exact selection and output. The fresh 21/21 retained guard and 37/37 writer results have their own scopes.
- **RECORD GAP, original Round 8 interim local matrix and task final**. The Round 8 task holder supplies the original task reply and time-stamped logs with the interim four cases. The committed final evidence names the closing failures and explains the four local-only close cases.
- **D1–D3, custody and writer acceptance**. David supplies each itemized private return and the exact source/target-bound writer acceptance. The retained writer remains `INTERNAL_TEST_ONLY`.
- **PG-1, PG-2, PG-5, PG-7, PG-8, PG-9, PG-10, PG-12, PG-13, PG-14, RECORD GAP**. The Round 6 task holder retrieves each original exact question with David through the designated private route. The individual items remain below.

ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage).

## Access gap register

| Gap  | Consuming handoff step                                                | Holder                                      | Clearing action                                                                                                                          |
| ---- | --------------------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| AG-1 | R9-2/R9-6 connected Auth/MFA, revocation and tenant acceptance        | Environment provisioning                    | Start the exact connected candidate with test Auth configuration and dedicated identities.                                               |
| AG-1 | R9-4 local Browser 1–3 and browser-dependent readiness/native PG case | Managed environment provisioning            | Provision lock-exact Chromium 156.0.8078.4 and its matching headless shell into the local Playwright cache.                              |
| AG-2 | R9-2 connected invoice delivery and R9-6 preview readiness            | Authorized hosting/environment provisioning | Return the exact candidate's authorized preview URL for receipt and connected readiness verification.                                    |
| AG-3 | R9-5 exact live PostgreSQL verification                               | David and Round 7 record holder             | Supply the exact acceptance criterion and complete the separately authorized live verification.                                          |
| AG-4 | R9-6 genuine refund verification at hosted sign-in                    | David                                       | Perform the approved verification in his signed-in session or supply the dedicated credential privately in environment secrets settings. |
| AG-5 | R9-6 genuine refund verification at exact merchant source             | Merchant-record holder, David or EPX side   | Privately confirm each eligible settled source and the exact merchant binding.                                                           |
| AG-6 | R9-5/R9-6 HG-1 canonical Foundation and Coverage at exact PR #424     | Hosted GitHub access holder                 | Execute HG-1 and return run ID/URL and complete per-job results.                                                                         |

## Supply gap register

| Gap  | State                                                                                                                                                                                                                                                                                                         | Remainder and holder                                                                                                                                                  |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SG-1 | Open. Patch `a48c6b81` returns HTTP 422. The three Stage 2 mismatches establish what the current reviewers deny. Historical passing counts do not establish the approved diff and replacement bytes.                                                                                                          | R9-5 and original R2-5 task holder obtain the immutable approved patch or exact reviewed diff, three source bindings and acceptance evidence.                         |
| SG-2 | Reconstructed and labeled on `codex/r6-3-issue-388-promotion`. Fresh R9-5 verification records the development promotion. [SG-2 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md) | Original R3-4 record and 107-case guard evidence remain unavailable. The PR-source landing is `ACTION R9-5-LAND`, and operational writer acceptance stays with David. |
| SG-3 | Reconstructed and labeled on `codex/r6-5-readiness-refunds`. [SG-3 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)                                                    | Original R2-1 sheets `b52efd0`, historical browser-inclusive manifest and per-contractor mapping remain with the original task record holder.                         |
| SG-4 | Reconstructed and labeled on `codex/r6-5-readiness-refunds`. Current selected replay passed separately. [SG-4 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)                 | Exact Track 03 source, the 63+6 manifest and original output remain with the original task record holder.                                                             |

## Card register

No Round 9 approval card was posted. R9-4's managed configuration request returned `Could not verify the selected instance. No settings changed.` The request did not create a card. The lock-exact browser remains **ENVIRONMENTAL-OWNED**, with the verified egress policy and one provisioning action recorded in R9-4.

| Historical card | Exact request                                                                                                                                                                                               | State                                                                                                                                                                                                                                                                                    |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R8-4-NET-1      | Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 for PR #424’s local CI gate (Browser 1–3 and browser-dependent readiness), preserving package-manager domains. | Cleared for Round 8 turn scope. The managed allowlist omitted both download hosts, its proxy rejected both CONNECT requests with 403 and the package installer returned `Domain forbidden`. The egress holder supplies the exact browser binaries or changes the managed runtime policy. |

## David-held register

| Item               | Exact remaining step and private route                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AG-3               | David personally enters the secret in Codex environment secrets settings or performs the separately authorized exact-target verification in his own session after recovering the criterion. |
| AG-4               | David personally enters the dedicated hosted credential in the environment secrets settings or performs the approved verification in his own signed-in session.                             |
| D1                 | David supplies the completed private return with exact scope, named duty assignments, independence, and installed writer evidence through his private channel to DT.                        |
| D2                 | David supplies his private decision on the exact design with named operating authorities through his private channel to DT.                                                                 |
| D3                 | David supplies the private independent-fence and matched-recovery packet with named custodians and the sanitized duplicate outcome through his private channel to DT.                       |
| PG-1               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-2               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-5               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-7               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-8               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-9               | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-10              | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-12              | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-13              | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| PG-14              | Exact original question is missing. David or the Round 6 task holder supplies it with any private return through David's private channel to DT.                                             |
| Operational writer | David supplies the exact source/target-bound operational decision, reviewed installation and independent authority, Auth, receipt and recovery evidence through his private channel to DT.  |
| HG-1 / AG-6        | If David holds the needed GitHub access, he runs HG-1 in his own hosted session and returns the completed run ID/URL and per-job evidence.                                                  |
