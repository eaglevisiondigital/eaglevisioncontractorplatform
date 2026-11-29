# Issue #388 protected-source promotion RECONSTRUCTION

## Previous round

R5-4 landing is **NOT ESTABLISHED**. The Round 6 bundle describes task
`6b0c5e94` as having finished its in-page work. The original task page and
R3-4 local promotion record were unavailable in this workspace, and the bundle
supplies no corresponding branch, head, or raw promotion output. GitHub
advertises PR #424 and its source branch,
`codex/payment-reviewed-launch-integration`, at
`5699489e3015207f7a167b350776c129ae294198`. Issue #388 is open.

This is the **SG-2 RECONSTRUCTION**. The checked-in development qualification
from PR #406 includes the historical five-file diff, SHA-256
`01ba7ffe88d5504fd014bfcc2b70deecb971bef03266676c1ec14835a6a0b42d`.
It is evidence of the original proposal scope. The qualification classifies
that diff as insufficient on its own. The evidence below uses the actual
reviewed ancestry and current files.

## Consistency with the Round 6 bundle

| Verified bundle fact                                       | Exact Git or run evidence                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source `8f498f2` provides the caller-bound correction.     | `8f498f2c657608c64d40a3527be13b47a189b7b7` is an ancestor of the observed #424 head, with direct parent `0e49670e6cc05473d3fd4e033b2c0f42b5fc10e0`. Both corrected runtime files match the authored Git blobs.                                                                                               |
| Checker `82c3ffd` provides the source validation.          | `82c3ffd11499f9addbb92d6d5d7d1deb7e34d64c` is an ancestor, with direct parent `177fa209f81f03e6d1d1e2cba2dab8c4a90e18b7`.                                                                                                                                                                                    |
| Transition `461a901` preserves the retained fixture scope. | `461a9017b526dae9bc3a88577fd5ad5b1c71963e` is an ancestor, with direct parent `ec74da65382841eb20749873fc3873623be56eb2`. The only subsequent changes in its five-file scope are the three guard/fixture files from `27300dbaff877d18ecb219a2c9000c96e7c3e8c8`, the exact #424 payment-response integration. |
| R3-4 recorded a local promotion.                           | Its actual record remains unavailable. This reconstruction records source identity, review ancestry, and new validation.                                                                                                                                                                                     |
| Round 2 reported 107 passing development guard cases.      | Historical bundle fact. The command, exact case list, and raw output were unavailable. The 107-case scope cannot be identified exactly for a rerun.                                                                                                                                                          |
| Round 5 reported 21 passing guard checks.                  | The current 21-check run used the eight launch source cases and thirteen migration source cases on `5699489e`. The run is recorded below.                                                                                                                                                                    |

| Current file                                      | Verified SHA-256                                                   |
| ------------------------------------------------- | ------------------------------------------------------------------ |
| `server/invoices/commercial-draft-client.ts`      | `94aa164e60c780cb53f8658b16c57bc9c17da5d9469c73f9d73cab627dcea694` |
| `server/invoices/commercial-caller-connection.ts` | `3d892a8ae7757a6f480fde4638f17f4b642436ba728446dfd84811590be0aeed` |
| `scripts/invoice-caller-source-admission.mjs`     | `af67c7836222779cd8322c08b3d5a72816760abc345a9d45cab97f85beacd133` |
| `tests/launch-invoice-payment-source.test.ts`     | `bf366bff56157c0b94c174c91d8a9fbc76cb95e836d9387a2d61104e44fc873a` |
| `tests/invoice-caller-migration-source.test.ts`   | `6b803d33d5c8b9ca02abcbce59b8796f9691b44a82c97290974ea9a4a2892d69` |
| `server/invoices/commercial-drafts.proposed.sql`  | `da35d098727eff68ae7905c3709d6982cf89560cae538923f5d7e570dab0306e` |
| `server/customer/broker-auth.ts`                  | `709018249d889504b860e4cf0f4caa5cbdd1c2b04f58c53226f4499c68fd46d6` |

