# Round 11 Issue #388 promotion and writer acceptance

## Round 10 evidence

GitHub advertised `codex/r10-4` at `f82ec3df07c6fafe00f6a3df77cec317a29f90e5`. Fetching the ref resolved that commit and its one-file acceptance record. Its statements were “Canonical gate validation — NOT RUN under AG-6,” “Protected-source promotion — NOT LANDED on the PR source,” and “Operational writer acceptance — INTERNAL_TEST_ONLY.” It recorded that the Stage 2 decision remained bound to `d3592659`, with SG-1 open. Its Netlify readback covered project-level team login. Its PostgreSQL evidence covered a disposable hosted database. [Round 10 acceptance record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f82ec3df07c6fafe00f6a3df77cec317a29f90e5/docs/program/R10_4_PROMOTION_AND_WRITER_ACCEPTANCE.md)

Round 11 readback returned Issue #388 `state: open` and PR #424 `state: open`, `draft: true`, `merged: false`. GitHub advertised both `refs/pull/424/head` and `refs/heads/codex/payment-reviewed-launch-integration` at `5699489e3015207f7a167b350776c129ae294198`. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388) · [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

## SG-2 RECONSTRUCTION verification

The labeled development reconstruction remains retrievable on `codex/r6-3-issue-388-promotion` at `f01a8007cad5b44718d5e7869ce38a262bb92e6d`. Its document has SHA-256 `dc7a9d5ee5227bce2b29479665e7144d522709d8511ba591bbf4b06ab6a04d81` there and in the verified R10-4 tree. The original R3-4 local record remains unavailable. [SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)

| Element in the existing reconstruction | Round 11 verification                                                                                                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caller-bound source                    | GitHub's #393 ref resolved `8f498f2c657608c64d40a3527be13b47a189b7b7`, direct child of `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0`.                                                                                                                                              |
| Source checker                         | GitHub's #399 ref resolved `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c`, direct child of `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7`.                                                                                                                                              |
| Retained fixture transition            | GitHub's #402 ref resolved `461a9017b526dae9bc3a88577fd5ad5b1c71963e`, direct child of `ec74da65382841eb20749873fc3873623be56eb2`.                                                                                                                                              |
| Development source ancestry            | Each `git merge-base --is-ancestor` from those commits to the pinned #424 head exited zero. Round 11 tested that exact head.                                                                                                                                                    |
| Original dev guard, 107 cases          | Historical PASS count carried by the bundle and SG-2. The exact case list, command and transcript were absent from the published Round 6 reconstruction, R8–R10 promotion records and reachable Git history. The Round 2 record holder owns recovery of the original inventory. |
| Retained Issue #388 guard, 21 cases    | Two named source guard files executed in Round 11. See the exact output below.                                                                                                                                                                                                  |

Fresh `sha256sum` at the pinned PR source matched all seven development reconstruction values. The client, caller, SQL and Auth hashes also match the public source-author decision. [Source-author decision](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)

```text
94aa164e60c780cb53f8658b16c57bc9c17da5d9469c73f9d73cab627dcea694  server/invoices/commercial-draft-client.ts
3d892a8ae7757a6f480fde4638f17f4b642436ba728446dfd84811590be0aeed  server/invoices/commercial-caller-connection.ts
af67c7836222779cd8322c08b3d5a72816760abc345a9d45cab97f85beacd133  scripts/invoice-caller-source-admission.mjs
bf366bff56157c0b94c174c91d8a9fbc76cb95e836d9387a2d61104e44fc873a  tests/launch-invoice-payment-source.test.ts
6b803d33d5c8b9ca02abcbce59b8796f9691b44a82c97290974ea9a4a2892d69  tests/invoice-caller-migration-source.test.ts
da35d098727eff68ae7905c3709d6982cf89560cae538923f5d7e570dab0306e  server/invoices/commercial-drafts.proposed.sql
709018249d889504b860e4cf0f4caa5cbdd1c2b04f58c53226f4499c68fd46d6  server/customer/broker-auth.ts
```

## Local qualification

Round 11 installed the exact npm lock (`added 259 packages in 8s`) under Node 24.22.3. Worktree permissions were restored from the Git index for the checks that inspect file modes. `git diff --exit-code` then reported no differences outside docs against the pinned PR source. These results cover the development source and the current Stage 2 input, pending qualification on the resulting promoted head.

