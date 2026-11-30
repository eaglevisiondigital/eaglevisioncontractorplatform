# SG-1 archive recovery and verified staging action

**Owner.** The original R2-5 engineering work-product holder, coordinated by David, performs archive recovery. The repository source maintainer receives the private package and performs the checks and application. Round 13 stopped at the archive step. GitHub returned HTTP 422 `No commit found for SHA: a48c6b81`, and the original binding manifest remains with the archive holder.

This action supersedes the R12-2 export and staging sequence. R12 required the same patch to stage on both release and protected PR source. Round 13's readback finds three different bound preimages between those targets. Each target now needs its own exact reviewed mapping and expected staged tree. The full object identity comes from the archived approval determination before the packet is hashed. This prevents a matching transport checksum from standing in for the archived approval. [R12-2 action](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b44d1163cece02a89e2e563ba95682838d387565/docs/program/R12_2_SG1_AND_PAYMENT_ADMISSION.md#sg-1-archive-intake-and-source-verification) · [Current binding comparison](R13_3_GATE_EVIDENCE.md#sg-1-source-bindings-and-payment-admission)

## 1. Export from the original archived worktree

The archive holder opens the original Round 2/Round 3 task determination and the preserved R2-5 worktree or object directory. Verify that the original record binds `a48c6b81` and original PR #424 head `5699489e` to the reviewed delta. Record the independently attested full object ID in `SG1_APPROVED_COMMIT`, the archived repository path in `SG1_ARCHIVE`, and an empty private intake directory in `SG1_PRIVATE_DIR`. Run the following in the archive session.

```bash
set -euo pipefail
umask 077
archive=${SG1_ARCHIVE:?archived R2-5 Git repository required}
approved=${SG1_APPROVED_COMMIT:?full SHA independently attested from the archived determination required}
intake=$(cd -- "${SG1_PRIVATE_DIR:?empty private intake directory required}" && pwd -P)
[[ $approved =~ ^a48c6b81[0-9a-f]{32}$ ]]
[[ -z $(find "$intake" -mindepth 1 -maxdepth 1 -print -quit) ]]
[[ $(git --no-replace-objects -C "$archive" rev-parse --verify "${approved}^{commit}") == "$approved" ]]
read -r object parent extra < <(git --no-replace-objects -C "$archive" rev-list --parents -n 1 "$approved")
[[ $object == "$approved" && $parent =~ ^[0-9a-f]{40}$ && -z $extra ]]
git --no-replace-objects -C "$archive" cat-file commit "$approved" > "$intake/approved.commit"
git --no-replace-objects -C "$archive" show -s --format='%H %P %T' "$approved" > "$intake/identity.txt"
git --no-replace-objects -C "$archive" diff --binary --full-index --no-renames --no-ext-diff "$parent" "$approved" > "$intake/approved.patch"
git --no-replace-objects -C "$archive" diff-tree --no-commit-id --raw --no-abbrev --no-renames -r "$parent" "$approved" > "$intake/paths.txt"
(cd -- "$intake" && sha256sum approved.commit identity.txt approved.patch paths.txt > SHA256SUMS)
```

The holder returns the five files privately, the independent original approval record, and the R2-5 manifest. The manifest must name the three source paths, reviewed before and after SHA-256 and mode for each, every changed path and mode, the exact five retained-source cases and their invocations, and the recorded `105/105` Python and `9/9` TypeScript commands and outputs. Include the original parent Git object in the same approved private channel if the receiving clone needs it.

If the original object cannot resolve, the holder returns the original determination's complete recorded binary diff, exact approved mapping and the determination's provenance, or records the exact missing element. A substitute based on the reviewed archived record is labeled **RECONSTRUCTION** and requires a line-by-line equivalence record and source-author acceptance before staging. The prior passing scope counts alone cannot establish equivalence.

## 2. Verify the original object-to-tree delta

The source maintainer uses a private disposable full clone holding the approved original parent and the independently attested full object identity from step 1. Verify the transfer checksum, original commit object, parent and tree, and round-trip the approved delta through an isolated temporary index. This checks transport integrity and exact tree reproduction before any target adaptation.

```bash
set -euo pipefail
intake=$(cd -- "${SG1_PRIVATE_DIR:?private intake directory required}" && pwd -P)
diff -u <(printf '%s\n' approved.commit identity.txt approved.patch paths.txt) <(cut -c 67- "$intake/SHA256SUMS")
(cd -- "$intake" && sha256sum --check --strict SHA256SUMS)
read -r approved parent tree extra < "$intake/identity.txt"
[[ $approved =~ ^a48c6b81[0-9a-f]{32}$ && $approved == "${SG1_APPROVED_COMMIT:?archived approval identity required}" ]]
[[ $parent =~ ^[0-9a-f]{40}$ && $tree =~ ^[0-9a-f]{40}$ && -z $extra ]]
[[ $(git hash-object -t commit "$intake/approved.commit") == "$approved" ]]
[[ $(sed -n '1s/^tree //p' "$intake/approved.commit") == "$tree" ]]
[[ $(sed -n '2s/^parent //p' "$intake/approved.commit") == "$parent" ]]
[[ $(sed -n '3p' "$intake/approved.commit") != parent\ * ]]
scratch=$(mktemp -d)
(
  export GIT_INDEX_FILE="$scratch/index"
  git --no-replace-objects read-tree "$parent"
  git --no-replace-objects apply --cached --check "$intake/approved.patch"
  git --no-replace-objects apply --cached "$intake/approved.patch"
  [[ $(git --no-replace-objects write-tree) == "$tree" ]]
  git --no-replace-objects diff-index --cached --raw --no-abbrev --no-renames "$parent" -- | diff -u "$intake/paths.txt" -
)
printf 'Authenticated %s parent %s tree %s\n' "$approved" "$parent" "$tree"
```

