# Round 9 Issue #388 promotion and CI admission

## Round 8 handoff and GitHub verification

The Round 8 closing record marks the protected-source promotion record `PASS` and writer operational acceptance and patch `ACCESS-GATED`. R9-1 recovered those dispositions from the committed acceptance record. GitHub advertises `codex/r8-5` at `624b3c50d3cdb1609c675d4e6939f4e03163c857` and independently resolves the commit. The four closing items were as follows. [Round 8 closing record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md) · [R8-5 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/624b3c50d3cdb1609c675d4e6939f4e03163c857/docs/program/R8_5_PROMOTION_AND_CI_ADMISSION.md)

| Item      | Round 8 evidence and disposition                                                                                                                                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Promotion | “The existing labeled SG-2 reconstruction was used as the record. The original R3-4 document remains unavailable.” The development record is landed on GitHub. R8-5 listed a source-branch landing action and the PR source lacks the evidence record. |
| Patch     | “SG-1 stops at the equivalence check before application.” GitHub returned HTTP 422 for `a48c6b81`. No exact reconstruction or application landed.                                                                                                      |
| Admission | “The executable successor admission therefore stays at the exact approved source.” The admitted source and its ancestry were verified. Five retained collection gates and related assertions remained denied.                                          |
| HG-1      | “A new HG-1 run is outstanding.” The package landed. A completed fresh exact-head run remained outstanding.                                                                                                                                            |

GitHub's branch and pull refs both resolve to `5699489e3015207f7a167b350776c129ae294198`. The PR API independently reports `state: open`, `draft: true`, `merged: false`, and the same `head_sha`. Issue #388 is open. The actual successor branch is `codex/pr424-canonical-ci-fix`. The bundle's spelling `codex/pr-424-canonical-ci-fix` has no GitHub ref. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

## Protected-source promotion and operational writer

**PASS, development promotion record.** GitHub advertises `codex/r6-3-issue-388-promotion` at `f01a8007cad5b44718d5e7869ce38a262bb92e6d` and independently resolves the commit. The same [SG-2 RECONSTRUCTION](../ISSUE_388_PROMOTION_RECONSTRUCTION.md) is in the verified R8-5 ancestry, introduced there at `534fa446375d41b14699ec2789e67e621af369f8`. The R3-4 original remains unavailable. The reconstruction compares R3-4's reported local promotion with the actual corrected source, then identifies the historical guard scope whose original manifest is missing. [GitHub SG-2 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)

`git merge-base --is-ancestor` exited zero for each of these commits against the current PR head. GitHub advertises those commits as the corresponding pull request heads. `git diff --exit-code` outside `docs/` was empty both from the original SG-2 branch and from the current PR source to the R8-5 promotion checkout used below.

| Correction                            | Commit                                     | Direct parent                              |
| ------------------------------------- | ------------------------------------------ | ------------------------------------------ |
| Caller-bound source, PR #393          | `8f498f2c657608c64d40a3527be13b47a189b7b7` | `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0` |
| Source checker, PR #399               | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` | `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7` |
| Preserved fixture transition, PR #402 | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` | `ec74da65382841eb20749873fc3873623be56eb2` |

Fresh `sha256sum` output on the verification checkout matched the reconstruction's seven protected paths.

```text
94aa164e60c780cb53f8658b16c57bc9c17da5d9469c73f9d73cab627dcea694  server/invoices/commercial-draft-client.ts
3d892a8ae7757a6f480fde4638f17f4b642436ba728446dfd84811590be0aeed  server/invoices/commercial-caller-connection.ts
af67c7836222779cd8322c08b3d5a72816760abc345a9d45cab97f85beacd133  scripts/invoice-caller-source-admission.mjs
bf366bff56157c0b94c174c91d8a9fbc76cb95e836d9387a2d61104e44fc873a  tests/launch-invoice-payment-source.test.ts
6b803d33d5c8b9ca02abcbce59b8796f9691b44a82c97290974ea9a4a2892d69  tests/invoice-caller-migration-source.test.ts
da35d098727eff68ae7905c3709d6982cf89560cae538923f5d7e570dab0306e  server/invoices/commercial-drafts.proposed.sql
709018249d889504b860e4cf0f4caa5cbdd1c2b04f58c53226f4499c68fd46d6  server/customer/broker-auth.ts
```

