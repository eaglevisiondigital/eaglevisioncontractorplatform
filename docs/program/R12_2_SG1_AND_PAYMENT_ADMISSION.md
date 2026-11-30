# Round 12 source bindings and payment admission

**SG-1 FAIL, DIAGNOSED-AND-OWNED.** The holder of the original R2-5 engineering archive, coordinated by David, must return the reviewed source mapping and the authenticated patch or its complete recorded diff. The work below stopped before source application. **Release-line payment admission FAIL, NO PROGRESS toward 53/53.** The release candidate returned 52/53 and the exact PR #424 comparator returned 53/53. These are local source tests with synthetic data.

## Predecessor and patch retrieval

The Round 11 branch ref `codex/r11-2` resolved on GitHub to `d3f1b1ddaf7d0f3e6a184bc68192572ba2581ce3`. Its evidence says “Application is stopped at identity verification, and each currently has no fix SHA or passing post-fix output” and its disposition is “packaged with the R2-5/Round 3 work-product holder.” Its recovery steps were reviewed against the current candidate. The original task archive and R2-5 determination were unavailable in the supplied workspace. [Round 11 source record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/d3f1b1ddaf7d0f3e6a184bc68192572ba2581ce3/docs/program/R11_2_SG1_AND_PAYMENT_ADMISSION.md)

| Location | Round 12 observation |
| --- | --- |
| GitHub commit API for `a48c6b81` | HTTP 422 `{"message":"No commit found for SHA: a48c6b81","documentation_url":"https://docs.github.com/rest/commits/commits#get-a-commit","status":"422"}`. The public `.patch` URL returned HTTP 404 `Not Found`. |
| Full remote mirror at handoff opening | `git for-each-ref` found 639 heads and 1,191 PR refs, with zero tags. `git rev-list --all --count` returned `1744`. The reachable object and commit enumeration contained no `a48c6b81` prefix. Direct `git fetch origin a48c6b81` exited 128 with `fatal: couldn't find remote ref a48c6b81`. |
| Round 2–11 work product | The supplied workspace contained this round's one bundle and the repository checkout. The mirror exposed published R6–R11 records, including R11-2. It exposed no separately identified Round 2–5 branches. `git log --all -G 'a48c6b81\|R2-5' -- '*.md' '*.json' '*.patch' '*.diff'` returned evidence records, including R11-2, R10-2, R9-3 and R6-4. No reachable artifact path identified a corresponding patch, manifest or diff. |
| GitHub search and discussions | Scoped issue and commit searches for `a48c6b81` returned `issues: []` and `commits: []`. Issue #388 had two comments with zero patch or R2-5 mentions. PR #424 had zero issue comments. |
| Related run artifacts | GitHub listed twelve artifacts each for runs `46361295605` and `46350866462`, comprising eight application shards, three browser shards and a preview artifact. The artifact names contain no SG-1 patch or manifest. |
| Verified source refs | `refs/pull/424/head` resolved to `5699489e3015207f7a167b350776c129ae294198`. `codex/pr424-canonical-ci-fix` resolved to `d3592659004ae787966452d3fc1b2db8c6f34678` and `ci/pr424-rehearsal-ubuntu24` to `4b5fa2bad7a5c276630537208cf4052f9d8e20f6`. Both latter commits descend directly from the exact PR head and have distinct identities and diffs. |

## Reconstruction stopped at equivalence

| R2-5 basis carried by the bundle | Comparison and readback |
| --- | --- |
| Python 105/105 | R10-2 quotes `Ran 105 tests in 5.319s` and `OK` on an uncorrected release candidate. This count can reproduce while the bindings stay red. |
| TypeScript 9/9 | R10-2 quotes `Test Files  2 passed (2)` and `Tests  9 passed (9)` from the property backup and mailbox suites on the same uncorrected comparison source. |
| Three source bindings and five retained-source checks | The three active inputs and the active workflow are fingerprinted below. The approved postimages, per-path modes, exact five-case list and complete corrective diff are absent from the available R2-5 record. R11-2 did not commit a reconstruction. |

R12-1 selected `a4340959a7a171500387ecde07888172b416facd` as the tested release line. Its commit is the direct parent of the GitHub-resolved Round 11 consolidated ref. The diff from R11-2's `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96` adds four evidence documents only. `git diff --exit-code` for the three pinned test paths, the active workflow and the payment verifier returned 0 with no output. Fresh `git show <rev>:<path> | sha256sum` results follow.

