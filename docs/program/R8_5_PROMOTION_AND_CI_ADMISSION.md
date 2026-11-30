# Round 8 Issue #388 promotion and CI admission

## Established Round 7 state

The bundle carries David's 09:23 CST approval for Issue #388 protected-source
promotion, admission of the exact Stage 2 successor, and application of the
exact `a48c6b81` patch to PR #424's `5699489e` source.

Git advertised `refs/heads/codex/r7-5` at `ede0afce3325902a06f03b3f56fab7ce9545af4e`,
and the GitHub commit API independently returned that SHA. The committed Round 7
record gives the following four dispositions. [Round 7 R7-5 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ede0afce3325902a06f03b3f56fab7ce9545af4e/docs/program/R7_5_PROMOTION_AND_CI_ADMISSION.md)

| Item                 | Verbatim predecessor evidence                                                                                                                                                | Established state                                                                                                                                                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Issue #388 promotion | “The correction is verified on the development chain and the reconstructed promotion record is on the handoff branch. The commercial writer remains **INTERNAL_TEST_ONLY**.” | The labeled SG-2 reconstruction is retrievable on `codex/r6-3-issue-388-promotion` at `f01a8007cad5b44718d5e7869ce38a262bb92e6d` and in the R7-5 ancestry at `534fa446375d41b14699ec2789e67e621af369f8`. GitHub resolved the branch and the two commits. The PR source lacks the record. |
| Patch `a48c6b81`     | “The GitHub commit API returned HTTP 422 and `No commit found for SHA: a48c6b81`. The retrievable Round 6 admission record confirms no prior patch reconstruction.”          | SG-1 remains open at reconstruction and application. The current GitHub commit lookup repeated HTTP 422. After fetching 615 GitHub branch refs and 595 pull-request head refs, `git rev-parse --verify 'a48c6b81^{commit}'` returned `fatal: Needed a single revision`.                  |
| Stage 2 admission    | “The admitted Stage 2 source at […] remains a direct successor with sole parent `5699489e3015207f7a167b350776c129ae294198`.”                                                 | The existing decision and admitted source remain in place. Current GitHub still advertises `codex/pr424-canonical-ci-fix` at `d3592659004ae787966452d3fc1b2db8c6f34678`, and its commit independently resolves.                                                                          |
| HG-1                 | “No fresh HG-1 run was dispatched.”                                                                                                                                          | The package is retrievable. A completed fresh canonical run on the resulting PR source head remains outstanding under AG-6.                                                                                                                                                              |