The current caller client, caller context, SQL, and Auth files are byte-identical
to their versions at the transition commit. The two caller source hashes and the
SQL/Auth hashes also match the source-author decision on Issue #388. Current
guard files match the payment-response integration in #424.

## Local validation at `5699489e`

The original source guard needs full Git objects from independently authored
commits. The first run reported
`fatal: path 'docs/FIRST_CONTRACTOR_INVOICE_BOUNDARY.json' exists on disk, but not in '44955c2b6e4475bf82fc1bc535591a8e387b635e'`.
Fetching exact historical origins from the tracked composition record reached
the next guard, which reported `Exact finite payment response source required`.
The checkout's umask had given the three payment source files mode 0600. Setting
those paths to 0644 restored their expected worktree mode with an empty Git diff.

```text
npx --no-install vitest run tests/launch-invoice-payment-source.test.ts tests/invoice-caller-migration-source.test.ts --maxWorkers=2
 Test Files  2 passed (2)
      Tests  21 passed (21)
   Duration  7.09s

npx --no-install vitest run tests/invoice-promotion-context.test.ts tests/commercial-invoice-client.test.ts tests/commercial-invoice-client-adversarial.test.ts tests/commercial-invoice-client-reconciliation.test.ts --maxWorkers=2
 Test Files  4 passed (4)
      Tests  37 passed (37)

PASS server/invoices/commercial-draft-client.ts
PASS tests/database/commercial-invoice-drafts.test.ts
PASS tests/commercial-invoice-client.test.ts
PASS tests/commercial-invoice-client-adversarial.test.ts
PASS tests/commercial-invoice-client-reconciliation.test.ts
```

The five named lines are direct calls to the existing caller source checker.
The 37-case run overlaps other development scopes. The exact historical
107-case rerun is outstanding.

The synthetic rehearsal compatibility run used Python 3.14.2, Node 24, the
hash-locked rehearsal requirements, and the same recovery, test, and lockfile
blobs as rehearsal configuration `4b5fa2bad7a5c276630537208cf4052f9d8e20f6`.
The subprocess used umask 022 for the mailbox test's explicit 0644 fixture and
omitted the workspace's ambient `SSL_CERT_FILE` for local mocked TLS checks.

```text
Public synthetic ZIP SHA-256: 32cb88f123e0fd776986f32d8508c913dbedc1ac977779708d1ba7218bbb8d59
SYNTHETIC DEPENDENCIES VERIFIED: cryptography 48.0.1 / cffi 2.1.1 / pycparser 3.11
Ran 105 tests in 7.294s

OK

 Test Files  2 passed (2)
      Tests  9 passed (9)
```

The canonical recovery job command ran separately under Python 3.13.16 and
the canonical hash-locked requirements (cryptography 50.0.2).

```text
npm run test:recovery
Ran 105 tests in 7.599s

OK
```

## Writer and landing acceptance

Source disposition is **verified development correction** on the existing draft
chain. Writer disposition is **INTERNAL_TEST_ONLY** on the existing public
release test commands. Operational acceptance still requires David's exact
source/target-bound commercial writer decision, prior broker and custody returns
D1–D3, a genuine Auth/MFA and revocation check, reviewed installation and
least-privilege grants, and acceptance of installation, receipt and recovery
evidence for the exact target. Distinct sandbox and payment activation decisions
continue outside the invoice-only candidate.

**ACTION R6-3-LAND.** Once R6-4 resolves SG-1 and verifies its resulting head on
`codex/payment-reviewed-launch-integration`, the authorized #424 branch holder
should apply this handoff branch's documentation commit as a direct successor of
that verified head and rerun the 21 source checks there. Verify the resulting
`refs/pull/424/head` and carry that exact SHA into HG-1 for hosted canonical CI
(AG-6).

Issue #388 remains open pending exact-head canonical acceptance and David's
separate operational writer decision.

Source records: [Issue #388](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/issues/388)
and [draft PR #424](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/pull/424).
