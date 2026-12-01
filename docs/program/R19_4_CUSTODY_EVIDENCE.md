# Round 19 handoff 4 custody evidence

## Disposition

All three itemized decision-sheet extractions are complete. The original public files are blank drafts. The approval and execution evidence for the individual choices must come through David's private return to DT. The prep commit and original blocker sheet remain unverified. The activity rows below remain unexecuted.

## Source and check results

The three sheets live on `codex/r17-4` at `0629179212fb83b71b903a0883f37e5b4039dd96`. A fresh `git ls-remote --heads origin refs/heads/codex/r17-4` returned that head. The GitHub API ref and commit lookup each returned HTTP/2 200 and agreed with the fetched Git object.

```text
GET git/ref/heads/codex/r17-4
HTTP/2.0 200 OK
{"head":"0629179212fb83b71b903a0883f37e5b4039dd96","ref":"refs/heads/codex/r17-4"}

GET commits/0629179212fb83b71b903a0883f37e5b4039dd96
HTTP/2.0 200 OK
{"files":["docs/program/R17_D1_PRIVATE_RETURN.md","docs/program/R17_D2_DESIGN_DECISION.md","docs/program/R17_D3_FENCE_AND_RECOVERY_PACKET.md"],"sha":"0629179212fb83b71b903a0883f37e5b4039dd96"}
```

GitHub request IDs were `6F4E:1071CC:36ECB50:50DA4AF:6B0EC883` and `6F4E:1071CC:36ED603:50DB522:6B0EC884`. Each exact-commit Contents API read also returned HTTP/2 200. The Contents API blob SHA matched the fetched Git blob in every case. The extraction below reproduces those blobs in their own order and wording. Each underline is an unfilled field.

| Sheet | Git blob SHA returned by GitHub | Source bytes | Blank fields | Request ID and source |
| --- | --- | ---: | ---: | --- |
| D1 | `6eeb98e7a15f95b82355005c9b66de107ad7bb42` | 5,228 | 54 | `6262:1DB68E:36F0996:50D2272:6B0EC8CD` [D1 private return](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D1_PRIVATE_RETURN.md) |
| D2 | `5f609ea231bb9a1af4798b2df3e27e764bc93041` | 3,923 | 13 | `6CAB:539DA:38F01C5:53B1B87:6B0EC8CC` [D2 design decision](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D2_DESIGN_DECISION.md) |
| D3 | `4d151902c2a6fd4ecc44425bc319a8e0fbfc2a8b` | 4,190 | 14 | `6262:1DB68E:36F1AD0:50D3B2B:6B0EC8E2` [D3 independent fence and matched recovery packet](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D3_FENCE_AND_RECOVERY_PACKET.md) |

## Execution and ownership

Round 18's `codex/r18-4` ref resolved at `43793eafb572213b1deb3cc30597cb366daae809` and the commit API returned HTTP/2 200 at the same SHA, request `6DA1:539DA:38CDA47:537EF03:6B0EC8BB`. Its custody record states `FAIL, NOT EXECUTED` on D1 through D3, `NOT EXECUTED` on independence, `NOT EXECUTED` before fixture initialization and `NOT EXECUTED` before sandbox binding. R18-6 independently carries D1 through D3 as FAIL. The available Round 19 task record has no completed private return and no qualifying prior fixture or sandbox execution artifact. [R18-4 custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/43793eafb572213b1deb3cc30597cb366daae809/docs/program/R18_4_SOURCE_PROMOTION_AND_CUSTODY.md#custody) · [R18-6 closing table](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5458d549fd307aaf1a1bc50b07fff8ff34f074c9/docs/release/R18_6_FINAL_ACCEPTANCE.md) · [R17-4 custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_4_GATE_EVIDENCE.md#custody) · [R16-4 custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/336f91b3d30e868d19c762e862ebc47c2dfaf8b2/docs/program/R16_4_GATE_EVIDENCE.md#custody-and-writer)

