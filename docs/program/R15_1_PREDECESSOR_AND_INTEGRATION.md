# R15-1 Round 14 record and Round 15 integration

## GitHub verification and task record

The Round 14 standalone Codex task request returned `HTTP 403`. The task reply and private artifacts are a record gap with DT or the authorized Round 14 task holder. The release acceptance committed to GitHub independently records the first five claimed heads, and explicitly defers its own publication claim to the unavailable closing response. The branch and object for all six current heads resolve independently. The difference between current state and an unobserved closing claim matters for R14-6.

```text
403 https://chatgpt.com/codex/tasks/6b0dd219-5314-83ea-9726-862e8ee7e038
```

The branch values below came from `git ls-remote origin 'refs/heads/codex/r14-*'`. A separate GitHub commit lookup returned each full SHA and canonical commit URL. Git fetch materialized the refs and the evidence paths were checked at those exact commit trees.

| Branch | Round 14 closing claim available | GitHub current ref and commit | Verification and missing work |
| --- | --- | --- | --- |
| `codex/r14-1` | `71992378c633c605c5ea7fd456f8b60575bd21e2`, issued GitHub consolidation table | [`71992378c633c605c5ea7fd456f8b60575bd21e2`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/71992378c633c605c5ea7fd456f8b60575bd21e2) | VERIFIED-AT-CLAIMED-HEAD against the committed claim. Zero ref delta. |
| `codex/r14-2` | `545db3c93effc80d5456262052a3ff4684e82983`, issued GitHub consolidation table | [`545db3c93effc80d5456262052a3ff4684e82983`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/545db3c93effc80d5456262052a3ff4684e82983) | VERIFIED-AT-CLAIMED-HEAD against the committed claim. Zero ref delta. |
| `codex/r14-3` | `79fb0a48ee419faf356a3bee8ce63186af0e8481`, issued GitHub consolidation table | [`79fb0a48ee419faf356a3bee8ce63186af0e8481`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/79fb0a48ee419faf356a3bee8ce63186af0e8481) | VERIFIED-AT-CLAIMED-HEAD against the committed claim. Zero ref delta. |
| `codex/r14-4` | `3b071b97b82c25372143718bacc3636c1e9d8a01`, issued GitHub consolidation table | [`3b071b97b82c25372143718bacc3636c1e9d8a01`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/3b071b97b82c25372143718bacc3636c1e9d8a01) | VERIFIED-AT-CLAIMED-HEAD against the committed claim. Zero ref delta. |
| `codex/r14-5` | `6958020a38e0e71354abb5f59bc00510fe4e15d2`, issued GitHub consolidation table | [`6958020a38e0e71354abb5f59bc00510fe4e15d2`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/6958020a38e0e71354abb5f59bc00510fe4e15d2) | VERIFIED-AT-CLAIMED-HEAD against the committed claim. Zero ref delta. |
| `codex/r14-6` | Standalone closing claim unavailable | [`31933613544bc5f3f70e7409138442165c07a598`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/31933613544bc5f3f70e7409138442165c07a598) | PRESENT. Current ref and object verified. Claimed-head comparison and any missing-work delta are unestablished. Two release documents verified at the actual head. |

> Each full ref below matched `git ls-remote` and each full commit matched GitHub’s commit endpoint. Candidate `c605271989c3d10c3aa1fac89740e774e37850ee` also matched the standalone commit endpoint and the sole parent of the `codex/r13-6` evidence tip. The six Round 14 evidence branches carry distinct handoffs. Runtime evidence remains bound to the candidate. The closing response verifies the R14-6 publication ref separately after its commit exists.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L209)

The attachment independently records the final NOT SHIP-READY verdict, draft PR state, open Issue #388, 472-file coverage, 86/86 refund replay, four SG-1 failures and no visible separate C18 statement. The committed records below establish the closing evidence available for the round. DT or the Round 14 task holder can provide the standalone final reply to settle any exact phrasing and the remaining R14-6 claim.

## (a) Handoff closing records and issued gate table

The following quotations establish the per-handoff committed closures. Exact standalone per-handoff verdict wording remains the task record gap.

### R14-1 · evidence and integration

> All six Round 13 branch claims verified independently as refs and full commit objects. The corrected matrix candidate is `c605271989c3d10c3aa1fac89740e774e37850ee`. The standalone Round 13 final task reply and private artifacts remain a record gap. The committed handoff records establish the issued gate table, counts and procedural stops below. This handoff performed read-only evidence checks.

