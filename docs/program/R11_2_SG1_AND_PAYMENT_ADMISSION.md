# Round 11 source bindings and payment admission

**SG-1 FAIL, DIAGNOSED-AND-OWNED.** The approved patch identity and its source mapping remain unavailable. **SG-1 Recovery and Verification** below belongs to David or the holder of the original R2-5/Round 3 engineering work product.

## Predecessor and retrieval

The Round 10 evidence branch resolved to `98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc` in both `git ls-remote origin refs/heads/codex/r10-2` and the GitHub commit API. Its reconstruction disposition reads “No reconstruction is submitted or applied, and no test expectation or reviewed digest is changed.” The R11-1 integration path takes the last tested candidate source at `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96`, the parent of Round 10's evidence-only close. Between the Round 10 admission comparison source `9cfcce3d` and this candidate, only `.github/workflows/ci.yml` differs. The exact PR comparator resolves to `5699489e3015207f7a167b350776c129ae294198`. [R10-2 evidence](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc/docs/program/R10_2_SG1_AND_PAYMENT_ADMISSION.md) · [Candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/881aaf5f1d8031c2362c18d4ed7172fe4e26ae96) · [PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424)

| Search in Round 11                                          | Output                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub commit API, short SHA `a48c6b81`                     | `HTTP 422`, `No commit found for SHA: a48c6b81`                                                                                                                                                                                                                                                                                              |
| Independent full mirror of advertised GitHub history        | 633 branch refs, 595 PR head refs and 596 PR merge refs (1,824 refs), zero tags. `git rev-list --all --count` returned `1736`. A commit-prefix search and a reachable-object-prefix search returned no match.                                                                                                                                |
| Direct Git fetch and object lookup                          | `git fetch origin a48c6b81`: exit 128, `fatal: couldn't find remote ref a48c6b81`. `git rev-parse --verify 'a48c6b81^{commit}'`: exit 128, `fatal: Needed a single revision`.                                                                                                                                                                |
| Repo scoped GitHub issue and commit searches for `a48c6b81` | `issues: []` and `commits: []`. PR #424 has zero discussion items. Issue #388 has two comments with zero mentions of the patch or R2-5.                                                                                                                                                                                                      |
| Published Round 2–5 work product and supplied files         | No separately named Round 2–5 handoff refs or original R2-5 artifact in the accessible sources. The supplied engineering bundle is the only attached file.                                                                                                                                                                                   |
| Canonical and rehearsal refs                                | `codex/pr424-canonical-ci-fix` resolves to `d3592659004ae787966452d3fc1b2db8c6f34678`, a sole child of `5699489e3015207f7a167b350776c129ae294198`. `ci/pr424-rehearsal-ubuntu24` resolves to `4b5fa2bad7a5c276630537208cf4052f9d8e20f6` with the same parent. Each provides a distinct named diff. Neither commit has the approved identity. |

GitHub Actions runs `46361295605` and `46350866462` each listed 12 artifacts: eight Foundation application shards, three browser shards and customer-request previews. Their first-page artifact listings contained no named SG-1 artifact. The PR-triggered run-list queries for the canonical and rehearsal commit IDs each returned zero records.

The full mirror included the published R6–R10 branches. Searching all histories for changes containing the patch ID or R2-5 found 13 evidence documents spanning R6–R10. R6-4 states: “The Stage 2 commit is a separate known source, and its digests do not supply the three missing bindings.” R9-3 states: “The observed expected and actual input hashes establish the mismatch but leave the approved resulting source mapping and diff unidentified.” R10-2 records an equivalence comparison and no committed reconstruction. The history search did not identify the patch, binding manifest, or complete approved diff as an artifact. [R6-4](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f1afdad2c419a5950cee42a3f4770c8acb6a4091/docs/program/R6_4_CI_ADMISSION_EVIDENCE.md) · [R9-3](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/36c20b53fad4091aa42397f5353db1836e63f61c/docs/release/R9-3_FOUNDATION_SHARDS.md) · [R10-2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc/docs/program/R10_2_SG1_AND_PAYMENT_ADMISSION.md)

## Reconstruction equivalence stop

