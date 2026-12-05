# SG-1 execution · December 5, 2026

**Release 1.0 remains NO-GO pending the C17 bundle and the custody evidence returns.**

The draft starts at `codex/r20-5` commit `5bcffbf1e361a71b31d64ea3e874f1c0c36db550`.
PR #606's fix was cherry-picked as `2d73bc27d2ac1961b89d388b7276bbb70374eaac`.
The exact restoration was then cherry-picked as `2aadeccc7b1596e1914c193fd9fd865a046e8820`,
tree `5462f7f2cab2336538d46c8f9b24a2024f5e0129`. This is the source tested below.
PR #605 carries the earlier review record. [PR #605](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/605) · [PR #606](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/606)

## Rulings and evidence

| Ruling                                                           | Result                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Admit the exact restoration                                   | Applied all 15 reviewed Stage 2 reversal paths. The full-index diff matches the patch in #604, including the frozen canonical workflow and the three reviewed test bindings. A separate technical readback confirmed every changed path and mode. Formal admission awaits the project's private reviewer and protected-source maintainer acceptance on this exact baseline. |
| 2. Commission a new baseline                                     | Recorded the owner's commission, the two source commits, the forward and reverse replay, and the target-specific path and binding inventory. The pinned project verifier returned `SG-1 staged verification PASS` for 19 changes and three bindings in a disposable checkout. The manifest's authenticated independent approval is pending.                                 |
| 4. Define and run a new retained scope                           | Ran four narrow source assertions and the complete four-file, 53-case payment-admission matrix on the commissioned source baseline. All five invocations passed. The matrix includes all 21 Issue #388 payment and migration guard cases.                                                                                                                                   |
| 3. Prepare the protected successor and obtain independent review | Prepared an author-side target mapping against the pinned #424 head. The separate private reviewer returns are outstanding, which holds staging and target-bound qualification in the Issue #388 sequence.                                                                                                                                                                  |
| 5. Run exact canonical HG-1                                      | Pending the ordered source review and joint execution by the authorized Actions holder and Foundation maintainer. The latest existing attempt is recorded below.                                                                                                                                                                                                            |

[Baseline provenance](SG1_EXECUTION_BASELINE_20261205.md) · [Binding manifest](SG1_EXECUTION_BASELINE_20261205.json) · [Exact restoration](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/602) · [Patch and checklist](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/604)

### Protected target and canonical HG-1

