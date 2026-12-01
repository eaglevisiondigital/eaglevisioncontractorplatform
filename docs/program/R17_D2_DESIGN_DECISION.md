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
