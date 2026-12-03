# SG-1 draft candidate evidence

**Evidence package: 21 of 21 on the closure-round count.** This adds the outstanding
candidate review entry to the reported 20 of 21. The entry contains the complete
[git patch](SG1_DRAFT_CANDIDATE.patch) and its completed checklist below. The prior
20 entries are carried forward from the handoff count.

**Checklist verdict: FAIL (23 PASS, 5 FAIL).** The reviewed draft reproduces the candidate tree and
passes the focused regression and hosted candidate checks listed below. The original
R2-5 approval and exact retained scope, protected-target qualification, Stage 2 CI
admission, and canonical HG-1 remain open. The SG-1 closure verdict remains **NOT
SHIP-READY** and Release 1.0 remains **NO-GO**.

## Patch identity and replay

| Field                                  | Value                                                              |
| -------------------------------------- | ------------------------------------------------------------------ |
| Release base and sole candidate parent | `5bcffbf1e361a71b31d64ea3e874f1c0c36db550`                         |
| Candidate under review                 | `b1b3417d066888109a2c163b1fa206809be1e99f`                         |
| Candidate tree                         | `c330efccfb80825948bf7f83373f0a78a0bb340b`                         |
| Protected comparator, PR #424          | `5699489e3015207f7a167b350776c129ae294198`                         |
| Stage 2 commit whose delta is reversed | `d3592659004ae787966452d3fc1b2db8c6f34678`                         |
| Patch SHA-256                          | `f5c539e58505b11cd115facc863ff43f486c343bb99aed66f62431b6e4080a15` |
| Patch size and scope                   | 22,788 bytes, 481 lines, 15 paths, 35 additions, 204 deletions     |

The patch is byte-for-byte equal to both full-index binary-capable diffs below.
In an isolated index it applied to the exact release base and reproduced the
candidate tree. Reverse application reproduced the original base tree. The
R15 intake verifier passed over all 15 changed paths and three bindings using preimages from Stage 2
and postimages from the #424 comparator. [Intake verifier](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/cb7faa367924827b83a915dc6e51827f07140f25/scripts/verify-r15-4-sg1-intake.mjs) · [Candidate declaration](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/602) · [Archive and replay procedure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/f79484cdd6a8a683bd87741b263c11f3f9172cb7/docs/program/R13_3_SG1_ARCHIVE_ACTION.md)

```sh
git --no-replace-objects diff --binary --full-index --no-renames --no-ext-diff \
  5bcffbf1e361a71b31d64ea3e874f1c0c36db550 b1b3417d066888109a2c163b1fa206809be1e99f
git --no-replace-objects diff --binary --full-index --no-renames --no-ext-diff \
  d3592659004ae787966452d3fc1b2db8c6f34678 5699489e3015207f7a167b350776c129ae294198
```