| Item | Round 19 result | Missing input and owner |
| --- | --- | --- |
| D1 | **FAIL. NOT EXECUTED.** | David returns the completed D1 sheet to DT through his private channel, with exact scope, named duties, independence and installed-writer evidence. |
| D2 | **FAIL. NOT EXECUTED.** | David returns the completed D2 sheet to DT through his private channel, with the exact design decision and named operating authorities. |
| D3 | **FAIL. NOT EXECUTED.** | David returns the completed D3 sheet to DT through his private channel, with the independent fence, matched recovery, named custodians and sanitized duplicate outcome. |
| Independence work | **NOT EXECUTED.** | David returns the three approved private decisions. DT then checks duty segregation and records independent acceptance with the cited installed scope. |
| One-time custody fixture | **NOT EXECUTED** before initialization. | David and the R2-6 archive holder privately return the current original prep, exact authorized scope, custody acceptance and authoritative prior-execution disposition. DT checks that record before fixture initialization. |
| Single sandbox capture | **NOT EXECUTED** before binding. | David and the original attempt holder privately return the authoritative prior-attempt disposition and the binding evidence for the Saul 2 Paul sandbox-only context. If a prior capture occurred or its status remains indeterminate, the holder retrieves existing evidence. Only a verified absent prior capture and accepted sandbox binding meet the one-time execution prerequisites. |

The available records contain no binding proof for a captured payment. The earlier D3 synthetic loss scenario and the separate duplicate recovery outcome described in the blank D3 sheet are separate evidence items. No fixture initialization, capture or live-fund operation occurred in this handoff.

## R2-6 prep currency

Round 17 and Round 18 both recorded HTTP 422 for the R2-6 original. The fresh Round 19 authenticated repo commit lookup produced the same upstream response with request ID `6CAB:539DA:387DF9D:5309D78:6B0EC85F` at 07:15:18 CST.

```text
gh api -i repos/eaglevisiondigital/eaglevisioncontractorplatform/commits/71e2b05
HTTP/2.0 422 Unprocessable Entity
{"message":"No commit found for SHA: 71e2b05","documentation_url":"https://docs.github.com/rest/commits/commits#get-a-commit","status":"422"}

GET https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/71e2b05.patch
Public patch GET status: 404

git cat-file -e '71e2b05^{commit}'
fatal: Not a valid object name 71e2b05^{commit}
git fetch --no-tags origin 71e2b05
fatal: couldn't find remote ref 71e2b05

No 71e2b05 prefix in git log --all
```

The short-SHA fetch result reports a missing remote ref for that literal input. The authenticated API response is direct evidence that GitHub cannot resolve the supplied commit. The R2-6 archive holder owns the exact prep and original blocker sheet. The holder returns both privately to DT with the original commit identifier and its reviewed source comparator. DT verifies the original scope against the candidate and current approved private returns and refreshes any genuinely changed scope only after that comparison.

The exact PR #424 head resolved at `5699489e3015207f7a167b350776c129ae294198`, tree `b67b2a51cf7de6bbc3d55d7c208ea26fa7cec287`, and PR metadata returned `"isDraft":true,"state":"OPEN"`. The release runtime used by R18-4 resolved on the GitHub commit API at `b4bda8ff5e163081334c815a7ad575e5943b2f22`, tree `1a0e0dd07e4c03714a99e22faab60795e98e4048`, request `9F5C:197C0F:38594F2:52D423B:6B0EC8BB`. The known custody comparators were byte-identical across those two exact targets and match the R17 and R18 fingerprints. The original R2-6 prep remains unavailable for its own currency comparison. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Release runtime](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/b4bda8ff5e163081334c815a7ad575e5943b2f22)

```text
git diff --exit-code <protected commit> <runtime commit> -- <the three paths below>
custody scope comparison: exit=0
```

| Path | SHA-256 on both trees |
| --- | --- |
| `docs/program/CYCLE33_V1_D1_RETURN_FORM.md` | `0335557286392563d3529ccedfed03632535ba80c7156b59f62487b241983d88` |
| `docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json` | `dfdecf7675fcbf332585c8bd7017ad45608ed230402ed21d997573739e2d9598` |
| `docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json` | `b7180dae12f2ce16b3e2f687f1ed335c1266d6783dd0a5cce2a9f1c63d7e9ac8` |

## Complete itemized source sheets

Each transcription begins at the sheet's original heading and ends at its original closing paragraph.

# D1 private return