| Verified R2-5 basis                            | Evidence and limit                                                                                                                                                                                                                                                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 105/105 local Python                           | R10-2 quotes `Ran 105 tests in 5.319s` and `OK` on its unchanged red comparison candidate. The scope verifies rehearsal behavior independently of these protected-source assertions.                                                                                                           |
| 9/9 TypeScript                                 | R10-2 quotes `Test Files  2 passed (2)` and `Tests  9 passed (9)` from the property backup and mailbox suites on the unchanged red comparison candidate.                                                                                                                                       |
| Three bindings and five retained-source checks | Three failing input identities are independently observable below. The approval record available here gives neither the approved path-to-digest target rows nor the exact five-case selection, and it does not give the diff needed to retain the canonical workflow and its source consumers. |

Fresh Git blob fingerprints identify the current mismatch. The candidate and Stage 2 match on all four paths. The rehearsal and comparator also match on these paths.

| Path                                      | PR #424 and rehearsal SHA-256                                      | Stage 2 and release candidate SHA-256                              |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts`  | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
| `.github/workflows/ci.yml`                | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |

`git log 5699489e..881aaf5 -- <three test paths>` returned only `d359265 [skip netlify] Run canonical Foundation checks in bounded shards`. Its diff changes the three source tests to call `originalFoundationWorkflow()`. That helper uses the workflow at `5699489e`, while the Stage 2 tree also contains a new active workflow. Round 10's detached counterexample retained the Stage 2 active workflow and restored only the three pinned test files. It failed all four selected live-workflow assertions with `Tests  4 failed | 98 skipped (102)`. This rules out a simple three-file restoration as the approved repair. The step stops at exact line-by-line equivalence (SG-1), before any reconstruction or source application. [Stage 2 diff](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678) · [R10-2 counterexample](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc/docs/program/R10_2_SG1_AND_PAYMENT_ADMISSION.md#reconstruction-comparison)

## Focused candidate binding checks

The nine-file source-binding focus ran locally at `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96`, with the same lockfile, runtime, and tracked modes as the admission comparison. It returned `Test Files  9 failed (9)`, `Tests  5 failed | 79 passed (84)`, `Duration  102.20s (tests 95%, import 3%, transform 2%)`, and exit 1. The tally includes the four binding denials below and a separate C24 timeout.

Every binding denial is **DIAGNOSED-AND-OWNED, SG-1**. Application is stopped at identity verification, and each currently has no fix SHA or passing post-fix output.

| Named check                                                                                                                                                         | Observed cause                                                                     | Round 11 output                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor`                                                                  | Retained consumer rejects the Stage 2 Cycle 17 test bytes.                         | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              |
| `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`                     | Active trigger differs from its exact ordinary-CI author.                          | `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`         |
| `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | Cycle 22's pinned original git-history test digest differs from the active digest. | `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality` |
| `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review`                                                     | Independent Cycle 17 inventory rejects the same Stage 2 test bytes.                | `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts`                                                              |

Five suites produced `AssertionError: Exact complete legacy or integrated C17 bundle required` during collection: `tests/c17-current-checker-proposal.test.ts`, `tests/c17-current-closeout-consumer.test.ts`, `tests/c17-current-launch-preparation.test.ts`, `tests/c17-launch-integration-proposal.test.ts`, and `tests/cycle33-c17-closeout-source-admission.test.ts`. The collection denials have no collected assertions and are separate from the five failed assertions.

`tests/v1-next-native-source.test.ts > actual C24 retained/native consumer preserves all original pins` produced `Error: Test timed out in 30000ms.` in the nine-file focus while both payment runs were active. Running its unchanged `validateCycle24Manifest` directly returned `elapsedMs: 27984`, `packages: 6`, `retained_author_files: 523`, and `protected_files: 128`. The validator runs the retained Cycle 23 validator synchronously before completing its own work. The same untouched case in a one-worker isolated run returned `Tests  1 passed | 41 skipped (42)` and `Duration  28.81s`. The small measured budget margin and passing isolated validation establish a timing-sensitive Foundation check. The concurrent focus retains its original failed assertion and the CI maintainer owns the parallel-run disposition independently of SG-1.

## Source-only local payment admission

Both detached and handoff checkouts used Node `v24.22.3`, Vitest `5.0.5`, the same unchanged lockfile, and `umask 0022`. Ordinary npm fetch returned widespread “tarball data ... seems to be corrupted” during setup. The cache was populated with 315 unique registry tarballs downloaded through the available HTTPS route and verified against their lockfile integrity digests. Offline `npm ci --ignore-scripts --no-audit --no-fund` then returned `added 259 packages in 6s` on each checkout.

