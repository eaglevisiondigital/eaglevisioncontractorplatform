# Round 12 Issue #388 promotion and writer acceptance

## GitHub landing and Round 11 disposition

**NOT LANDED.** GitHub's commit endpoint for `8a9c4a2b` returned HTTP 422, `No commit found for SHA: 8a9c4a2b`. None of the 1,831 advertised GitHub refs pointed to that prefix when checked. The observed source was:

```text
5699489e3015207f7a167b350776c129ae294198 refs/heads/codex/payment-reviewed-launch-integration
5699489e3015207f7a167b350776c129ae294198 refs/pull/424/head
2a583920aefb5cf48592348489ef2b1d18cf38e6 refs/heads/codex/r11-4
f01a8007cad5b44718d5e7869ce38a262bb92e6d refs/heads/codex/r6-3-issue-388-promotion
```

GitHub's commit endpoint resolved each published evidence ref, and Issue #388 returned `state: open`. The PR head includes the development correction. The advancement discussed in the Round 11 promotion action did not occur on the PR source. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388) · [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

| Item                   | Verified Round 11 published position                                                                                                                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical gate         | “Canonical gate validation — NOT RUN under AG-6.”                                                                                                                                                                                         |
| Promotion              | “Protected-source promotion — FAIL.” The record says “PR-source advancement stops at AG-6 then SG-1.”                                                                                                                                     |
| Writer                 | “Operational writer acceptance — FAIL, INTERNAL_TEST_ONLY.”                                                                                                                                                                               |
| Admission              | “The approved Stage 2 decision still points to the verified successor.” The named branch resolves `d3592659004ae787966452d3fc1b2db8c6f34678`. R11-2 recorded `1 failed                                                                    | 52 passed (53)`on its candidate and`53 passed (53)` on the PR control. |
| Netlify visitor access | “The R7–R10 evidence search yielded no original branch list, exact per-branch requirement or branch-specific readback.”                                                                                                                   |
| Live PostgreSQL        | “These meet the historical hosted disposable database regression scope. Fresh exact-head hosted CI consumes AG-6. Exact live-target PostgreSQL acceptance consumes AG-3 at the missing approved target criterion and live evidence step.” |

The Round 11 handoff and consolidated record agree on the three-part Issue #388 state. [R11-4 acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2a583920aefb5cf48592348489ef2b1d18cf38e6/docs/program/R11_4_PROMOTION_AND_WRITER_ACCEPTANCE.md) · [R11-6 acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ae8cbff9ff93c5afc9392b53cd501f4780c4ccdf/docs/release/R11_6_FINAL_ACCEPTANCE.md)

## SG-2 RECONSTRUCTION verification

The existing, labeled development reconstruction is retrievable at `codex/r6-3-issue-388-promotion`. Its SHA-256 is `dc7a9d5ee5227bce2b29479665e7144d522709d8511ba591bbf4b06ab6a04d81`. The original local R3-4 promotion record remains a record gap. The published reconstruction is the stand-in for that record. [SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)

| Reconstructed element               | Round 12 source check                                                                                                                                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caller-bound correction             | `refs/pull/393/head` resolved `8f498f2c657608c64d40a3527be13b47a189b7b7`, direct parent `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0`.                                                                                           |
| Source checker                      | `refs/pull/399/head` resolved `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c`, direct parent `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7`.                                                                                           |
| Retained fixture transition         | `refs/pull/402/head` resolved `461a9017b526dae9bc3a88577fd5ad5b1c71963e`, direct parent `ec74da65382841eb20749873fc3873623be56eb2`.                                                                                           |
| Reviewed correction ancestry        | Each `git merge-base --is-ancestor <commit> origin/pr-424` exited 0. No duplicate application of the correction or checker is needed.                                                                                         |
| Original 107-case development guard | Historic reported scope. The published reconstruction, R11-4 and the retrievable public evidence lack its exact command, inventory and raw output. The Round 2 work-product holder owns retrieving this inventory under SG-2. |
| Retained 21-case source guard       | Executed this round as an independent local scope.                                                                                                                                                                            |

