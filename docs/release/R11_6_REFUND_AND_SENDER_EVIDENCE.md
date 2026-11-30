# Round 11 refund, readiness and sender evidence

The release candidate is the executable source at `881aaf5f1d8031c2362c18d4ed7172fe4e26ae96`. The comparison of that source with Round 11's tested commit `a4340959a7a171500387ecde07888172b416facd` changed only the four Round 10 release Markdown records. The Round 11 candidate commit has the same tree as its direct parent `a13a109921cb7f25e6e6e82488344c8d91c1b45d`. [Round 11 candidate workflow](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46371978302)

## Current refund replay

Round 10 recorded `86 passed (86)`, including all 12 compatibility cases. This round independently installed the candidate's exact npm lock with Node `24.22.3` and ran the same six test files with the original predicates. The native fixture used Docker image digest `sha256:97fb53376be3e4fb1a8a61421daa69dcc3bf2fa39bda3259f5245f9a455af1a9`, reported `PostgreSQL 17.12 (Debian 17.12-1.pgdg13+1)`, and exposed port 55477 only through a private Unix socket with Docker networking disabled and empty `listen_addresses`. The fixture used the three synthetic database roles and isolated worker environment. [Round 10 refund evidence](R10_6_REFUND_AND_SENDER_EVIDENCE.md#current-refund-replay)

```sh
env -i PATH="$PATH" EV_TEST_PG_SOCKET=/tmp/ev-r11-6-pg-socket/loc \
  node_modules/.bin/vitest run --maxWorkers 2 --reporter=verbose --no-color \
  tests/payments-refunds.test.ts \
  tests/provider-webhooks.test.ts \
  tests/payments-webhook-ack.test.ts \
  tests/payments-webhook-composition.test.ts \
  tests/database/nmi-refund-unknown-composition.test.ts \
  tests/database/payment-provider-store.test.ts
```

```text
 Test Files  6 passed (6)
      Tests  86 passed (86)
   Duration  12.95s (tests 84%, transform 8%, import 7%, worker 1%)
```

Exactly 12 verbose passing lines belonged to `tests/database/nmi-refund-unknown-composition.test.ts`. The combined scope has 52 current synthetic tests and 34 current native tests. No provider configuration was in the worker environment.

Track 03 remains SG-4. The labeled reconstruction records Round 4's historical `63/63 synthetic` and `6/6 PostgreSQL`. The current published branch and candidate copies of both reconstructions match byte for byte (`git diff --exit-code` returned 0). Advertised Track 03/refund refs and the available history produced the labeled Track 03 reconstruction and a separately scoped NMI refund branch. The original receiver source and exact 63+6 case/fixture manifest and logs are missing, so this round stops at selecting the original receiver suites. The original task holder returns the bound source, manifest and logs. Genuine hosted refund verification still stops at AG-4 with David and AG-5 with the independent merchant-record holder. [Track 03 reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_TRACK_03_RECONSTRUCTION.md)

## Tenant sender readback

In the same network-isolated disposable fixture, a synthetic tenant and owner used the existing AAL2 staff route. The harness ran the shipped repository schema, wrote the approved sender name and From through `public.release_command(..., 'configure_email', ...)`, then read `email_profile` through `public.release_workspace(...)`. It subsequently submitted the approved Reply-To as `reply_to` and performed another direct readback. The public record uses the restricted ruling to reference the exact tenant business mailbox values.

```text
sender_name="Saul 2 Paul Builders and Gutters"
status="unverified"
verification_reference=null
replyToWrite="Unexpected estimate fields"
```

The approved address and domain matched the stored values. The second staff readback matched the first. The command stores only `sender_name`, `sender_email` and `domain`. The separate preparation port carries a versioned `TenantSenderProfile.replyTo` when a trusted caller supplies the exact tenant, provider account and domain binding. The current internal staff command and reader provide no reviewed persistent input for the Reply-To. The platform owner and David own the reviewed persistent route, exact authorized preview (AG-2), and later authorized live readback (AG-3). [Stored profile command and reader](../../supabase/migrations/20261016024502_release_1_internal_workflow.sql) · [Version-bound sender preparation](../../server/communications/preparation.ts)

The offline invoice preparation harness captured the exact approved display name, From and Reply-To, then checked the output for local capture address `invoice-preview@example.test`. The caller injected a mock provider GET and synthetic authentication evidence. It made zero network requests. The same invocation ran the two existing communication/provider readiness test files and three disposable witnesses for the platform readback, captured preparation and published example DKIM compatibility.

```text
delivery="disabled" providerRequest=null mockedProviderReads=1 externalRequests=0
bareDkimExample="Approved authenticated DNS configuration required" mockedDnsReads=0
 Test Files  3 passed (3)
      Tests  53 passed (53)
   Duration  19.57s (tests 83%, transform 8%, import 8%, worker 1%)
```