The first fixture run returned `Tests  2 failed | 35 passed (37)` on each scope, with `Exact retained launch fixture required` and `Exact finite payment response source required`. The Git index specified 100644 on the exact-source inputs, while the environment materialized mode 0600. The readback after restoring Git-index modes gave 0644 on each input and a clean tracked diff, with 2,424 mode restorations on the candidate and 2,408 on the comparator. This resolved the setup-only denials. The actual four-file comparison follows.

```sh
npm test -- --maxWorkers=2 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

Candidate scope at `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96`, exit 1:

```text
 FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
 ❯ verify tests/launch-caller-payment-integration.test.ts:143:31
 Test Files  1 failed | 3 passed (4)
      Tests  1 failed | 52 passed (53)
   Duration  74.15s (tests 95%, import 4%, transform 1%)
```

Exact PR #424 comparator scope at `5699489e3015207f7a167b350776c129ae294198`, exit 0:

```text
 Test Files  4 passed (4)
      Tests  53 passed (53)
   Duration  76.06s (tests 94%, import 4%, transform 2%, worker 1%)
```

**Candidate payment admission FAIL, NO PROGRESS toward 53/53.** Both scopes used verifier Git blob `6ae6472991a28f7aa993504bef06b23767ceaa01`. The ordinary-CI author `5108f01369fc9d81e7cba3e8cb9100070e654aa6` and the comparator share trigger blob `57709e4f36a5021fe5c6b1583fffc1d5f237b16d`. The candidate has trigger blob `4850647b5ef2aa9bf69ca93051203d7c37ec4a09`. The unchanged verifier compares the candidate bytes directly to author bytes at line 143. The reviewed trigger mismatch belongs to SG-1 and carries the same owner. The comparator result covers its own exact head. [Reviewed ordinary-CI author](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/5108f01369fc9d81e7cba3e8cb9100070e654aa6)

## SG-1 Recovery and Verification

1. **David or the original R2-5/Round 3 engineering work-product holder.** Open the archived R2-5 determination and the original repository worktree or its preserved Git object directory from Round 2 or Round 3. Check the task's attached artifacts, archived worktrees and their reflogs. In that repository run:

   ```sh
   git --no-replace-objects rev-parse --verify 'a48c6b81^{commit}'
   git --no-replace-objects show -s --format='%H %P %T' a48c6b81
   git --no-replace-objects format-patch --stdout --binary -1 a48c6b81 > sg1-a48c6b81.patch
   sha256sum sg1-a48c6b81.patch
   ```

   Return the full object ID, parent and tree IDs, the complete patch, its SHA-256, and the original R2-5 manifest or recorded per-path before/after hashes and modes for the three bindings. Return the exact five original case names and the R2-5 command output for 105 Python and nine TypeScript checks. If the original commit object is absent from that archive but the exact approved mapping and complete diff survive, submit those from the same R2-5 task record with their source location, timestamp and hashes. Keep private task materials in their authorized channel. If the archive has neither, leave SG-1 open with that archive result and owner.

2. **R11-2 source owner.** Verify that the full object ID matches the approved prefix and R2-5 record, then inspect the patch bytes and compare every manifest path, preimage, postimage and Git index mode with the recovered record. If only manifest and diff survive, create a clearly named RECONSTRUCTION on the handoff branch and record each equality, the original artifact's absence and the five-case correspondence before use. A patch similarity match, a count alone or substitution of `d3592659` is insufficient.
3. **R11-2 source owner.** Create disposable worktrees from `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96` and `5699489e3015207f7a167b350776c129ae294198`. Run `git apply --index --check` in each worktree. A context conflict or digest mismatch returns to the record holder for an exact correction. Apply the verified delta to the release line once, record the release commit and isolated comparator application result, and verify the published release-line ref and full commit on GitHub. No PR head change follows from this isolated comparison.
4. **R11-2 source owner.** Rerun the four named source-binding failures, five collection-denied suites, exact original R2-5 selection, and four-file payment-admission scope. Return the fix SHA, each named check's passing output, and `Tests  53 passed (53)` at the resulting release-line SHA. The comparator must be reported separately. R11-4 references the verified fix and runs its own promotion and writer gate. The release package remains gated on their evidence.

Current disposition is **packaged with the R2-5/Round 3 work-product holder**. The committed Round 11 report carries evidence only. No new approval card was posted by this handoff.
