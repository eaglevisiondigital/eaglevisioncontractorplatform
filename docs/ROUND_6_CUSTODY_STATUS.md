# Round 6 custody status

## Prep currency

GitHub and `git ls-remote origin refs/pull/424/head` returned PR #424 at
`5699489e3015207f7a167b350776c129ae294198` on
`codex/payment-reviewed-launch-integration`. The PR was open and draft.

The referenced R2-6 prep at `71e2b05` is **NOT ESTABLISHED**. The local worktree had
no matching Git object. The Git fetch returned `couldn't find remote ref 71e2b05`,
and the GitHub commits API returned HTTP 422, `No commit found for SHA: 71e2b05`.
The original prep and blocker sheet are needed for a direct currency check. This
status register uses the current PR tree and the item descriptions in the
Round 6 brief.

| Current source                                                      | Evidence in the PR tree                                                                                                                                                                                          |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [D1 return form](program/CYCLE33_V1_D1_RETURN_FORM.md)              | Last changed at `369b29ff50aaab13c569495500675ba21edcb7fa`. The owner signoff reference is marked `NOT SUPPLIED` and the independent reviewer `UNASSIGNED`.                                                      |
| [Owner decision sequence](program/CYCLE33_V1_OWNER_DECISION.md)     | Last changed at `67cf66072e3aeeb4bbe645cda7385257bb3f9978`. D2 and D3 require separate owner decisions.                                                                                                          |
| [Invoice boundary register](FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) | Last changed at `78cf1d3eb0ce37862a7f34d727e45e7ccb6417ad`. It lists D1 installed writer and accountable roles, D2 transaction and receipt custody, and D3 independent matched recovery and rollback protection. |

## David-held register

| Item        | Outstanding input or action                                                                                                                               | Secure route                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| AG-3        | Production access token for authorized hosted verification, or David performs the packaged verification. Release 1.0 remains unauthorized for production. | David enters the token himself in the Codex environment’s secrets settings, or uses his own signed-in session for the authorized check.                |
| AG-4        | Hosted login for the remaining hosted refund proof, or David performs that verification.                                                                  | David enters the credential himself in the Codex environment’s secrets settings, or verifies in his own signed-in session.                             |
| D1          | Waiting for the completed private return with exact scope, named duty assignments, independence, and installed writer evidence.                           | David delivers the return through his private channel to DT.                                                                                           |
| D2          | Waiting for the private decision on the exact design with named operating authorities.                                                                    | David delivers the decision through his private channel to DT.                                                                                         |
| D3          | Waiting for the private independent-fence and matched-recovery packet with named custodians and the sanitized duplicate outcome.                          | David delivers the packet through his private channel to DT.                                                                                           |
| HG-1 / AG-6 | Waiting for the completed canonical run for the actual PR head.                                                                                           | The holder of hosted GitHub access runs the action below. If David holds that access, he runs it in his own hosted session and returns the run record. |

No D1–D3 inputs were supplied in the task attachments, library files, or shared
downloads. Custody completion and acceptance evidence remain pending.

ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage).

Check the current PR head before running HG-1. If it has moved following an admission
or promotion, refresh the SHA in this action first. The historical runs on the current
head recorded [Foundation cancelled](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231)
and [Coverage failed](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213).
HG-1 remains pending.
