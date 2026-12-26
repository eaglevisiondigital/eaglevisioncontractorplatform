# Contractor operational checks

Run from the repository root with Node 24. The harness uses only Node built-ins.
It reads local files and writes the report to stdout. It makes no network calls,
loads no application or credentials, and never submits, retries or restores a request.

```sh
node tests/operational/run.mjs
node tests/operational/run.mjs --evidence tests/operational/synthetic.json
node --test tests/operational/run.test.mjs
```

The first command reports the repository evidence for all twelve cases. On the
reviewed base it exits **2** with **12 BLOCKED**. The register records all cases
as `NOT_RUN`, with eleven unassigned roles and ten unverified writer categories.
The second command exercises all checks with a fictional example and exits **0**.
The last command includes individual counterexamples and missing records for
every case. Add `--json` to either harness command for field-level results.

| Result  | Meaning                                                                                    |
| ------- | ------------------------------------------------------------------------------------------ |
| PASS    | The supplied observations and required references satisfy the check in the printed mode.   |
| FAIL    | A measurement contradicts the contract, input is invalid, or reviewed source bytes differ. |
| BLOCKED | Evidence or a prerequisite is missing. The row describes what is needed.                   |

Any failure sets exit code **1**, even if other rows are blocked. Otherwise
any blocker sets **2**. Only a complete pass sets **0**. A safe `UNKNOWN`
observation in an interruption or reconciliation probe can satisfy that probe.
It never establishes a successful customer action or permission to retry.

## What the harness checks

The [Cycle 28 cases](../../docs/program/CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md#future-acceptance-cases--all-not-run-operationally)
govern a single internal request, immutable receipt and current staff read.
[Cycle 31](../../docs/program/CYCLE31_OPERATIONAL_OWNER_DECISIONS.json) supplies
the roles, writer categories and historical case statuses. The harness checks
the reviewed file hashes from `f637e5a`, including the broker and request
manifests, their sources, fourteen migration dependencies and the receipt reader.
A source match establishes which contract was checked. It grants no hosted credit.

| Case | Required observations                                                                                                                                  |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A01  | Signed scope, all role assignments, reviewer and fence independence, installed writer access, revocation and custody coverage                          |
| A02  | Current mapped customer and distinct staff AAL2 access, eight denial probes and zero disclosure                                                        |
| A03  | Read-only catalog review, broker routines and owners, minimal grants, forced RLS, tenant constraints, indexes and direct, raw, API and definer denials |
| A04  | Exact approved publication, source and request, rejection of invalid inputs before claim, no fallback                                                  |
| A05  | Four distinct connections, three ordered commits, original backend and full transaction ID, atomic receipt and spent custody after abort               |
| A06  | Both durability events and identity recheck precede success. Interrupted acknowledgments stay UNKNOWN without further mutations                        |
| A07  | Two simultaneous claims, at most one execution, post-wait and pre-commit checks, denial after revocation or source change                              |
| A08  | Read-only reconciliation to the original receipt or UNKNOWN, with no write, replay, rebind or replacement                                              |
| A09  | Current staff member, exact receipt and note, allowed projection fields only, leak probes and immediate revocation                                     |
| A10  | Spent authority through rollback, savepoints, restore and restart, all writers quarantined on fence loss or epoch mismatch                             |
| A11  | Separate recovery authorization, matching backup and restore components, quarantine, current revocation, measured RPO/RTO and cleanup                  |
| A12  | Independent acceptance of the exact A01–A11 artifacts, one internal request, receipt and staff read, zero external effects or extra authority          |

A01–A04 are independent preflight checks. Later cases require that preflight.
A06, A08 and A09 also need the original A05 receipt. A12 requires every prior
case to pass. An observed violation remains visible even if a prerequisite is blocked.

## Checking a saved review

Use `node tests/operational/run.mjs --evidence .staging/contractor-review.json --json`
for an existing sanitized review. Keep private evidence outside Git. Supply only
the summary, never raw targets, identities, notes, credentials or backup keys.
The input is a regular UTF-8 JSON file up to 1 MiB. [synthetic.json](synthetic.json)
shows the exact field names and types checked by [checks.mjs](checks.mjs).

- `kind` is `synthetic` for fictional inputs or `internal-review` for a saved
  review. Use lowercase SHA-256 references to the exact target and version,
  original published source, authorized request (including actor, session, choice
  and note), independent reviewer and action-specific authorization in `scope`.
  Use opaque private evidence references for people. Keep their names private.
- Each `cases.Axx` record contains the `artifact` digest, `accepted` from the
  independent review, and the measured `observed` fields. Omit a case or field
  when unavailable. Use `accepted: false` for explicit rejection. A12 lists the
  accepted digests in `acceptedArtifacts`. A06 times use a common ordered clock.
  A11 durations use nonnegative integer milliseconds.
- Each record's `binding` is the lowercase SHA-256 of the UTF-8 bytes of
  `JSON.stringify([kind, scope.target, scope.source, scope.request, scope.reviewer, scope.authorization])`.
  This detects mixed records across reviews. The report also hashes the input
  bytes and identifies each case by source line and register entry.

The harness checks consistency of supplied observations. The independent reviewer
remains responsible for authenticating the underlying artifacts, identities and
approvals. Neither an offline PASS nor a digest grants operational acceptance,
deployment or production authorization.

## Check the evidence files for a TEST run

Keep the review directory outside Git. Use the internal-review schema above for
`review.json`. The independent reviewer supplies the SHA-256 of that exact file
through a separate trusted channel. Save each sanitized artifact unchanged as
`A01.evidence` through `A12.evidence` beside the review. Use a different artifact
per case. Omit missing records. Never include credentials or payment data.

```sh
node tests/operational/bundle.mjs "$REVIEW_DIRECTORY" "$REVIEW_SHA256"
node --test tests/operational/*.test.mjs
```

The runner checks the pinned review, hashes each artifact, then evaluates the
existing twelve observation contracts and their prerequisites. It prints one
JSON report. Missing files block the case and its dependents. Changed bytes,
duplicate artifacts and links fail validation. Exit codes match the offline
runner. This is read-only tooling. It does not create traffic, grant approval
or update the historical register. A human reviewer must still authenticate
the observations and their origin before awarding hosted credit.
