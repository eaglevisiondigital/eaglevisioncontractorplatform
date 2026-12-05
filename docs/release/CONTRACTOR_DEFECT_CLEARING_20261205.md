# Contractor Suite defect-clearing review · December 5, 2026

Release 1.0 remains **NO-GO**. This draft records the review on release base
`codex/r20-5` at `5bcffbf1e361a71b31d64ea3e874f1c0c36db550`. PR #424
and the Issue #388 closing sequence remain untouched.

## Held defects

The round assignment identifies the nine items and their hold groups. It does
not map individual IDs to an observed behavior, source path, or acceptance check.
All nine remain open pending that mapping from the release owner. The owner can
then bind each item to a specific correction and confirm its verification target.

| Defect | Disposition                                                                                     |
| ------ | ----------------------------------------------------------------------------------------------- |
| C3     | SG-1 candidate source correction verified at group level. Item-specific verification pending.   |
| C5     | SG-1 candidate source correction verified at group level. Item-specific verification pending.   |
| C6     | SG-1 candidate source correction verified at group level. Item-specific verification pending.   |
| C8     | SG-1 candidate source correction verified at group level. Item-specific verification pending.   |
| C9     | Custody decisions recorded. Item-specific criteria and applicable operational evidence pending. |
| C10    | Custody decisions recorded. Item-specific criteria and applicable operational evidence pending. |
| C11    | Custody decisions recorded. Item-specific criteria and applicable operational evidence pending. |
| C12    | Custody decisions recorded. Item-specific criteria and applicable operational evidence pending. |
| C13    | Custody decisions recorded. Item-specific criteria and applicable operational evidence pending. |

For the SG-1 group, forward patch application reproduced the declared candidate
tree and reverse application restored the release-base tree. The draft candidate
remains subject to the open checklist items below. For the custody group, the
independent reviewer supplies the reviewer-path return. The designated operator
supplies the operator-path return and recorded recovery test. The review assigns
no per-item custody result without the applicable acceptance criteria and returns.

## SG-1 checklist

The evidence package accounts for 21 of 21 artifacts. The checklist records
**23 PASS and 5 FAIL**. Each failed row requires an owner decision. The custody
runs are separate from these five rows.

| Failed item                                  | Class          | Required decision and evidence                                                                                                                                                                                                                                          |
| -------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stage 2 layout and coverage admission        | Owner decision | Decide whether to admit the exact restoration and its Stage 2 layout reversal, or require a successor that preserves the Stage 2 layout and full coverage. Require independent review before admission.                                                                 |
| Original archive and approval-bound manifest | Owner decision | Direct the original archive holder to return the authenticated patch, approval, and binding manifest, or explicitly commission a newly approved baseline with its own provenance. The original commit lookup failed and the authenticated materials remain outstanding. |
| Protected-target staged qualification        | Owner decision | Authorize an exact protected successor and independent target-bound review in the Issue #388 sequence. Current patch replay covers the release base.                                                                                                                    |
| Original R2-5 retained test scope            | Owner decision | Direct the original test record holder to return the five authenticated commands and logs, or explicitly approve a new retained scope with fresh evidence. The original command and log package remains outstanding.                                                    |
| Canonical HG-1                               | Owner decision | Authorize the exact canonical verification path with the Actions and Foundation maintainers under the existing budget and Issue #388 sequence. The current canonical attempt recorded PostgreSQL success and a cancelled Foundation verification.                       |

This draft proposes no changes to runtime code, tests, assertions, workflows,
check coverage, time budgets, or release controls.
