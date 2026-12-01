# Round 17 handoff 2 — canonical gate HG-1

**GATE NOT RUN (AG-6).** The environment denies direct `api.github.com` access at the proxy. The authenticated GitHub connector returned the PR and existing Actions records. Its rerun operations cover failed jobs or individual jobs. The required all-jobs rerun remains with the repository's GitHub Actions write holder, coordinated by David.

## Pre-run state

The authenticated PR read returned `number: 424`, `state: open`, `draft: true`, `merged: false` and `head_sha: 5699489e3015207f7a167b350776c129ae294198`. The head branch is `codex/payment-reviewed-launch-integration` and the base branch is `codex/invoice-checker-transition-author`. `git ls-remote origin refs/pull/424/head` returned `5699489e3015207f7a167b350776c129ae294198 refs/pull/424/head`, matching the charter comparator. The public PR page independently returned `"state":"DRAFT"` and `"headSha":"5699489e3015207f7a167b350776c129ae294198"`. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

The exact head's `.github/workflows/ci.yml` resolves to Git blob `198f068c05c78fa9a8bc3d69d126e560d7228abf`. GitHub labels the workflow **Foundation checks**. It declares `pull_request` and `push`, with repository contents read permission and a 45-minute limit for `verify`. The two jobs declared at this head follow. [Canonical workflow at the exact head](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/ci.yml)

| Job | Scope |
| --- | --- |
| `verify` | Foundation format, application, staging plan and browser checks. |
| `postgres17` | Disposable PostgreSQL 17, generated database types and database tests. |

The requested Coverage evidence belongs to the **Original verify scope coverage supplement** in `.github/workflows/cycle33-foundation-runtime.yml`, where the final job is `complete-native-coverage`. It has its own workflow run record. [Coverage workflow at the exact head](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/cycle33-foundation-runtime.yml)

## Access evidence

R17-1's diagnostic closes as **ROOT CAUSE NAMED AND OWNER ACTION ISSUED** for the current environment. The enforced published network configuration allows `github.com` and omits `api.github.com`. A fresh read of `https://api.github.com/repos/eaglevisiondigital/eaglevisioncontractorplatform/pulls/424` returned `HTTP/1.1 403 Forbidden`, `server: envoy`, `content-type: text/plain` and `curl: (56) CONNECT tunnel failed, response 403`. The CONNECT denial occurred before GitHub processed authentication. The source of the earlier approval-click behavior remains a record gap. The allowlist publication and direct authenticated read proof are outstanding.

The authenticated GitHub connector permits readback of the exact PR, workflow runs and job conclusions. It provides rerun controls for failed jobs and individual jobs. The public run page was readable and displayed `Sign in to view logs`. These read routes produced historical evidence only. No all-jobs action was invoked.

## Existing hosted evidence

| Record | Observed state |
| --- | --- |
| Exact PR canonical run [46126994231](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) | GitHub shows PR #424, `Triggered via pull request`, commit `5699489`, workflow `.github/workflows/ci.yml`, `Status Cancelled`, total duration `46m 28s`. |
| Exact PR Foundation job [`verify`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744477) | Connector reports `completed`, `cancelled`. Run graph shows `45m 16s`. The predecessor record places the cancellation during `npm run check`. |
| Exact PR database job [`postgres17`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749) | Connector reports `completed`, `success`. |
| Exact PR Coverage supplement [46126994213](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) | Connector reports `completed`, `failure`. `complete-native-coverage` fails at `Admit only actual complete current-source job and native case union`. [Job 140930202800](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213/job/140930202800) |
| Round 16 candidate Foundation [`verify`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46552036090/job/142326520365) | The predecessor reports `PREFLIGHT: success`, `APPLICATION: failure`, `BROWSER: success`, `##[error]Process completed with exit code 1.` The connector confirms `completed`, `failure` at `Require all Foundation verification jobs to pass`. This candidate run is separate from the PR #424 run. |

The Round 17 HG-1 Foundation job has no result. The predecessor candidate's Foundation failure and the earlier exact PR cancellation remain the available comparisons. [Round 16 acceptance record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8240800d54ff828400f4f7669032629cca162b16/docs/release/R16_6_FINAL_ACCEPTANCE.md#hosted-source-lines-and-local-environment)

## ACTION HG-1 — execute the exact all-jobs rerun

1. The Cloud environment owner publishes `api.github.com` as an additional allowed hostname for the Contractor environment, preserving the other network settings, then uses a task on that published revision. The proof is an authenticated repository and PR API read returning HTTP 200 and the expected identifying fields. The GitHub Actions write holder uses their existing authorized session or configured client.
2. The Actions holder reads PR #424 again and checks it is open, draft, unmerged and at `5699489e3015207f7a167b350776c129ae294198`. They open the run metadata for `46126994231` and confirm its workflow path `.github/workflows/ci.yml`, event `pull_request`, PR #424 and full `head_sha` equal that value. If the PR head differs, stop at the comparison and record the new head and its source. [Exact canonical run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231)
3. In the exact run page, select **Re-run jobs**, then **Re-run all jobs** and confirm. The equivalent standard CLI action is `gh run rerun 46126994231 --repo eaglevisiondigital/eaglevisioncontractorplatform`, with no job-selection flags. The expected response is a new attempt of the same run. [GitHub rerun documentation](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/re-running-workflows-and-jobs)
4. Follow the new attempt to its terminal state. Return the run ID and URL, attempt number, exact `head_sha`, overall conclusion, and the conclusion and duration or log link for both `verify` and `postgres17`. Provide the first failing step and its output for each failed job. State Foundation separately and report Coverage with its own workflow URL and result. An all-jobs success on the exact canonical PR run is the evidence for canonical validation in Issue #388.
