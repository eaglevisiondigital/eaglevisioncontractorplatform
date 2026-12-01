# Round 20 handoff 4 custody finish record

**FORM 1 returned.** The three complete itemized decision sheets landed in Round 19’s committed finish record at `codex/r19-4` `8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7`. GitHub’s branch ref and commit APIs each returned this SHA. The extraction below reproduces the landed text verbatim. A byte comparison against the three GitHub-verified original sheets found no transcription defect. The available Round 19 task summary describes the in-flight extraction. The committed finish record establishes its complete landing. [Round 19 finish record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7/docs/program/R19_4_CUSTODY_EVIDENCE.md#complete-itemized-source-sheets)

## Fields that require more than a name or authority choice

These flags describe the blank fields. The original wording and blank marks remain in the return below. All completed choices, evidence references and target details use David’s private return to DT.

- **D1 private return.** `Decision, reasons, date and signoff reference` includes reasons, date and signoff evidence. `Accepted pilot limits or requested scope amendment` asks for the exact limits or amendment. `Exact internal target and original company, customer, property, estimate, version, publication and source hash` asks for private scope identifiers. `Permitted request or command family, actor, choice, note and staff read purpose` asks for the exact scope and supporting details. `Reviewed source and candidate evidence reference` is an evidence field. All eleven `Accepted duty or change and evidence reference` cells include evidence references. `Permitted role combinations and reasons` includes reasons. `Independent review of duty separation and inventory completeness` asks for review evidence. All ten installed-path categories from `Registrar` through `Fence, backup, key and restore writers` ask for private inventory references as well as operator names. `Independent evidence reference for genuine session, staff MFA, tenant access and actual installed paths` is an evidence field. `Unresolved item and the accountable person who will supply its evidence` includes the description of the unresolved item.
- **D2 design decision.** `Owner decision, exact design revision and signoff reference` includes the design revision and signoff reference. `Exact approved receipt and commit evidence reference`, `Approved acknowledgment and final authorization evidence reference`, and `Approved read-only handling of UNKNOWN and review evidence reference` each require exact acceptance evidence.
- **D3 independent fence and matched recovery packet.** `Owner decision, exact design revision and signoff reference` includes the design revision and signoff reference. `Authority that pauses writers and providers and the conditions for resuming them` also asks for resumption conditions. `Independent reviewer and evidence of separation from the writer, restore and custody duties under review` includes independence evidence. `Matching database, object, receipt, custody and protected key evidence references`, `Maximum acceptable data loss and evidence of actual data loss`, `Maximum acceptable recovery time and evidence of actual recovery time`, `Supervised cleanup evidence reference`, and `Existing duplicate attempt’s sanitized outcome and original evidence reference` ask for records, limits, measurements or the existing sanitized outcome.

## Source verification

The source branch `codex/r17-4` resolved to `0629179212fb83b71b903a0883f37e5b4039dd96` in GitHub’s branch ref and commit APIs. `git ls-remote` returned the same SHA. Exact-commit Contents API responses matched the locally fetched Git blobs. Each underline in the return denotes one blank field.

```text
{"ref":"refs/heads/codex/r17-4","sha":"0629179212fb83b71b903a0883f37e5b4039dd96","tree":null}
{"ref":null,"sha":"0629179212fb83b71b903a0883f37e5b4039dd96","tree":"42f13d1326b752d99522ee257cfad40bde7dfb38"}
{"ref":"refs/heads/codex/r19-4","sha":"8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7","tree":null}
{"ref":null,"sha":"8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7","tree":"6c39ab52798726dd986446095795fce3a454a4cc"}
Round 19 landed extraction == concatenated exact source blobs (13343 bytes): PASS
extraction sha256: 22851547399eb59e8859f2d71e668d712030dcf847d9312143e96030eb00b857
```

| Sheet | GitHub Contents API blob SHA | Bytes | Blank fields | Original |
| --- | --- | ---: | ---: | --- |
| D1 | `6eeb98e7a15f95b82355005c9b66de107ad7bb42` | 5,228 | 54 | [D1 private return](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D1_PRIVATE_RETURN.md) |
| D2 | `5f609ea231bb9a1af4798b2df3e27e764bc93041` | 3,923 | 13 | [D2 design decision](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D2_DESIGN_DECISION.md) |
| D3 | `4d151902c2a6fd4ecc44425bc319a8e0fbfc2a8b` | 4,190 | 14 | [D3 independent fence and matched recovery packet](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D3_FENCE_AND_RECOVERY_PACKET.md) |

## Custody execution

Round 19’s execution record reports `FAIL. NOT EXECUTED.` for D1, D2 and D3, `NOT EXECUTED` for independence, `NOT EXECUTED before initialization` for the fixture, and `NOT EXECUTED before binding` for the sandbox capture. The supplied Round 20 task record contains no completed decision return or original execution artifact that changes those rows. Round 19 records that “The available records contain no binding proof for a captured payment.” The public D3 source sheet records the witnessed synthetic loss case and the separate `UNKNOWN/UNVERIFIED` duplicate recovery outcome. Neither record supplies a prior sandbox capture disposition. [Round 19 execution record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7/docs/program/R19_4_CUSTODY_EVIDENCE.md#execution-and-ownership) · [D3 source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_D3_FENCE_AND_RECOVERY_PACKET.md)

Additional source-ledger reads found Round 10 `NOT EXECUTED` for the fixture and bound capture, Round 11 `providerCalls: 0` and `NOT EXECUTED` for both, and Round 17 `NOT EXECUTED` before fixture initialization and before sandbox binding. Those reads corroborate the prior-ledger gaps. [Round 10 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7/docs/release/R10_6_FINAL_ACCEPTANCE.md) · [Round 11 record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8fc6dac0c46e461c9b1c2930cdf15ba3060fd4a7/docs/release/R11_6_FINAL_ACCEPTANCE.md) · [Round 17 custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/0629179212fb83b71b903a0883f37e5b4039dd96/docs/program/R17_4_GATE_EVIDENCE.md#custody)

| Item | Round 20 close | Step and owner |
| --- | --- | --- |
| D1 | **FAIL. NOT EXECUTED.** | David returns the completed D1 sheet privately to DT with exact scope, duties, independent review and installed-writer evidence. |
| D2 | **FAIL. NOT EXECUTED.** | David returns the completed D2 sheet privately to DT with the exact design and operating authorities. |
| D3 | **FAIL. NOT EXECUTED.** | David returns the completed D3 sheet privately to DT with the independent fence, matched recovery, custodians and existing sanitized duplicate outcome. |
| Independence work | **NOT EXECUTED.** | David returns the three approved private decisions, upon which DT verifies duty segregation and records independent acceptance for the installed scope. |
| One-time custody fixture | **NOT EXECUTED before initialization.** | David and the R2-6 archive holder privately return the current original prep, exact authorized scope, custody acceptance and authoritative prior-execution disposition for DT’s check. |
| Single sandbox capture | **NOT EXECUTED before binding.** | David and the original attempt holder privately return the authoritative prior-attempt disposition and the binding evidence for the exact Saul 2 Paul sandbox-only context. If the original attempt occurred or remains indeterminate, the holder recovers the existing evidence. |

## R2-6 prep currency

Fresh authenticated and Git read results from this task follow. The API request reached GitHub and returned a commit lookup failure. The exact original prep and blocker sheet remain unavailable for the original currency comparison.

```text
gh api -i repos/eaglevisiondigital/eaglevisioncontractorplatform/commits/71e2b05
HTTP/2.0 422 Unprocessable Entity
X-Github-Request-Id: E04A:1B0355:3BD0E:401FE:6B0EDECB
{"message":"No commit found for SHA: 71e2b05","documentation_url":"https://docs.github.com/rest/commits/commits#get-a-commit","status":"422"}

GET https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/71e2b05.patch
HTTP 404

git cat-file -e '71e2b05^{commit}'
fatal: Not a valid object name 71e2b05^{commit}
git fetch --no-tags origin 71e2b05
fatal: couldn't find remote ref 71e2b05
```

The known tracked custody comparators remained byte-identical between exact PR #424 and the Round 19 fallback runtime. `git diff --exit-code` returned `0` for the three paths. GitHub resolved both commit objects. `gh pr view 424` returned `{"headRefOid":"5699489e3015207f7a167b350776c129ae294198","isDraft":true,"state":"OPEN"}`. The R2-6 archive holder can return the original prep, blocker sheet, full commit identifier and original approved source comparator privately to DT. DT can then check currency against the selected release source and current private decisions before refreshing any changed scope. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Round 19 fallback runtime](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/b4bda8ff5e163081334c815a7ad575e5943b2f22)

| Tracked comparator | SHA-256 on both source trees |
| --- | --- |
| `docs/program/CYCLE33_V1_D1_RETURN_FORM.md` | `0335557286392563d3529ccedfed03632535ba80c7156b59f62487b241983d88` |
| `docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json` | `dfdecf7675fcbf332585c8bd7017ad45608ed230402ed21d997573739e2d9598` |
| `docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json` | `b7180dae12f2ce16b3e2f687f1ed335c1266d6783dd0a5cce2a9f1c63d7e9ac8` |

## Complete itemized return

The Round 19 extraction begins at the next heading and ends at the final paragraph of D3.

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