The connected Resend domain inventory returned `Found 3 domains:` and zero exact matches for the approved domain. This is the connected account's readback. The intended tenant and account binding and authorized provider domain resource remain unidentified, so there are no generated tenant-specific DNS values or verification state to read back. The fixture gave no hosted sender verification or deliverability evidence. The authorized Resend holder, coordinated by David, establishes the account binding, adds the approved domain in that account if required and exports the exact record set. The current verifier rejects a documented provider bare DKIM format and requires an enforcing DMARC policy. Verify actual compatibility against the generated record set. The client-side DNS holder owns publication and reporting policy. The actual test probe consumes DNS proof and a real inbox controlled by the authorized release team. [Round 11 launch and verification procedure](R11_6_INVOICES_ONLY_RELEASE_PACKAGE.md#deliverability-verification) · [Resend generated record schema](https://resend.com/docs/api-reference/domains/get-domain) · [Local verifier](../../server/communications/dns.ts)

## Selected candidate readiness

Round 10 recorded `Tests  1 failed | 221 passed (222)` for the 16-file **Selected candidate readiness** selection, with the approved CI-trigger byte assertion as its failure. Separately, the historical SG-3 browser-inclusive check read `216/222` and its exact manifest remains missing. The original R2-1 sheet and per-contractor mapping remain with the original record holder. The checked-in reconstruction documents the selected files and its basis. [Selected candidate readiness in Round 10](R10_6_REFUND_AND_SENDER_EVIDENCE.md#selected-candidate-readiness) · [SG-3 labeled reconstruction](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

| Contractor                                                     | Round 10 launch | Payment-gated                                                                                                                                                            | Access-gated                                                                                                                                                                                                                   | Card-pending                                                              | Other                                                                                                                   |
| -------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters | FAIL            | “Separate EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope.”    | “Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6.” | “None. Lock-exact browser access remains application-provisioning owned.” | “Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions.” |
| Cunningham Construction                                        | FAIL            | “Independent EPX processing and settled-source acceptance AG-5. Provider receipts, settlement and refund/report acceptance require a separate payment-authorized scope.” | “Connected Auth/MFA, revocation and tenant acceptance AG-1. Exact preview and connected receipt AG-2. Separately authorized live verification AG-3. Approved hosted refund verification AG-4. Canonical hosted evidence AG-6.” | “None. Lock-exact browser access remains application-provisioning owned.” | “Candidate source-admission failure SG-1. Writer remains `INTERNAL_TEST_ONLY`. David holds custody and ship decisions.” |

Both contractors carry FAIL launch readiness in Round 11. The shared hosted candidate browser scope passed all 582 cases on the pin, and the separate local browser card lapsed without applying. Saul 2 Paul's platform sender and DNS are tracked on this release. [Current matrices and card register](R11_6_FINAL_ACCEPTANCE.md#current-test-evidence)

Executed the same 16 paths selected from the retained SG-3 table with the same socket profile as refund. The initial run showed `4 failed | 218 passed (222)`. A partially populated historical checkout caused exact-source denials and cascaded into the disposable caller guard. Examples from Git included `fatal: path 'docs/COMMERCIAL_INVOICE_DRAFT_CANDIDATE.json' exists on disk, but not in 'e007bb28c528839e747a59a1e5407f278430fc01'` and `fatal: path 'tests/database/nmi-refund-unknown-composition.test.ts' exists on disk, but not in 'ae4b09265ccf3dfcac06f01eae6ff1d0f12bf48e'`. Refetching the candidate, PR and exact author commit objects from GitHub restored the missing trees. The exact invoice composition check of all 26 manifest source paths then returned `{"pathsChecked":26,"missing":[]}`. Subsequent readiness tests used the original predicates.

```text
 Test Files  2 failed | 14 passed (16)
      Tests  2 failed | 220 passed (222)
   Duration  69.59s (tests 95%, import 3%, transform 1%)
```

- The known SG-1 check `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift` again produced `AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]`. R11-2 owns the reviewed trigger-binding repair. [SG-1 and payment admission](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/d3f1b1ddaf7d0f3e6a184bc68192572ba2581ce3/docs/program/R11_2_SG1_AND_PAYMENT_ADMISSION.md)
- The native socket-only `terminated backend rolls uncommitted draft and receipt back without a replacement command` case emitted `AssertionError: expected false to be true // Object.is equality` on its client error observation at line 694. The successful backend signal assertion preceded it and at 1:22:21 a.m. CST the disposable server logged `FATAL: terminating connection due to administrator command`. The test samples its asynchronous client error callback 25 milliseconds after the signal. The unchanged focused replay completed the full rollback assertion in 183 ms and produced `Tests  1 passed | 30 skipped (31)`. The native invoice test maintainer owns the fixed-window harness race and the bounded client-event synchronization follow-up. [Native source at the tested candidate](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/a4340959a7a171500387ecde07888172b416facd/tests/database/commercial-invoice-drafts.test.ts#L657)

The complete corrected-checkout run repeated the same 16 files with `--maxWorkers 1`, the private socket and the original predicates. The socket-only case passed in 119 ms. The sole failure was the approved trigger-byte comparison under SG-1.

```text
 Test Files  1 failed | 15 passed (16)
      Tests  1 failed | 221 passed (222)
   Duration  106.53s (tests 94%, import 5%, transform 1%)
```