Fresh SHA-256 output at the pinned PR source matches all seven reconstruction entries. Git diff of these paths against the Round 11 tested release source `a4340959a7a171500387ecde07888172b416facd` exited 0.

```text
94aa164e60c780cb53f8658b16c57bc9c17da5d9469c73f9d73cab627dcea694  server/invoices/commercial-draft-client.ts
3d892a8ae7757a6f480fde4638f17f4b642436ba728446dfd84811590be0aeed  server/invoices/commercial-caller-connection.ts
af67c7836222779cd8322c08b3d5a72816760abc345a9d45cab97f85beacd133  scripts/invoice-caller-source-admission.mjs
bf366bff56157c0b94c174c91d8a9fbc76cb95e836d9387a2d61104e44fc873a  tests/launch-invoice-payment-source.test.ts
6b803d33d5c8b9ca02abcbce59b8796f9691b44a82c97290974ea9a4a2892d69  tests/invoice-caller-migration-source.test.ts
da35d098727eff68ae7905c3709d6982cf89560cae538923f5d7e570dab0306e  server/invoices/commercial-drafts.proposed.sql
709018249d889504b860e4cf0f4caa5cbdd1c2b04f58c53226f4499c68fd46d6  server/customer/broker-auth.ts
```

## Current local qualification

Node `v24.22.3`. Lock-exact `npm ci` returned `added 259 packages in 10s` on the two controls. The original default cache attempt returned `ENOENT ... mkdir '/home/agent/.npm/_cacache'`. A writable task cache cleared the setup failure.

The first source guard on the two controls returned `Tests  1 failed | 20 passed (21)` with `Error: Exact finite payment response source required`. The verifier requires mode 0644. The test checkout had mode 0600 on `server/payments/refunds.ts`, `server/payments/response-json.ts`, and `server/payments/sandbox.ts`, each recorded as `100644` in the Git tree. Restoring those modes and checking `git diff --exit-code` resolved the environment failure without a tracked source change. The following commands ran afterward:

```sh
node_modules/.bin/vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2
node_modules/.bin/vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2
npm run test:recovery
```

| Scope                               | Exact source                         | Quoted output                                                          |
| ----------------------------------- | ------------------------------------ | ---------------------------------------------------------------------- |
| Retained Issue #388 source guard    | PR #424 `5699489e`                   | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  6.00s` |
| Focused development writer          | PR #424 `5699489e`                   | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  5.10s` |
| Retained Issue #388 source guard    | Stage 2 `d3592659`                   | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  6.11s` |
| Focused development writer          | Stage 2 `d3592659`                   | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  5.09s` |
| Retained Issue #388 source guard    | R11 tested release source `a4340959` | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  9.36s` |
| Focused development writer          | R11 tested release source `a4340959` | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  6.70s` |
| Canonical Python recovery component | PR #424 `5699489e`                   | `Ran 105 tests in 3.852s`, `OK`                                        |

The canonical recovery environment used CPython `3.13.16` and its hash-locked requirements. An import readback reported `3.13.16 50.0.2 2.1.1 3.11` for Python, cryptography, cffi and pycparser. The recovery suite's synthetic dependency-verifier fixture printed its separate synthetic package line. Full canonical qualification and writer evidence on the promoted state start after the exact successor exists and the landing prerequisites below have passed.

## Stage 2 admission and release source

The actual branch name is `codex/pr424-canonical-ci-fix`. The branch and GitHub commit endpoint resolve `d3592659004ae787966452d3fc1b2db8c6f34678`, whose only parent is `5699489e3015207f7a167b350776c129ae294198` and whose tree is `3069a88a0f455518490951b19c26bdaf8b22c075`. The Round 11 tested release source is the direct parent of `codex/r11-6`'s evidence commit. [Stage 2 source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [Tested release source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/a4340959a7a171500387ecde07888172b416facd)

| Input measured directly from Git          | PR #424 SHA-256                                                    | Stage 2 and R11 tested release source SHA-256                      |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a1f687ad61c316c1ae719fc7e47f`   | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