The protected comparator is PR #424 at `5699489e3015207f7a167b350776c129ae294198`,
tree `b67b2a51cf7de6bbc3d55d7c208ea26fa7cec287`. It already contains the 15 restoration
postimages. The four PR #606 paths have the exact release-base preimages on #424.
Projecting those four changes yields tree `d62d67bcce1017f1057829aac90bf0df9a1591fe`
and patch SHA-256 `c221e89e1e0385c43a149be77619d564170649964284c4e0a84c928460c96b8a`.
All three binding preimages on the protected target equal their projected postimages.
The protected-source maintainer and an independent source reviewer must authenticate
that target mapping, tree and bindings before protected staging and qualification.
The available GitHub identity is the release-owner account and the sole listed collaborator.
[PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424) · [R20-2 target and review procedure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/628fe94a1ea97a052d0762606038578559f6dd71/docs/program/R20_2_SOURCE_AND_ISSUE_388.md#action-r20-2-sg1)

The pinned HG-1 baseline is the all-jobs `pull_request` run `46126994231` on that
exact PR #424 head, with `.github/workflows/ci.yml` blob
`198f068c05c78fa9a8bc3d69d126e560d7228abf`. Attempt 4 is the latest existing result.
It concluded **cancelled**. PostgreSQL 17 succeeded in 2m55s with 740 cases passed
and one skipped. Foundation `verify`
was cancelled after 45m17s, during `npm run check`, with the annotation
`The job has exceeded the maximum execution time of 45m0s`. The staging plan,
Chromium installation and Foundation browser run were skipped. A fresh attempt
and completed Foundation result are outstanding. The authorized Actions holder and
Foundation maintainer run the exact baseline first, then return canonical results
for the admitted successor before any promotion or operational writer acceptance.
[Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388) · [Attempt 4](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/attempts/4) · [Foundation job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/144036900563) · [PostgreSQL job](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/job/144036900266)

## Fresh retained and regression evidence

Runs used Node `24.22.3`, Vitest `5.0.5`, a 259-package lockfile install,
full fetched Git history, and `0644` regular source file modes. Each focused invocation used
the R20-2 one-worker command below with the exact file and case from its row. The
source baseline kept the configured 30,000 ms test and hook timeouts. The focused
skip counts are cases outside the selected name.

```sh
umask 0022
env -i PATH="$PATH" NO_COLOR=1 GIT_NO_LAZY_FETCH=1 \
  node_modules/.bin/vitest run --maxWorkers=1 "$file" -t "$case"
```

| Evidence                | File                                                     | Exact case                                                                                                        | Observed result                              |
| ----------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Reviewed source         | `tests/v1-next-native-source.test.ts`                    | actual original C17 consumer accepts exact Field successor                                                        | Exit 0, 1 passed / 41 skipped, 203 ms file   |
| Reviewed source         | `tests/launch-caller-payment-integration.test.ts`        | composes exact approved authors and NMI evidence without promotion or optional-source drift                       | Exit 0, 1 passed / 15 skipped, 1,177 ms case |
| Reviewed source         | `tests/program/cycle22-ci-delta-review.test.ts`          | independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow | Exit 0, 1 passed / 12 skipped, 67 ms file    |
| Reviewed source         | `tests/program/cycle17-feature-evidence.test.ts`         | binds all six exact authored packages and independent review                                                      | Exit 0, 1 passed / 12 skipped, 159 ms file   |
| #606 elapsed regression | `tests/cycle23-validation.test.ts`                       | validates all25 published author files and498 retained paths while review is honestly pending                     | Exit 0, 1 passed / 46 skipped, 3,948 ms case |
| #606 elapsed regression | `tests/cycle33-v1-continuation-source-admission.test.ts` | the actual C23 and C24 consumers admit the literal Finance successor and retain immutable manifests               | Exit 0, 1 passed / 69 skipped, 3,180 ms case |
| #606 elapsed regression | `tests/cycle33-v1-continuation-source-admission.test.ts` | the C23 consumer preserves the original denial for Finance drift and substituted current-hash metadata            | Exit 0, 1 passed / 69 skipped, 2,210 ms case |
| #606 elapsed regression | `tests/cycle32-source-lineage.test.ts`                   | actual C21/22/23 manifest validators preserve their original inventories and accept the bounded combined source   | Exit 0, 1 passed / 95 skipped, 2,041 ms case |

The fifth retained invocation used the same environment and one worker over the
four complete payment-admission files. It returned exit 0, `Test Files 4 passed (4)`,
`Tests 53 passed (53)` in 10.26s. Both unchanged Cycle 17 and Cycle 18 integrity
checks also exited 0.

```sh
env -i PATH="$PATH" NO_COLOR=1 GIT_NO_LAZY_FETCH=1 \
  node_modules/.bin/vitest run --maxWorkers=1 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

### C17 preflight and open items

`node scripts/check-c17-custody-inputs.mjs` exited 0 on the restored baseline.
It reported five exact `100644` integrated paths, `C17 historical Git lineage PASS`,
`C17 working-tree bundle PASS (integrated)`, and `C17 integrated collection inputs PASS`.
The restoration supplies the reviewed bytes for the one overlapping test file.
The checker verifies repository inputs. The owner-held authenticated C17 bundle
is still outstanding, so the five historical collection denials remain OPEN and
their suites were excluded from the retained runs.

| Historical denial                                     | Status | Required return                 |
| ----------------------------------------------------- | ------ | ------------------------------- |
| `tests/c17-current-launch-preparation.test.ts`        | OPEN   | Exact C17 bundle from the owner |
| `tests/c17-current-checker-proposal.test.ts`          | OPEN   | Exact C17 bundle from the owner |
| `tests/c17-current-closeout-consumer.test.ts`         | OPEN   | Exact C17 bundle from the owner |
| `tests/c17-launch-integration-proposal.test.ts`       | OPEN   | Exact C17 bundle from the owner |
| `tests/cycle33-c17-closeout-source-admission.test.ts` | OPEN   | Exact C17 bundle from the owner |

The exact restoration and commissioned manifest await authenticated independent
admission. Protected staging and review await separate target-bound returns from
the protected-source maintainer and independent reviewer. Canonical HG-1 awaits
those returns and the authorized Actions and Foundation maintainers' exact run.

**Release 1.0 remains NO-GO pending the C17 bundle and the custody evidence returns.**