The retained GitHub approval independently contains the four caller client, caller connection, SQL, and Auth digests above. [Issue #388 source-author approval](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)

The lock install used a writable npm cache after the initial attempt stopped at `ENOENT` creating `/home/agent/.npm/_cacache`. It returned `added 259 packages in 11s`. Git-index-derived checkout file modes and full GitHub source-history refs were restored before verification. These setup changes left the tracked diff empty.

| Local scope at verified promotion source | Command                                                                                                                                                                                                                     | Round 9 output                                                                                                                                                                                          |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retained Issue #388 guard                | `vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2`                                                                                                       | `Test Files  2 passed (2)` · `Tests  21 passed (21)` · `Duration  9.60s`                                                                                                                                |
| Focused development writer               | `vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2`      | `Test Files  4 passed (4)` · `Tests  37 passed (37)` · `Duration  12.81s`                                                                                                                               |
| Historical development guard             | Round 2 guard command and case list required.                                                                                                                                                                               | Historical `107` passing cases, as recorded in the bundle. No exact rerun scope established in the SG-2, Round 6, or Round 8 records. The Round 2 evidence holder supplies the complete case selection. |
| Canonical local recovery                 | Python `3.13.16`, canonical hash-locked requirements and `npm run test:recovery` with a test-only interpreter and `SSL_CERT_FILE` omitted from the subprocess.                                                              | `Ran 105 tests in 6.529s` · `OK`                                                                                                                                                                        |
| Synthetic compatibility rehearsal        | Python `3.14.2` and hash-locked rehearsal requirements, package `--check`, dependency check, Python unittest discovery, and `vitest run tests/property-p1-backup.test.ts tests/property-p1-mailbox.test.ts --maxWorkers=2`. | `Public synthetic ZIP SHA-256: 32cb88f123e0fd776986f32d8508c913dbedc1ac977779708d1ba7218bbb8d59` · `Ran 105 tests in 5.901s` · `OK` · `Test Files  2 passed (2)` · `Tests  9 passed (9)`                |

The local recovery lock is byte-identical to the exact PR's. The local rehearsal inputs, including the two property files, recovery code and lockfiles, are byte-identical to the verified Ubuntu rehearsal configuration. [Historical Ubuntu rehearsal](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46211380139/job/141185661756)

The launch preflight's local command selection also passed on the same source. This is the preflight selection outside the application and browser matrices.

```text
requireCheckScript PASS
PASS format:check
PASS lint
PASS typecheck
PASS types:check
PASS migrations:check
PASS property:check
PASS customer:check
PASS customer:requests:check
PASS customer:broker:check
PASS features:check
PASS build
PASS staging:plan
```

Formatting reported `All matched files use Prettier code style!` and lint reported `2 problems (0 errors, 2 warnings)`. The feature check reported `Feature evidence: 25 records; 1638 source files inventoried.` and `Approved design: 5 exact files; 13 source bindings.` Build reported `✓ built in 1.51s`. Staging reported `"hostedActions": "NONE"`. Canonical recovery is quoted above.

**Operational writer acceptance remains with David.** The promotion records exact development-source provenance. The public release command and workspace remain `INTERNAL_TEST_ONLY`. The commercial candidate records `installed: false`, `genuineBearerAuth: NOT_ACCEPTED`, `hosted: NOT_RUN`, `D1: INCOMPLETE`, and `D2` and `D3: SEPARATE_DECISION_REQUIRED`. The next operational acceptance consumes David's exact source- and target-bound writer decision, D1–D3, original broker prerequisites, genuine Auth/MFA and revocation proof, reviewed installation and dedicated least-privilege grants, and independent acceptance of the exact-target receipt and recovery evidence. [Invoice boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [Writer candidate](../COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json)

The original Round 6 itemized questions are absent from the recoverable Round 6 custody, Round 7 closing, Round 8 closing, and Round 8 promotion evidence. All ten IDs remain with David. For each, David or the task-record holder retrieves the original itemized question and any private return through David's private channel to DT. [Round 6 custody reference](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/51a446f540c952c04d23257507e2776074b2308b/docs/ROUND_6_CUSTODY_STATUS.md) · [Round 8 custody and owner register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md#david-held-register)

| Item  | Disposition                        |
| ----- | ---------------------------------- |
| PG-1  | David-held, exact wording missing. |
| PG-2  | David-held, exact wording missing. |
| PG-5  | David-held, exact wording missing. |
| PG-7  | David-held, exact wording missing. |
| PG-8  | David-held, exact wording missing. |
| PG-9  | David-held, exact wording missing. |
| PG-10 | David-held, exact wording missing. |
| PG-12 | David-held, exact wording missing. |
| PG-13 | David-held, exact wording missing. |
| PG-14 | David-held, exact wording missing. |

**ACTION R9-5-LAND.** Once SG-1 supplies and validates the approved patch and the ordered Stage 2 gate accepts its resulting head, the authorized PR #424 source holder advances `codex/payment-reviewed-launch-integration` from its then-verified head with the verified patch and the reviewed SG-2 record, runs the 21-check guard, and returns the new GitHub-resolved head and guard output for HG-1. The current starting commit is verified in the PR metadata and branch ref above.

## SG-1 reconstruction comparison and admission

The Round 6 and Round 8 records carry no retrievable patch reconstruction. Fresh GitHub commit lookup returned `HTTP 422` and `No commit found for SHA: a48c6b81`. After fetching 621 GitHub branch refs, `git rev-parse --verify 'a48c6b81^{commit}'` returned `fatal: Needed a single revision`. The public Issue #388 comments carry the separate invoice-caller source approval and do not supply this CI patch. The PR #424 conversation lookup returned zero comments. [Round 6 admission record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md)

| Verified R2-5 fact                             | Fresh comparison                                                                                  | Exact reconstruction remainder                                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Python `105/105`                               | The local canonical and separately selected rehearsal commands each ran 105 tests and ended `OK`. | Test totals leave the approved byte changes undetermined.                            |
| TypeScript `9/9`                               | The compatibility rehearsal returned `Tests  9 passed (9)`.                                       | This scoped count leaves the approved byte changes undetermined.                     |
| Three bindings for five retained-source checks | The three actual denial inputs are measured and identified below.                                 | Approved target bytes, exact path-to-digest manifest, and full delta remain missing. |

**DIAGNOSED-AND-OWNED, SG-1.** The exact equivalence comparison stops before patch application. The before/after digests establish deterministic denials at the current Stage 2 paths. David or the Round 2 record holder supplies the original approved patch bytes or the exact approved binding manifest and complete delta, allowing an equivalence check and application to the pinned PR source. The `92868…` to `7217…` change is the exact CI-trigger test byte mismatch behind the R9-2 admission assertion `composes exact approved authors and NMI evidence without promotion or optional-source drift`. R9-2 reproduced `1 failed | 52 passed (53)` in the candidate admission selection and `53 passed (53)` in the pinned PR control. Its candidate readiness selection returned `1 failed | 221 passed (222)` on the same assertion. That assertion's approval source must be reconciled through SG-1. [R9-2 paired admission and readiness evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22d00c5db9c26753eba3e47aa8caade793d5df0c/docs/release/R9_2_INVOICE_AND_PAYMENT_ADMISSION.md)

The existing admission decision remains tied to `d3592659004ae787966452d3fc1b2db8c6f34678`. The GitHub branch and commit API independently resolved that source. `git show -s --format='%H %P %T'` returned the sole parent `5699489e3015207f7a167b350776c129ae294198` and tree `3069a88a0f455518490951b19c26bdaf8b22c075`. The `.github/workflows/ci.yml` blob is `86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8` at the successor and `198f068c05c78fa9a8bc3d69d126e560d7228abf` at the PR source. Git compared the R8-4 checkout and admitted successor outside `docs/` with exit 0. [Admitted source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

| Stage 2 denial input                      | PR #424 SHA-256                                                    | Admitted Stage 2 SHA-256                                           |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

R9-4 received the exact head pair and three binding paths and digests. R9-2 and R9-3 received the SG-1 disposition and continued their independent reruns on existing sources.

**Ordered verification after R9-4 landed.** GitHub advertised `codex/r9-4` at `0d9c6f4ddac233da66e278ba8a613853ab80d6a0`. The independent commit API returned the same SHA. `git merge-base --is-ancestor` passed for the admitted Stage 2 source. `git diff --exit-code d3592659..origin/round9-stage2 -- . ':!docs'` exited zero. The successor workflow blob is `86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8` there. R9-4 records focused results of `4 passed | 80 skipped (84)` on the exact PR source versus `4 failed | 80 skipped (84)` on Stage 2, and `5 failed (5)` files with `no tests` in the guarded Cycle 17 collection. The four local-only failures passed on unchanged source with corrected checkout setup or serial resources. The Stage 2 decision remains bound to `d3592659` and the retained denials remain SG-1. [R9-4 ordered evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0d9c6f4ddac233da66e278ba8a613853ab80d6a0/docs/program/R9_4_STAGE_2_EVIDENCE.md)

## Netlify, PostgreSQL, and the three-part close

**Record gap, Netlify branch protections.** R8-5 confirmed project-level team-login protection and lacked the original Round 7 branch list, requested protection, required state, and opening readback per branch. A fresh read-only Netlify project response for `eaglevision-contractor-staging` again returned `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, and `requiresPassword: false`. The project connector omits per-branch settings. The Netlify access-control skill identifies the project visitor-access dashboard as the source for its layer. The Netlify account holder supplies one sanitized readback comparing each named branch and exact required protection to its observed setting, with the original Round 7 item attached. AG-2 separately consumes the authorized candidate preview URL. [Protected staging preflight](../NETLIFY_ACTION_TIME_PREFLIGHT_STATUS.md)

**PASS, hosted disposable PostgreSQL.** Independently refreshed historical Actions job `141588313521` from run `46339741299`. The log emitted `docker pull postgres:17`, checkout of `866351f842e779b4e57b98524cf15c55bb0bbd1f`, `Test Files  29 passed (29)` and `Tests  740 passed | 1 skipped (741)`. The fresh R9-3 hosted disposable job `141623833663` in run `46350866462` checked out `25d86bcd641959df7599c0e4b97f4bd5c1b400b2` and independently reported the same counts with `Duration  84.47s`. [R8 hosted disposable PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299/job/141588313521) · [R9 hosted disposable PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462/job/141623833663)

**AG-3** applies to exact-target live production verification held by David, whose original acceptance criterion is missing in the Round 7/8 records. David supplies that criterion and completes the separately authorized exact-target evidence in his session or supplies the access secret in the environment secrets settings after authorization. **AG-6** applies to the fresh canonical hosted PostgreSQL job, consumed at HG-1.

ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage).

The exact-head package is ready for the hosted GitHub access holder under AG-6. Refresh the SHA if ACTION R9-5-LAND advances the PR source. The existing PR-triggered run list returned historical Foundation `46126994231` with `verify: cancelled` and `postgres17: success`, and historical Coverage `46126994213` with `complete-native-coverage: failure`. Fresh HG-1 remains outstanding. [Historical Foundation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) · [Historical Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213)

| Issue #388 closing step       | Disposition                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Canonical gate validation     | ACCESS-GATED, HG-1 under AG-6. Hosted GitHub holder returns the fresh exact-head jobs.                                                     |
| Protected-source promotion    | PASS for the verified development promotion record on GitHub. PR-source advancement consumes SG-1 and ordered Stage 2 at ACTION R9-5-LAND. |
| Operational writer acceptance | David-held, exact source/target writer decision, admission evidence, and D1–D3.                                                            |

Issue #388 remains OPEN pending the exact PR-source advancement, HG-1 evidence, and David's operational writer acceptance. No R9-5 approval cards were posted.