Git advertised `refs/pull/424/head` and `refs/heads/codex/payment-reviewed-launch-integration`
at `5699489e3015207f7a167b350776c129ae294198`. GitHub PR metadata reports `state: open`,
`draft: true`, `merged: false` and the same `head_sha`. Issue #388 reports `state: open`.
[PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)
[Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

R8-1's GitHub-verified failure register confirms the R7-5 item dispositions and
records HTTP 403 for the original Round 7 Codex task. The Netlify and live-PG
item wording remain absent from the accessible records.
[R8-1 failure register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/4accffb41d4b90400ff467c94dd9c4bf87e0f61b/docs/program/R8_1_FAILURE_REGISTER.md)

## Promotion validation and writer decision

The existing labeled SG-2 reconstruction was used as the record. The original
R3-4 document remains unavailable. Its consistency table identifies the exact
development ancestry, protected paths and historical evidence.
[SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)

Fresh `git merge-base --is-ancestor` checks exited 0 for each of these commits
against the verified PR source. GitHub's commit API returned each same SHA.

| Reviewed change              | Commit                                     | Direct parent                              |
| ---------------------------- | ------------------------------------------ | ------------------------------------------ |
| Caller-bound source          | `8f498f2c657608c64d40a3527be13b47a189b7b7` | `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0` |
| Source checker               | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` | `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7` |
| Preserved fixture transition | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` | `ec74da65382841eb20749873fc3873623be56eb2` |

The seven protected-path SHA-256 values on the R7-5 promotion source matched the
prior reconstruction table. The functional diff from the PR source to the
promotion record was empty. The two additional paths were the SG-2 reconstruction
and the R7-5 evidence document. The caller client, caller connection, SQL and
Auth digests also matched the source-author approval recorded on Issue #388.
[Source-author approval](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)

| Local scope at verified R7-5 promotion source | Command                                                                                                                                                                                                                                 | Fresh terminal evidence                                                                                                                                                              |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Round 5 retained guard                        | `npx --no-install vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2`                                                                                                  | `Test Files  2 passed (2)`, `Tests  21 passed (21)`, `Duration  3.15s`                                                                                                               |
| Focused development writer                    | `npx --no-install vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2` | `Test Files  4 passed (4)`, `Tests  37 passed (37)`, `Duration  4.33s`                                                                                                               |
| Round 2 historical development guard          | Exact command and test manifest unestablished.                                                                                                                                                                                          | The bundle records 107 passing cases. Clearance to reproduce that selection requires the Round 2 guard command or its complete recorded case list.                                   |
| Canonical local recovery                      | `npm run test:recovery` with Python 3.13.16 and the hash-locked canonical requirements                                                                                                                                                  | `Ran 105 tests in 2.363s`, `OK`                                                                                                                                                      |
| Local synthetic compatibility rehearsal       | Pinned Python 3.14.2, hash-locked rehearsal dependencies, package check and two property P1 Vitest suites                                                                                                                               | `Public synthetic ZIP SHA-256: 32cb88f123e0fd776986f32d8508c913dbedc1ac977779708d1ba7218bbb8d59`, `Ran 105 tests in 2.295s`, `OK`, `Test Files  2 passed (2)`, `Tests  9 passed (9)` |

The historical Ubuntu 24.04 rehearsal job independently confirms checkout
`4b5fa2bad7a5c276630537208cf4052f9d8e20f6`, `Ran 105 tests in 1.307s`, and
`Tests  9 passed (9)`. It covers the isolated compatibility rehearsal.
[Historical Ubuntu 24.04 rehearsal](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46211380139/job/141185661756)

The separately selected local preflight commands on the promotion source emitted
the following. Lint reported `2 problems (0 errors, 2 warnings)`. Recovery within
this preflight emitted `Ran 105 tests in 5.464s` and `OK`. Build emitted
`✓ built in 1.12s`. The offline staging plan emitted `"hostedActions": "NONE"`.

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
PASS test:recovery
PASS build
PASS staging:plan
```

The first guard invocation emitted `1 failed | 20 passed (21)` and
`fatal: path 'docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json' exists on disk, but not in 'e007bb28c528839e747a59a1e5407f278430fc01'`.
The shared Git fetch populated the exact missing historical object. The three
reviewed regular payment source files were set to their required workspace mode 0644. Git reported an empty worktree diff before the passing rerun.

The reconstructed step records accepted development-source identity. The public
release command and release workspace both remain `INTERNAL_TEST_ONLY`. The
commercial candidate records `installed: false`, `genuineBearerAuth: NOT_ACCEPTED`,
and hosted acceptance `NOT_RUN`. Operational writer acceptance consumes David's
exact source- and target-bound writer decision, D1–D3 custody, genuine Auth/MFA
and revocation evidence, reviewed installation and least-privilege grants, and
independent acceptance of exact-target installation, receipt and recovery.
[Invoice boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json)
[Writer candidate](../COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json)

The Round 6 task record and exact itemized PG questions were unavailable. The
R7-5 and R7-6 records carry these IDs as David-held. The Round 6 record holder
supplies the original itemized extract so each private return can be matched to
its actual question. [Round 7 closing register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0bc5b4ebfd97f8fe8a2e65259d0dbf4fd208b785/docs/release/R7-6_FINAL_ACCEPTANCE.md)

| Item  | Disposition                               |
| ----- | ----------------------------------------- |
| PG-1  | David-held. Exact question unestablished. |
| PG-2  | David-held. Exact question unestablished. |
| PG-5  | David-held. Exact question unestablished. |
| PG-7  | David-held. Exact question unestablished. |
| PG-8  | David-held. Exact question unestablished. |
| PG-9  | David-held. Exact question unestablished. |
| PG-10 | David-held. Exact question unestablished. |
| PG-12 | David-held. Exact question unestablished. |
| PG-13 | David-held. Exact question unestablished. |
| PG-14 | David-held. Exact question unestablished. |

**ACTION R8-5-LAND.** Once SG-1 supplies the approved patch and the ordered
Stage 2 validation accepts its resulting head, the authorized PR #424 source
holder advances `codex/payment-reviewed-launch-integration` from its then-verified
head with the verified patch and the reviewed SG-2 record. The holder reruns the
21-check guard there and returns the GitHub-resolved branch, commit and guard
output. Use the resulting PR head in HG-1.

## SG-1 comparison and exact Stage 2 source

The Round 6 admission record resolves on `codex/r6-4-ci-admission` at
`f1afdad2c419a5950cee42a3f4770c8acb6a4091`. It and the R7-5 evidence report
that a prior reconstruction never reached retrievable form.
[Round 6 admission](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md)

| Verified R2-5 description                                         | Current corroboration                                               | Reconstruction remainder                                                                              |
| ----------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 105/105 Python tests                                              | Fresh synthetic rehearsal emits `Ran 105 tests in 2.295s` and `OK`. | Test count provides no unique approved source delta.                                                  |
| TypeScript 9/9                                                    | Fresh rehearsal emits `Tests  9 passed (9)`.                        | Test count provides no unique approved source delta.                                                  |
| Three exact source bindings needed by five retained-source checks | Three actual denial inputs are recorded below.                      | Required approved target bytes, exact path-to-digest manifest and complete diff remain unestablished. |

The exact admitted Stage 2 commit at `d3592659004ae787966452d3fc1b2db8c6f34678`
has sole parent `5699489e3015207f7a167b350776c129ae294198`, tree
`3069a88a0f455518490951b19c26bdaf8b22c075`, and `.github/workflows/ci.yml` blob
`86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8`. The original PR's workflow blob is
`198f068c05c78fa9a8bc3d69d126e560d7228abf`. The three observed denial inputs
and exact head pair were handed to R8-4 for failure diagnosis.
[Admitted Stage 2 source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

After the R8-4 evidence landed, `git ls-remote` and an independent GitHub commit
lookup both resolved `codex/r8-4` at `78ba46dc0dd78dd0d06de36b0c33318967993f7f`.
`git diff --exit-code d3592659..codex/r8-4 -- . ':!docs'` exited 0 and the workflow
blob remained `86b2b92d0ddf49e7e4fa52dad37f36a5e5eb6fa8`. The executable
successor admission therefore stays at the exact approved source.
[R8-4 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/78ba46dc0dd78dd0d06de36b0c33318967993f7f/docs/program/R8_4_STAGE_2_EVIDENCE.md)

| Denial input                              | SHA-256 at PR #424                                                 | SHA-256 at admitted Stage 2                                        |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

SG-1 stops at the equivalence check before application. The verified expectation
is the approved three exact targets and the approved diff. The observed inputs
show only actual before and after hashes at the denial points. The Round 2 record
holder or David can clear this with the original patch bytes or the exact approved
binding manifest and diff. Hosted and local checks still see the same retained
source denials. No protected binding was changed.

## Netlify and PostgreSQL evidence

The retained Round 7 engineering records did not establish the requested Netlify
protection, named branches, required state or their per-branch opening state. The
connected read-only project response for `eaglevision-contractor-staging` emitted
`requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, and
`requiresPassword: false`. The tool returns project visitor access controls and
omits per-branch build settings. The Netlify account holder can return a sanitized
dashboard read-back for the branches and protection named in the original Round 7
record once that record is supplied.
[Repository's protected staging preflight](../NETLIFY_ACTION_TIME_PREFLIGHT_STATUS.md)

The connected view of up to five recent deploys showed one historical
`deploy-preview` record with `state: error`, `error: Deploy canceled`,
`deployUrl: null`, and `hasActiveDeploys: false` for the project. AG-2 separately
consumes an authorized candidate preview and its URL from the hosting holder.

The retained Round 7 engineering records do not identify a separate live-PG
requirement beyond the candidate CI and listed access gaps. The GitHub job log
for `141490732136` emitted `docker pull postgres:17`, checkout
`0ec2415d8733c7a8fa4d2111db154e65f19c6eae`, `Test Files  29 passed (29)`, and
`Tests  740 passed | 1 skipped (741)`. This closes the hosted disposable PostgreSQL
17 line for the historical R7-4 candidate. The exact-target live production line
consumes AG-3 and the missing live-PG acceptance item. David can supply the
itemized requirement and return the separately authorized evidence in his own
session or enter the production access token in the Codex environment's secrets
settings.
The fresh canonical hosted PostgreSQL line consumes AG-6 and the completed HG-1
run output on the resulting PR head. [Historical candidate PostgreSQL job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105/job/141490732136)

Round 8 hosted disposable PostgreSQL on the R8-3 branch independently emitted
checkout `866351f842e779b4e57b98524cf15c55bb0bbd1f`,
`Test Files  29 passed (29)`, and `Tests  740 passed | 1 skipped (741)`.
That fresh scope belongs to the R8-3 head. [Round 8 hosted PostgreSQL job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299/job/141588313521)

## Hosted gate and issue closure

ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage).

AG-6 belongs to the operator with hosted GitHub access, using David's signed-in
session if he is the holder. The exact-head command package is complete for the
current verified PR head. Refresh the head after ACTION R8-5-LAND. Historical
Foundation run `46126994231` has `verify: cancelled` and `postgres17: success`.
Coverage run `46126994213` has `complete-native-coverage: failure`. A new HG-1 run
is outstanding. [Historical Foundation](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231)
[Historical Coverage](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213)

**Issue #388 remains open** pending the exact source landing, exact-head canonical
gate evidence and David's separate operational writer acceptance.
