# Round 10 Issue #388 promotion and writer acceptance

## Round 9 predecessor

GitHub advertised `codex/r9-5` at `912cdc79d156c3bd92f0e47ab1667d2f407ccb84`. The fetched commit records the following dispositions. [R9-5 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/912cdc79d156c3bd92f0e47ab1667d2f407ccb84/docs/program/R9_5_PROMOTION_AND_CI_ADMISSION.md)

| Item                       | R9-5 record                                                                                   | State carried into R10-4                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Protected-source promotion | “PASS, development promotion record.”                                                         | The labeled SG-2 reconstruction landed on its development branch. The PR source still needs the ordered promotion.                    |
| Approved CI patch          | “The exact equivalence comparison stops before patch application.”                            | SG-1 open at the approved patch, bindings and delta. R10-2 owns that evidence.                                                        |
| Stage 2 admission          | “The existing admission decision remains tied to `d3592659004ae787966452d3fc1b2db8c6f34678`.” | Admitted source resolves. Retained-source denials still consume SG-1.                                                                 |
| Netlify branch protections | “The project connector omits per-branch settings.”                                            | Project-level readback landed. The exact branch list, required protections and per-branch readback remain missing.                    |
| Live PostgreSQL evidence   | “PASS, hosted disposable PostgreSQL.”                                                         | Disposable service results landed. Exact live-target acceptance still consumes AG-3. Fresh canonical hosted PostgreSQL consumes AG-6. |

GitHub advertises `refs/pull/424/head` and `refs/heads/codex/payment-reviewed-launch-integration` at `5699489e3015207f7a167b350776c129ae294198`. The PR API returned `state: open`, `draft: true`, and `merged: false`. The issue API returned `state: open`. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

## SG-2 development reconstruction and source verification

The existing labeled SG-2 reconstruction is retrievable from GitHub on `codex/r6-3-issue-388-promotion` at `f01a8007cad5b44718d5e7869ce38a262bb92e6d`. R9-5 carries the same document. The original R3-4 record remains unavailable. The reconstruction records its reported local qualification. [SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)

| Reconstructed element       | Round 10 verification                                                                                                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caller-bound source         | GitHub's #393 ref is `8f498f2c657608c64d40a3527be13b47a189b7b7`, direct parent `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0`.                                                                                        |
| Source checker              | GitHub's #399 ref is `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c`, direct parent `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7`.                                                                                        |
| Retained fixture transition | GitHub's #402 ref is `461a9017b526dae9bc3a88577fd5ad5b1c71963e`, direct parent `ec74da65382841eb20749873fc3873623be56eb2`.                                                                                        |
| Exact development source    | All three `git merge-base --is-ancestor` checks against the pinned #424 head exited 0. The diff from #424 to the verification checkout, excluding `docs/`, exited 0.                                              |
| Protected paths             | Fresh `sha256sum` matched all seven SG-2 values. The caller client, caller connection, SQL and Auth values independently match the recorded source-author decision.                                               |
| Round 2 development guard   | The bundle carries 107 passing cases. The historical case selection, command and original output remain unestablished. The Round 2 record holder needs to return the guard transcript or complete case inventory. |
| Retained Issue #388 guard   | The current two-file source guard was run against the verified development promotion checkout. See the 21-case output below.                                                                                      |

[Recorded source-author decision](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)

```text
94aa164e60c780cb53f8658b16c57bc9c17da5d9469c73f9d73cab627dcea694  server/invoices/commercial-draft-client.ts
3d892a8ae7757a6f480fde4638f17f4b642436ba728446dfd84811590be0aeed  server/invoices/commercial-caller-connection.ts
af67c7836222779cd8322c08b3d5a72816760abc345a9d45cab97f85beacd133  scripts/invoice-caller-source-admission.mjs
bf366bff56157c0b94c174c91d8a9fbc76cb95e836d9387a2d61104e44fc873a  tests/launch-invoice-payment-source.test.ts
6b803d33d5c8b9ca02abcbce59b8796f9691b44a82c97290974ea9a4a2892d69  tests/invoice-caller-migration-source.test.ts
da35d098727eff68ae7905c3709d6982cf89560cae538923f5d7e570dab0306e  server/invoices/commercial-drafts.proposed.sql
709018249d889504b860e4cf0f4caa5cbdd1c2b04f58c53226f4499c68fd46d6  server/customer/broker-auth.ts
```