| Binding                                   | Release base SHA-256                                               | Candidate and #424 SHA-256                                         |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `tests/cycle17-integration.test.ts`       | `cd0e4b436f644b8693dd3abe5ae25babacd44f1bc2ee1f1f0f9482aa08203129` | `46747ffb4188b925fa2a64250be069a32e126fc72befac8918028f7594840d9a` |
| `tests/program/test-git-history.test.ts`  | `08ccad8c22c64ba789dde109bf634a870f53324677f2c494bed0b3ba40eaca26` | `92b9ca92254e83bf0d30b16e946022378ddac39cd28981092265eb8f66737dcb` |
| `tests/launch-foundation-trigger.test.ts` | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` |

All three bindings are regular `100644` Git blobs on each side.

## Code-review checklist

The checklist applies the repository's SG-1 archive, staged verification, payment
admission and per-test criteria to the exact candidate. Hosted application rows
refer to the pinned candidate checkout in run `47044786422`. [R15 source intake](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/cb7faa367924827b83a915dc6e51827f07140f25/docs/program/R15_4_GATE_EVIDENCE.md#action-r15-4-land--qualify-both-sg-1-items-and-advance-only-the-protected-source) · [R20 named cases](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/628fe94a1ea97a052d0762606038578559f6dd71/docs/program/R20_2_SOURCE_AND_ISSUE_388.md#item-by-item-verification)

| Review item                                          | Result | Basis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exact release parent and draft head                  | PASS   | The candidate's sole parent is `5bcffbf1` and the draft #602 head is `b1b3417d`.                                                                                                                                                                                                                                                                                                                                                                                                             |
| Complete patch and digest                            | PASS   | All 481 lines are present and SHA-256 matches the value previously recorded on draft #602.                                                                                                                                                                                                                                                                                                                                                                                                   |
| Indexed replay and reverse replay                    | PASS   | Application reconstructed tree `c330efcc` and reversal restored the exact release base tree.                                                                                                                                                                                                                                                                                                                                                                                                 |
| Changed paths, hashes and modes                      | PASS   | The intake verifier accepted 14 `100644` modifications and the one `100644` helper deletion against exact Stage 2 and #424 blobs.                                                                                                                                                                                                                                                                                                                                                            |
| Complete Stage 2 reversal                            | PASS   | The patch compares byte-for-byte with the reverse Stage 2 delta and every affected path matches #424.                                                                                                                                                                                                                                                                                                                                                                                        |
| C17 integration source binding                       | PASS   | The candidate's `46747ffb…` blob digest and `100644` mode match #424.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| C22 history source binding                           | PASS   | The candidate's `92b9ca92…` blob digest and `100644` mode match #424.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Launch Foundation trigger source binding             | PASS   | The candidate's `92868fb6…` blob digest and `100644` mode match #424.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Frozen pre-Stage-2 workflow and dependent assertions | PASS   | Canonical `ci.yml` is the exact #424 blob, SHA-256 `df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be`.                                                                                                                                                                                                                                                                                                                                                                       |
| Financial and custody code scope                     | PASS   | The path inventory is limited to CI and test evidence and contains zero runtime, provider, SQL, permission or custody changes.                                                                                                                                                                                                                                                                                                                                                               |
| Stage 2 layout and coverage admission                | FAIL   | The restoration removes the Stage 2 canonical shards, evidence collector and layout assertion, and acceptance of that reversal is outstanding.                                                                                                                                                                                                                                                                                                                                               |
| Original archive and approval-bound manifest         | FAIL   | The recorded `a48c6b81` lookup returned HTTP 422 again and the authenticated approval and mapping were unavailable.                                                                                                                                                                                                                                                                                                                                                                          |
| Protected-target staged qualification                | FAIL   | The patch and tree proof cover the release-base target and a separately authorized protected successor and review are outstanding.                                                                                                                                                                                                                                                                                                                                                           |
| Original R2-5 retained test scope                    | FAIL   | The authenticated command and log package identifying the exact five historical retained-source invocations remains unavailable.                                                                                                                                                                                                                                                                                                                                                             |
| Published recovery and rehearsal comparisons         | PASS   | Exact-candidate hosted runs passed 105 Python recovery cases and both TypeScript rehearsal files (9 cases). [Preflight](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753520) · [Shard 4](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753766) · [Shard 2](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753846) |
| Four-file payment admission                          | PASS   | A clean candidate replay passed all 53 cases and draft #602 records a separate 53/53 against the exact #424 comparator. [Draft #602](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/602)                                                                                                                                                                                                                                                                           |
| Exact C17 Field successor assertion                  | PASS   | `v1-next-native-source.test.ts` passed all 42 cases, including the named original consumer assertion. [Shard 1](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753874)                                                                                                                                                                                                                                                               |
| Exact launch caller payment assertion                | PASS   | `launch-caller-payment-integration.test.ts` passed all 16 cases including the approved author and NMI source comparison. [Shard 6](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753747)                                                                                                                                                                                                                                            |
| Exact C22 delta and frozen workflow assertion        | PASS   | `cycle22-ci-delta-review.test.ts` passed all 13 cases including the exact correction-byte and Foundation pin check. [Shard 7](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753811)                                                                                                                                                                                                                                                 |
| Exact C17 independent inventory assertion            | PASS   | `cycle17-feature-evidence.test.ts` passed all 13 cases including the six-package binding assertion. [Shard 8](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753797)                                                                                                                                                                                                                                                                 |
| `c17-current-launch-preparation.test.ts`             | PASS   | All 5 cases collected and passed. [Shard 1](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753874)                                                                                                                                                                                                                                                                                                                                   |
| `c17-current-checker-proposal.test.ts`               | PASS   | All 2 cases collected and passed. [Shard 5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753919)                                                                                                                                                                                                                                                                                                                                   |
| `c17-current-closeout-consumer.test.ts`              | PASS   | All 6 cases collected and passed. [Shard 5](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753919)                                                                                                                                                                                                                                                                                                                                   |
| `c17-launch-integration-proposal.test.ts`            | PASS   | All 14 cases collected and passed. [Shard 6](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753747)                                                                                                                                                                                                                                                                                                                                  |
| `cycle33-c17-closeout-source-admission.test.ts`      | PASS   | All 27 cases collected and passed. [Shard 6](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422/job/144041753747)                                                                                                                                                                                                                                                                                                                                  |
| Cycle 17 and Cycle 18 integrity checks               | PASS   | Both unchanged integrity scripts passed on the exact local candidate.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Hosted candidate verification                        | PASS   | All 14 jobs succeeded with 12,531 application passes, 582 browser passes, 741 disposable PostgreSQL passes and 105 recovery passes. [Candidate run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044786422)                                                                                                                                                                                                                                            |
| Canonical HG-1                                       | FAIL   | In PR #424 attempt 4, PostgreSQL succeeded and `verify` was cancelled at its 45-minute limit. [Canonical attempt](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46126994231/attempts/4)                                                                                                                                                                                                                                                                   |

The candidate's hosted application and PostgreSQL suites reported 348 and one
existing skips, respectively. The first local checkout was created under umask
`0077` and failed regular-file `0644` guards. A fresh checkout under `0022` passed
both integrity scripts and all 53 payment cases with the same tracked bytes and
original test assertions. A fresh full clone under `0022` passed all 54 cases
across the five C17 suites after a partial clone lacked historical blobs needed
by nested fixtures.

## PR #603 failing checks

GitHub recorded **15 succeeded, 2 failed, 2 cancelled** on verification head
`47bcf644c4a97682cfae153301a88b8a6f100dfb`. The two cancellations were inherited
Foundation jobs on a separate run. The 14-job candidate verification described
above completed successfully. [PR checks](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/603/checks) · [Cancelled Foundation run](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044822687)

### Passport timeline preview — FAIL, runner APT mirror

The Ubuntu 24.04 hosted job exited 1 during signed-archive font provisioning with
`Reviewed Ubuntu mirror and priority required`. The same-run read-only probe
records two signed Noble stanzas using `mirror+file:/etc/apt/apt-mirrors.txt`.
The priority 1 mirror was unrecognized, with target SHA-256
`bd9b2203362746a5b90377ea07fd226f5b228f7f63f22a81d14a1feaf9cee18d`.
Priority 2 and 3 matched `archive-https` and `security-https`. The probe's mirror
snapshot matched the source snapshot and returned `REJECT_REVIEWED_MIRROR_OR_PRIORITY`.
The downloaded probe ZIP SHA-256 is
`ef5c31e5dfece4abd21de2f1a606d9ae8ca67e3fb69b5b02fdf6c3592dfc4983`.
The dependency dry-run, browser installation and Passport Playwright steps were
skipped. The workflow, probe and validator are byte-identical across the release
base, candidate and verification head. [Failed step](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044822650/job/144041876034#step:6:1) · [Probe artifact](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044822650/artifacts/15690039748)

**Clearing condition.** An unchanged run on GitHub-hosted Ubuntu 24.04 must pass
the existing signed-source validator, install the reviewed fonts, pass
`npx playwright install-deps --dry-run chromium`, and complete the pinned
Chromium installation and Passport Playwright suite. For the observed mirror-file
configuration, `/etc/apt/apt-mirrors.txt` must be a regular file with these three
reviewed target and priority pairs. The dependency dry-run is a separate condition
because a historical runner with the same image version passed font provisioning
and then failed on missing `libasound2-data` and `libasound2t64`.
[Validator](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/b1b3417d066888109a2c163b1fa206809be1e99f/scripts/cycle30-chromium-dependencies.mjs#L20-L38) · [Prior dry-run failure](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46552036069/job/142317568755#step:7:1)

```text
http://azure.archive.ubuntu.com/ubuntu/ priority:1
https://archive.ubuntu.com/ubuntu/ priority:2
https://security.ubuntu.com/ubuntu/ priority:3
```

### Synthetic rehearsal compatibility — FAIL, runner Python availability

`ubuntu-latest` resolved to Ubuntu 26.04 image `20261122.9.1` on x64.
`actions/setup-python@v5` found no cached CPython `3.14.2` and reported
`The version '3.14.2' with architecture 'x64' was not found for Ubuntu 26.04.`
Dependency installation and rehearsal assertions were skipped. The workflow, lock
and test sources are byte-identical across the release base, candidate and
verification head. [Failed step](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/47044822766/job/144041876513#step:3:1) · [Pinned workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/47bcf644c4a97682cfae153301a88b8a6f100dfb/.github/workflows/rehearsal.yml#L8-L31)

**Clearing condition.** The job must provision exact CPython `3.14.2` x64 and pass
its existing hash-locked wheel installation, package checks, Python tests and
Vitest tests. Ubuntu 24.04 has that build and the same steps passed there on the
#424 lineage. An unchanged rerun on Ubuntu 26.04 requires the exact build in the
runner cache or the `setup-python` manifest for that image. The historical control
has a different head from #603. [Python versions manifest](https://github.com/actions/python-versions/blob/9bc1fe8f6b4befbb1edd3955a1adc8fc086b3e08/versions-manifest.json) · [Historical control](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46211380139/job/141185661756)
