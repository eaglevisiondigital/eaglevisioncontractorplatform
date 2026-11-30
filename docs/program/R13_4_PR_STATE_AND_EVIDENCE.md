# Round 13 handoff 4 — PR #424 and Issue #388 evidence

**PR #424 state PASS.** GitHub reported the same open draft at opening and closing. The exact-head payment control passed 53/53. Release-line payment admission is recorded separately below.

## GitHub PR state and no-move record

The GitHub pull-request metadata returned these fields at opening and at the closing read on November 30, 2026 at 12:06 p.m. CST, after R13-3 landed. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

```json
{
  "state": "open",
  "draft": true,
  "merged": false,
  "mergeable": true,
  "closed_at": null,
  "merged_at": null,
  "updated_at": "2026-11-28T08:41:28Z",
  "head": "codex/payment-reviewed-launch-integration",
  "head_sha": "5699489e3015207f7a167b350776c129ae294198",
  "base": "codex/invoice-checker-transition-author",
  "base_sha": "461a9017b526dae9bc3a88577fd5ad5b1c71963e"
}
```

`git ls-remote origin refs/heads/codex/payment-reviewed-launch-integration refs/pull/424/head` returned the same SHA for both refs at open and close. The GitHub reviews response was `{"reviews":[]}`. GitHub's conversation timeline shows `added 4 commits` on November 28, 2026 at 1:59:54 a.m. CST as its latest visible push, before this round. These reads evidence the unchanged head and draft status and no merge, ready transition or review acceptance during the round. R13-3 packaged the protected-source advance without moving the PR. [GitHub push event](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424#commits-pushed-078e50e)

```text
5699489e3015207f7a167b350776c129ae294198  refs/heads/codex/payment-reviewed-launch-integration
5699489e3015207f7a167b350776c129ae294198  refs/pull/424/head
```

## Predecessor chain

GitHub's pull-request metadata and advertised `refs/pull/<number>/head` agreed for all six entries. Each API read returned `state: open`, `draft: true`, `merged: false`, and `mergeable: true`. Every supplied head prefix matches.

