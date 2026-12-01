# Round 18 canonical gate

**GATE NOT RUN (AG-6).** The direct authenticated GitHub Actions route was unavailable. R18-1 closed its access diagnostic in form B. Its fresh direct API request failed at the environment proxy, and the published policy did not include `api.github.com`. An owner proof of restored direct authenticated access had not arrived at this handoff's close. The GitHub connector read the repository and runs. It exposes failed-job and individual-job reruns, neither of which runs all jobs.

## Pre-run state

The GitHub connector returned `state: open`, `draft: true`, `merged: false`, and `head_sha: 5699489e3015207f7a167b350776c129ae294198` for [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424). Independently, `git ls-remote origin refs/pull/424/head` returned `5699489e3015207f7a167b350776c129ae294198 refs/pull/424/head`. This is the required comparator.

The checked-out commit and the connector's exact-ref file read agreed on the canonical job inventory. The [canonical workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/ci.yml) is `Foundation checks`, with blob `198f068c05c78fa9a8bc3d69d126e560d7228abf`. It has exactly these two jobs.

| Job | Runner and limit | Scope |
| --- | --- | --- |
| `verify` | `ubuntu-latest`, 45 minutes | Formatting, `npm run check`, staging plan, Chromium/browser tests, and synthetic artifacts |
| `postgres17` | `ubuntu-latest`, 10 minutes | Disposable PostgreSQL 17, database preparation, types, Chromium, native database tests, and synthetic artifacts |

The workflow declares `permissions: contents: read` and uses `push` and `pull_request` triggers with no `workflow_dispatch`. At the pinned revision `staging:plan` invokes `scripts/staging-readiness.mts plan`; the script states `No migration/deployment mode exists.` The canonical YAML defines no deployment job or environment.

Coverage is a separately triggered [workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/cycle33-foundation-runtime.yml) named `Original verify scope coverage supplement`. Its configured job IDs are `preflight`, `application`, `browser`, and `complete-native-coverage`. An HG-1 rerun covers the two jobs in `ci.yml`; the Coverage run has its own record.

## Observed run records

These historical runs were returned by the connector's exact-commit pull-request run lookup. No Round 18 run or retry was started.

| Workflow | Run record | Observed conclusions |
| --- | --- | --- |
| Foundation checks | [46126994231](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) | Overall `cancelled`. [`verify`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744477) `cancelled` at `Run npm run check`. [`postgres17`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749) `success`. |
| Original verify scope coverage supplement | [46126994213](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) | Overall `failure`. `preflight`, application 1/4/5/7, and browser 1/2/3 `success`. Application 2/3/6/8 and `complete-native-coverage` `failure`. |

**Round 18 produced no Foundation result.** The older exact-PR Foundation job was cancelled during `npm run check`. For the Round 16 candidate, the connector reports `verify` conclusion `failure`, and the carried Round 16 record reports `APPLICATION: failure`, exit 1. [Candidate run 46552036090](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46552036090) · [Candidate Foundation job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46552036090/job/142326520365)

## Refreshed ACTION HG-1

A repository maintainer with authenticated GitHub Actions write access owns the run. The Cloud environment owner handles the policy step if the run is to be executed from this Cloud environment.

1. Publish the narrow `api.github.com` allowlist entry in the Cloud environment settings and verify it is effective. Using the holder's authenticated GitHub session, request `GET /repos/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231` from `api.github.com`. Record the successful HTTP status and non-secret run identifier, `path`, `head_sha`, `event`, `status`, `html_url`, and current `run_attempt`. The current Cloud route evidence is `curl: (56) CONNECT tunnel failed, response 403` and `Get "https://api.github.com/repos/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231": Forbidden`.
2. On [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424), verify it is open and Draft at `5699489e3015207f7a167b350776c129ae294198`. On run `46126994231`, verify workflow path `.github/workflows/ci.yml`, event `pull_request`, the same `head_sha`, and a completed prior attempt. Stop and record discrepancies before starting work.
3. On that run, select **Re-run jobs**, then **Re-run all jobs**. The authenticated CLI equivalent is `gh run rerun 46126994231 --repo eaglevisiondigital/eaglevisioncontractorplatform`. Wait for that attempt to finish. Confirm the `run_attempt` increment and exact `head_sha` from the run itself.
4. Return the run URL, ID and new attempt, the run-reported full head SHA, overall conclusion, and attempt-specific URL, duration or first failure log for each of `verify` and `postgres17`. Report Foundation via `verify` and provide Coverage as a separate evidence line with its own run and attempt. If Coverage also needs a fresh run, verify its exact path `.github/workflows/cycle33-foundation-runtime.yml`, `pull_request` event and same head on run `46126994213` before using its own **Re-run all jobs** control. Use its own attempt-specific results.
5. Report `GATE PASS` only after both canonical jobs reach `success` on the completed exact-head attempt. Any failing job yields `GATE NOT PASS` with its first failure evidence. Report a queued, cancelled or partial attempt in its observed state. Feed the completed result into Issue #388's canonical validation step.