| Scope on pinned PR #424      | Command                                                                                                                                                                                                                                  | Terminal output                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Retained Issue #388 guard    | `node_modules/.bin/vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2`                                                                                                  | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  3.70s` |
| Focused development writer   | `node_modules/.bin/vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2` | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  4.96s` |
| Canonical recovery component | `npm run test:recovery` with CPython 3.13.16 and hash-locked canonical dependencies                                                                                                                                                      | `Ran 105 tests in 11.443s`, `OK`                                       |

The same guard command at Stage 2 `d3592659` returned `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  22.26s`. The same writer command there returned `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  41.05s`. The lockfile, protected writer inputs and selected guard and writer test files match the pinned PR source byte-for-byte.

The full canonical validation on the promoted state stops at the head-advancement prerequisite in ACTION R11-4-LAND. HG-1 for the exact current head is separately owned by R11-3 under AG-6.

## Stage 2 decision and SG-1 dependency

The actual GitHub branch is `codex/pr424-canonical-ci-fix`. It resolves `d3592659004ae787966452d3fc1b2db8c6f34678`, sole child of `5699489e3015207f7a167b350776c129ae294198`, with tree `3069a88a0f455518490951b19c26bdaf8b22c075`. Its `.github/workflows/ci.yml` blob is `86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8`. The PR's pinned workflow blob is `198f068c05c78fa9a8bc3d69d126e560d7228abf`. The approved Stage 2 decision still points to the verified successor. [Stage 2 commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

The three measured denial inputs were hashed directly from Git objects. The verified candidate source at `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96` matches Stage 2 on each of these inputs. The original approved SG-1 manifest is a separate artifact. R11-2 owns obtaining and validating that manifest and its exact delta once.

| Path                                      | PR #424 SHA-256                                                    | Stage 2 and candidate SHA-256                                      |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a1f687ad61c316c1ae719fc7e47f`   | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

R11-2 reported `Tests  1 failed | 52 passed (53)` on candidate `881aaf5` and `Tests  53 passed (53)` on the pinned PR control. It assigned recovery of the original patch or approval-bound manifest and full delta to David or the original R2-5 work-product holder. [R11-2 SG-1 and payment admission](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/d3f1b1ddaf7d0f3e6a184bc68192572ba2581ce3/docs/program/R11_2_SG1_AND_PAYMENT_ADMISSION.md)

## ACTION R11-4-LAND

Owner **David or the authorized holder of the protected PR #424 source**. Execute in this order.

1. The Actions holder records R11-3's all-jobs HG-1 PASS on the pinned PR head `5699489e3015207f7a167b350776c129ae294198`. The expected outputs are the completed Foundation and Coverage run URLs, exact source, and all job results. This step currently stops at AG-6.
2. R11-2 provides the reviewed SG-1 application evidence and exact successor SHA for advancing from the pinned PR head. Verify the approved artifact identity, the three bindings, all four source-check dispositions, admission 53/53 on the staged release source, and the admitted Stage 2 relationship. This step currently consumes the packaged SG-1 original-artifact recovery. Use that single verified successor and the reviewed SG-2 reconstruction.
3. The source holder fetches the authorized successor and PR source. Confirm both GitHub source refs still resolve the pinned PR head and `git merge-base --is-ancestor 5699489e3015207f7a167b350776c129ae294198 <verified-successor>` exits zero. In a detached checkout of the exact successor, run `npm ci` under Node 24 and `python -m pip install --require-hashes --only-binary=:all: -r recovery/monterey/requirements.lock` in the pinned isolated Python runtime. Run the two source guard files and four writer files listed above, followed by the exact successor workflow's local commands, including `npm run format:check`, `npm run check`, `npm run staging:plan` and its pinned Chromium browser command. Record output per scope. Expect the 21 retained guard cases and the 37 focused writer cases passing, plus successful canonical validation. Use the original dev-guard scope only if its exact inventory was recovered. Stop for any unexpected delta or failed validation.
4. The protected-source holder runs `git ls-remote origin refs/heads/codex/payment-reviewed-launch-integration refs/pull/424/head` immediately before the update and compares both values to the pinned SHA. Advance with an ordinary fast-forward update, `git push origin <verified-successor>:refs/heads/codex/payment-reviewed-launch-integration`. Resolve both refs again and confirm the exact commit on GitHub. The expected result is a matching successor SHA and a still-draft PR.
5. The Actions holder runs exact-head canonical validation on the resulting SHA and returns the completed jobs and readback with the promotion record. The writer owner considers acceptance on that evidenced head. Return any moved head or failed gate with its owner and evidence.

## Operational writer

The proposed promotion advances verified source provenance. Operational acceptance also consumes David's exact source-and-target writer decision, D1–D3 custody inputs, original broker acceptance prerequisites, genuine Auth/MFA and revocation, reviewed installation and least-privilege grants, and accepted exact-target receipt and independent recovery evidence.