**Owner decision required. Original prep source gap.** R2-6 prep `71e2b05` and the original blocker sheet remain unavailable. This blank draft uses the tracked D1 form and custody record. The original R2-6 task holder can send the exact prep and blocker sheet privately to DT for comparison. [Round 17 source check](R17_4_GATE_EVIDENCE.md#custody)

## Decision

Choose whether to accept, amend, or defer one exact internal pilot scope. Name the people accountable for it, approve how their duties are kept independent, and identify every installed writer and any path that can bypass it. Return the completed copy privately to DT for independent review. Keep names, target details and completed evidence references out of the repository. Use secure evidence references without including credentials.

## What the tracked prep establishes

The tracked form lists eleven roles, ten installed writer and reader categories, and the required separation of duties. All roles are unassigned and the installed inventory is unverified. Registrar, issuer and consumer operations need distinct identities, connections and commits. The reviewer must be independent of the people whose work is being accepted. The sole primary database or restore operator cannot control the sole external fence or solely accept recovery. The invoice boundary records the writer as `INTERNAL_TEST_ONLY`. [D1 form](CYCLE33_V1_D1_RETURN_FORM.md) · [Invoice boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json)

## Fill in privately

- Accountable product owner `________________`
- Decision, reasons, date and signoff reference `________________`
- Accepted pilot limits or requested scope amendment `________________`
- Exact internal target and original company, customer, property, estimate, version, publication and source hash `________________`
- Permitted request or command family, actor, choice, note and staff read purpose `________________`
- Reviewed source and candidate evidence reference `________________`

| Existing role                                | Accountable person | Delegate           | Accepted duty or change and evidence reference |
| -------------------------------------------- | ------------------ | ------------------ | ---------------------------------------------- |
| Business/source owner                        | `________________` | `________________` | `________________`                             |
| Auth/security owner                          | `________________` | `________________` | `________________`                             |
| Admission operator                           | `________________` | `________________` | `________________`                             |
| One-use claim custodian                      | `________________` | `________________` | `________________`                             |
| Canonical transaction operator               | `________________` | `________________` | `________________`                             |
| Receipt/ACK operator                         | `________________` | `________________` | `________________`                             |
| Reconciliation/staff-read operator           | `________________` | `________________` | `________________`                             |
| DBA/privilege owner                          | `________________` | `________________` | `________________`                             |
| Independent fence custodian                  | `________________` | `________________` | `________________`                             |
| Backup/key custodian and recovery supervisor | `________________` | `________________` | `________________`                             |
| Independent reviewer                         | `________________` | `________________` | `________________`                             |

- Permitted role combinations and reasons `________________`
- Prohibited role combinations `________________`
- Independent review of duty separation and inventory completeness `________________`

For each category, name its actual operator and give the private inventory reference. Include exact installed paths and owners, effective and default grants, tenant protections, revocation and any ability to bypass custody.

- Registrar `________________`
- Issuer, claim and claim-sequence paths `________________`
- Consumer or executor `________________`
- Original and legacy decision entry points `________________`
- Receipt and staff readers `________________`
- Source and mapping writers `________________`
- Definer, helper and core owners `________________`
- Installer, provisioner and grant manager `________________`
- Direct, raw, admin and sequence writers `________________`
- Fence, backup, key and restore writers `________________`
- Independent evidence reference for genuine session, staff MFA, tenant access and actual installed paths `________________`
- Unresolved item and the accountable person who will supply its evidence `________________`

The independent reviewer checks the exact scope, accepted duties, separation and installed inventory before D1 can close. D2 and D3 retain their own decisions. [Existing owner decision sequence](CYCLE33_V1_OWNER_DECISION.md)

# D2 design decision

**Owner decision required. Original prep source gap.** R2-6 prep `71e2b05` and the original blocker sheet remain unavailable. This blank draft uses the tracked owner decision and original acceptance specification. The original R2-6 task holder can send the exact prep and blocker sheet privately to DT for comparison. [Round 17 source check](R17_4_GATE_EVIDENCE.md#custody)

## Decision

Record your decision on the exact internal request, receipt and acknowledgment design. Name who can operate each step and who will independently review it. Record the approved design reference or the exact requested amendment. Send the decision privately to DT for review, keeping names and target details out of the repository. Use secure evidence references without including credentials.

## What the tracked prep establishes

- The registrar first commits the original admission. The independent issuer then commits the one-use claim. The consumer finally commits the authoritative request and immutable receipt together. The original identities, separate connections, and three commit boundaries are part of the design. [Original acceptance specification](CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md)
- Success can be acknowledged after the original receipt and independently durable custody are confirmed, with current authorization checked at the required points. A lost or contradictory acknowledgment remains `UNKNOWN`. The authorized reader may look up the exact original receipt using current permissions. An uncertain result does not authorize replay, a replacement claim, or a new request ID. [Operational decisions](CYCLE33_OPERATIONAL_DECISIONS.md#d2--settle-original-commit-ack-and-uncertainty-responsibilities)
- The exact design decision, named authorities and genuine acceptance evidence are pending. The original acceptance cases A05–A09 remain `NOT_RUN`. The independent fence and matched recovery design are also addressed in D3. [Owner decision sequence](CYCLE33_V1_OWNER_DECISION.md#d2-and-d3--separate-owner-decisions)

## Fill in privately

Give the named person and exact scope of authority for each duty. Cross-reference the D1 assignment where it matches.

- Owner decision, exact design revision and signoff reference `________________`
- Original admission operator authorized to commit the registrar step `________________`
- Independent issuer authorized to commit and safeguard the original one-use claim `________________`
- Transaction operator authorized to commit the authoritative request and immutable receipt `________________`
- Receipt operator authorized to attest to independent durability and issue the acknowledgment `________________`
- Reconciliation and staff-read operator authorized to read the exact original receipt when the outcome is uncertain `________________`
- Auth/security authority for current session, tenant membership, MFA and revocation checks `________________`
- Database privilege authority for exact execution identities, permissions and bypass-path accounting `________________`
- Independent fence custodian responsible for preserving spent authority and pausing writers on a mismatch `________________`
- Independent reviewer who will verify the design and keep its review separate from the operators `________________`
- Exact approved receipt and commit evidence reference `________________`
- Approved acknowledgment and final authorization evidence reference `________________`
- Approved read-only handling of `UNKNOWN` and review evidence reference `________________`

The independent reviewer checks the three commit boundaries, exact request binding, current authorization, durable acknowledgment and uncertainty handling against the original cases. Use separate approval for any later implementation or execution. [Original acceptance cases](CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md#future-acceptance-cases--all-not-run-operationally)

# D3 independent fence and matched recovery packet

**Owner decision required. Original prep source gap.** R2-6 prep `71e2b05` and the original blocker sheet remain unavailable. This blank draft uses the tracked owner decision, acceptance specification and physical recovery register. The original R2-6 task holder can send the exact prep and blocker sheet privately to DT for comparison. [Round 17 source check](R17_4_GATE_EVIDENCE.md#custody)

## Decision

Choose the independent safeguard that keeps one-use authority spent if the primary database or disk is rolled back. Choose the matching recovery records, the people who control them, and the conditions for pausing and restoring writers. Return this packet privately to DT with the already-requested sanitized outcome from the original duplicate recovery attempt. Keep names, target details and key material out of the repository. Use protected evidence references for the private records.

## What the tracked prep establishes

- The safeguard must survive rollback of the primary database or disk and preserve current external revocation. When the safeguard is unavailable or its recorded version differs, all writers and providers must stay paused. [Original rollback and recovery acceptance cases](CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md#future-acceptance-cases--all-not-run-operationally)
- One matching set must identify the database timeline and log position, schema and source revisions, last included receipt, object bytes and versions, independent custody state and protected key references. The design also calls for independent recovery supervision, measurable limits on data loss and recovery time, and evidence of cleanup. [Operational decisions](CYCLE33_OPERATIONAL_DECISIONS.md#d3--match-recovery-and-review-the-smallest-bounded-proposal)
- The November 4 main synthetic loss scenario had an owner-witnessed pass. The separate duplicate attempt remains `UNKNOWN/UNVERIFIED` because its result was not supplied. Preserve both existing private run folders and the consumed-attempt record while obtaining the existing sanitized outcome. [Physical case status](CYCLE33_PHYSICAL_CASE_STATUS.md)

## Fill in privately

Give the named person and exact scope of authority for each duty. Where the tracked combined backup, key and recovery role covers several duties, record the authority for each duty explicitly.

- Owner decision, exact design revision and signoff reference `________________`
- Independent fence custodian and authority over spent claims and the current fence version `________________`
- Authority that maintains current external revocation after a restore `________________`
- Backup custodian authorized to select and attest the matching database, objects, receipts and custody records `________________`
- Key custodian authorized to control access to the protected key reference `________________`
- Recovery supervisor authorized to oversee the bounded restore and cleanup `________________`
- Primary database or restore operator and the limits of that authority `________________`
- Authority that pauses writers and providers and the conditions for resuming them `________________`
- Independent reviewer and evidence of separation from the writer, restore and custody duties under review `________________`
- Matching database, object, receipt, custody and protected key evidence references `________________`
- Maximum acceptable data loss and evidence of actual data loss `________________`
- Maximum acceptable recovery time and evidence of actual recovery time `________________`
- Supervised cleanup evidence reference `________________`
- Existing duplicate attempt’s sanitized outcome and original evidence reference `________________`

If the original duplicate outcome stays unavailable, record `UNKNOWN/UNVERIFIED` and identify the original evidence holder. The independent reviewer checks the matching set, rollback resistance, quarantine, revocation and cleanup. Separate authorization applies to future physical or hosted tests. [Physical case status](CYCLE33_PHYSICAL_CASE_STATUS.md) · [Owner decision sequence](CYCLE33_V1_OWNER_DECISION.md#d2-and-d3--separate-owner-decisions)