## Local validation and writer disposition

The test checkout is based on the R9-5 development record. Its comparison to the pinned #424 source outside `docs/` was empty. The lock install reported `added 259 packages in 7s`. Git index file modes and complete GitHub branch objects were restored before running source checks. The standalone guard and writer commands each exited zero.

| Scope                             | Command                                                                                                                                                                                                                                   | Terminal output                                                                                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Retained Issue #388 guard         | `vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2`                                                                                                                     | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  3.24s`                                                                                                               |
| Focused development writer        | `vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2`                    | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  3.02s`                                                                                                               |
| Canonical local recovery          | `npm run test:recovery` with CPython 3.13.16 and hash-locked canonical dependencies                                                                                                                                                       | `Ran 105 tests in 2.605s`, `OK`                                                                                                                                                      |
| Synthetic compatibility rehearsal | Package `--check`, reviewed dependency verifier, Python unittest discovery, and `vitest run tests/property-p1-backup.test.ts tests/property-p1-mailbox.test.ts --maxWorkers=2` with CPython 3.14.2 and hash-locked rehearsal dependencies | `Public synthetic ZIP SHA-256: 32cb88f123e0fd776986f32d8508c913dbedc1ac977779708d1ba7218bbb8d59`, `Ran 105 tests in 2.809s`, `OK`, `Test Files  2 passed (2)`, `Tests  9 passed (9)` |

The remaining local canonical preflight commands each exited zero.

```text
format:check exit=0
All matched files use Prettier code style!
lint exit=0
2 problems (0 errors, 2 warnings)
typecheck exit=0
types:check exit=0
migrations:check exit=0
property:check exit=0
customer:check exit=0
customer:requests:check exit=0
customer:broker:check exit=0
features:check exit=0
Feature evidence: 25 records; 1638 source files inventoried.
Approved design: 5 exact files; 13 source bindings.
build exit=0
✓ built in 1.05s
staging:plan exit=0
"hostedActions": "NONE"
```

Direct calls to the existing finite invoice caller checker on the same verified development source also returned these results.

```text
PASS server/invoices/commercial-draft-client.ts
PASS tests/database/commercial-invoice-drafts.test.ts
PASS tests/commercial-invoice-client.test.ts
PASS tests/commercial-invoice-client-adversarial.test.ts
PASS tests/commercial-invoice-client-reconciliation.test.ts
```

The development promotion establishes exact source provenance. The writer stays **INTERNAL_TEST_ONLY**. The checked-in invoice boundary marks both public release functions `INTERNAL_TEST_ONLY`. The candidate records `installed: false`, `genuineBearerAuth: NOT_ACCEPTED`, `hosted: NOT_RUN`, `D1: INCOMPLETE`, and `D2` and `D3: SEPARATE_DECISION_REQUIRED`. David owns the exact source/target writer decision and custody returns. The operational acceptance package consumes the broker prerequisites, genuine Auth/MFA and revocation evidence, reviewed installation and least-privilege grants, and exact-target receipt and independent recovery acceptance. [Invoice boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [Commercial candidate](../COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json) · [Owner decision register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/358#issuecomment-6839463130)

The available Round 6 custody, Round 7–9 promotion and closing records, the public owner decision register, and the Git branch-history search for these IDs did not return the original itemized Round 6 PG questions. Each disposition is a record gap. David or the Round 6 task-record holder returns the original question and any response through David's private route to DT.

| ID    | Disposition                  | Owner |
| ----- | ---------------------------- | ----- |
| PG-1  | Exact question unestablished | David |
| PG-2  | Exact question unestablished | David |
| PG-5  | Exact question unestablished | David |
| PG-7  | Exact question unestablished | David |
| PG-8  | Exact question unestablished | David |
| PG-9  | Exact question unestablished | David |
| PG-10 | Exact question unestablished | David |
| PG-12 | Exact question unestablished | David |
| PG-13 | Exact question unestablished | David |
| PG-14 | Exact question unestablished | David |

## Admitted Stage 2 source

GitHub advertises `codex/pr424-canonical-ci-fix` at `d3592659004ae787966452d3fc1b2db8c6f34678`. Its sole parent is `5699489e3015207f7a167b350776c129ae294198`, tree `3069a88a0f455518490951b19c26bdaf8b22c075`, and `.github/workflows/ci.yml` blob `86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8`. The corresponding pinned PR workflow blob is `198f068c05c78fa9a8bc3d69d126e560d7228abf`. GitHub’s commit API returned the same Stage 2 SHA. The bundle spells the branch `codex/pr-424-canonical-ci-fix`. GitHub uses `codex/pr424-canonical-ci-fix`. R10-2 found SG-1 open and made no executable successor changes. Its candidate payment-admission run was `52 passed | 1 failed (53)`, with `53 passed (53)` on the pinned PR control. David or the original Round 2 record holder supplies the approved artifact or exact manifest plus full diff. The admission stays on the existing successor. [R10-2 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc/docs/program/R10_2_SG1_AND_PAYMENT_ADMISSION.md) · [Admitted source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

Fresh `git show <ref>:<path> | sha256sum` returned the three measured denial-input bindings. The approved patch manifest is a separate SG-1 record.

| Path                                      | Pinned #424 SHA-256                                                | Admitted Stage 2 SHA-256                                           |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a1f687ad61c316c1ae719fc7e47f`   | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

