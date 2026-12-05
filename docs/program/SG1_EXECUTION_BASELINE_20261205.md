# SG-1 source baseline and retained scope · December 5, 2026

David Fowler's December 5 execution brief commissions this source baseline,
directs admission of the exact Stage 2 restoration, and approves a fresh
retained scope. The brief's filename and SHA-256 are recorded in the
[baseline manifest](SG1_EXECUTION_BASELINE_20261205.json). The source is ready
for independent admission review. The manifest records that receipt as
pending. Release 1.0 remains **NO-GO**.

## Source provenance

The starting branch was `codex/r20-5` at
`5bcffbf1e361a71b31d64ea3e874f1c0c36db550`, tree
`ff929a5667b4330e3a52bd3a6e5bd3f52be8a98d`. The branch was verified against
GitHub before creating the execution branch. The two source commits were
cherry-picked in this order.

| Source                                                                                                                                     | Source commit                              | Applied commit                             |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| [PR #606](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/606), validator optimizations and C17 custody preflight | `a23aed8f9545b55a762bd5137a625e514c6d58c6` | `2d73bc27d2ac1961b89d388b7276bbb70374eaac` |
| [PR #602](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/602), exact Stage 2 restoration candidate               | `b1b3417d066888109a2c163b1fa206809be1e99f` | `2aadeccc7b1596e1914c193fd9fd865a046e8820` |

The binary full-index patch for each applied commit matched its source
commit's patch byte for byte. The resulting source tree is
`5462f7f2cab2336538d46c8f9b24a2024f5e0129`. All three restored source
bindings and the restored `.github/workflows/ci.yml` match the corresponding
blobs and modes at the pinned protected comparator, PR #424 head
`5699489e3015207f7a167b350776c129ae294198`. This establishes fresh provenance
under the December 5 direction. The prior review recorded the original
`a48c6b81` archive as unavailable.
[PR #605 review](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/605)
[Round 20 source review](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/628fe94a1ea97a052d0762606038578559f6dd71/docs/program/R20_2_SOURCE_AND_ISSUE_388.md#patch-and-binding-manifest)

The manifest binds the starting commit, complete resulting tree, all 19 changed
paths, and the three source bindings. Fingerprints are Git blob SHA-256 values
with modes. Added paths have a null preimage and deleted paths have a null
postimage. The manifest includes the restored workflow blob and the dependency
lockfile blob. Reproduce the manifest's combined patch SHA-256 from the pinned
commits using the following command.

```sh
git --no-replace-objects diff --no-color --no-ext-diff --no-renames \
  --full-index --binary 5bcffbf1e361a71b31d64ea3e874f1c0c36db550 \
  2aadeccc7b1596e1914c193fd9fd865a046e8820 -- | sha256sum
```

The patch hash was
`a683daecb767154820d4c65ce730f0238346f7a071c53c234e7e2e6603ce5995`.
A clean detached checkout at the verified base passed `git apply --index
--check`, indexed application and `git diff --cached --check`. The pinned
project verifier returned the following result.

```text
SG-1 staged verification PASS at 5bcffbf1e361a71b31d64ea3e874f1c0c36db550, tree 5462f7f2cab2336538d46c8f9b24a2024f5e0129, 19 changed paths, 3 bindings
```

Reverse indexed application reproduced the base tree with empty status. This
replay establishes technical consistency. Independent admission requires the
reviewer's authenticated sign-off on this exact target, patch, tree and three
bindings through the existing project intake. The protected target needs its
own reviewed mapping and receipt in the Issue #388 sequence.
[Pinned intake verifier](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/cb7faa367924827b83a915dc6e51827f07140f25/scripts/verify-r15-4-sg1-intake.mjs)
[Round 20 intake](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/628fe94a1ea97a052d0762606038578559f6dd71/docs/program/R20_2_SOURCE_AND_ISSUE_388.md#action-r20-2-sg1)

## Fresh retained scope

The new retained scope under ruling 4 uses five invocations. The four focused
commands cover the reviewed source boundaries individually. The fifth command
runs the complete 53-case payment admission selection, including both Issue
#388 source guards. This scope uses the current checked-in tests and lockfile
for fresh results. The payment caller assertion appears in both its focused
run and the full selection. The [execution record](SG1_EXECUTION_20261205.md)
reports each result with its invocation. The five C17 collection items stay open pending the
owner's exact C17 custody bundle.

Run the following from the exact baseline checkout with Node 24, dependencies
installed via `npm ci`, and the worktree modes from the Git index. These
invocations use one worker and the existing assertion and timeout settings.

```sh
node_modules/.bin/vitest run --maxWorkers=1 \
  tests/v1-next-native-source.test.ts \
  -t 'actual original C17 consumer accepts exact Field successor'
node_modules/.bin/vitest run --maxWorkers=1 \
  tests/launch-caller-payment-integration.test.ts \
  -t 'composes exact approved authors and NMI evidence without promotion or optional-source drift'
node_modules/.bin/vitest run --maxWorkers=1 \
  tests/program/cycle22-ci-delta-review.test.ts \
  -t 'independent delta source admission pins every reviewed correction byte and retains the frozen Foundation workflow'
node_modules/.bin/vitest run --maxWorkers=1 \
  tests/program/cycle17-feature-evidence.test.ts \
  -t 'binds all six exact authored packages and independent review'
node_modules/.bin/vitest run --maxWorkers=1 \
  tests/launch-caller-payment-integration.test.ts \
  tests/launch-invoice-payment-source.test.ts \
  tests/payment-ack-source-admission.test.ts \
  tests/invoice-caller-migration-source.test.ts
```

Qualifying evidence for this scope is one passing assertion per focused
command and 53 passing cases in the payment admission selection. Retain each
command's exit status and counts alongside the tested source commit and tree.
The four PR #606 timeout regressions and hosted canonical HG-1 have their own
evidence rows.
