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