## Netlify protections and hosted PostgreSQL

Fresh Netlify project metadata for `eaglevision-contractor-staging` returned `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, `requiresPassword: false`, and `whichProjectsRequirePassword: null`. Per-branch assurance stops at a record gap. R7–R9 evidence and the connector omit the original branch list, exact requested protection, required state and observed readback for each branch. The Netlify account holder retrieves the original request and returns a sanitized comparison of required vs. observed protection for each named branch from Project configuration → General → Visitor access. AG-2 separately consumes an authorized candidate preview URL. [Project visitor access](https://app.netlify.com/projects/eaglevision-contractor-staging/configuration/general/#visitor-access)

GitHub returned the historical hosted R9-3 PostgreSQL job log for run `46350866462`, job `141623833663`. It shows `docker pull postgres:17`, checkout `25d86bcd641959df7599c0e4b97f4bd5c1b400b2`, `Test Files  29 passed (29)` and `Tests  740 passed | 1 skipped (741)`. That evidence covers R9-3's disposable hosted Docker service. The fresh exact-head canonical PostgreSQL job consumes AG-6. The live acceptance step also lacks the original exact-target criterion and target evidence under AG-3. David returns that criterion and its approved evidence through his own signed-in session or the environment's secure access route. [Hosted disposable PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46350866462/job/141623833663)

## Issue #388 closing sequence

1. **Canonical gate validation — NOT RUN under AG-6.** R10-3 determined that the pinned Foundation workflow lacks manual dispatch and a fresh full exact-head rerun was unavailable through the active environment. David or the hosted GitHub Actions write holder executes HG-1 and returns the completed exact-head job record. [R10-3 HG-1 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/22176dd2eb6853a3008603d9da6d574ee1bad323/docs/release/R10-3_HG-1.md)
2. **Protected-source promotion — NOT LANDED on the PR source.** The development SG-2 evidence is retrievable. The first stopping step is the exact-head HG-1 PASS under AG-6. The subsequent successor advancement also consumes SG-1 from R10-2. David or the authorized PR #424 source holder owns ACTION R10-4-LAND below.
3. **Operational writer acceptance — INTERNAL_TEST_ONLY.** David owns exact source/target acceptance after the promoted head, custody returns, broker prerequisites, Auth/MFA and revocation, reviewed installation/grants, and accepted exact-target receipt and recovery evidence.

**ACTION R10-4-LAND.** After the verified R10-3 HG-1 PASS on the pinned PR source and R10-2's approved SG-1 and Stage 2 evidence, the authorized source holder advances `codex/payment-reviewed-launch-integration` from its GitHub-verified head using the approved successor and reviewed SG-2 record. Run the retained guard and canonical validation against the resulting state and resolve both the branch ref and commit on GitHub. Provide the resulting SHA and evidence to the gate owner for the exact-head check. PR #424 stays draft through this action.

**Issue #388 remains OPEN** pending fresh HG-1 PASS, protected-source promotion to the PR source, and operational writer acceptance. No R10-4 network approval card was posted.