| PR                                                                                   | GitHub head                                | Base branch and SHA                                                                           |
| ------------------------------------------------------------------------------------ | ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [#392](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/392) | `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0` | `codex/launch-continuation-fixture` at `af36a27e34b77bfef3700d7cd87fdb39c4dc50d5`             |
| [#393](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/393) | `8f498f2c657608c64d40a3527be13b47a189b7b7` | `codex/invoice-caller-reconciliation-proposal` at `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0`  |
| [#395](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/395) | `6063aea60588975bbe88c8ccf8b1d864721b7082` | `codex/invoice-caller-m1-author` at `8f498f2c657608c64d40a3527be13b47a189b7b7`                |
| [#399](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/399) | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` | `codex/invoice-caller-admission-proposal` at `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7`       |
| [#402](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/402) | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` | `codex/invoice-checker-qualification-successor` at `ec74da65382841eb20749873fc3873623be56eb2` |
| [#406](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/406) | `2c63cfd8175fe23d6c7f80a7879af9c73b27dceb` | `codex/invoice-checker-transition-author` at `461a9017b526dae9bc3a88577fd5ad5b1c71963e`       |

## Complete closing checks readback

GitHub's PR Checks tab selected `5699489e3015207f7a167b350776c129ae294198` and listed **26 succeeded, 9 failed, 2 cancelled**. The table includes `push` and `pull_request` jobs as displayed. The combined commit-status response `{"statuses":[]}` and the connector's pull-request-only workflow list cover narrower scopes. The opening job results matched the closing list. [GitHub checks](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424/checks)

| Workflow (event)                                           | Check                    | GitHub result | GitHub job ID                                                                                                                 |
| ---------------------------------------------------------- | ------------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Passport timeline preview (`push`)                         | local-preview            | failed        | [140923661656](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990149/job/140923661656) |
| Synthetic rehearsal compatibility (`push`)                 | synthetic-crypto48       | failed        | [140923661330](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990154/job/140923661330) |
| Foundation checks (`push`)                                 | verify                   | was cancelled | [140923729539](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990162/job/140923729539) |
| Foundation checks (`push`)                                 | postgres17               | succeeded     | [140923730161](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990162/job/140923730161) |
| Foundation checks (launch integration) (`push`)            | preflight                | succeeded     | [140927757914](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927757914) |
| Foundation checks (launch integration) (`push`)            | application (1, 33)      | succeeded     | [140927758164](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758164) |
| Foundation checks (launch integration) (`push`)            | application (2, 82)      | succeeded     | [140927758168](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758168) |
| Foundation checks (launch integration) (`push`)            | application (3, 106)     | succeeded     | [140927758076](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758076) |
| Foundation checks (launch integration) (`push`)            | application (4, 5)       | succeeded     | [140927758187](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758187) |
| Foundation checks (launch integration) (`push`)            | application (5, 3)       | succeeded     | [140927758098](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758098) |
| Foundation checks (launch integration) (`push`)            | application (6, 4)       | succeeded     | [140927758079](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758079) |
| Foundation checks (launch integration) (`push`)            | application (7, 82)      | succeeded     | [140927758167](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758167) |
| Foundation checks (launch integration) (`push`)            | application (8, 33)      | succeeded     | [140927758235](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758235) |
| Foundation checks (launch integration) (`push`)            | browser (1)              | succeeded     | [140927758146](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758146) |
| Foundation checks (launch integration) (`push`)            | browser (2)              | succeeded     | [140927758056](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758056) |
| Foundation checks (launch integration) (`push`)            | browser (3)              | succeeded     | [140927758110](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758110) |
| Foundation checks (launch integration) (`push`)            | postgres17               | succeeded     | [140927758080](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161/job/140927758080) |
| Proof of Work documentation preview (`push`)               | local-preview            | succeeded     | [140923661550](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990163/job/140923661550) |
| Passport timeline preview (`pull_request`)                 | local-preview            | failed        | [140923674688](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994172/job/140923674688) |
| Synthetic rehearsal compatibility (`pull_request`)         | synthetic-crypto48       | failed        | [140923674486](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994184/job/140923674486) |
| Proof of Work documentation preview (`pull_request`)       | local-preview            | succeeded     | [140923674584](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994188/job/140923674584) |
| Cycle 17 retained daily workspaces (`pull_request`)        | bounded-integration      | succeeded     | [140923741190](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994209/job/140923741190) |
| Original verify scope coverage supplement (`pull_request`) | preflight                | succeeded     | [140925798836](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798836) |
| Original verify scope coverage supplement (`pull_request`) | application (1)          | succeeded     | [140925798858](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798858) |
| Original verify scope coverage supplement (`pull_request`) | application (2)          | failed        | [140925798985](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798985) |
| Original verify scope coverage supplement (`pull_request`) | application (3)          | failed        | [140925798839](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798839) |
| Original verify scope coverage supplement (`pull_request`) | application (4)          | succeeded     | [140925798863](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798863) |
| Original verify scope coverage supplement (`pull_request`) | application (5)          | succeeded     | [140925798867](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798867) |
| Original verify scope coverage supplement (`pull_request`) | application (6)          | failed        | [140925798904](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798904) |
| Original verify scope coverage supplement (`pull_request`) | application (7)          | succeeded     | [140925798889](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798889) |
| Original verify scope coverage supplement (`pull_request`) | application (8)          | failed        | [140925798883](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798883) |
| Original verify scope coverage supplement (`pull_request`) | browser (1)              | succeeded     | [140925798699](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798699) |
| Original verify scope coverage supplement (`pull_request`) | browser (2)              | succeeded     | [140925798892](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925798892) |
| Original verify scope coverage supplement (`pull_request`) | browser (3)              | succeeded     | [140925799034](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140925799034) |
| Original verify scope coverage supplement (`pull_request`) | complete-native-coverage | failed        | [140930202800](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140930202800) |
| Foundation checks (`pull_request`)                         | verify                   | was cancelled | [140923744477](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744477) |
| Foundation checks (`pull_request`)                         | postgres17               | succeeded     | [140923744749](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749) |

## Payment-admission comparator

Both scopes ran the four-file source admission suite. The exact PR head used Node `v24.22.3`, Vitest `5.0.5`, and `package-lock.json` SHA-256 `038f80c378263f8c961930661d03801e55d882ad54c5929095234aea3306ce6d`. The checkout initially lacked referenced historical author objects. The first attempt ended at `fatal: bad object 96b654ee16c229653cb1c046c579af77573b045a`. Fetching the advertised refs populated those objects. The detached checkout used the Git index's file modes and `git diff --exit-code` exited 0 before the test replay. The source and suite were unchanged.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test -- --maxWorkers=2 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

**Exact PR #424 control** at `5699489e3015207f7a167b350776c129ae294198`, exit 0. [PR source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/5699489e3015207f7a167b350776c129ae294198)

```text
Test Files  4 passed (4)
     Tests  53 passed (53)
  Duration  8.27s (tests 95%, import 3%, transform 1%)
```

**Round 13 consolidated release candidate** at `c605271989c3d10c3aa1fac89740e774e37850ee`, exit 1 from R13-3's execution. GitHub resolved the branch at the tested commit and independently resolved the commit object. [Corrected release candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)

```text
FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
❯ verify tests/launch-caller-payment-integration.test.ts:143:31
Test Files  1 failed | 3 passed (4)
     Tests  1 failed | 52 passed (53)
  Duration  17.76s (tests 94%, import 4%, transform 1%)
```

The Round 12 closing record quoted 53/53 for the exact PR and 52/53 for the release line. R13-3's first Round 13 candidate run recreated the release result at `a4340959a7a171500387ecde07888172b416facd` with `Tests  1 failed | 52 passed (53)`. The intermediate sender integration `689f012f895cf0e4f401a85efdeac172785ed69c` produced `Tests  2 failed | 51 passed (53)`. The added failure, `binds the combined sources to exact author objects and retains finite payment admission`, rejected modified bytes in `tests/database/release.test.ts` at `tests/launch-invoice-payment-source.test.ts:149:9`. The composition pins its SHA-256 to `ce4d30e4b46343f11e3b3e6ee548efb503fa03f64b09f745148f28c65bbe7ce5`. The intermediate tree held `b5a281dcea53ae65052cb417eb3801794cf4d1ffa9d9cddc0169e07dfbe7d573`. The corrected integration restored the pinned file and put the Reply-To checks in a dedicated suite. The final candidate run reproduced 52/53. The original SG-1 trigger binding still differs, so neither closing count moved from Round 12. [Round 12 closing comparator](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#full-payment-admission) · [Intermediate integration commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/689f012f895cf0e4f401a85efdeac172785ed69c)

## Issue #388 evidence base

GitHub returned `state: open`, `closed_at: null` for Issue #388. The correction source #393, checker #399, and transition #402 resolved at the full SHAs in the predecessor table. `git --no-replace-objects merge-base --is-ancestor <correction> <PR-head>` exited 0 for all three. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

| Item                                 | GitHub verification and evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stage 2 successors and canonical fix | GitHub advertised `refs/heads/codex/pr424-canonical-ci-fix` and resolved its commit to `d3592659004ae787966452d3fc1b2db8c6f34678`, whose only parent is the exact PR head. The supplied spelling `codex/pr-424-canonical-ci-fix` returned no matching ref. Round 12 records that the Stage 2 decision remains bound to the verified successor. The historical exact-head `preflight` logged `All matched files use Prettier code style!`, `Ran 105 tests in 1.883s`, `OK`. Its overall `verify` logged `PREFLIGHT: success`, `APPLICATION: failure`, `BROWSER: success`, and `Process completed with exit code 1`. [Stage 2 commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [Preflight](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46237875548/job/141267821157) · [Verify](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46237875548/job/141273128086) · [Round 12 approval record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2f3921959e15a2b1a75dc12107e3591411d901a6/docs/program/R12_4_PROMOTION_AND_WRITER_ACCEPTANCE.md#stage-2-admission-and-release-source) |
| Rehearsal                            | GitHub advertised `refs/heads/ci/pr424-rehearsal-ubuntu24` at `4b5fa2bad7a5c276630537208cf4052f9d8e20f6`, and the commit endpoint resolved the same SHA. The exact-head historical run succeeded in `1m 16s`. Its `synthetic-crypto48` job logged `Ran 105 tests in 1.307s`, `OK`, `Test Files 2 passed (2)` and `Tests 9 passed (9)`. [Commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/4b5fa2bad7a5c276630537208cf4052f9d8e20f6) · [Job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46211380139/job/141185661756)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| SG-2 promotion record                | GitHub returned HTTP 422, `No commit found for SHA: 8a9c4a2b`. No advertised ref matches that prefix. The separate reconstruction ref `refs/heads/codex/r6-3-issue-388-promotion` and commit both resolved at `f01a8007cad5b44718d5e7869ce38a262bb92e6d`. Its document SHA-256 was `dc7a9d5ee5227bce2b29479665e7144d522709d8511ba591bbf4b06ab6a04d81`. Local verification returned `SG-2 reconstruction file digests: 7/7 equal to exact PR Git blobs`. The original R3-4 record and 107-case inventory remain with the historical record holder. [Round 12 disposition](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2f3921959e15a2b1a75dc12107e3591411d901a6/docs/program/R12_4_PROMOTION_AND_WRITER_ACCEPTANCE.md#github-landing-and-round-11-disposition) · [SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md)                                                                                                                                                                                                                                                                            |

R13-3 verified the Stage 2 decision remains bound to `d3592659004ae787966452d3fc1b2db8c6f34678`. At closing, the `codex/r13-3` branch ref and GitHub commit independently resolved to `f79484cdd6a8a683bd87741b263c11f3f9172cb7`. Its three-part statement records canonical validation `NOT RUN under AG-6`, protected-source promotion `FAIL` pending HG-1 and SG-1, and operational writer acceptance `FAIL, INTERNAL_TEST_ONLY`. David or the authorized protected-source holder owns ACTION R13-3-LAND after HG-1 and SG-1. This was a packaged outcome, with the PR source and Issue #388 state verified above. [R13-3 action and three-part statement](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md#three-part-statement)

No Round 13 approval card was posted in R13-4.