| Path | Exact PR #424 and rehearsal SHA-256 | Stage 2 and release-line SHA-256 |
| --- | --- | --- |
| `tests/cycle17-integration.test.ts` | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` |
| `tests/program/test-git-history.test.ts` | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` |
| `tests/launch-foundation-trigger.test.ts` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |
| `.github/workflows/ci.yml` | `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be` | `e00bae6f47721393d56e3073b47644849ba2fdb3fdddbe9260fd182774edec00` |

The Stage 2 diff changes these test files to read `originalFoundationWorkflow()` while its active workflow gains new jobs. The Round 10 counterexample kept the Stage 2 workflow and restored the original three test files. The live-workflow assertions returned `Tests  4 failed | 98 skipped (102)`. The unchanged fingerprints carry that conflict to this candidate. An equivalence claim needs the missing reviewed postimages and five-case selection. No reconstruction or fix was applied. [Round 10 counterexample](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/98f7a6b4b7437b7a39d74150fd6e6a7d73cdffcc/docs/program/R10_2_SG1_AND_PAYMENT_ADMISSION.md#reconstruction-comparison) · [Stage 2 diff](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

## Four source-binding checks and five collection denials

Round 12 ran the four named assertions and loaded five related suite files on the exact release line. The test name filter intentionally left 80 unrelated assertions unselected. Vitest exited 1 and returned `Test Files  9 failed (9)`, `Tests  4 failed | 80 skipped (84)`, and `Duration  2.51s`. The four failures are **DIAGNOSED-AND-OWNED, SG-1**. Each stops before application at patch identity and manifest equivalence. Each has no fix SHA and no passing after-fix run.

| Selected test | Diagnosis and fresh output |
| --- | --- |
| `tests/v1-next-native-source.test.ts > actual original C17 consumer accepts exact Field successor` | Retained Cycle 17 consumer rejects the changed test input. `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` |
| `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift` | Ordinary-CI trigger file differs from author bytes. `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]` |
| `tests/program/cycle22-ci-delta-review.test.ts > independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow` | Cycle 22 binds the original git-history test digest. `AssertionError: expected '08ccad8c22c64ba789dde109bf634a870f533…' to be '92b9ca92254e83bf0d30b16e946022378ddac…' // Object.is equality` |
| `tests/program/cycle17-feature-evidence.test.ts > binds all six exact authored packages and independent review` | Independent Cycle 17 inventory rejects the same changed test input. `Error: Reviewed Cycle17 source changed: tests/cycle17-integration.test.ts` |

The separate collection denials each quote `AssertionError: Exact complete legacy or integrated C17 bundle required` in `tests/c17-current-checker-proposal.test.ts`, `tests/c17-current-closeout-consumer.test.ts`, `tests/c17-current-launch-preparation.test.ts`, `tests/c17-launch-integration-proposal.test.ts`, and `tests/cycle33-c17-closeout-source-admission.test.ts`. The archived five-case R2-5 selection is still needed independently.

The command was `npm test -- --maxWorkers=2` with the nine files listed above and `-t 'actual original C17 consumer accepts exact Field successor|composes exact approved authors and NMI evidence without promotion or optional-source drift|independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow|binds all six exact authored packages and independent review'`.

## Full payment admission

Both detached test scopes used Node `v24.22.3`, Vitest `5.0.5` and lockfile SHA-256 `038f80c378263f8c961930661d03801e55d882ad54c5929095234aea3306ce6d`. `npm ci --ignore-scripts --no-audit --no-fund` installed 259 packages in each workspace using registry integrity validation. Before the run, tracked modes were restored from the Git index on 2,428 candidate files and 2,408 comparator files. Both scopes used:

```sh
npm test -- --maxWorkers=2 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

Release line `a4340959a7a171500387ecde07888172b416facd`, exit 1:

```text
FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
❯ verify tests/launch-caller-payment-integration.test.ts:143:31
Test Files  1 failed | 3 passed (4)
     Tests  1 failed | 52 passed (53)
  Duration  13.02s (tests 97%, import 2%, transform 1%)
```

Exact PR #424 comparator `5699489e3015207f7a167b350776c129ae294198`, exit 0:

```text
Test Files  4 passed (4)
     Tests  53 passed (53)
  Duration  11.91s (tests 96%, import 3%, transform 1%)
```

`git rev-parse <ref>:tests/launch-caller-payment-integration.test.ts` resolves the same verifier blob `6ae6472991a28f7aa993504bef06b23767ceaa01` on both heads. The author `5108f01369fc9d81e7cba3e8cb9100070e654aa6` and exact PR head use trigger blob `57709e4f36a5021fe5c6b1583fffc1d5f237b16d` at 3,999 bytes. The release line uses `4850647b5ef2aa9bf69ca93051203d7c37ec4a09` at 4,070 bytes. Verifier line 143 compares the full working bytes to the exact author Git blob. The owner and clearing action are the SG-1 handoff below. [Exact reviewed author](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/5108f01369fc9d81e7cba3e8cb9100070e654aa6)

## SG-1 archive intake and source verification

**Owner.** The original R2-5 engineering work-product holder, coordinated by David, opens the archived R2-5 determination and original Round 2 or Round 3 task worktree or preserved Git object directory. The source owner accepts the package and applies the correction. R12-4 consumes the verified results for promotion after the canonical gate.

The R11 package pinned candidate `881aaf5` and exported a formatted patch with a transport hash. This procedure uses the newer established release line and adds an independently verifiable raw commit object and parent-to-tree round trip. The latter closes the gap between proving that bytes were received and proving that these bytes are the complete approved Git delta. It also requires release-line and PR comparator staging checks before either worktree is committed.

1. **Original archive holder.** Examine the archived R2-5 determination, the original Round 2/Round 3 task attachments and the preserved Git object directory or reflog. Set `SG1_ARCHIVE` to the actual archived worktree or Git directory and `SG1_PRIVATE_DIR` to an approved private staging directory that already holds no conflicting files. Run this export from that session. Expected output is the private raw commit object, parent and tree record, complete patch, per-file changes, and checksums. Include the original three binding rows with path, before and after SHA-256, Git index modes, exact five retained-source case names with their commands, and the 105 Python and 9 TypeScript output from the R2-5 determination. Transfer by the approved private channel. Only sanitized evidence comes back to the public branch.

   ```bash
   set -euo pipefail
   umask 077
   archive=${SG1_ARCHIVE:?Set the archived Git worktree or object directory}
   intake=${SG1_PRIVATE_DIR:?Set the private intake directory}
   mkdir -p -- "$intake"
   approved=$(git --no-replace-objects -C "$archive" rev-parse --verify 'a48c6b81^{commit}')
   [[ $approved == a48c6b81* ]]
   read -r object parent extra < <(git -C "$archive" rev-list --parents -n 1 "$approved")
   [[ $object == "$approved" && -n $parent && -z $extra ]]
   git --no-replace-objects -C "$archive" cat-file commit "$approved" > "$intake/approved.commit"
   git --no-replace-objects -C "$archive" show -s --format='%H %P %T' "$approved" > "$intake/identity.txt"
   git --no-replace-objects -C "$archive" format-patch --stdout --binary --full-index --no-signature -1 "$approved" > "$intake/approved.patch"
   git --no-replace-objects -C "$archive" diff-tree --no-commit-id --raw -r --no-abbrev "$parent" "$approved" > "$intake/paths.txt"
   (cd -- "$intake" && sha256sum approved.commit identity.txt approved.patch paths.txt > SHA256SUMS)
   ```

   If the command cannot resolve the object, the holder may return the reviewed manifest and complete diff from the same archived R2-5 determination with source location, timestamp, and file hashes. If that record also lacks the reviewed postimages or full delta, the same holder returns the archive search result and the missing item remains SG-1.

2. **R12-2 source owner.** In a disposable full clone, compare the original determination to the recorded approval for `a48c6b81` on `5699489e`. Run the following for a recovered original. The expected output is `OK` for all four files and the authenticated full commit, parent and resulting tree. Fetch the original parent from the archive through the same private handoff if the disposable clone does not already have it. Match every changed path, byte digest, mode and the exact five-case selection against the original determination. If only the reviewed manifest and complete diff survive, write those comparisons in a labeled **RECONSTRUCTION**, carry its archive provenance, and run the indexed preimage/postimage checks in step 3. Stop on a missing row, extra changed path, or any mismatch.

   ```bash
   set -euo pipefail
   intake=$(cd -- "${SG1_PRIVATE_DIR:?Set the private intake directory}" && pwd -P)
   (cd -- "$intake" && sha256sum --check SHA256SUMS)
   read -r approved parent tree extra < "$intake/identity.txt"
   [[ $approved =~ ^a48c6b81[0-9a-f]{32}$ && -z $extra ]]
   [[ $(git hash-object -t commit "$intake/approved.commit") == "$approved" ]]
   [[ $(sed -n '1s/^tree //p' "$intake/approved.commit") == "$tree" ]]
   [[ $(sed -n '2s/^parent //p' "$intake/approved.commit") == "$parent" ]]
   [[ $(sed -n '3p' "$intake/approved.commit") != parent\ * ]]
   test "$(head -n 1 "$intake/approved.patch" | cut -d ' ' -f 2)" = "$approved"
   scratch=$(mktemp -d)
   trap 'rm -rf -- "$scratch"' EXIT
   export GIT_INDEX_FILE="$scratch/index"
   git --no-replace-objects read-tree "$parent"
   git --no-replace-objects apply --cached --check "$intake/approved.patch"
   git --no-replace-objects apply --cached "$intake/approved.patch"
   [[ $(git --no-replace-objects write-tree) == "$tree" ]]
   git --no-replace-objects diff-index --cached --raw --no-abbrev "$parent" -- | diff -u "$intake/paths.txt" -
   printf 'Authenticated object %s, parent %s, tree %s\n' "$approved" "$parent" "$tree"
   ```

3. **R12-2 source owner.** Verify GitHub's `refs/pull/424/head` and current integrated release source first. With the approved original or reviewed reconstruction in the local private `SG1_PATCH` path, use the following in a private full clone. A conflict keeps the source unchanged and goes back to the archive holder for an exact correction. The expected output is two clean applications and staged path/mode records to compare with the reviewed preimages and postimages. For each manifest path verify preimage with `git show HEAD:<path> | sha256sum`, postimage with `git show :<path> | sha256sum`, and mode with `git ls-files --stage -- <path>`. Compare both worktrees before committing.

   ```bash
   set -euo pipefail
   patch=$(realpath -- "${SG1_PATCH:?Set the verified private patch path}")
   release=a4340959a7a171500387ecde07888172b416facd
   comparator=5699489e3015207f7a167b350776c129ae294198
   remote_pr=$(git ls-remote --exit-code origin refs/pull/424/head | cut -f 1)
   [[ $remote_pr == "$comparator" ]]
   scratch=$(mktemp -d)
   git worktree add --detach "$scratch/release" "$release"
   git worktree add --detach "$scratch/pr424" "$comparator"
   for worktree in "$scratch/release" "$scratch/pr424"; do
     git -C "$worktree" apply --index --check "$patch"
   done
   for worktree in "$scratch/release" "$scratch/pr424"; do
     git -C "$worktree" apply --index "$patch"
     git -C "$worktree" diff --cached --check
     git -C "$worktree" diff --cached --raw --no-abbrev
   done
   printf 'Review staged results in %s\n' "$scratch"
   ```

4. **R12-2 source owner.** In both verified worktrees restore the tracked modes and use pinned npm with the unchanged lockfile. Rerun the four named tests and five denied suites listed above, the exact original R2-5 selection, the original 105 Python and 9 TypeScript checks, and the full four-file payment matrix command above. Save exact commands, exit codes and output per head. The required release result is four named passing checks, zero denials from the five files, the recorded R2-5 passes and `Tests  53 passed (53)` on the release line. The PR comparator remains a separate scope. After the test evidence and manifest agree, publish the repair once on the designated release line and the separate verified PR #424 successor as branch evidence. Confirm each remote ref and full commit using `git ls-remote --exit-code origin refs/heads/<branch>` and the GitHub commit API. Hand the successor proof to the protected-source owner for the ordered #388 sequence. A failed run remains open with its exact output and cause.

**Close.** SG-1 is packaged under **SG-1 archive intake and source verification** with the original engineering work-product holder coordinated by David. The Round 12 commit adds evidence only. No approval card was posted by this handoff.

The package's three Bash blocks passed `bash -n`. A read-only smoke using the unrelated known `d3592659` object with an explicit test-only identity substitution returned four `OK` checksums and authenticated tree `3069a88a0f455518490951b19c26bdaf8b22c075`. A synthetic text-only patch passed staging on both disposable worktrees and produced identical staged blob `5d2cc8d4519555ee2bc22c34a52dfb1c8bfe0092`. These results cover the procedure mechanics. The original SG-1 object and reviewed manifest remain pending at step 1.
