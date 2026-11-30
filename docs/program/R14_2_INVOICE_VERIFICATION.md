# Round 14 handoff 2 · Invoice verification

**FAIL.** DT or the authorized Round 12 task holder owns recovery of the exact original invoice verification procedure. Release QA, coordinated by David, owns execution after that procedure and its eligible sandbox or rehearsal target have been established. The signed-in record intake is the first unresolved step.

## Opening state and selected path

GitHub returned these refs via `git ls-remote origin`. Fetches resolved the commits independently of the bundle.

```text
2747227af4fb87cc9e847e47835dcca1de05b530  refs/heads/codex/r12-1
11262d898598723660264c7d2fc6b7175b1140ad  refs/heads/codex/r12-6
720e6887e088c6ea275f19e6b9fcd39fffadbfd8  refs/heads/codex/r13-1
9837fbce2677139402f1586740649df8f4783f39  refs/heads/codex/r13-6
```

R13-1 closed with “**Invoice verification FAIL.** The original verification is a record gap” and issued “**ACTION INVOICE-13 — Recover and execute the original verification.** The immediate executable step is record intake. The exact execution payload remains an unmet deliverable.” R13-6 independently recorded “**FAIL.** The task route returned HTTP 403 and the committed evidence lacked the exact procedure at the point where it is required.” Its release package puts recovery and execution first among ordered preconditions. R14-2 therefore took path (2), driving the issued action as far as the evidence and environment allowed. [R13-1 action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/720e6887e088c6ea275f19e6b9fcd39fffadbfd8/docs/program/R13_1_PREDECESSOR_AND_INVOICE.md#b-invoice-record-and-action-invoice-13) · [R13-6 gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#release-gate-table) · [R13-6 package](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_INVOICES_ONLY_RELEASE_PACKAGE.md#ordered-preconditions-and-launch)

## Work executed

1. **Record intake.** Read the R12-1 failure register, the R12-6 final acceptance and release package in the committed release tree, the R13-1 evidence document and the R13-6 gate and release package. The R12 release package gives a future live criterion, “Authorized creation and scoped readback, exactly one provider-accepted dispatch, and a durable linked provider delivery status.” The original procedure, its exact sandbox fixture, and connected result evidence are still absent from the accessible record. The environment's direct HTTP read returned the following. [R12-1](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2747227af4fb87cc9e847e47835dcca1de05b530/docs/program/R12_1_FAILURE_REGISTER.md) · [R12-6 acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/11262d898598723660264c7d2fc6b7175b1140ad/docs/release/R12_6_FINAL_ACCEPTANCE.md) · [R12-6 release package](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/11262d898598723660264c7d2fc6b7175b1140ad/docs/release/R12_6_INVOICES_ONLY_RELEASE_PACKAGE.md)

   ```text
   Round 12 task HTTP 403; effective URL https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e
   ```

   The Round 14 browser inspection independently recorded document HTTP `403`, with the rendered text `Domain forbidden`.

2. **Independent source preflight and local fixture verification.** Checked out prior verified corrected candidate `c605271989c3d10c3aa1fac89740e774e37850ee`, tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. The preflight returned `Verified clean tracked invoice-verification source c605271989c3d10c3aa1fac89740e774e37850ee`. Node was `v24.22.3`, and `npm ci --ignore-scripts --no-audit --no-fund` with a workspace cache returned `added 259 packages in 6s`. This SHA is sourced from the Round 13 matrix and serves as the local rehearsal baseline. The recovered original procedure determines the SHA or runbook for the connected attempt. [Candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)

   The first checkout lacked the pinned historical proposal objects. The inventory assertion returned `fatal: path 'proposals/payment-outcome-ack/manifest.json' exists on disk, but not in '5aa7927932323be0f67a908923a9c7ffa92d5d2e'`. After fetching the proposal and original writer objects, it reached the additional missing author reference `fatal: bad object 96b654ee16c229653cb1c046c579af77573b045a`. Fetched the exact reviewed objects and author parent from GitHub. Git returned author parent `892bf5127af2268e6066a20d259a808b5b893cec` and the exact three-file delta. The three payment source files read back as mode `644`. The unchanged assertions then passed with lazy fetching disabled, and `git diff --exit-code` returned 0.

   ```sh
   git fetch --no-tags --depth=1 --no-filter origin \
     5aa7927932323be0f67a908923a9c7ffa92d5d2e \
     4a54d390bd37024a10469b9f6cdcab6d38724a49 \
     44955c2b6e4475bf82fc1bc535591a8e387b635e
   git fetch --no-tags --depth=2 --no-filter origin \
     96b654ee16c229653cb1c046c579af77573b045a
   umask 022
   env -i PATH="$PATH" GIT_NO_LAZY_FETCH=1 node_modules/.bin/vitest run \
     --maxWorkers=2 --no-color \
     tests/workflows/invoice-read-boundary.test.ts \
     tests/commercial-invoice-client.test.ts \
     tests/commercial-invoice-client-adversarial.test.ts \
     tests/commercial-invoice-client-reconciliation.test.ts
   ```

   ```text
   RUN  v5.0.5 /workspace/work/r14/invoice-git

   ✓ tests/workflows/invoice-read-boundary.test.ts (14 tests) 156ms
   ✓ tests/commercial-invoice-client.test.ts (19 tests) 303ms
   ✓ tests/commercial-invoice-client-adversarial.test.ts (6 tests) 72ms
   ✓ tests/commercial-invoice-client-reconciliation.test.ts (3 tests) 64ms

   Test Files  4 passed (4)
        Tests  42 passed (42)
     Start at  13:48:13
     Duration  761ms (tests 67%, import 25%, transform 7%, worker 2%)
   ```

   The fixtures exercise scoped reads, writer revision behavior, mocked receipt reconciliation and retained source. They create local evidence only.

## ACTION INVOICE-14 · Resume INVOICE-13 at signed-in record intake

| Step                                                 | Owner and executable action                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Required output and closure check                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Recover original record                           | DT or the authorized Round 12 task holder opens the [exact Round 12 task](https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e) in their permitted signed-in Codex session. Read the closing response and attached artifacts for the original attempt. Return the task excerpt or immutable artifact reference privately. Supply the exact invocation or runbook revision, full repository SHA if applicable, eligible sandbox or rehearsal target, scoped tenant and fixture identifiers, expected evidence per element, and the prior-attempt disposition. If the task omits a required field, return the missing field and original operator who can establish it. | Release QA can match the excerpt and artifact to the exact task, verify all listed fields against the original, and distinguish unexecuted, previously executed, and unresolved prior outcomes. Secret and account values stay in the authorized system.                                                            |
| 2. Confirm source, isolation and prior-attempt state | Release QA, coordinated by David, runs the source preflight below from a disposable checkout of the recovered SHA, or validates the specified non-Git runbook revision. Verify the target in the sandbox's own readback, with the fixture restricted to the specified tenant. Use connected app provisioning (AG-1), an exact candidate preview (AG-2), approved hosted sign-in (AG-4), or independently confirmed sandbox source (AG-5) only where the recovered procedure consumes that prerequisite. Check durable outcome or attempt evidence before any action that could create an invoice or payment record.                                                                   | Quoted clean-source preflight and authorized sandbox-scope readback. An ambiguous result or unresolved prior attempt stays `UNKNOWN` pending read-only reconciliation. The one permitted sandbox capture, if implicated, requires positively established prior-attempt history and the applicable custody evidence. |
| 3. Execute once or recover evidence                  | The authorized sandbox operator runs the exact recovered procedure only when the intake establishes it is unexecuted and eligible. If there was a prior attempt, recover the original evidence read-only. Stop at any live target or missing required input.                                                                                                                                                                                                                                                                                                                                                                                                                          | Capture exact invocation, UTC start time, exit status, complete output in the authorized evidence store, and an immutable run or record reference. Return sanitized excerpts and report the three evidence elements below individually.                                                                             |
| 4. Review three elements                             | Release QA and DT match the three result excerpts and references to the same attempt, fixture, and target.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | All three must verify against the recovered original procedure before the launch precondition can close.                                                                                                                                                                                                            |

The Git preflight below was exercised on the Round 13 candidate. At step 2, use the full verified SHA recovered in step 1.

```sh
set -eu
expected_sha=${INVOICE_VERIFICATION_SHA:?use the full SHA from the recovered procedure}
test "$(git rev-parse --verify 'HEAD^{commit}')" = "$expected_sha"
test -z "$(git status --porcelain --untracked-files=no)"
printf 'Verified clean tracked invoice-verification source %s\n' "$expected_sha"
```

| Element         | Round 14 result                                                                                                          | Positive evidence to return from the recovered procedure                                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Payment source  | **NOT VERIFIED**. The original eligible source and verification procedure are still missing from the retrievable record. | The authorized sandbox or rehearsal record identifies the exact eligible source and links it to the verification attempt. Apply AG-5 if the original procedure depends on merchant-side sandbox source confirmation. |
| Invoice binding | **NOT VERIFIED**. There is no exact original fixture-binding result.                                                     | The original procedure's result identifies the same sandbox tenant, fixture, and invoice, and demonstrates the expected binding.                                                                                     |
| Invoice release | **NOT VERIFIED**. The original execution or evidence-recovery record is still missing.                                   | The original procedure's expected release outcome and durable correlated record are present for the same bound invoice and attempt.                                                                                  |

The original verification stayed pending at step 1. This handoff made no provider call, invoice dispatch, capture, or live operation. No approval card occurred. The release package must retain successful completion of this verification as a launch precondition owned by Release QA and David after record retrieval by DT or the authorized Round 12 task holder.