The Stage 2 decision remains bound to the verified successor. R12-2 measured candidate payment admission `52/53` and exact PR control `53/53`. R12-2 reports HTTP 422 at the approved object, four source-check failures and five collection denials on the release line. Its **SG-1 archive intake and source verification** action names the original R2-5 work-product holder, coordinated by David. No approved PR-source successor was produced.

## ACTION R12-4-LAND

Owner **David or the authorized PR #424 protected-source holder**. This is one conditional action in the order below.

1. The authorized Actions holder returns R12-3's all-jobs **HG-1 PASS** for the current exact PR head `5699489e3015207f7a167b350776c129ae294198`. The return includes canonical Foundation and Coverage run URLs and their completed job results. Any unmet check stops the action at AG-6.
2. R12-2 returns one approved SG-1 application record, the adopted three bindings and four source-check dispositions, and payment admission `53 passed (53)` on the release line. The record separately identifies the approved fast-forward successor for the pinned PR source, including its exact SHA, branch and reviewed diff. A release-line SHA is used for the PR update only when the reviewed action explicitly binds that same SHA to the PR-source target. An unavailable approved patch or manifest stops here at SG-1.
3. The protected-source holder fetches the approved successor branch, resolves the exact commit, and confirms `git merge-base --is-ancestor 5699489e3015207f7a167b350776c129ae294198 <verified-successor>` exits 0. Read the diff against the pinned source and confirm the reviewed scope, the Stage 2 decision and the SG-2 reconstruction's current applicability. In a detached checkout of the verified successor, run lock-exact `npm ci` with Node 24 and hash-locked recovery installation on CPython 3.13.16. Run the two source-guard and four writer test files above, followed by the successor's exact Foundation workflow commands and its pinned-browser and PostgreSQL components. Require 21 passing retained guard cases, 37 passing focused writer cases and successful canonical validation. Run the original 107-case development guard only once its exact inventory is recovered. Stop on any unreviewed delta or failed result.
4. Immediately before the update, the protected-source holder runs `git ls-remote --exit-code origin refs/heads/codex/payment-reviewed-launch-integration refs/pull/424/head`. Both refs must still show `5699489e3015207f7a167b350776c129ae294198`. After the previous steps pass, use an ordinary fast-forward `git push origin <verified-successor>:refs/heads/codex/payment-reviewed-launch-integration`. Read both refs again and resolve the exact successor commit on GitHub. Both refs must agree at the approved SHA and PR #424 must still read as draft.
5. The Actions holder records exact-head hosted canonical validation on the resulting SHA. The protected-source holder returns both ref readbacks, the SHA and GitHub commit URL, retained guard and focused writer output, canonical job outputs and their run URLs. The operating owner reviews writer acceptance using that exact head and target.

## Operational writer acceptance

**FAIL, INTERNAL_TEST_ONLY.** Promotion changes the verified provenance of the development writer. Operational authorization still consumes David's exact source-and-target decision, independent custody D1–D3, broker qualifications, genuine Auth/MFA and revocation, reviewed installation and least-privilege grants, and exact-target installation, receipt and recovery evidence. The boundary records `"public.release_command": "INTERNAL_TEST_ONLY"` and `"public.release_workspace": "INTERNAL_TEST_ONLY"`. The commercial candidate records `"installed": false`, `"genuineBearerAuth": "NOT_ACCEPTED"`, `"hosted": "NOT_RUN"`, `"D1": "INCOMPLETE"`, and `"D2": "SEPARATE_DECISION_REQUIRED"` and `"D3": "SEPARATE_DECISION_REQUIRED"`. Qualified writer test output above is against the unpromoted development sources. [Invoice boundary](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [Commercial candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json)