[`codex/r14-1` · `docs/program/R14_1_PREDECESSOR_AND_INTEGRATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/71992378c633c605c5ea7fd456f8b60575bd21e2/docs/program/R14_1_PREDECESSOR_AND_INTEGRATION.md#L3)

> 1. Use corrected release candidate [`c605271989c3d10c3aa1fac89740e774e37850ee`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee). The standalone commit resolved directly. A shallow Git fetch from the verified `codex/r13-6` ref and `git show -s --format='%H %T %P' FETCH_HEAD FETCH_HEAD^` independently confirmed the candidate tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e` and that the candidate is the sole parent of the current evidence tip `9837fbce2677139402f1586740649df8f4783f39`. R13-6 records the branch at the candidate during matrix kickoff. GitHub compare shows status `ahead`, 1 ahead and 0 behind, with only the final acceptance and release-package documents in the delta. [GitHub compare](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/compare/c605271989c3d10c3aa1fac89740e774e37850ee...9837fbce2677139402f1586740649df8f4783f39)
> 2. R14-4 owns an authenticated release-line SG-1 fix and its admission checks. Compose that source fix first where the artifacts qualify. R14-3 applies any independent test or runner fix afterward, validates the R14-4-owned source cases and the Foundation collector against the resulting tree, and preserves exact-source assertions. R14-5's reviewed sender changes compose only after verifying the immutable predecessor test blob and recording the candidate delta. Record the chosen SHA and checkout tree at each run.
> 3. Keep the PR comparator on its own verified ref `codex/payment-reviewed-launch-integration` and `refs/pull/424/head` at `5699489e3015207f7a167b350776c129ae294198`. The carried passing CI rehearsal ref is `ci/pr424-rehearsal-ubuntu24` at `4b5fa2bad7a5c276630537208cf4052f9d8e20f6`. The Stage 2 ref named in the supplied scope resolves as `codex/pr424-canonical-ci-fix` at `d3592659004ae787966452d3fc1b2db8c6f34678` without the extra hyphen in the attachment. R14-4 records HG-1 at the exact protected head, then separately qualifies any permitted Issue #388 successor and exact promoted operational target. [Protected PR](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Canonical CI source](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)
> 4. R14-6 consolidates the exact resulting candidate SHA and tree after qualified source, test and sender commits, with evidence-only additions separately identified. If no qualified runtime commits are available, consolidate against the corrected candidate runtime at `c605271989c3d10c3aa1fac89740e774e37850ee` and retain every unmet state. Any post-run head movement needs an exact tree and changed-path comparison and qualification of affected scopes.

[`codex/r14-1` · `docs/program/R14_1_PREDECESSOR_AND_INTEGRATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/71992378c633c605c5ea7fd456f8b60575bd21e2/docs/program/R14_1_PREDECESSOR_AND_INTEGRATION.md#L184-L187)

### R14-2 · invoice verification

> **FAIL.** DT or the authorized Round 12 task holder owns recovery of the exact original invoice verification procedure. Release QA, coordinated by David, owns execution after that procedure and its eligible sandbox or rehearsal target have been established. The signed-in record intake is the first unresolved step.

[`codex/r14-2` · `docs/program/R14_2_INVOICE_VERIFICATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md#L3)

### R14-3 · Foundation and test dispositions

> **Foundation verification FAIL.** The corrected candidate's Foundation `verify` step fails because application source checks reject the candidate under SG-1. The original R2-5 archive holder supplies the approved patch and binding manifest, coordinated by David. The protected-source maintainer applies and qualifies the verified correction once. The GitHub Actions holder returns `verify` passing on the resulting exact candidate.
>
> **Retained test and skip gate FAIL.** The two permission tests passed on the exact candidate. Four exact-source assertions remain open under SG-1. The two skips in the separately summarized Round 12 handoff run remain unidentified. DT or the original Round 12 task holder owns that record return.

[`codex/r14-3` · `docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md#L3-L5)

> **DIAGNOSED-AND-OWNED.** The case completes under the original deadline when selected alone and when run in the full isolated module. The observed shard 2 failure remains in the whole-matrix result. The exact slow phase and reason remain unestablished. The application test owner and Foundation CI maintainer can close that remainder by capturing source-bound phase timing for fixture preparation, synthetic command execution and canonical drill-down under the original shard scheduling and timeout, then validating any correction on the complete shard.

[`codex/r14-3` · `docs/program/R14_3_APPLICATION_TIMEOUT_ADDENDUM.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_APPLICATION_TIMEOUT_ADDENDUM.md#L29)

### R14-4 · source, custody and release gates

> 1. **Canonical gate validation — NOT RUN under AG-6.** David or the Actions holder owns ACTION HG-1.
> 2. **Protected-source promotion — FAIL.** HG-1 and the authenticated SG-1 source mapping are missing. David or the protected-source holder owns ACTION R14-4-LAND.
> 3. **Operational writer acceptance — FAIL.** Exact promoted-target and independent acceptance remain missing. David and the operating owner retain the writer at `INTERNAL_TEST_ONLY`.
>
> **Issue #388 is OPEN**, verified on GitHub. The ordered canonical validation, protected-source landing and operational acceptance remain unmet. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L155-L159)

### R14-5 · sender

> | Gate | Round 13 closing state | Round 14 closing state |
> | ----------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Platform sender configuration | FAIL pending connected readback | **FAIL**. The exact candidate retains the Reply-To persistence proposal and it passes locally. The platform owner needs the provisioner's exact, authorized preview and must obtain an independent persisted tenant readback there under AG-2. Operational readback remains AG-3 with David. The separate account-to-tenant binding is still required. |
> | Invoice sender DNS | EXTERNAL STEP | **EXTERNAL STEP**. The client-side DNS holder publishes the bound provider records through David. The authorized Resend account holder must first establish the binding, return the exact DNS records, and enable verification. |

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L3-L6)

### R14-6 · consolidation

> **NOT SHIP-READY.** This verdict is for DT's review. The Saul 2 Paul invoices-only release package is prepared and unexecuted. The verified runtime tested in this round is `c605271989c3d10c3aa1fac89740e774e37850ee`, tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. [Release package](R14_6_INVOICES_ONLY_RELEASE_PACKAGE.md) · [Candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L3)

### R14-6 issued release gate table

> | Gate | Round 13 closing state | Round 14 closing state |
> | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Invoice verification | **FAIL.** Task route HTTP 403 at original procedure intake. Four local fixture suites passed 42/42. | **FAIL.** HTTP 403 still stops the original procedure intake. Git preflight and unrelated fixture checks executed. **ACTION INVOICE-14** assigns signed-in intake to DT or authorized Round 12 holder, then execution to Release QA and David. Payment source, binding and release each lack the exact execution evidence. [R14-2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md) |
> | Foundation verification | **FAIL.** `PREFLIGHT: success`, `APPLICATION: failure`, `BROWSER: success`, exit 1 on corrected candidate. | **FAIL.** Required application results depend on exact SG-1 source bindings. On the existing run the same verify job remains failure. Protected-source maintainer and original R2-5 archive holder restore qualified inputs, then authorized Actions holder reruns the exact candidate. [Foundation verify](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142080278097) |
> | Six failures and two skips | **FAIL.** Two permission cases corrected, four SG-1 cases owned. Names and disposition of the separate raw six-handoff tally's two skips absent. | **FAIL.** Current permission modules `18 passed (18)`, and four SG-1 cases and five denials reproduced and owned by source/archive holders. DT or original Round 12 holder exports the two raw skip records. The new shard 2 deadline failure remains in the full-scope count. See the per-case reconciliation and separate diagnostics. |
> | SG-1 source bindings | **FAIL.** Original approval-bound patch and three-binding manifest unavailable. | **FAIL.** Original R2-5 archive holder and David return authenticated patch and three-binding manifest through **ACTION R14-4-SG1**. Protected-source maintainer applies and validates the approved original on isolated candidate composition. |
> | Payment admission | **FAIL.** Candidate 52/53; exact PR #424 53/53. Stage 2 trigger bytes differ from approval binding. | **FAIL.** Candidate lacks the exact approved trigger byte binding. Original R2-5 archive holder and protected-source maintainer own exact release-line qualification at 53/53. |
> | HG-1 canonical gate | **FAIL.** `GATE NOT RUN` under AG-6. | **FAIL.** `GATE NOT RUN`, AG-6 at all-jobs exact-head execution. David or authorized GitHub Actions holder runs canonical `ci.yml` on PR #424 at its verified head and returns all jobs including Foundation and Coverage. |
> | Protected-source promotion | **FAIL.** Canonical gate and patch prerequisites open. | **FAIL.** Exact HG-1 and approved bindings remain prerequisite. David or authorized protected-source maintainer owns **ACTION R14-4-LAND** against the verified protected head. |
> | Operational writer acceptance | **FAIL.** `INTERNAL_TEST_ONLY` pending promoted-source qualification and independent target proof. | **FAIL.** Writer remains `INTERNAL_TEST_ONLY`. Local writer checks passed 37/37. The promoted source and reviewed target evidence remain open with David and the operating owner. The exact historic PG questions are absent, with their dispositions recorded below. |
> | Custody D1 | **FAIL.** `NOT EXECUTED`, private scope/duties/independence and installed writer evidence missing. | **FAIL.** David returns exact private scope, duties, independence and installed writer proof to DT. |
> | Custody D2 | **FAIL.** `NOT EXECUTED`, private design and authorities missing. | **FAIL.** David returns exact choice and operating authorities privately to DT. |
> | Custody D3 | **FAIL.** `NOT EXECUTED`, independent fence, recovery packet, custodians and sanitized duplicate outcome missing. | **FAIL.** David returns the private independent-fence and matched-recovery packet with authorized custodian and duplicate proof to DT. Historical fixture and single capture evidence must be established before any execution. |
> | PR #424 state | **PASS.** `open`, `draft=true`, `merged=false`, `mergeable=true`, 37 reported checks and exact head `5699489e3015207f7a167b350776c129ae294198`. | **PASS.** Fresh readback `open`, `draft=true`, `merged=false`, `mergeable=true`, head `codex/payment-reviewed-launch-integration` at `5699489e3015207f7a167b350776c129ae294198`, base `codex/invoice-checker-transition-author` at `461a9017b526dae9bc3a88577fd5ad5b1c71963e`. Checks remain 37 statuses, 26 passed, 9 failed and 2 cancelled, matching the Round 13 comparator. The protected refs did not move. [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) |
> | Invoice sender configuration | **FAIL.** Proposed persistent Reply-To passed disposable readback, but connected verification and Resend binding remain open. | **FAIL.** Disposable profile readback returned `secondConnection=true`, `senderNameMatches=true`, `approvedFromMatches=true`, `approvedReplyToMatches=true`, `status=unverified`. The connected inventory returned `Found 3 domains:` and zero exact-name matches. The tenant account binding has no approved readback. Platform owner and authorized Resend holder still supply the durable exact-tenant and account-bound readbacks through David, AG-2 for preview and AG-3 for live acceptance. [R14-5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md) |
> | Invoice sender DNS publication | **EXTERNAL STEP.** Client DNS holder publishes reviewed values and confirms reporting policy through David after exact provider record export. | **EXTERNAL STEP.** Client-side DNS owner publishes through David, after bound Resend holder exports the provider records and authorized QA confirms their format, then verifies the live record values and controlled message headers and inbox placement. [R14-5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md) |
>
> **Issue #388 OPEN.** Canonical validation is GATE NOT RUN under AG-6. Protected-source promotion is FAIL at exact gate and original patch prerequisites. Operational writer acceptance is FAIL while source qualification and independent exact-target proof remain open. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L242-L259)

## (b) Branch claims

See the GitHub verification table. The five committed claims match exactly. The R14-6 commit and content can be used at the verified value above, while the standalone closing claim awaits the authorized task holder.

## (c) Invoice verification and exact issued action

> R13-1 closed with “**Invoice verification FAIL.** The original verification is a record gap” and issued “**ACTION INVOICE-13 — Recover and execute the original verification.** The immediate executable step is record intake. The exact execution payload remains an unmet deliverable.” R13-6 independently recorded “**FAIL.** The task route returned HTTP 403 and the committed evidence lacked the exact procedure at the point where it is required.” Its release package puts recovery and execution first among ordered preconditions. R14-2 therefore took path (2), driving the issued action as far as the evidence and environment allowed. [R13-1 action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/720e6887e088c6ea275f19e6b9fcd39fffadbfd8/docs/program/R13_1_PREDECESSOR_AND_INVOICE.md#b-invoice-record-and-action-invoice-13) · [R13-6 gate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#release-gate-table) · [R13-6 package](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_INVOICES_ONLY_RELEASE_PACKAGE.md#ordered-preconditions-and-launch)

[`codex/r14-2` · `docs/program/R14_2_INVOICE_VERIFICATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md#L16)

>    ```text
>    Round 12 task HTTP 403; effective URL https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e
>    ```

[`codex/r14-2` · `docs/program/R14_2_INVOICE_VERIFICATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md#L22-L24)

> ## ACTION INVOICE-14 · Resume INVOICE-13 at signed-in record intake
>
> | Step | Owner and executable action | Required output and closure check |
> | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1. Recover original record | DT or the authorized Round 12 task holder opens the [exact Round 12 task](https://chatgpt.com/codex/tasks/6b0d69b5-3f94-83ea-90a1-0c8583d6702e) in their permitted signed-in Codex session. Read the closing response and attached artifacts for the original attempt. Return the task excerpt or immutable artifact reference privately. Supply the exact invocation or runbook revision, full repository SHA if applicable, eligible sandbox or rehearsal target, scoped tenant and fixture identifiers, expected evidence per element, and the prior-attempt disposition. If the task omits a required field, return the missing field and original operator who can establish it. | Release QA can match the excerpt and artifact to the exact task, verify all listed fields against the original, and distinguish unexecuted, previously executed, and unresolved prior outcomes. Secret and account values stay in the authorized system. |
> | 2. Confirm source, isolation and prior-attempt state | Release QA, coordinated by David, runs the source preflight below from a disposable checkout of the recovered SHA, or validates the specified non-Git runbook revision. Verify the target in the sandbox's own readback, with the fixture restricted to the specified tenant. Use connected app provisioning (AG-1), an exact candidate preview (AG-2), approved hosted sign-in (AG-4), or independently confirmed sandbox source (AG-5) only where the recovered procedure consumes that prerequisite. Check durable outcome or attempt evidence before any action that could create an invoice or payment record. | Quoted clean-source preflight and authorized sandbox-scope readback. An ambiguous result or unresolved prior attempt stays `UNKNOWN` pending read-only reconciliation. The one permitted sandbox capture, if implicated, requires positively established prior-attempt history and the applicable custody evidence. |
> | 3. Execute once or recover evidence | The authorized sandbox operator runs the exact recovered procedure only when the intake establishes it is unexecuted and eligible. If there was a prior attempt, recover the original evidence read-only. Stop at any live target or missing required input. | Capture exact invocation, UTC start time, exit status, complete output in the authorized evidence store, and an immutable run or record reference. Return sanitized excerpts and report the three evidence elements below individually. |
> | 4. Review three elements | Release QA and DT match the three result excerpts and references to the same attempt, fixture, and target. | All three must verify against the recovered original procedure before the launch precondition can close. |
>
> The Git preflight below was exercised on the Round 13 candidate. At step 2, use the full verified SHA recovered in step 1.
>
> ```sh
> set -eu
> expected_sha=${INVOICE_VERIFICATION_SHA:?use the full SHA from the recovered procedure}
> test "$(git rev-parse --verify 'HEAD^{commit}')" = "$expected_sha"
> test -z "$(git status --porcelain --untracked-files=no)"
> printf 'Verified clean tracked invoice-verification source %s\n' "$expected_sha"
> ```
>
> | Element | Round 14 result | Positive evidence to return from the recovered procedure |
> | --------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Payment source | **NOT VERIFIED**. The original eligible source and verification procedure are still missing from the retrievable record. | The authorized sandbox or rehearsal record identifies the exact eligible source and links it to the verification attempt. Apply AG-5 if the original procedure depends on merchant-side sandbox source confirmation. |
> | Invoice binding | **NOT VERIFIED**. There is no exact original fixture-binding result. | The original procedure's result identifies the same sandbox tenant, fixture, and invoice, and demonstrates the expected binding. |
> | Invoice release | **NOT VERIFIED**. The original execution or evidence-recovery record is still missing. | The original procedure's expected release outcome and durable correlated record are present for the same bound invoice and attempt. |
>
> The original verification stayed pending at step 1. This handoff made no provider call, invoice dispatch, capture, or live operation. No approval card occurred. The release package must retain successful completion of this verification as a launch precondition owned by Release QA and David after record retrieval by DT or the authorized Round 12 task holder.

[`codex/r14-2` · `docs/program/R14_2_INVOICE_VERIFICATION.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md#L64-L89)

R14-2 drove path (2) against ACTION INVOICE-13, then issued ACTION INVOICE-14 at signed-in record intake. The original attempt remained pending. Its 42/42 fixture scope had four files and cannot settle the three verification elements. R15-2 uses path (2) against ACTION INVOICE-14.

## (d) Foundation failure, six historical failures and two raw skips

> The Round 13 acceptance record says, “The `verify` job concluded `failure` and logged `PREFLIGHT: success`, `APPLICATION: failure`, and `BROWSER: success`.” The public job page independently identifies the failed step as `Require all Foundation verification jobs to pass` and reports `Process completed with exit code 1.` This job is `142080278097`, run `46480100740`, on the corrected candidate above. Direct access to the public step-log endpoint returned HTTP 404. The three environment values here are quoted from the separately committed acceptance record. [Corrected candidate verify job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142080278097) · [Candidate record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#hosted-pinned-browser-evidence)
>
> The separate PR #582 at `57d826efa6b101d99fb87abb43e4154a060c6bbf` has a successful dedicated C24/C33 scheduling run `44355824561`. Its `Foundation checks` run `44354079468` concluded `cancelled`. Its `verify` annotation says `The job has exceeded the maximum execution time of 45m0s` and `The operation was canceled.` That revision ran a monolithic `npm run check` in the 45-minute job. The specific meaning of DT's `PR #582 PREFLIGHT` reference is unavailable in the retrievable Round 13 records. The exact candidate did have a successful `preflight` job, `142065067943`. [PR #582](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/582) · [Dedicated scheduling run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/44355824561) · [PR #582 verify](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/44354079468/job/134977322117) · [Candidate preflight](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065067943)
>
> The candidate's `.github/workflows/ci.yml` gate executes the following shell command. The local reproduction ran that exact extracted command against the recorded inputs and one control, changing only the `APPLICATION` result. [Exact candidate workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/.github/workflows/ci.yml#L197-L209)
>
> ```text
> test "$PREFLIGHT" = success && test "$APPLICATION" = success && test "$BROWSER" = success
> PREFLIGHT=success APPLICATION=failure BROWSER=success  -> exit 1
> PREFLIGHT=success APPLICATION=success BROWSER=success  -> exit 0
> ```
>
> The exact candidate's thirteen local preflight commands all exited 0. The candidate's workflow check-script binding also returned exit 0 before the commands ran. Local preflight and gate-control results have separate scopes.

[`codex/r14-3` · `docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md#L14-L26)

> The verified cause is source under verification. The application validation checks reject three altered protected inputs. The per-path Git history from the exact PR #424 head to the candidate lists `d3592659004ae787966452d3fc1b2db8c6f34678 [skip netlify] Run canonical Foundation checks in bounded shards` as the sole writer of each named input and the associated workflow. Its diff shows changes to those inputs and canonical shard scheduling. The local gate control exits as specified. SG-1 owns the approved composition that retains the workflow correction and reconciles these inputs with their reviewed bindings. [Sole candidate-range writer](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [R13 SG-1 action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md)
>
> | Source input | Exact PR #424 SHA-256 | Corrected candidate SHA-256 |
> | ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
> | `tests/cycle17-integration.test.ts` | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
> | `tests/program/test-git-history.test.ts` | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
> | `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
> | `.github/workflows/ci.yml` | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |
>
> ## Disposition of the six assertions and two skips
>
> | Round 12 native shard and test | Round 13 closing state | Fresh Round 14 evidence and disposition |
> | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1 · `tests/v1-next-native-source.test.ts` · `actual original C17 consumer accepts exact Field successor` | DIAGNOSED-AND-OWNED, C17 input differs from reviewed bytes. | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. DIAGNOSED-AND-OWNED under SG-1. |
> | 2 · `tests/property-p1-mailbox.test.ts` · `rejects a readable-by-others or symlinked receipt without following it` | Environment corrected. `0077` masked intended `0644` to `0600`. | `✓ tests/property-p1-mailbox.test.ts (3 tests)`. PASS reverified with a subprocess `umask 022`. |
> | 5 · `tests/launch-caller-payment-integration.test.ts` · `composes exact approved authors and NMI evidence without promotion or optional-source drift` | DIAGNOSED-AND-OWNED, reviewed candidate trigger bytes differ. Moved to native shard 6 in R13. | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. DIAGNOSED-AND-OWNED under SG-1. |
> | 7 · `tests/program/cycle22-ci-delta-review.test.ts` · `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | DIAGNOSED-AND-OWNED, candidate history-test digest differs. | `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality`. DIAGNOSED-AND-OWNED under SG-1. |
> | 7 · `tests/property-p1-executor.test.ts` · `journal rejects unsafe directories and corrupt receipts rather than recovering by replay` | Environment corrected. `0077` masked intended `0755` to `0700`. | `✓ tests/property-p1-executor.test.ts (15 tests)`. PASS reverified with a subprocess `umask 022`. |
> | 8 · `tests/program/cycle17-feature-evidence.test.ts` · `binds all six exact authored packages and independent review` | DIAGNOSED-AND-OWNED, independent inventory refuses altered C17 input. | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. DIAGNOSED-AND-OWNED under SG-1. |
> | R12-6 task-summary skip 1 | RECORD GAP, test and reason unestablished. | RECORD GAP. DT or original Round 12 task holder returns R12-6 raw shard output with the exact name, reason and handoff map. |
> | R12-6 task-summary skip 2 | RECORD GAP, test and reason unestablished. | RECORD GAP. DT or original Round 12 task holder returns R12-6 raw shard output with the exact name, reason and handoff map. |

[`codex/r14-3` · `docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md#L50-L70)

The diagnosis class is source under verification. Hosted candidate Foundation job 142080278097 failed at the APPLICATION dependency. The successful dedicated PR #582 scheduling run and its cancelled 45-minute Foundation job are separate records. The attachment's exact PR #582 PREFLIGHT reference remains an explicit record gap. The two raw six-handoff skips remain unnamed and are distinct from the 348 native skips, the PostgreSQL skip, and test-filter exclusions.

## (e) Eight-shard closing matrix and reconciliation

> The same existing eight-shard planner and native Vitest JSON plus Foundation reporter ran against the exact candidate. The `umask 022` worktree executed two parallel lanes with two workers per shard. Each plan and reporter source binding matched the candidate, and every shard returned the 59 files selected by its planner. The first shard 3 and 4 attempts stopped after installed dependencies vanished from their shared checkout. Each returned 31 unhandled worker errors and only 28 of its 59 file records. The first error was a missing installed `chai/index.js`, followed by missing `vitest/suppress-warnings.cjs` in new workers. Those partial runs do not enter the matrix. Reinstalling all 259 lockfile packages offline in two dedicated exact-source checkouts before each shard preserved the original selection and test deadlines. The complete shards 1 and 2 remained source-bound and were retained.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L119)

> | Local shard | Exit | Fresh native Vitest line | Collection denials | Duration | Delta against R13 local scope |
> | ----------- | ---: | ----------------------------------------------------- | -----------------: | -------: | --------------------------------------- |
> | 1 | 1 | `Tests 1 failed \| 1584 passed \| 33 skipped (1618)` | 1 | 839.82s | None |
> | 2 | 1 | `Tests 1 failed \| 1586 passed \| 82 skipped (1669)` | 0 | 1109.81s | -1 / +1 / +0 / +0 pass/fail/skip/denial |
> | 3 | 0 | `Tests 1407 passed \| 106 skipped (1513)` | 0 | 850.72s | None |
> | 4 | 0 | `Tests 1647 passed \| 5 skipped (1652)` | 0 | 709.69s | None |
> | 5 | 1 | `Tests 1578 passed \| 3 skipped (1581)` | 2 | 557.64s | None |
> | 6 | 1 | `Tests 1 failed \| 1479 passed \| 4 skipped (1484)` | 2 | 908.79s | None |
> | 7 | 1 | `Tests 1 failed \| 1486 passed \| 82 skipped (1569)` | 0 | 658.54s | None |
> | 8 | 1 | `Tests 1 failed \| 1705 passed \| 33 skipped (1739)` | 0 | 915.39s | None |
>
> **Round 14 local total: 12,472 passed / 5 failed / 348 skipped / 5 collection denials.** Native result file membership was 472/472 distinct files, with zero omissions, extras or duplicates.
> Round 14 differs from the Round 13 local baseline by −1 pass and +1 failure, entirely in shard 2. The four SG-1 assertions and five collection denials retained their exact identities. Compared with the Round 12 eight-shard local `12,470 passed / 6 failed / 348 skipped / 5 denials`, the current net delta is +2 passes and −1 failure. Two corrected permission fixtures and one standalone sender case contributed +3 passes and −2 failures before the new Cycle 14 timeout changed one pass to one failure. The original two skips in the separate Round 12 raw six-handoff tally remain a record gap.
>
> Fresh failed assertions:
>
> - Shard 1, `tests/v1-next-native-source.test.ts`. `actual original C17 consumer accepts exact Field successor`.
> - Shard 2, `tests/cycle14-integration.test.ts`. `a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job`.
> - Shard 6, `tests/launch-caller-payment-integration.test.ts`. `composes exact approved authors and NMI evidence without promotion or optional-source drift`.
> - Shard 7, `tests/program/cycle22-ci-delta-review.test.ts`. `independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow`.
> - Shard 8, `tests/program/cycle17-feature-evidence.test.ts`. `binds all six exact authored packages and independent review`.
>
> Fresh collection denials:
>
> - Shard 1, `tests/c17-current-launch-preparation.test.ts`.
> - Shard 5, `tests/c17-current-checker-proposal.test.ts`.
> - Shard 5, `tests/c17-current-closeout-consumer.test.ts`.
> - Shard 6, `tests/c17-launch-integration-proposal.test.ts`.
> - Shard 6, `tests/cycle33-c17-closeout-source-admission.test.ts`.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L129-L157)

> The same unchanged synthetic Cycle 14 source drill-down case passed in the R13 full partition and returned `Error: Test timed out in 30000ms.` at `tests/cycle14-integration.test.ts:728` in the Round 14 full run. The Foundation observation classified it as `EXPLICIT_TEST_TIMEOUT`, duration `30644.95 ms`, zero retries. The 535-second Cycle 17 Add-on Task Desk module overlapped the Cycle 14 module. This supports a workload/control investigation, and the elapsed-time signal does not identify a defective phase or a failed assertion.
>
> With all application lanes finished, a one-worker filter of the unchanged named test kept the normal 30-second deadline and exited 0:
>
> ```text
>  ✓ tests/cycle14-integration.test.ts > a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job 11951ms
>  Test Files  1 passed (1)
>       Tests  1 passed | 46 skipped (47)
>    Duration  13.32s (tests 91%, transform 8%, import 2%)
> ```

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L161-L170)

> ```text
>  ✓ tests/cycle14-integration.test.ts > a canonical financial source drill-down preserves exact invoice/event/posting identity without lending it to a sibling job 11512ms
>  Test Files  1 passed (1)
>       Tests  47 passed (47)
>    Duration  170.54s (tests 100%)
> ```
>
> **DIAGNOSED-AND-OWNED.** The full-matrix failure is an elapsed-time result observed under inter-file overlap, with the unchanged test and its full module passing under isolated execution. The exact slow phase remains unestablished. The Foundation/application CI maintainer records phase time under the original two-lane load and qualifies the exact full shard with its existing deadline. Both control runs leave the original full-shard count intact. [R14-3 matrix failure addendum](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_APPLICATION_TIMEOUT_ADDENDUM.md)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L181-L188)

> A fresh hosted matrix stops at **AG-6**. The existing candidate workflow is `foundation-launch-integration.yml` and its branch event targets the protected integration line. The available interface cannot rerun the original complete run and evidence branches are outside that trigger. The authorized Actions holder runs the entire workflow on an eligible exact candidate after SG-1 composition, preserving exact source and check inventory. On the existing exact-candidate run the current connector independently returned the original eight job logs and terminal conclusions below. [Candidate run 46480100740](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740)
>
> | Hosted application shard | Original native line re-read in Round 14 | Denials | Job |
> | ------------------------ | ----------------------------------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------- |
> | 1 | `Tests 1 failed \| 1584 passed \| 33 skipped (1618)` | 1 | [142065068246](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068246) |
> | 2 | `Tests 1587 passed \| 82 skipped (1669)` | 0 | [142065068305](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068305) |
> | 3 | `Tests 1407 passed \| 106 skipped (1513)` | 0 | [142065068415](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068415) |
> | 4 | `Tests 1647 passed \| 5 skipped (1652)` | 0 | [142065068174](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068174) |
> | 5 | `Tests 1578 passed \| 3 skipped (1581)` | 2 | [142065068177](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068177) |
> | 6 | `Tests 1 failed \| 1479 passed \| 4 skipped (1484)` | 2 | [142065068408](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068408) |
> | 7 | `Tests 1 failed \| 1486 passed \| 82 skipped (1569)` | 0 | [142065068168](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068168) |
> | 8 | `Tests 1 failed \| 1705 passed \| 33 skipped (1739)` | 0 | [142065068352](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068352) |
>
> Re-read aggregation is 12,473 passed, 4 failed, 348 skipped and 5 denials, matching the original issued scope. PostgreSQL job logs contain `Test Files  30 passed (30)` and `Tests  741 passed | 1 skipped (742)`, with PostgreSQL 17.12 and Chromium 156.0.8078.4 build 1248. Browser logs contain `202 passed (22.0m)`, `186 passed (17.0m)` and `194 passed (5.4m)`, totaling 582. The current Foundation status remains failure. The original verifier quoted `PREFLIGHT: success`, `APPLICATION: failure`, `BROWSER: success`, `##[error]Process completed with exit code 1.` R14-3 distinguished the successful PR #582 **PREFLIGHT** run from this verify aggregator and found the candidate application-side SG-1 failures and five collection denials. [PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065067340) · [Browser 1](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065067932) · [Browser 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065068225) · [Browser 3](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142065067975) · [Foundation verify](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740/job/142080278097)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L192-L205)

> The Round 12 eight-shard local matrix reported 12,470 passed, 6 failed, 348 skipped and 5 denials. Its separate six-handoff raw tally was 12,470 passed, 6 failed and 2 skipped, with `471 planned, 471 accounted, 464 matched, 7 extra`. Membership records for the latter two skips were unavailable. The Round 13 candidate moved from 471 to 472 files through one standalone sender test and shifted three files across adjacent shard boundaries. Its local result added three passes and removed two failures after correcting `0077` to `0022` for the two permission-fixture cases and adding the sender test. Hosted added one sender pass. The four source assertions, five collection denials and 348 skips stayed in their recorded scopes. Local and hosted disposable PostgreSQL each added one native sender case over their Round 12 740 passed and 1 skip. Hosted browser went from 580/582 to 582/582, with the two Round 12 Cycle 22 mobile timeouts passing in the same selection. [Round 12 baseline](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#round-12-baseline) · [Round 13 hosted candidate run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46480100740)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L22)

Round 14 local differs from Round 13 hosted and local candidate by one pass becoming one Cycle 14 timeout in shard 2. Against the Round 12 raw local six-handoff result the numerical pass/fail deltas are +2 / −1, but its 2 skips are a separate unidentified scope. Against the comparable Round 12 eight-shard native scope the net is +2 passes, −1 failure, zero native skip delta and zero denial delta. The two umask corrections and standalone sender case explain +3 passes and −2 failures, and the timeout supplies −1 pass and +1 failure. Existing hosted readback supplies no new hosted execution.

### Other issued execution scopes

> ```text
>  Test Files  6 passed (6)
>       Tests  86 passed (86)
>    Duration  3.77s (tests 85%, transform 8%, import 7%, worker 1%)
> ```
>
> Exit `0`, with 12 passing `nmi-refund-unknown-composition` compatibility lines. The other five files supplied 20 refund, 13 provider-webhook, 9 webhook-ack, 10 webhook-composition and 22 provider-store cases. Delta from Round 13 is zero. No case was changed or excluded.
>
> The original Track 03 receiver run stops at SG-4 suite selection. The exact branch/PR refs and history search produced two versions of the labeled R6-5 reconstruction and zero exact Track 03 or R2-3 refs. The reconstruction blob `6e8c1ca0bb6c9c8faf95ea413e8fab64856d3626` matches between the published reconstruction and candidate. The original Track 03/R2-3 holder supplies the actual source/patch, test manifests, fixtures and full runs. The verified historical 63/63 synthetic and 6/6 PostgreSQL cannot be rerun from the reconstruction. Genuine hosted refund repair stops at AG-4 signed-in scope and AG-5 merchant-record eligible settled-source binding. [Track 03 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L48-L56)

> ### Native PostgreSQL and preflight
>
> The native run preserved the 30-file union. The standard/maintenance pool used the required `/tmp/propel-maintenance-pg-*` socket and returned, exit 0:
>
> ```text
> Native PostgreSQL standard selection: 28 files
>  Test Files  28 passed (28)
>       Tests  651 passed (651)
>    Duration  130.49s (tests 96%, import 3%, transform 1%)
> ```
>
> The two-file customer scope initially returned eight `test operation unavailable` worker failures. `tests/helpers/customer-request-process.mjs` accepts local native workers only with the `/tmp/propel-customer-pg-*` socket prefix, and that first attempt reused the maintenance alias. The targeted rerun changed only the disposable socket profile. Both unchanged modules passed, including all eight worker assertions, exit 0:
>
> ```text
> Native PostgreSQL remaining selection: 2 files
>  Test Files  2 passed (2)
>       Tests  90 passed | 1 skipped (91)
>    Duration  18.41s (tests 98%, import 2%)
> ```
>
> The combined total was **741 passed / 1 skipped**, zero delta from the R13 local PostgreSQL count. The skip was `tests/database/customer-requests.test.ts > actual native customer form to persisted staff queue is responsive and accessible across all brands`, which requires the pinned browser below. It is independent of the historical two raw R12 skips.
>
> R14-3 exact candidate preflight completed all 13 commands, exit 0 each. Recovery quoted `Ran 105 tests in 4.125s` and `OK`. Build quoted `588 modules transformed.` and `built in 1.30s`. GitHub shows that PR #582's separate scheduling workflow succeeded and that its Foundation `verify` timed out. The original meaning of the attachment's `PR #582 PREFLIGHT` reference remains unestablished. The candidate Foundation verify job remains failed at the application result under SG-1. [R14-3](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/79fb0a48ee419faf356a3bee8ce63186af0e8481/docs/program/R14_3_FOUNDATION_AND_APPLICATION_FAILURES.md)
>
> ### Local browser planning
>
> The exact candidate planner ran Browser 1–3 and emitted source-bound `plan.json` manifests with `202`, `186` and `194` selected tests out of 582. Local test execution stopped at the required Chromium/headless shell `156.0.8078.4`, Playwright build `1248`. System Chromium returned `156.0.8078.79`. The alternative official container manifest returned HTTP 200 for the matching Playwright version, then pulling its image configuration failed `error pulling image configuration: download failed after attempts=6: Forbidden`. The two blocked CDN hosts were not retried. Hosted recorded results are below.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L89-L115)

## (f) C18 proof line

The supplied Round 14 interim observation at 14:56 CST says “the shared C18 proof was still to record, with C18-C03 and C18-C19 unresolved.” The supplied closing verdict states “No separate C18 proof statement was visible in the verdict.” A search of the eight changed evidence documents at all six verified heads for `C18`, `C18-C03` and `C18-C19` returned no match. Their exact closing states and the shared proof are record gaps. R15-3 owns the Round 15 proof and individual investigation. DT or the Round 14 task holder owns returning any original closing proof or exact case record from the signed-in task.

## (g) Exact source, hosted gate, custody, and Issue #388 records

### SG-1 and payment admission

> GitHub's exact commit endpoint returned HTTP 422, `{"message":"No commit found for SHA: a48c6b81","documentation_url":"https://docs.github.com/rest/commits/commits#get-a-commit","status":"422"}`. Connector commit search returned `{"commits":[]}`. The fetched public history contains no matching object, the current scan of 1,845 advertised refs found no matching tip, and Git's short-ref transport returned exit 128, `fatal: couldn't find remote ref a48c6b81`. The public predecessor search found the archive export and staging procedure, and a syntax check of its three shell blocks exited 0. The original R2-5 determination, whole diff, approved postimages and exact five-case inventory remained unavailable. The prior record searched a full mirror and recorded a patch route returning 404. The current direct shell REST attempt was blocked at the proxy with `CONNECT tunnel failed, response 403`, and the connector supplied the exact API result above. [R13-3 archive action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md) · [R12-2 retrieval](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md)
>
> The corrected candidate `c605271989c3d10c3aa1fac89740e774e37850ee` is the direct parent of the verified R13-6 evidence head. The recorded Stage 2 successor is the GitHub branch `codex/pr424-canonical-ci-fix` at `d3592659004ae787966452d3fc1b2db8c6f34678`, whose direct parent equals the exact PR source. The candidate move in Round 13 restored an independently pinned release test and added a separate sender test. These three test bindings and the canonical workflow bytes remained exactly those of Stage 2. Fresh `git show <ref>:<path> | sha256sum` results follow. [Stage 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [Candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee)
>
> | Path | PR #424 SHA-256 | Stage 2 and corrected candidate SHA-256 |
> | ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
> | `tests/cycle17-integration.test.ts` | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
> | `tests/program/test-git-history.test.ts` | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
> | `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
> | `.github/workflows/ci.yml` | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |
>
> `git log --format='%H %s' 5699489e..c605271 -- <all four paths>` returned one record, `d3592659004ae787966452d3fc1b2db8c6f34678 [skip netlify] Run canonical Foundation checks in bounded shards`. The Stage 2 history identifies the exact introduction of these changed bytes on the candidate line. Qualification of an SG-1 patch remains an independent approval step.
>
> | R13 named failure | Diagnosis and disposition |
> | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor` | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. Current candidate repeats Stage 2's different test digest. DIAGNOSED-AND-OWNED by the repository source maintainer and original R2-5 archive holder under SG-1. |
> | `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift` | Changed binding of `tests/launch-foundation-trigger.test.ts`. R13 quoted `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. DIAGNOSED-AND-OWNED by the same two holders. |
> | `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | Candidate digest `08ccad8c…` differs from review's required `92b9ca92…` on `tests/program/test-git-history.test.ts`. DIAGNOSED-AND-OWNED by the same two holders. |
> | `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review` | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`. Same source identity failure in the independent inventory. DIAGNOSED-AND-OWNED by the same two holders. |
>
> The distinct five R13 collection denials came from `tests/c17-current-checker-proposal.test.ts`, `tests/c17-current-closeout-consumer.test.ts`, `tests/c17-current-launch-preparation.test.ts`, `tests/c17-launch-integration-proposal.test.ts` and `tests/cycle33-c17-closeout-source-admission.test.ts`. The predecessor quotes `AssertionError: Exact complete legacy or integrated C17 bundle required`. The underlying approval-bound target map is still missing. [R13-3 names and output](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md#round-13-local-source-checks)

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L21-L41)

> | Exact scope | Exit | Quoted Round 14 output |
> | ---------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Corrected release candidate `c605271989c3d10c3aa1fac89740e774e37850ee` | 1 | `Test Files 1 failed \| 3 passed (4)`, `Tests 1 failed \| 52 passed (53)`, `Duration 36.87s`. `tests/launch-caller-payment-integration.test.ts:143` quotes `expect(read(source.path)).toEqual(bytes)` at the exact author-file binding. |
> | PR #424 source `5699489e3015207f7a167b350776c129ae294198` | 0 | `Test Files 4 passed (4)`, `Tests 53 passed (53)`, `Duration 41.71s`. |
>
> The unchanged counts corroborate the measured Stage 2 file drift and the review-bound SG-1 stop. They provide no evidence of a release fix.
>
> ### ACTION R14-4-SG1 — Recover and qualify the approval-bound object
>
> 1. The original R2-5 archive holder opens the preserved Round 2/Round 3 task determination and R2-5 worktree or Git object directory. Run the tested export block in section 1 of the linked predecessor, with the full approved object ID independently bound to the archived determination, prefix `a48c6b81` and original PR baseline `5699489e3015207f7a167b350776c129ae294198`. Deliver `approved.commit`, `identity.txt`, binary `approved.patch`, raw `paths.txt`, `SHA256SUMS`, and the original approval and binding manifest to the repository source maintainer through the private task-record route. The manifest must include the full three-path preimage/postimage SHA-256 and mode mapping, all changed paths/modes, the exact five retained-source invocations and the Python 105/105 and TypeScript 9/9 evidence. If the archived object is missing, produce the original recorded binary diff and exact approved mapping and get source-owner line-by-line attestation for a labeled reconstruction before staging. Counts alone cannot identify the approved bytes. [Executable export](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md#1-export-from-the-original-archived-worktree)
> 2. The repository source maintainer runs the existing indexed round-trip proof in a private disposable repository with the attested original parent. Require the four `OK` checks and `Authenticated <approved> parent <parent> tree <tree>`. Compare the verified object and raw ordered path mapping to the original approval before adapting any target. [Executable original-object verification](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md#2-verify-the-original-object-to-tree-delta)
> 3. Use the two current immutable bases, release candidate `c605271989c3d10c3aa1fac89740e774e37850ee` and protected PR source `5699489e3015207f7a167b350776c129ae294198`. This replaces the predecessor's historical `a4340959` plus integration overlay. Obtain separate reviewed `SG1_TARGET_BASE`, `SG1_TARGET_PATCH`, and `SG1_TARGET_TREE` entries from the source author for the two detached worktrees. Run the step 3 staging block separately for each target, after confirming the exact head and a clean tree. Require `Staged and verified target <target> tree <tree>` and exact binding hashes, modes and changed-path inventory. A new release or PR head requires a fresh target-specific review. [Executable target staging](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md#3-stage-separately-against-the-release-and-protected-source-targets)
> 4. The repository source maintainer runs the four named regressions, verifies all five denied suites collect, runs the original five retained cases, the recorded Python and TypeScript tests, and the four-file payment scope separately on both accepted targets. Return the exact source commit and reviewed manifest, per-case results, quoted logs and 53/53 on the release source. Applying the source fix and moving the protected source have separate gates. [Qualification commands](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md#4-qualify-and-return-the-evidence)
>
> Current action stopped at step 1 of the private archive intake after rechecking both target identities. The source reconciliation evidence is public and complete to that point.

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L53-L67)

### HG-1 and browser evidence

> **GATE NOT RUN**, AG-6. GitHub associates two historical pull-request runs with `5699489e3015207f7a167b350776c129ae294198`. The last recorded jobs are still historical. The exact-head source provides `push` and `pull_request` triggers and no `workflow_dispatch`. The two workflows specify `contents: read`, use CI artifact uploads and, for Foundation, a disposable PostgreSQL service. Foundation's concurrency group is `checks-${{ github.ref }}` with `cancel-in-progress: true`. Coverage's group is separate with cancellation disabled. No deployment or external secret reference was found in the workflow definitions. [Foundation workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/ci.yml) · [Coverage workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/5699489e3015207f7a167b350776c129ae294198/.github/workflows/cycle33-foundation-runtime.yml)
>
> The connector exposes single-job and failed-jobs reruns. Both cover less than all jobs. The shell's `gh auth status` returned `Failed to log in to github.com using token (GH_TOKEN)` and `The token in GH_TOKEN is invalid.` The shell REST endpoint was blocked at the proxy. The current GitHub browser showed `Sign in to view logs`, with no rerun control. The repo connector reported `{"admin":true,"maintain":true,"pull":true,"push":true,"triage":true}`. That response establishes connector-level repository permissions. Full Actions rerun and protected-branch write capabilities were not established in this session.
>
> > ACTION HG-1: run the canonical gate (ci.yml) on PR #424 at head 5699489e3015207f7a167b350776c129ae294198 in the hosted environment, all jobs, and return the completed run record (run ID/URL and per-job results, including Foundation and Coverage)
>
> David or the authorized repository Actions holder runs the exact-head action in an authenticated hosted GitHub session. Read runner eligibility and verify the SHA and workflow paths first. Use **Re-run all jobs** for each linked PR run when available, with a check for active Foundation concurrency. Return the source and checkout SHA, updated attempt number, all completed job results and failure output. If the runs are past GitHub's rerun window, the Actions holder records that response and identifies an approved exact-head execution path. The effect of a new push, PR state change, or altered workflow would differ from an exact-head rerun. [Foundation run 46126994231](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231) · [Coverage run 46126994213](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994213) · [Predecessor all-jobs procedure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/30536501848f39025617de803eb2a2448c4da77a/docs/release/R12-3_HG-1.md#hg-1-closure)
>
> | Historical workflow and job | GitHub latest result from connector | Failing output and disposition |
> | ----------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Foundation verify, 140923744477 | cancelled | `The operation was canceled.` GitHub's job page says `The job has exceeded the maximum execution time of 45m0s`. The CI maintainer owns the monolithic run deadline trace under AG-6. |
> | Foundation postgres17, 140923744749 | success | `Test Files 29 passed (29)`, `Tests 740 passed \| 1 skipped (741)`, historical disposable regression. |
> | Coverage preflight, 140925798836 | success | Historical pass. |
> | Coverage application (1), 140925798858 | success | Historical pass. |
> | Coverage application (2), 140925798985 | failure | `11 failed \| 1576 passed \| 82 skipped (1669)`, `Error: Test timed out in 30000ms.` R13 reports an additional undefined-value assertion. CI maintainer owns dependency tracing and the deadline under AG-6. |
> | Coverage application (3), 140925798839 | failure | `6 failed \| 1401 passed \| 106 skipped (1513)`, `Error: Test timed out in 30000ms.` CI maintainer owns deadline diagnosis under AG-6. |
> | Coverage application (4), 140925798863 | success | Historical pass. |
> | Coverage application (5), 140925798867 | success | Historical pass. |
> | Coverage application (6), 140925798904 | failure | `3 failed \| 1504 passed \| 4 skipped (1511)`, `Error: Test timed out in 30000ms.` CI maintainer owns deadline diagnosis under AG-6. |
> | Coverage application (7), 140925798889 | success | Historical pass. |
> | Coverage application (8), 140925798883 | failure | `2 failed \| 1698 passed \| 33 skipped (1733)`, `Error: Test timed out in 30000ms.` CI maintainer owns deadline diagnosis under AG-6. |
> | Coverage browser (1), 140925798699 | success | Historical pass. |
> | Coverage browser (2), 140925798892 | success | Historical pass. |
> | Coverage browser (3), 140925799034 | success | Historical pass. |
> | Coverage complete-native-coverage, 140930202800 | failure | `Error: Incomplete or changed native Foundation evidence`. The CI maintainer owns correction of the failed producer jobs and the complete same-source evidence union under AG-6. |
>
> The R13 close carries the hosted candidate browser total of 582 on pinned Chromium headless shell `156.0.8078.4`. Round 12 closed the earlier mobile Cycle 22 diagnostic on hosted evidence at `23.0s` under its unchanged 30-second budget. R13 documents a proxy 403 after the approved two-host exception was rejected by the published environment configuration. The local pin remains an environment limitation. No Round 14 card was requested by this handoff. [R13-3 browser carry](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md#pinned-browser-carry) · [R13-6 card register](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#card-register)

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L71-L97)

### Custody and operational sequence

> `71e2b05` returned HTTP 422, `No commit found for SHA: 71e2b05`, and short-ref Git fetch exited 128, `fatal: couldn't find remote ref 71e2b05`. Tracked prep continuity from exact PR to corrected candidate is independently confirmed. `git diff --exit-code 5699489e c605271 -- docs/program/CYCLE33_V1_D1_RETURN_FORM.md docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json` exited 0. Original R2-6 exact prep currency remains a record gap with the R2-6 archive holder. [R6 custody record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/51a446f540c952c04d23257507e2776074b2308b/docs/ROUND_6_CUSTODY_STATUS.md) · [R13 execution carry](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md#custody-and-prep-currency)
>
> | Item | Round 14 execution and clearing action |
> | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | D1, D2, D3 | **NOT EXECUTED**. David's private returns were unavailable to this handoff at the exact acceptance steps, with individual clearing actions above. |
> | Independence review | **NOT EXECUTED**. DT needs all three exact returns from David to validate separation and scope. |
> | One-time custody fixture | **NOT EXECUTED**, before initialization. David and the R2-6 archive holder supply the approved exact scope, current prep and prerequisite custody acceptance through DT. |
> | One bound Saul 2 Paul Builders LLC sandbox capture | **NOT EXECUTED** in Round 14. The independent sandbox binding and durable prior-attempt record were unavailable. David supplies the approved binding and prior-attempt evidence privately after custody acceptance. An existing or indeterminate submission requires recovery of the original run evidence. |
>
> For SG-2, GitHub advertises `codex/r6-3-issue-388-promotion` at `f01a8007cad5b44718d5e7869ce38a262bb92e6d`. The branch-to-PR tree comparison returned only `A docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md`. The reconstruction SHA-256 is `dc7a9d5ee5227bce2b29479665e7144d522709d8511ba591bbf4b06ab6a04d81`. All seven file SHA-256 entries in the existing labeled reconstruction matched the exact PR and corrected candidate, `7/7 SG-2 RECONSTRUCTION file hashes match` for each. Reviewed source `8f498f2c657608c64d40a3527be13b47a189b7b7`, checker `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` and transition `461a9017b526dae9bc3a88577fd5ad5b1c71963e` each returned status 0 from `git merge-base --is-ancestor` against the exact PR and the corrected candidate. The claimed landing `8a9c4a2b` returned API HTTP 422 `No commit found for SHA: 8a9c4a2b` and Git exit 128 `fatal: couldn't find remote ref 8a9c4a2b`. The reconstructed filing documents current development provenance. Its original R3-4 promotion record and exact Round 2 107-case command, inventory and raw output remain with the original holder under SG-2. [SG-2 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f01a8007cad5b44718d5e7869ce38a262bb92e6d/docs/ISSUE_388_PROMOTION_RECONSTRUCTION.md) · [Issue #388 exact admission record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)
>
> The two local development qualification scopes ran independently on `c605271989c3d10c3aa1fac89740e774e37850ee`. Each used the same scrubbed environment and one-worker invocation as the payment scope.
>

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L101-L113)

> | Candidate test scope | Exit | Quoted Round 14 output |
> | -------------------------- | ---- | --------------------------------------------------------------------- |
> | Retained #388 source guard | 0 | `Test Files 2 passed (2)`, `Tests 21 passed (21)`, `Duration 11.28s`. |
> | Focused development writer | 0 | `Test Files 4 passed (4)`, `Tests 37 passed (37)`, `Duration 10.35s`. |
>
> Both counts match R13. Tests against a promoted successor and live operational acceptance remain dependency-bound. The separately owned full matrix and Foundation work are in R14-3 and R14-6.
>
> ### ACTION R14-4-LAND — Protected-source advance
>
> 1. The authorized Actions holder completes ACTION HG-1 on `5699489e3015207f7a167b350776c129ae294198`. Expected result is a passing all-jobs canonical validation record. This is the first stop under AG-6.
> 2. The repository source maintainer returns ACTION R14-4-SG1's exact proof, reviewed protected-source successor and release 53/53 at the integration path head. Expected result is a full authenticated SHA and source map plus each passed check. The successor's target branch is `codex/payment-reviewed-launch-integration`.
> 3. The authorized protected-source holder verifies `git merge-base --is-ancestor 5699489e3015207f7a167b350776c129ae294198 <reviewed-successor>` returns 0. Compare reviewed changes and existing labeled reconstruction, rerun the retained 21-case guard, the focused 37-case development writer suite and original exact canonical checks against that detached successor, and retain the logs. The 107-case historical guard requires the original inventory from the Round 2 holder. The GitHub issue's exact source decision requires separate protected admission for any expanded scope. [Issue #388 approval record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388#issuecomment-7232854324)
> 4. The authorized protected-source holder confirms the target branch and PR head still resolve to `5699489e3015207f7a167b350776c129ae294198` using `git ls-remote origin refs/heads/codex/payment-reviewed-launch-integration refs/pull/424/head`, obtains the required exact successor admission and advances only that branch by ordinary fast-forward. Verify both refs and independent GitHub commit lookup agree at the reviewed successor, and the PR reports `draft: true`. Return the commit and ref records with new canonical results at the resulting SHA. [Standing landing action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_GATE_EVIDENCE.md#action-r13-3-land)
>
> The writer's tracked rows still read `"public.release_command": "INTERNAL_TEST_ONLY"` and `"public.release_workspace": "INTERNAL_TEST_ONLY"`. A development source promotion qualifies provenance. Operational acceptance additionally requires exact promoted source and target, genuine launch-scope Auth/MFA and revocation, authorized broker, installation and grants evidence, D1–D3 and independent receipt and recovery acceptance. The operating owner and David own that record. PG-1, PG-2, PG-5, PG-7, PG-8, PG-9, PG-10, PG-12, PG-13 and PG-14 remain ten individually open record gaps. The published Round 7, 9 and 12 records carry every ID with the exact question absent. David or the Round 6 record holder supplies each exact question and disposition privately to DT. [Candidate writer boundary](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json) · [PG itemization](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2f3921959e15a2b1a75dc12107e3591411d901a6/docs/program/R12_4_PROMOTION_AND_WRITER_ACCEPTANCE.md#operational-writer-acceptance)
>
> | Operating question | Exact question and clearing owner |
> | ------------------ | --------------------------------------------------------------------------------------------- |
> | PG-1 | Record gap. David or Round 6 holder supplies exact PG-1 and its disposition privately to DT. |
> | PG-2 | Record gap. David or Round 6 holder supplies exact PG-2 and its disposition privately to DT. |
> | PG-5 | Record gap. David or Round 6 holder supplies exact PG-5 and its disposition privately to DT. |
> | PG-7 | Record gap. David or Round 6 holder supplies exact PG-7 and its disposition privately to DT. |
> | PG-8 | Record gap. David or Round 6 holder supplies exact PG-8 and its disposition privately to DT. |
> | PG-9 | Record gap. David or Round 6 holder supplies exact PG-9 and its disposition privately to DT. |
> | PG-10 | Record gap. David or Round 6 holder supplies exact PG-10 and its disposition privately to DT. |
> | PG-12 | Record gap. David or Round 6 holder supplies exact PG-12 and its disposition privately to DT. |
> | PG-13 | Record gap. David or Round 6 holder supplies exact PG-13 and its disposition privately to DT. |
> | PG-14 | Record gap. David or Round 6 holder supplies exact PG-14 and its disposition privately to DT. |
>
> The exact-name Netlify connector lookup matched the project and ID recorded in the candidate, `eaglevision-contractor-staging`, `757117d4-e660-40f2-8076-ddd207237006`. Current project metadata returned `requiresSSOTeamLogin: true`, `whichProjectsRequireSSOTeamLogin: "all"`, `requiresPassword: false` and `whichProjectsRequirePassword: null`, matching the predecessor's project-level values. R12 and R13 reported the original Round 7 named-branch inventory and exact criteria unavailable. The Netlify access-control skill identifies Project configuration → General → Visitor access as the authoritative settings readback. The Round 7 record holder and authorized project owner return one sanitized required-versus-observed row per branch from that dashboard, using the recorded policy of private production and previews or team login on all deploys. AG-2 separately names the approved candidate preview. [Candidate project identity](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/docs/NETLIFY_ACTION_TIME_PREFLIGHT_STATUS.md) · [Prior Netlify record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/2f3921959e15a2b1a75dc12107e3591411d901a6/docs/program/R12_4_PROMOTION_AND_WRITER_ACCEPTANCE.md#netlify-and-postgresql) · [Visitor access](https://app.netlify.com/projects/eaglevision-contractor-staging/configuration/general/#visitor-access)
>
> The canonical PR job's `Tests 740 passed | 1 skipped (741)` is a historical hosted disposable scope. The fresh hosted rerun remains AG-6. Live-target PostgreSQL evidence stops at David's accepted exact target and criteria, AG-3. The owner returns an authorized source- and target-bound readback through David's own session or controlled secrets settings. [Historical PostgreSQL job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/140923744749)
>
> 1. **Canonical gate validation — NOT RUN under AG-6.** David or the Actions holder owns ACTION HG-1.
> 2. **Protected-source promotion — FAIL.** HG-1 and the authenticated SG-1 source mapping are missing. David or the protected-source holder owns ACTION R14-4-LAND.
> 3. **Operational writer acceptance — FAIL.** Exact promoted-target and independent acceptance remain missing. David and the operating owner retain the writer at `INTERNAL_TEST_ONLY`.
>
> **Issue #388 is OPEN**, verified on GitHub. The ordered canonical validation, protected-source landing and operational acceptance remain unmet. [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L122-L159)

### PR #424 and the historical protected chain

> The GitHub connector reports `{"state":"open","draft":true,"merged":false,"mergeable":true,"head":"codex/payment-reviewed-launch-integration","head_sha":"5699489e3015207f7a167b350776c129ae294198","base":"codex/invoice-checker-transition-author","base_sha":"461a9017b526dae9bc3a88577fd5ad5b1c71963e","updated_at":"2026-11-28T08:41:28Z"}`. GitHub reviews returned `{"reviews":[]}`. The source branch and `refs/pull/424/head` both advertise the quoted head. The GitHub PR test merge `c01043b90b940aa52a28d8ee7f4dbaa9b36389ab` has bases `461a9017b526dae9bc3a88577fd5ad5b1c71963e` and `5699489e3015207f7a167b350776c129ae294198`, with the same tree as the exact source, `b67b2a51cf7de6bbc3d55d7c208ea26fa7cec287`. The issuance comparator is R13-4's identical PR fields and exact-head 53/53. The Round 14 public Checks sidebar matched the R13 capture, with 37 unique per-job icons: `This job succeeded` 26, `This job failed` 9, and `This job was cancelled` 2. The historical push launch workflow run 46126990161 is its own scope, recording successful preflight, 8 application jobs, 3 browser jobs and PostgreSQL. The canonical PR runs and corrected candidate runs have independent scopes. [GitHub PR](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [Checks](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424/checks) · [Historical push launch](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126990161) · [R13 comparator](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/77d225f7be2bdd3e275e2da9e7d14748c5eeb4c5/docs/program/R13_4_PR_STATE_AND_EVIDENCE.md)
>
> | Draft PR | GitHub head |
> | -------- | ------------------------------------------ |
> | #392 | `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0` |
> | #393 | `8f498f2c657608c64d40a3527be13b47a189b7b7` |
> | #395 | `6063aea60588975bbe88c8ccf8b1d864721b7082` |
> | #399 | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` |
> | #402 | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` |
> | #406 | `2c63cfd8175fe23d6c7f80a7879af9c73b27dceb` |
> | #424 | `5699489e3015207f7a167b350776c129ae294198` |
>
> GitHub metadata confirmed all seven are open, draft and unmerged.

[`codex/r14-4` · `docs/program/R14_4_GATE_EVIDENCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/3b071b97b82c25372143718bacc3636c1e9d8a01/docs/program/R14_4_GATE_EVIDENCE.md#L163-L175)

These are predecessor readbacks. R15-4 owns the Round 15 exact comparator, gate and no-move confirmation.

## (h) Invoice sender

> - Persistent Reply-To opening state. The prior installed staff command rejected the new input with `Unexpected estimate fields`. It accepted display name, From and domain. The stored profile lacked a Reply-To column. The Round 13 forward proposal adds that column and one narrow configuration path, preserves the same-tenant and role controls, and resets the independent verification state when settings change. Connected acceptance stayed open. [Installed routine](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Forward SQL proposal](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/sender-reply-to.proposed.sql)
> - Provider and DNS opening state. Round 13 recorded `Found 3 domains:` with zero exact-name matches in the connected account. It held the target account, domain registry status and generated records as unverified. It supplied record sources and an owner-confirmation DMARC candidate. The exact publishable set remained open. [Round 13 Resend and DNS](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#resend-and-dns-record-set)

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L13-L14)

> `npm run migrations:check`, `npm run customer:check` and `npm run customer:requests:check` each returned exit 0. The checks reported “One pending customer migration verified; thirteen historical files unchanged; hosted execution NOT AUTHORIZED.”, “Customer discovery/estimate proposal integrity PASS”, and “Customer4B proposal/dependency integrity PASS.”
>
> A second disposable PostgreSQL run loaded the candidate's bootstrap and installed migrations, then reproduced the old command's rejection with the exact approved identity. It applied the forward SQL proposal in that same disposable database, ran the command in an explicit transaction as the synthetic AAL2 staff owner, asserted the null response and committed. A separately authenticated connection read `release_workspace(tenant)->'email_profile'` and returned the following comparisons against the approved inputs.
>
> ```text
> network=none ports={}
> {"installedCommand":"Unexpected estimate fields"}
> {"fixture":"disposable PostgreSQL 17.12","secondConnection":true,"senderNameMatches":true,"approvedFromMatches":true,"approvedDomainMatches":true,"approvedReplyToMatches":true,"status":"unverified","verificationReference":null}
> ```
>
> ## Connected platform and provider remainders
>
> 1. The hosting provisioner supplies the route and deployment binding for the exact authorized candidate under AG-2. The platform owner reviews the forward proposal against that target and uses the signed-in staff client to configure the exact approved sender fields. The public branch records equality of the approved values so the mailbox values stay in the authorized tenant record. The owner runs a separate `release_workspace` read, captures the deployment and tenant binding, sender revision, timestamp and the three identity matches, and records initial mail verification as independent from the configuration write. The first output expected from an authorized target is all three identity matches on that exact tenant. For the separately authorized operational target under AG-3, David uses the secure secret-settings route or his authorized session. [Exact write and readback procedure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/e00a44050cedca53826e2492bde9e20d8c904cf5/docs/release/R13_5_INVOICE_SENDER.md#cause-fix-and-readback)
> 2. A fresh read-only Resend `list_domains(limit=100)` returned `Found 3 domains:` with zero exact-name matches for the approved invoice domain. This is the connected-account inventory result. The Round 13 record and candidate verifier have no authoritative evidence binding that Resend account to this tenant. David routes the approved tenant-to-Resend account binding through the authorized account holder. The holder locates the exact domain in the bound account, creates it there if absent, and returns the same-account `GET /domains/{id}` readback for name, status, sending capability and records. This is the stopping step for real Resend creation, generated values and current domain status. [Candidate binding requirement](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/preparation.ts) · [Resend domain read](https://resend.com/docs/api-reference/domains/get-domain)
>
> ## DNS requirements and format verification
>
> | Record | Name and full-value source | Owner and open item |
> | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | SPF TXT | Exact Return-Path host and complete TXT value, including the provider include and policy, from the bound account's returned `records`. Where the provider uses CNAMEs, retain its exact host and targets. | Authorized Resend account holder supplies account-specific names, record types and values. |
> | DKIM TXT | The bound account supplies the selector FQDN and complete public-key TXT content. | Authorized Resend account holder supplies the generated record. Platform owner verifies the candidate can validate the returned format before publication. |
> | DMARC TXT | `_dmarc` at the approved invoice domain. The carried owner-confirmation candidate is `v=DMARC1; p=quarantine; aspf=r; adkim=r`, with `rua=mailto:<owner-confirmed-mailbox>` if reporting is approved. A matching existing stronger policy can satisfy the gate. | Client-side DNS holder confirms policy, alignment and reporting address with David. The final value and reporting decision remain open. |
> | Required provider MX/CNAME | Exact generated host, target and MX priority. Review all account-specific sending records, including a sibling Return-Path CNAME if returned. | Authorized Resend account holder supplies the records. Client-side DNS holder preserves unrelated inbound routing. |
>
> The DNS record inventory therefore carries the Round 13 state forward with no proposed record-value delta. Resend's current documentation shows standard SPF TXT and MX, a bare `p=` DKIM TXT example and account-dependent CNAME layouts. Resend suggests monitor mode for an initial DMARC rollout. The candidate's verifier requires an enforcing `p=quarantine` or `p=reject` policy, and the owner approves a compatible policy before publication. [Resend domain records](https://resend.com/docs/api-reference/domains/get-domain) · [Resend Return-Path](https://resend.com/docs/dashboard/domains/custom-return-path) · [Resend DMARC](https://resend.com/docs/dashboard/domains/dmarc)
>
> The exact candidate verifier was exercised locally with a stub TXT resolver on synthetic records. It accepts exact versioned DKIM with enforcing DMARC and rejects the bare DKIM layout before any DNS call. The owner must test the account-bound record format against the verifier before handing a record set to the DNS holder. If the provider's exact format fails, the platform owner reviews and verifies a compatibility fix on the candidate. The readback of that exact format is still pending. [Candidate verifier](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c605271989c3d10c3aa1fac89740e774e37850ee/server/communications/dns.ts)
>
> ```json
> {"case":"versioned DKIM and enforcing DMARC","spf":true,"dkim":true,"dmarc":true,"resolverCalls":3}
> {"case":"bare DKIM and enforcing DMARC","error":"Approved authenticated DNS configuration required","resolverCalls":0}
> {"case":"versioned DKIM and monitor-only DMARC","error":"Approved authenticated DNS configuration required","resolverCalls":0}
> ```

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L43-L75)

> **Executed locally.** A body-only `jq` builder constructed the provider envelope from the approval fields and the controlled non-routable fixture. A separate `jq -e` assertion captured the single destination and checked the From and Reply-To against the ruled inputs. The process exited 0. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)
>
> ```json
> {
>   "capture": "invoice-preview@example.test",
>   "controlledLocalSink": true,
>   "fromMatches": true,
>   "replyToMatches": true,
>   "noInvoiceAttached": true,
>   "networkRequests": 0
> }
> ```
>
> **Packaged in launch order.**
>
> 1. The platform owner returns the connected tenant profile readback, the bound Resend account holder returns the exact provider record inventory, and the platform owner returns the candidate verifier compatibility result from those exact values. David hands the authenticated record set to the domain DNS holder.
> 2. The client's DNS holder publishes the approved records, confirms the values and returns a timestamp. The Resend account holder verifies the same bound domain and returns `status=verified` with sending enabled. Once the client DNS holder reports publication, QA runs the commands below for each provisioned host. Each TXT record must match the full approved content when its DNS character strings are concatenated. Each MX answer must match approved priority and target. Each CNAME answer must match its approved target, allowing the DNS display's terminal dot.
>

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L79-L96)

> 3. David or authorized QA confirms a real controlled QA inbox for this deployment. The sender operator runs the body-only builder below using the approved connected readback, then submits one controlled, invoice-free probe to `POST /emails` from the bound Resend account. The operator records the provider message ID, sender revision and timestamp. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L107)

> 4. The inbox holder returns inbox placement and quotes the receiver's `Authentication-Results` and the sender headers. Require `spf=pass` for the approved envelope identity and aligned Return-Path, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved From domain. Require the approved From/display and Reply-To and inbox placement. The live invoice remains held until that evidence passes.
>
> Round 14 sender activity consisted of candidate verification, read-only provider inventory, provider documentation review, and local PostgreSQL and message-envelope work. No approval card appeared in R14-5.

[`codex/r14-5` · `docs/release/R14_5_INVOICE_SENDER.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6958020a38e0e71354abb5f59bc00510fe4e15d2/docs/release/R14_5_INVOICE_SENDER.md#L120-L122)

The approved identity is billing@saul2paulgutters.com, Saul 2 Paul Builders and Gutters, and Reply-To info@saul2paulgutters.com. The 80/80 local test scope corroborated disposable persistence. Connected profile readback, approved account binding, provider-generated record set, final DMARC/reporting decision, publication and a live-header witness remained open at close. R15-5 owns the platform and provider proof. Client-side DNS publication remains external.

## (i) Release package

> **Prepared and unexecuted.** This package covers Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters. DT holds the ship decision for the exact eligible release source and approved tenant and target. The Round 14 consolidated verdict is **NOT SHIP-READY**. Record tenant IDs, account bindings, recipients and evidence references in the restricted release record. The approved display name is `Saul 2 Paul Builders and Gutters`. Use the exact From and Reply-To addresses in the restricted sender ruling. [Round 13 package](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_INVOICES_ONLY_RELEASE_PACKAGE.md)
>
> ## Ordered preconditions and launch
>
> | Step | Actor and action | Required evidence |
> | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1. Recover and execute the invoice verification | DT or the authorized Round 12 task holder resumes **ACTION INVOICE-14** at signed-in record intake and returns the original procedure, exact eligible source or rehearsal fixture, and expected proof. Release QA with David executes that procedure on the recovered sandbox or rehearsal target before launch authorization. Retain complete output. Resolve any `UNKNOWN` through the approved read-only path. | Source provenance, the complete procedure and output, and separately verified payment source, invoice binding and invoice release. [R14-2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/545db3c93effc80d5456262052a3ff4684e82983/docs/program/R14_2_INVOICE_VERIFICATION.md) |
> | 2. Qualify source and operations | Authorized Actions holder, protected-source maintainer and operating owner complete the Issue #388 sequence in order. The original R2-5 archive holder and protected-source maintainer complete SG-1. David privately returns the independently evidenced D1–D3 inputs. Resolve the foundation, test and skip gates. | Exact-head all-jobs canonical gate, approved patch and bindings, release-line 53/53, Foundation and matrix evidence, promoted source, scoped operational writer acceptance, and custody records. |
> | 3. Read back tenant sender and sending service | Platform owner obtains the exact authorized preview (AG-2), applies the reviewed persistent Reply-To path and verifies the three durable values. David confirms the intended Resend account. The authorized Resend holder verifies or establishes the exact account-bound domain and returns its status and generated records. | Tenant/revision-bound preview readback, approved service binding and exact provider-generated record values compatible with the candidate verifier. |
> | 4. Publish and verify DNS and controlled deliverability | Client-side DNS owner publishes the authenticated SPF, DKIM and DMARC set and confirms the DMARC policy and reporting mailbox through David. Authorized QA verifies exact DNS values, provider verification and a controlled non-invoice probe. | Complete DNS lookup values, verified bound domain with sending enabled, all three authentication headers reporting PASS, and confirmed controlled-inbox placement. |
> | 5. Authorize the exact launch | DT reviews the complete release gates and records the ship word for the exact eligible source and target. | Dated ship authorization, exact source, tenant and clean target, with evidence links for the gates. |
> | 6. Record the recovery baseline | Release operator and operations owner capture the prior deployment, database and access state, sender revision, issuance and dispatch holds, queue and restore reference. | Approved recovery snapshot and control readback showing access and invoice dispatch held. |
> | 7. Install the approved invoices-only release | Release and database operators install the exact approved source and scoped writer grants, holding customer access and invoice dispatch throughout smoke checks. | Deployment ID, exact source and tenant binding, grant verification and signed operating acceptance. |
> | 8. Verify the live tenant with dispatch held | Authorized QA verifies connected Auth/MFA, scoped role revocation, tenant isolation, writer operation, payment guard denials and live three-field readback. Re-verify controlled deliverability on the live configuration if sender revision, provider binding or mail path differs from step 4. | Live tenant and sender readback, applicable authentication headers and inbox placement, and exact-target isolation and payment guard evidence. |
> | 9. Enable invoice-only issuance and dispatch | Release operator enables the approved tenant. Billing operator creates and sends the first approved invoice once after all holds clear. David owns client communication. | Scoped invoice readback, immutable creation and send receipts, one provider-accepted message ID, and persisted linked delivery status. |

[`codex/r14-6` · `docs/release/R14_6_INVOICES_ONLY_RELEASE_PACKAGE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_INVOICES_ONLY_RELEASE_PACKAGE.md#L3-L17)

> ## Rollback
>
> 1. Release operator restores issuance and dispatch holds, freezes pending sends and disables new entry points. Record the control state.
> 2. Operations owner reconciles pending invoice and send outcomes by invoice ID, outbox key and provider receipt, retaining immutable receipts and audit records. Hold `UNKNOWN` outcomes for approved read-only reconciliation. Preserve the one-attempt boundary.
> 3. Release and database operators restore the approved prior deployment, sender revision, access controls and scoped grants. Where indicated by the approved baseline, the client DNS owner handles DNS rollback through David.
> 4. Authorized QA verifies the restored holds, pre-launch scope, isolation and payment guard denials. Send the linked rollback evidence to DT and David through the release record.
>
> Provider acceptance is the point of no return for an invoice dispatch. David owns any client-facing correction after that point.
>
> ## Post-release verification
>
> | Check | Pass criterion |
> | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Live sender | Exact tenant and active revision return the three approved durable identity fields and exact domain/account binding. |
> | Before the first invoice | The controlled probe for the applicable sending configuration is in the controlled inbox, with SPF, DKIM and DMARC each PASS. |
> | First live invoice | Authorized scoped readback succeeds, one provider-accepted dispatch links to an immutable send receipt, and linked delivery status persists. |
> | Tenant isolation and funds | Cross-tenant invoice/receipt access is denied, live card charge and capture are denied, and the release creates zero funds events. |
> | First operating day | At launch and end of day reconcile queue age, provider acceptance and delivery, bounce and complaint rates, duplicate or `UNKNOWN` reports, webhook lag, tenant denials and funds events. Hold dispatch for missing or duplicate receipts, unexplained outcomes, isolation anomalies or any funds event. |
>
> ## Refresh from Round 13
>
> - Replaces the invoice prerequisite's prior intake action with **ACTION INVOICE-14**. The current Git/object and fixture preflight ran. Signed-in intake and the three verification results remain preconditions.
> - Records Round 14 disposable persistence, provider-format and local harness evidence. The exact preview/live readback and account-bound generated records remain preconditions. Client DNS publication and a real controlled deliverability proof precede first live invoice dispatch.
> - Carries PR #424's exact protected head and Issue #388's open sequence, and ties release qualification to the consolidated Round 14 evidence. The package stays unexecuted, including production installation and dispatch.

[`codex/r14-6` · `docs/release/R14_6_INVOICES_ONLY_RELEASE_PACKAGE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_INVOICES_ONLY_RELEASE_PACKAGE.md#L47-L70)

R15-6 re-verifies the ordered preconditions and launch, deliverability, rollback and post-release monitoring against the Round 15 evidence. This is the issued Round 14 package, prepared and unexecuted.

## (j) Readiness, supply, approval cards and David list

> Both contractors carry **FAIL** launch readiness. The committed readback carries separate rows for Saul 2 Paul Builders LLC and Cunningham Construction. The R6-5 SG-3 reconstruction supplies today's exact selected manifest. The R2-1 holder still owns the original sheets, membership of the historical 216/222 browser-inclusive tally and original per-contractor attribution. [Published SG-3 RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md) · [Round 13 readiness carry](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/9837fbce2677139402f1586740649df8f4783f39/docs/release/R13_6_FINAL_ACCEPTANCE.md#readiness-carry)
>
> | Contractor | Payment-gated | Access-gated | Card-pending | Other |
> | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
> | Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | Separate EPX processing and settled-source acceptance under AG-5. Provider receipts, settlement and refund/report acceptance require a payment-authorized scope. | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund AG-4. Canonical hosted proof AG-6. | None recorded. Local pinned browser is an environment limitation below. | SG-1 candidate admission, `INTERNAL_TEST_ONLY` writer, custody, invoice verification and sender gates. |
> | Cunningham Construction | Independent EPX processing and settled-source acceptance under AG-5. Provider receipts, settlement and refund/report acceptance require a payment-authorized scope. | Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund AG-4. Canonical hosted proof AG-6. | None recorded. Local pinned browser is an environment limitation below. | SG-1 candidate admission, `INTERNAL_TEST_ONLY` writer and custody. |

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L26-L31)

> The exact 16 paths in the reproduced SG-3 manifest ran with one worker and disposable PostgreSQL. Exit `1`.
>
> ```text
> Readiness selection at c605271989c3d10c3aa1fac89740e774e37850ee: 16 files
>  Test Files  1 failed | 15 passed (16)
>       Tests  1 failed | 221 passed (222)
>    Duration  77.35s (tests 95%, import 3%, transform 2%)
> ```
>
> The sole failed case is `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`. Its tracked assertion on line 143 compares the candidate Stage 2 trigger against the exact approved bytes. That is the established SG-1 blocker. Zero delta from the Round 13 selected readiness scope.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L60-L69)

The Cunningham billing-identity ruling came after the Round 14 close. The Round 14 readiness table contains no tenant readback for that ruling. Its Round 15 status depends on exact configuration evidence from R15-4 or the named holder.

> | Gap | Round 14 state | Holder and exact clearing action |
> | ---- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | SG-1 | **Packaged** | Original R2-5 archive holder and David return authenticated `a48c6b81` and the approved three-binding manifest in the named archive action. Source maintainer proves identity and applies exact values under the ordered integration path. |
> | SG-2 | **Reconstructed and labeled** | R3-4 original holder supplies protected promotion record, corresponding bindings and exact 107-case development guard selection. Repository reconstruction remains a labeled substitute. [Reconstruction landing basis](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/tree/f01a8007cad5b44718d5e7869ce38a262bb92e6d) |
> | SG-3 | **Reconstructed and labeled** | R2-1 original holder supplies the individual sheets, exact historical 216/222 case manifest and contractor attribution. Current selected readiness manifest is retrievable. [R6-5 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md) |
> | SG-4 | **Reconstructed and labeled** | Track 03/R2-3 holder supplies original receiver source, 63+6 manifest, fixtures and logs. The retained 86/86 compatibility selection ran separately. [R6-5 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md) |

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L307-L312)

> | Round | Exact carried scope | Closing state and evidence |
> | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 10 | “Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 and its matching headless shell for Round 10 local Browser 1–3 and browser-dependent PostgreSQL readiness checks. Preserve the package_managers preset.” | Posted. Cleared by DT November 30 at 00:00 CST. Task resumed. Both pinned downloads returned HTTP 403, confirmation did not complete and the task reported `No settings changed.` |
> | 11 | “Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 and its matching headless shell for Round 11 Browser 1–3, the mobile Cycle 22 diagnostic, and browser-dependent PostgreSQL readiness. Preserve the package_managers preset.” | Posted. Cleared by DT November 30 at 01:31 CST. Task resumed, and approval ended without settings changes. The local download remained blocked and the register recorded the card as lapsed. |
> | 12 | “Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 and its matching headless shell for Round 12 local Browser 1–3 and browser-dependent disposable PostgreSQL/readiness checks. Preserve the package_managers preset.” | `INVALID_ARGUMENT` and `Could not verify the selected instance. No settings changed.` No card posted. Hosted pinned route independent. |
> | 13 | “Download pinned Chromium 156.0.8078.4 and its matching headless shell and Playwright FFmpeg from cdn.playwright.dev and storage.googleapis.com for Round 13's local browser matrix and browser-dependent PostgreSQL readiness. Preserve the package-manager preset and limit added hosts to these two.” | Posted. DT approved the two prompts exactly as presented November 30 at 12:21:07 CST, as recorded by the supplied sweep. The environment then rejected the change with `The published configuration does not allow this network access.` with `INVALID_ARGUMENT`. The subsequent pinned shell download returned proxy HTTP 403. No settings changed. Local pin remained blocked, hosted run independent. |
> | 14 | No approval card was posted across the six handoffs. The round used the existing environment settings. | No outstanding approval card. |
>

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L316-L323)

> | Item | Secure clearing route |
> | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | AG-3 | David enters approved access in environment secrets settings or returns the exact authorized readback from his signed-in session. |
> | AG-4 | David enters the dedicated hosted credential in environment secrets settings or executes the approved step in his own signed-in session. |
> | D1 | David returns exact scope, duties, independence and installed writer evidence in his private channel to DT. |
> | D2 | David returns the exact design and operating authorities in his private channel to DT. |
> | D3 | David returns independent-fence and matched-recovery evidence, custodian assignments and the sanitized duplicate outcome in his private channel to DT. The fixture and single-capture prior proof uses the same route. |
> | HG-1 / AG-6 | David runs the all-jobs exact-head canonical gate through his authorized hosted session or coordinates the authorized Actions holder, then returns run ID, exact SHA and all jobs. |
>
> ## Complete David list
>
> - **Decided November 29 at 23:31 CST.** The authorization recorded in the attachment covers SG-1, Issue #388's ordered sequence, custody D1–D3 and DT's conditional readiness decision framework.
> - **Decided November 29 at 09:23 CST.** The attachment records approval of protected-source promotion in its sequence, admission of Stage 2 successors at `d3592659` and the exact `a48c6b81` patch at the protected head.
> - **Decided November 29 at 23:23 CST.** The attachment records the selected invoice From, DBA display name, Casey Reply-To and requirement for verified sender authorization and authentication before first live invoice.
> - **Invoice verification.** Once DT or original task holder returns the exact procedure, David coordinates Release QA for the authorized rehearsal and exact output record.
> - **SG-1.** David coordinates the original R2-5 archive holder to return the exact approval-bound artifacts to the protected-source maintainer.
> - **HG-1 and candidate hosted matrix.** David or authorized Actions holder executes distinct exact-source workflows in the authenticated hosted session and returns complete run evidence.
> - **Protected-source promotion and writer acceptance.** David coordinates the protected-source maintainer and operating owner after the prerequisite evidence, validates the exact permitted target and records independent operational acceptance.
> - **Custody D1, D2 and D3.** David supplies each distinct outstanding input in his private channel to DT, including prior execution evidence needed to preserve the one-capture boundary.
> - **AG-1 and AG-2.** David coordinates authorized exact candidate read-target and preview provision where account access is needed.
> - **AG-3 and AG-4.** David uses environment secrets settings or his own signed-in session for the separately authorized checks.
> - **AG-5.** David coordinates the merchant-record and processor owners to attest the independent eligible source.
> - **Netlify branch protections.** David coordinates the authorized project owner and Round 7 record holder to return the required and observed policy per named branch from Visitor access.
> - **Sender and DNS.** David confirms the tenant-bound Resend account, authorized QA inbox and reporting-policy owner in the restricted release record, then coordinates publication by the client DNS owner and return of authentication proof by authorized QA.

[`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L328-L351)

The Round 14 committed list ends with Sender and DNS. Its verdict is NOT SHIP-READY. The attachment separately supplies the Round 14 ship-word withholding and the Round 15 exact conditional wording. R15-6 applies the current-round closing evidence, including the later Will-call AG-5 and Cunningham decisions.

## Round 15 failure register

Each work item below has one engineering handoff owner. When a test consumes a gate-owned source defect, R15-4 owns the source change and R15-3 owns the test disposition against that one change.

| Item and count scope | Recorded cause or record gap | Owning handoff | Closing standard and clearing holder |
| --- | --- | --- | --- |
| Original invoice verification, 3 elements | Original procedure stopped at signed-in intake. Payment source, binding and release unverified. | R15-2 | Drive ACTION INVOICE-14 and quote all three results, or return the exact executable stopping action. DT or authorized R12 task holder supplies original intake. Release QA and David complete authorized rehearsal. |
| Candidate Foundation verification | Exact hosted verify requires successful APPLICATION. Four SG-1 assertion failures and five collection denials remain under the application scope. | R15-3 | Quote the passing full verifier against the composed source, or name AG-6 and the authorized Actions holder following R15-4 source qualification. |
| PR #582 PREFLIGHT reference | Committed record distinguishes the passing scheduling run and 45-minute Foundation timeout. Exact attachment reference unknown. | R15-3 | Obtain the task excerpt naming the reference from DT or authorized task holder, or retain the record gap and cite the separate job records. |
| Shard 1 C17 original consumer assertion | Candidate C17 integration bytes differ from reviewed bytes under SG-1. | R15-3 | Verify the fix under R15-4 source ownership or state the archive and source holder with SG-1. |
| Shard 6 payment caller exact-author assertion | Candidate trigger-test bytes differ from approved bytes under SG-1. | R15-3 | Rerun the unchanged exact check on authenticated R15-4 composition or retain the SG-1 cause and owner. |
| Shard 7 C22 independent delta assertion | Candidate history-test digest differs from independent review under SG-1. | R15-3 | Rerun the unchanged exact check on authenticated R15-4 composition or retain the SG-1 cause and owner. |
| Shard 8 C17 package evidence assertion | Candidate C17 integration bytes differ from reviewed bytes under SG-1. | R15-3 | Rerun the unchanged exact check on authenticated R15-4 composition or retain the SG-1 cause and owner. |
| C17 collection denial · shard 1 · current launch preparation | Exact complete legacy or integrated C17 bundle required. | R15-3 | Verify collection on authenticated R15-4 composition or carry SG-1 with the owner. |
| C17 collection denial · shard 5 · current checker proposal | Exact complete legacy or integrated C17 bundle required. | R15-3 | Verify collection on authenticated R15-4 composition or carry SG-1 with the owner. |
| C17 collection denial · shard 5 · current closeout consumer | Exact complete legacy or integrated C17 bundle required. | R15-3 | Verify collection on authenticated R15-4 composition or carry SG-1 with the owner. |
| C17 collection denial · shard 6 · launch integration proposal | Exact complete legacy or integrated C17 bundle required. | R15-3 | Verify collection on authenticated R15-4 composition or carry SG-1 with the owner. |
| C17 collection denial · shard 6 · Cycle 33 closeout source admission | Exact complete legacy or integrated C17 bundle required. | R15-3 | Verify collection on authenticated R15-4 composition or carry SG-1 with the owner. |
| Cycle 14 canonical financial drill-down · shard 2 | 30 s timeout under full concurrent load. Isolated unchanged test and 47-case module pass. Exact slow phase unestablished. | R15-3 | Profile the original two-lane scope without weakening the deadline. Qualify the complete shard or retain the independently supported diagnosis with the Foundation/application CI maintainer. |
| Two R12 raw six-handoff skips | Each is a record gap. Exact name, reason and handoff mapping absent. | R15-3 | DT or original R12 holder supplies raw outputs. Name each skip closed by design, corrected with quoted output, or individually missing. |
| 348 native application skips | Distinct native count. The source of a skip is its native result/selection. | R15-3 | Reconcile any delta and classify per-case where the source identifies the case and reason. Distinguish the raw and filtered scopes. |
| Native PostgreSQL customer browser skip | Customer end-to-end test needs the local pinned browser. | R15-3 | Carry the exact case and published local tooling limitation, or qualify the case with pinned browser evidence. |
| Shared C18 proof | No closing proof in retrievable records. | R15-3 | Produce separate proof from authorized source evidence, or name the exact task intake gap with DT or the R14 holder. |
| C18-C03 | Interim unresolved. Exact closing state and case record absent. | R15-3 | Establish and close by evidence, or carry the individual task record gap with DT or the R14 holder. |
| C18-C19 | Interim unresolved. Exact closing state and case record absent. | R15-3 | Establish and close by evidence, or carry the individual task record gap with DT or the R14 holder. |
| SG-1 source mismatch · 3 reviewed inputs | Stage 2 changed the C17 test, history test and Stage 2 trigger test on the candidate against exact reviewed bindings. | R15-4 | Qualify a single source reconciliation on the candidate with four passing exact assertions, five collecting suites and 53/53 release admission, or package an executable action covering both SG-1 sub-items. |
| SG-1 exact approved patch and manifest | Approved object unresolved. Original map, whole diff, exact postimages and five retained cases unavailable. | R15-4 | Authenticate against original R2-5 approval and land, or package the original archive intake and exact validation steps. The R2-5 archive holder, David and the protected-source maintainer own the handoff. |
| Payment admission · 53 | Candidate 52/53 from exact trigger byte mismatch. PR comparator 53/53. | R15-4 | Quote full release-line 53/53 from the authenticated source change, or carry SG-1 with archive and source holders. |
| HG-1 · full canonical ci.yml | All-jobs exact-head rerun stopped at AG-6. Existing hosted check and browser runs are historical scopes. | R15-4 | Quote complete run and jobs, or issue exact ACTION HG-1 to David or authorized hosted Actions holder. |
| Protected-source promotion · Issue #388 | Unlanded. Exact HG-1, authenticated SG-1, and original SG-2 record remain prerequisites. Labeled reconstruction present. | R15-4 | Authenticate and qualify promotion after HG-1, or package one exact ordered action and keep Issue #388 open. David or authorized protected-source holder owns landing. |
| Operational writer acceptance · Issue #388 | `INTERNAL_TEST_ONLY`. Exact promoted target, installation, operating and independent custody proof absent. Ten exact PG questions unavailable. | R15-4 | Quote acceptance and check output against the promoted target or retain its source and target blockers. David, operating owner, and original PG record holder clear the named steps. |
| D1 · scope and duties | Private scope, named duties, independence and installed writer evidence absent. | R15-4 | Match current prep and quote sanitized acceptance after David's private return to DT. |
| D2 · design and authorities | Private exact design and authorities absent. | R15-4 | Quote sanitized design acceptance after David's private return to DT. |
| D3 · fence and recovery | Private fence, recovery, custodians and sanitized duplicate outcome absent. | R15-4 | Quote sanitized acceptance after David's private return to DT. |
| Independence, once-only fixture and bound sandbox capture | R14 recorded no execution. Exact prep original, inputs, independent sandbox binding and durable prior-attempt history unavailable. | R15-4 | Verify original prep and prior execution history, then record eligible acceptance or the exact private stop. David and the R2-6 holder clear distinct prerequisites through DT. |
| Stage 2, Netlify, and live PostgreSQL side items | Stage 2 admitted with exact binding qualification pending SG-1. Named-branch criteria absent despite project-level settings. Live PG exact target and approved proof absent. | R15-4 | Reverify Stage 2, obtain authorized branch-level policy/readback, and quote live target-bound PG proof or designate AG-3/AG-6 and owners. |
| Cunningham tenant billing identity | New decided configuration. R14 contains no exact readback of the later ruling. | R15-4 | Read back approved target configuration or state the exact missing tenant provision and owner. |
| Invoice sender connected tenant config and Reply-To | Installed command rejected Reply-To. Disposable proposal persisted it. Connected exact preview/live evidence missing under AG-2/AG-3. | R15-5 | Quote durable three-field readback or name platform owner, preview provisioner and David with exact pending readbacks. |
| Resend account binding and target domain | Connected inventory had no target match. Tenant-account authority unverified. | R15-5 | Quote approved binding and account-bound domain status, or name the authorized Resend holder and exact missing prerequisite. |
| Exact SPF, DKIM, DMARC and deliverability | Provider values and DNS policy not bound. Candidate rejected provider sample bare DKIM format. No official publication or controlled header witness. | R15-5 | Verify the authentic record format and package exact set with the authorized holder. Record client DNS owner as external until documented publication and verification, and identify provider-format disposition. |
| Candidate readiness and contractor lists | 221/222 due to SG-1 trigger. Both contractors FAIL. Original sheets and historical attribution unavailable. AG-1/2/3/4/5/6 connected dependencies remain. | R15-6 | Exercise the exact selected manifest and carry original SG-3 reconstruction provenance and exact contractor-specific holders. Apply the updated Will-call state and separate Cunningham identity. |
| Refund replay and Track 03 | 86/86 with 12 compatibility. Original 63+6 selection unavailable. Genuine hosted refund verification stops under AG-4/AG-5. | R15-6 | Quote fresh unchanged replay, name the original Track 03 holder and exact SG-4 step, and carry eligible hosted-access and source requirements. |
| Full local, hosted, browser and PostgreSQL reconciliation | Fresh hosted suite AG-6. Local pinned browser via original route blocked by environment. Native PostgreSQL local and hosted baseline each 741/1. | R15-6 | Quote exact composed-source results per scope and name every missing exact-source execution and owner. |
| Final release package and register | Prior package prepared and unexecuted. Outstanding gates remain preconditions. | R15-6 | Reissue ordered exact-source package and registers from current evidence. Quote rollback and first-send requirements, preserve hold absent ship word. |

## Candidate and composition order


1. Open from immutable GitHub candidate [`c605271989c3d10c3aa1fac89740e774e37850ee`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c605271989c3d10c3aa1fac89740e774e37850ee), tree `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. It is the direct parent of verified `codex/r14-1`, `codex/r14-2`, `codex/r14-4`, `codex/r14-5` and `codex/r14-6`, and an ancestor of `codex/r14-3`. The remote advertises these evidence tips. There is no advertised branch tip at the candidate itself. R14-6 reports `Tests 1 failed | 52 passed (53)` here and `Tests 53 passed (53)` for the independent PR comparator. [`codex/r14-6` · `docs/release/R14_6_FINAL_ACCEPTANCE.md`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/31933613544bc5f3f70e7409138442165c07a598/docs/release/R14_6_FINAL_ACCEPTANCE.md#L71-L87)
2. Compose eligible R15-4 source changes first, as an isolated authenticated successor to the exact release candidate. R15-4 records the round's release-line check SHA and tree. Preserve the separate protected comparator at [`5699489e3015207f7a167b350776c129ae294198`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/5699489e3015207f7a167b350776c129ae294198), resolved as both `refs/heads/codex/payment-reviewed-launch-integration` and `refs/pull/424/head`. The existing Stage 2 ref resolves as `codex/pr424-canonical-ci-fix` at [`d3592659004ae787966452d3fc1b2db8c6f34678`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678). The ordered Issue #388 evidence gates any protected ref update. An unresolved or packaged SG-1 yields no source change at this step.
3. Apply independently qualified R15-3 runtime/test fixes on the candidate after R15-4. Compose only the runtime changes and record source/patch/tree identity. Verify gate-owned failures with the same R15-4 source change. Apply an eligible R15-5 sender code fix afterward if its exact applicability and basis are proven. Keep operational configuration evidence separate from source.
4. R15-6 owns the composition and reports the resulting exact runtime SHA, tree and each integrated fix before running the matrix. If there are zero qualified runtime changes, its exact consolidation checkout is `c605271989c3d10c3aa1fac89740e774e37850ee` / `140a27945dc7928c2e8e081ea0bd1315f24fa82e`. Evidence-only commits stay on the six individual handoff branches. R15-6 re-resolves the branch and commit at finalization, maps any post-gate runtime tree movement to changed paths and affected validations, and retains every unmet gate on the resulting tree.
5. The historical SG-2 substitute is retrievable at branch `codex/r6-3-issue-388-promotion` [`f01a8007cad5b44718d5e7869ce38a262bb92e6d`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/f01a8007cad5b44718d5e7869ce38a262bb92e6d). SG-3 and SG-4 labeled substitutes are retrievable at `codex/r6-5-readiness-refunds` [`c41be0c463fb64b6f59f85a7f6354db6f7547fab`](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/c41be0c463fb64b6f59f85a7f6354db6f7547fab). Both branch refs and matching GitHub commit objects were verified in this handoff. Their original record obligations are listed under (j).

R15-1 performed read-only establishment checks and issued this register and path. No Round 15 test, protected-ref change, production action or approval card originated in this handoff.
