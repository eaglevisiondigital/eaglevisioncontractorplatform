# Round 7 branch recovery

All six Round 6 final commits are the current tips of GitHub branches. The full
branch names differ from the abbreviated names in the earlier sweep. For each
row, GitHub's Git protocol advertised the branch at the stated SHA, and GitHub's
commit API returned that same full SHA and the commit diff. The advertised tip
and the claimed final commit have zero commits between them.

| Round 6 handoff | Full GitHub branch | Final commit verified on GitHub | Retained work |
| --- | --- | --- | --- |
| R6-1 | `codex/r6-1-browser-gate` | `4ebc88a85b39015cece5682e6fb3c57d0845eff5` | Browser GATE PACK at `docs/release/ROUND6_BROWSER_GATE_PACK.md` |
| R6-2 | `codex/round6-r6-2-invoice-delivery` | `49ee411583b60ee2a5ee5e8b94be460b583ae54c` | Isolated invoice rehearsal, persisted local tracking, a separate preview entry, and a browser spec |
| R6-3 | `codex/r6-3-issue-388-promotion` | `f01a8007cad5b44718d5e7869ce38a262bb92e6d` | `docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md`, which records source evidence and the writer's internal-test disposition |
| R6-4 | `codex/r6-4-ci-admission` | `f1afdad2c419a5950cee42a3f4770c8acb6a4091` | `docs/program/R6_4_CI_ADMISSION_EVIDENCE.md`, including terminal shard data and source denials |
| R6-5 | `codex/r6-5-readiness-refunds` | `c41be0c463fb64b6f59f85a7f6354db6f7547fab` | Labeled readiness-sheet and Track 03 reconstructions in `docs/release/` |
| R6-6 | `codex/r6-6-custody` | `51a446f540c952c04d23257507e2776074b2308b` | Custody status, prep retrieval output and hosted gate action in `docs/ROUND_6_CUSTODY_STATUS.md` |

Every row closes as **RECOVERED-AND-PUSHED**, verified already present at
the final SHA. The recovery needed zero new updates to the six Round 6 refs.
The retained files establish what landed, including the limits each source
record states for its engineering or operational acceptance.

The earlier reported failed lookup is historical and the original session
transcript was unavailable for this audit. For each of the six branches, the
historical push attempt, its result and the exact time the final tip became
available are unestablished. The available branch names and final commit objects
establish current availability. The historical failure mechanism remains
unclassified.

Before reporting a Round 7 branch as landed, resolve the exact fully qualified
remote ref with `git ls-remote` and resolve its reported SHA via the GitHub
commit API. Require the two values to agree. Repeat both checks at consolidation.
The earlier unavailable lookup and the current verified locations belong to
different observations and both stay in the audit trail.