The original Round 6 task record was unavailable to this handoff. A fresh search of the published Round 6 custody branch found no exact questions, and the published R7-5 inherited each below as “Carried as David’s. Exact question unestablished.” The R8–R11 promotion records preserved the record gap. The holder returns each original question and its disposition through David's private channel to DT. [R7-5 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ede0afce3325902a06f03b3f56fab7ce9545af4e/docs/program/R7_5_PROMOTION_AND_CI_ADMISSION.md)

| Item  | Round 12 disposition                | Owner                         |
| ----- | ----------------------------------- | ----------------------------- |
| PG-1  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-2  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-5  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-7  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-8  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-9  | Carried, exact question unavailable | David / Round 6 record holder |
| PG-10 | Carried, exact question unavailable | David / Round 6 record holder |
| PG-12 | Carried, exact question unavailable | David / Round 6 record holder |
| PG-13 | Carried, exact question unavailable | David / Round 6 record holder |
| PG-14 | Carried, exact question unavailable | David / Round 6 record holder |

## Netlify and PostgreSQL

Historical Netlify project readback quoted `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, `requiresPassword: false`, and `whichProjectsRequirePassword: null`. The published policy requires private production and previews or team login on all deploys. The exact original branch inventory and required branch-specific protection settings remain record gaps. The current dashboard route returned `net::ERR_TUNNEL_CONNECTION_FAILED`. The authorized Netlify account holder retrieves the original approved branch inventory and returns the sanitized required-versus-observed visitor-access setting for each named deploy from Project configuration → General → Visitor access. AG-2 separately covers an authorized candidate preview. [Staging access settings](https://app.netlify.com/projects/eaglevision-contractor-staging/configuration/general/#visitor-access)

The R11-4 record quotes hosted container output `docker pull postgres:17`, `Test Files  29 passed (29)`, `Tests  740 passed | 1 skipped (741)` for the historical PR job and Round 10 candidate job. R11-6 records the same test counts for the R11 candidate and quotes `Duration  83.13s`. GitHub's run endpoint independently showed the historical Foundation run overall as `completed`, `cancelled`. The job's historical checkout, GitHub PR merge ref `c01043b90b940aa52a28d8ee7f4dbaa9b36389ab`, and the pinned PR source resolve tree `b67b2a51cf7de6bbc3d55d7c208ea26fa7cec287`; `git diff --exit-code` returned 0. An attempt to fetch the candidate job directly in the current environment returned `Forbidden`. [Historical PR PostgreSQL job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749) · [Round 10 candidate job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46361295605/job/141656812550) · [Round 11 candidate job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46371978302/job/141690680680)

The evidence satisfies historical disposable hosted PostgreSQL regression. Fresh exact-head hosted canonical execution consumes AG-6, held by the authorized Actions holder. Exact live-target PostgreSQL acceptance consumes AG-3 at target-and-criterion definition and approved readback. David returns the approved criterion and sanitized result in his signed-in session or supplies access himself in environment secrets settings for the approved read-only step.

## Issue #388 closing sequence

1. **Canonical gate validation — NOT RUN under AG-6.** R12-3 reports no new all-jobs attempt. The baseline PR runs returned Foundation `completed/cancelled` and Coverage `completed/failure` from GitHub. R12-3 found the cloud browser was signed out and the run options did not offer a re-run. David or the authorized Actions holder supplies the successful all-jobs exact-head HG-1 record. [Foundation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) · [Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213)
2. **Protected-source promotion — FAIL.** The named promotion did not resolve, the PR source remains at the pinned head, and advancement consumes HG-1 and SG-1. David or the protected-source holder owns ACTION R12-4-LAND.
3. **Operational writer acceptance — FAIL, INTERNAL_TEST_ONLY.** David and the operating owner return exact promoted source/target acceptance after the named custody, broker, Auth, installation, grants, receipt and recovery evidence is available.

**Issue #388 is OPEN** pending all three parts. No approval card was posted by this handoff.