Expected output is four `OK` checksum lines and `Authenticated <approved> parent <parent> tree <tree>`. The source maintainer compares the staged mapping to the original determination. If a path, byte hash, mode or test identity is missing or contradictory, the owner resolves the exact discrepancy at the archive before applying anything.

## 3. Stage separately against the release and protected-source targets

The source maintainer obtains each target's exact reviewed preimages, postimages, mode and expected staged Git tree in the signed or otherwise authenticated review record. The current runtime baseline is `a4340959a7a171500387ecde07888172b416facd` with the R13-1 recorded integration overlay applied and verified before testing. The exact PR source baseline is `5699489e3015207f7a167b350776c129ae294198`. If either source advances, the source owner re-establishes that target and obtains review of the exact new delta before staging. An archive patch may be reused for both targets where both reviews establish the same matching applicability.

Run the following separately in each exact detached private target worktree. Set `SG1_TARGET_BASE`, `SG1_TARGET_PATCH`, and `SG1_TARGET_TREE` from that target's authenticated review. Confirm both target worktrees and reviews exist before committing either.

```bash
set -euo pipefail
target=${SG1_TARGET_BASE:?reviewed full target baseline required}
patch=$(realpath -- "${SG1_TARGET_PATCH:?reviewed private target patch required}")
tree=${SG1_TARGET_TREE:?reviewed exact staged target tree required}
[[ $target =~ ^[0-9a-f]{40}$ && $tree =~ ^[0-9a-f]{40}$ ]]
[[ $(git rev-parse HEAD) == "$target" ]]
[[ -z $(git status --porcelain --untracked-files=all) ]]
git --no-replace-objects apply --index --check "$patch"
git --no-replace-objects apply --index "$patch"
git diff --cached --check
[[ $(git --no-replace-objects write-tree) == "$tree" ]]
git diff --cached --raw --no-abbrev --no-renames
printf 'Staged and verified target %s tree %s\n' "$target" "$tree"
```

For each manifest path, compare `git show HEAD:<path> | sha256sum`, `git show :<path> | sha256sum`, `git ls-tree HEAD -- <path>` and `git ls-files --stage -- <path>` against the reviewed rows. Require every path in the resulting staged diff to be in the reviewed changed-path list, and all three bindings to match. A nonapplicable patch returns to the source author for exact target-specific review. Leave shared refs unchanged at this step.

## 4. Qualify and return the evidence

1. The source maintainer uses tracked working modes, Node 24, lock-exact dependencies, the unchanged workflow, and the original R2-5 Python and TypeScript invocations. Run the four named SG-1 assertions, five previously denied suites, and exact original five retained-source cases. Require each named assertion and the retained selection to pass and collect every expected suite. Quote the actual commands and complete output with the exact test SHA. [Named tests and commands](R13_3_GATE_EVIDENCE.md#sg-1-source-bindings-and-payment-admission)
2. Run the full four-file payment admission matrix on the designated release line and the exact PR comparator as separate scopes. Require `Tests  53 passed (53)` on the release line. A PR comparator result alone does not qualify the release line. Preserve pre/post fingerprints, exact accepted manifests, exit codes and evidence pointers.
3. Record the reviewed source fix once on the release line designated by R13-1 and identify the separately reviewed protected-source successor for ACTION R13-3-LAND. Resolve each returned branch/ref and full commit on GitHub. The returned evidence must name the fix SHA, authenticated SG-1 identity or accepted labeled reconstruction, the three binding rows, test outputs and approved protected-source successor. The protected PR source advances only through the ordered #388 landing action after HG-1. [Landing action](R13_3_GATE_EVIDENCE.md#action-r13-3-land)

Only the original archive holder can supply step 1. Round 13 verified the published counterpart bytes and relied on detached public synthetic qualification. Private archive steps and source application remain pending.

The three shell blocks passed `bash -n`. A disposable one-file repository confirmed that the production prefix rejects an unrelated object. Substituting the one synthetic fixture prefix for test purposes returned `approved.commit: OK`, `identity.txt: OK`, `approved.patch: OK`, `paths.txt: OK`, followed by authenticated and staged tree `dc68c5962bf701841fc550bb2499c84cef9e06e1`. The staged blob read back the exact synthetic postimage. That exercised procedure mechanics with standalone rehearsal data.