The published boundary reads `"public.release_command": "INTERNAL_TEST_ONLY"` and `"public.release_workspace": "INTERNAL_TEST_ONLY"`. The pinned draft candidate reads `"installed": false`, `"genuineBearerAuth": "NOT_ACCEPTED"`, `"hosted": "NOT_RUN"`, `"D1": "INCOMPLETE"`, and `"D2": "SEPARATE_DECISION_REQUIRED"` / `"D3": "SEPARATE_DECISION_REQUIRED"`. R11-5 owns the current custody evidence. The writer checks here covered the development and Stage 2 sources. The writer remains **INTERNAL_TEST_ONLY**. [Invoice boundary](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [Commercial candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json)

The Round 6 custody branch, R7–R10 committed promotion records and reachable Git history yielded the IDs below. The history search found their earliest documented wording in R7-5, where each was already designated “Exact question unestablished.” The original Round 6 task record was unavailable. The owner or Round 6 record holder returns the exact original question and any response through David's private channel to DT. [Round 10 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f82ec3df07c6fafe00f6a3df77cec317a29f90e5/docs/program/R10_4_PROMOTION_AND_WRITER_ACCEPTANCE.md)

| Item  | Exact question | Owner                         |
| ----- | -------------- | ----------------------------- |
| PG-1  | Record gap     | David / Round 6 record holder |
| PG-2  | Record gap     | David / Round 6 record holder |
| PG-5  | Record gap     | David / Round 6 record holder |
| PG-7  | Record gap     | David / Round 6 record holder |
| PG-8  | Record gap     | David / Round 6 record holder |
| PG-9  | Record gap     | David / Round 6 record holder |
| PG-10 | Record gap     | David / Round 6 record holder |
| PG-12 | Record gap     | David / Round 6 record holder |
| PG-13 | Record gap     | David / Round 6 record holder |
| PG-14 | Record gap     | David / Round 6 record holder |

## Netlify and PostgreSQL evidence

R10-4 quoted the staging project metadata `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, `requiresPassword: false`, and `whichProjectsRequirePassword: null`. The repository describes the project-wide expectation as private production and previews or team login on all deploys. The R7–R10 evidence search yielded no original branch list, exact per-branch requirement or branch-specific readback. The Netlify access-control skill identifies the dashboard as the readback path. The Netlify account holder retrieves the original branch list and required state, then returns one sanitized required-versus-observed readback for every listed branch or deploy from Project configuration → General → Visitor access. AG-2 separately consumes an authorized candidate preview URL. [Netlify visitor access](https://app.netlify.com/projects/eaglevision-contractor-staging/configuration/general/#visitor-access)

Round 11 freshly fetched the historical hosted job logs. Each quotes `docker pull postgres:17`, `Test Files  29 passed (29)` and `Tests  740 passed | 1 skipped (741)`.

| Hosted disposable scope                              | Checkout printed by the job                                     | Job log                                                                                                                                             |
| ---------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Historical Foundation for PR #424 at head `5699489e` | `c01043b90b940aa52a28d8ee7f4dbaa9b36389ab`, GitHub PR merge ref | [Run 46126994231 / job 140923744749](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749) |
| Round 10 candidate PostgreSQL                        | `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96`                      | [Run 46361295605 / job 141656812550](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46361295605/job/141656812550) |
| Round 9 candidate PostgreSQL cited in R10-4          | `25d86bcd641959df7599c0e4b97f4bd5c1b400b2`                      | [Run 46350866462 / job 141623833663](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462/job/141623833663) |

The historical PR job logged `HEAD is now at c01043b Merge 5699489e3015207f7a167b350776c129ae294198 into 461a9017b526dae9bc3a88577fd5ad5b1c71963e`. Round 11 fetched `refs/pull/424/merge` and confirmed its tree and the pinned head's both resolve `b67b2a51cf7de6bbc3d55d7c208ea26fa7cec287`. `git diff --exit-code` exited zero between the two commits.

These meet the historical hosted disposable database regression scope. Fresh exact-head hosted CI consumes AG-6. Exact live-target PostgreSQL acceptance consumes AG-3 at the missing approved target criterion and live evidence step. David returns the precise criterion and the approved evidence from his signed-in session, or supplies access through the environment's secure secret settings for the approved read-only step.

## Issue #388 closing sequence

1. **Canonical gate validation — NOT RUN under AG-6.** R11-3 issued GATE NOT RUN for `5699489e3015207f7a167b350776c129ae294198`. David or the authorized GitHub Actions write holder runs ACTION HG-1 in a signed-in repo session and returns the exact-head job record.
2. **Protected-source promotion — FAIL.** The development reconstruction and its source verification are retrievable, and PR-source advancement stops at AG-6 then SG-1. David or the authorized PR #424 source holder owns **ACTION R11-4-LAND**.
3. **Operational writer acceptance — FAIL, INTERNAL_TEST_ONLY.** David owns the exact source/target acceptance after the promoted head, custody returns, broker prerequisites, Auth/MFA and revocation, reviewed installation and grants, and exact-target receipt and independent recovery evidence.

**Issue #388 is OPEN** pending exact-head hosted canonical validation, the packaged protected-source landing and operational writer acceptance.

No network approval card appeared in R11-4.
