# Round 15 handoff 2 · Invoice verification

**FAIL — RECORD GAP, diagnosed and owned.** Exact stopping step is ACTION INVOICE-14 step 1, recovery of the original procedure and prior-attempt disposition from the signed-in Round 12 Codex task. DT or the authorized Round 12 task holder owns that return. Release QA, coordinated by David, owns execution after recovery. The payment source, invoice binding and invoice release remain NOT VERIFIED.

## Round 14 close and R15 path

GitHub advertised the branch below. A separate GitHub commit lookup resolved the same full SHA and returned `[skip netlify] [skip ci] Record Round 14 invoice verification evidence`. [Commit](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/545db3c93effc80d5456262052a3ff4684e82983)

```text
545db3c93effc80d5456262052a3ff4684e82983    refs/heads/codex/r14-2
```

R14-2 issued **“ACTION INVOICE-14 · Resume INVOICE-13 at signed-in record intake”** and stated **“The original verification stayed pending at step 1.”** R14-6 carried **“FAIL. HTTP 403 still stops the original procedure intake. Git preflight and unrelated fixture checks executed.”** Round 15 takes **path (2)** and advances ACTION INVOICE-14 as far as its inputs permit. [R14-2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md) · [R14-6 gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#release-gate-table)

## Action executed and evidence

1. **Record intake, R15-2 engineer.** Read the R12-1 failure register, R12-6 acceptance and release package, R13-1 predecessor document and R13-6 acceptance and release package, R14-2 evidence and R14-6 acceptance and release package from the fetched refs. Checked the published first-contractor launch acceptance and the older invoice create/send/read-back witness against the exact attempt sought. The first-contractor document is an acceptance plan. The older witness records `"outcome":"delivered_to_internal_sink"`, `"mode":"INTERNAL_TEST_ONLY"` and `EXTERNAL REQUESTS: 0`. The exact Round 12 attempt, intended source, target, original fixture and release-outcome criteria remain absent from these records. R13-1 preserves the carried statement “a required invoice verification attempt was never executed, so the payment source, the invoice binding, and the invoice release are unverified.” [R12 register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2747227af4fb87cc9e847e47835dcca1de05b530/docs/program/R12_1_FAILURE_REGISTER.md) · [R12 package](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/11262d898598723660264c7d2fc6b7175b1140ad/docs/release/R12_6_INVOICES_ONLY_RELEASE_PACKAGE.md) · [R13 intake](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/720e6887e088c6ea275f19e6b9fcd39fffadbfd8/docs/program/R13_1_PREDECESSOR_AND_INVOICE.md#b-invoice-record-and-action-invoice-13) · [R13 gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#release-gate-table) · [R8 witness](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/release/R8_2_INVOICE_AND_PAYMENT_ADMISSION.md#round-8-invoice-create-send-and-persisted-read-back)

   The task document read stopped with the following response. The Round 14 task URL returned the same status. The Round 12 response body, read separately, was `Domain forbidden`. This identifies the task-record access stop. It does not establish the task has no attached procedure. AG-4 names the application sign-in gap and applies only if the original procedure consumes it.

   ```text
   HTTP 403; effective URL https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e
   HTTP 403; effective URL https://chatgpt.com/codex/tasks/6b0dd219-5314-83ea-9726-862e8ee7e038
   ```

2. **Local source and fixtures, R15-2 engineer.** Exercised the prior package's Git preflight and the four local suites in an isolated checkout. Fetch recovered the original proposal and author commits `5aa7927932323be0f67a908923a9c7ffa92d5d2e`, `4a54d390bd37024a10469b9f6cdcab6d38724a49`, `44955c2b6e4475bf82fc1bc535591a8e387b635e` and `96b654ee16c229653cb1c046c579af77573b045a`. The last resolved to parent `892bf5127af2268e6066a20d259a808b5b893cec` with the three reviewed payment source files, which read back in mode `644`. Candidate tree was `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. Node was `v24.22.3`. `npm ci --ignore-scripts --no-audit --no-fund` with an isolated cache returned `added 259 packages in 6s`. The test environment inherited only `PATH` and `GIT_NO_LAZY_FETCH=1`. `git diff --exit-code` returned 0. The exact target for the connected verification remains an input from the original procedure. [Rehearsal candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)

   ```sh
   env -i PATH="$PATH" GIT_NO_LAZY_FETCH=1 node_modules/.bin/vitest run \
     --maxWorkers=2 --no-color \
     tests/workflows/invoice-read-boundary.test.ts \
     tests/commercial-invoice-client.test.ts \
     tests/commercial-invoice-client-adversarial.test.ts \
     tests/commercial-invoice-client-reconciliation.test.ts
   ```

   ```text
   Verified clean tracked invoice-verification source c605271989c3d10c3aa1fac89740e774e37850ee

    RUN  v5.0.5 /workspace/work/r15-2-records

    ✓ tests/workflows/invoice-read-boundary.test.ts (14 tests) 179ms
    ✓ tests/commercial-invoice-client.test.ts (19 tests) 373ms
    ✓ tests/commercial-invoice-client-adversarial.test.ts (6 tests) 110ms
    ✓ tests/commercial-invoice-client-reconciliation.test.ts (3 tests) 138ms

    Test Files  4 passed (4)
         Tests  42 passed (42)
      Start at  15:40:06
      Duration  1.20s (tests 53%, import 23%, transform 23%, worker 1%)
   ```

   This is disposable fixture evidence. It made no connected invoice or provider attempt.

3. **Connected execution or evidence recovery, authorized sandbox operator.** Stopped at step 1. Release QA cannot identify an eligible connected target or verify attempt history from the available record. No provider call, invoice dispatch or capture occurred.
4. **Review of the three elements, Release QA and DT.** The evidence required for review remains outstanding.

| Element         | Round 15 close                                                                            | Evidence required from one connected attempt                                                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Payment source  | **NOT VERIFIED.** Exact eligible source and procedure absent from the retrievable record. | An authorized sandbox or rehearsal source readback links the exact source to this attempt. AG-5 applies only where the recovered procedure consumes merchant-side source confirmation. |
| Invoice binding | **NOT VERIFIED.** There is no original fixture-binding result.                            | The same attempt demonstrates the expected binding for the specified tenant, fixture and invoice.                                                                                      |
| Invoice release | **NOT VERIFIED.** No original execution or evidence-recovery record is available.         | The expected release outcome and durable correlated record, identified by the original procedure, apply to that same attempt and bound invoice.                                        |

## ACTION INVOICE-15 · Recover the exact record and return the verified rehearsal

1. **DT or the authorized Round 12 task holder, signed-in Codex.** Open the exact Round 12 task and inspect its closing response and attached artifacts. Send Release QA the private immutable task excerpt or artifact reference, exact invocation or runbook revision, source SHA if applicable, target class and reference, tenant and fixture references, original stop point, expected evidence for the three elements, and prior-attempt disposition and reference. If the signed-in task is unavailable, return its access status. If it opens and omits one or more items, name each missing item and the original operator who owns it. Obtain that operator's attestation against the original task before proceeding. Keep account and credential values out of all round artifacts. [Exact Round 12 task](https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e)
2. **Release QA with David, original sandbox or rehearsal.** Match the private return against the exact task, including source identity, eligible target and prior-attempt disposition. The local intake check below can verify completeness without echoing private fields. It is a form for the same evidence, and the original task remains authoritative. A missing item stays at intake. If the procedure uses Git, verify the exact checkout using the command below. For a non-Git runbook, match its immutable revision. Confirm the exact tenant and fixture with independent target readback. Apply AG-1, AG-2, AG-4 or AG-5 only at a step that actually consumes the app instance, preview, hosted app sign-in or eligible merchant source. A live-surface step stops there. A one-time capture, if implicated, requires durable evidence that it remains unused and applicable custody acceptance before execution.
3. **Authorized sandbox operator, exact recovered invocation.** If the recovered record establishes the procedure is unexecuted and eligible, execute it once. Capture UTC start time, exit status, exact invocation and complete sanitized output with an immutable run or record reference. For an executed or unresolved prior outcome, recover evidence through exact read-only reconciliation. Keep the original attempt identity and leave ambiguity UNKNOWN until resolved. No replacement attempt or second capture.
4. **Release QA and DT, restricted release record.** Match the three sanitized output excerpts to the same record, source, target and fixture. Return each element separately with its status, excerpt and immutable evidence location. The gate passes when the execution record is present and all three are VERIFIED.

With the authenticated task return held locally in the restricted evidence location, map the original evidence references to the fields below. This reads the JSON file and emits a fixed result only. `procedureRef` points to the exact invocation or runbook, `originalStop` captures its stated stopping point or unexecuted state and `priorEvidenceRef` points to the original evidence for the disposition.

```sh
set -eu
if ! jq -e '
  def present: type == "string" and test("\\S");
  def full_sha: type == "string" and test("^[0-9a-f]{40}$");
  .taskId == "6b0d69b5-3f94-83ea-90a1-0c8583d6702e" and
  (.recordRef | present) and (.procedureRef | present) and
  (.originalStop | present) and
  ((.source.kind == "git" and (.source.ref | full_sha)) or
   (.source.kind == "runbook" and (.source.ref | present))) and
  (.target.kind == "sandbox" or .target.kind == "rehearsal") and
  (.target.ref | present) and (.tenantRef | present) and (.fixtureRef | present) and
  (.priorAttempt == "unexecuted" or .priorAttempt == "executed" or .priorAttempt == "unknown") and
  (.priorEvidenceRef | present) and
  (.expected.paymentSource | present) and
  (.expected.invoiceBinding | present) and (.expected.invoiceRelease | present)
' "${INVOICE_RECORD_FILE:?path to the restricted intake record}" >/dev/null 2>&1; then
  printf '%s\n' 'Invoice intake is missing required fields or has an ineligible target.' >&2
  exit 1
fi
printf '%s\n' 'Invoice intake fields present. Match each field to the authorized original record.'
```

Executed the intake check against five synthetic records. The preserved `unknown` case confirms the intake can carry an unresolved prior attempt forward for read-only review.

```text
complete sandbox metadata: exit 0: Invoice intake fields present. Match each field to the authorized original record.
missing procedure: exit 1: Invoice intake is missing required fields or has an ineligible target.
live target: exit 1: Invoice intake is missing required fields or has an ineligible target.
incomplete SHA: exit 1: Invoice intake is missing required fields or has an ineligible target.
reported unresolved prior attempt: exit 0: Invoice intake fields present. Match each field to the authorized original record.
```

For the recovered Git target, run in its clean disposable checkout with `INVOICE_VERIFICATION_SHA` set to the recovered full SHA.

```sh
set -eu
expected_sha=${INVOICE_VERIFICATION_SHA:?use the full SHA from the recovered procedure}
test "$(git rev-parse --verify 'HEAD^{commit}')" = "$expected_sha"
test -z "$(git status --porcelain --untracked-files=no)"
printf 'Verified clean tracked invoice-verification source %s\n' "$expected_sha"
```

**Consolidation row.** Invoice verification — Round 14 **FAIL**, HTTP 403 at original procedure intake. Round 15 **FAIL**, task-record access and exact connected procedure absent from environment-accessible evidence at ACTION INVOICE-15 step 1. DT or the authorized Round 12 task holder owns the authenticated return. Release QA with David owns the rehearsal completion as a launch precondition. No approval card was raised for this handoff.
