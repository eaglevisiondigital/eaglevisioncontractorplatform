# R9-2 payment admission and invoice candidate evidence

## Round 8 closing state

GitHub advertised `codex/r8-2` at `1415fd6bf12d586e5e1220a91dfc193a5b209753` and `codex/r8-6` at `6159f80a4e1345db48d0650de7b1725fb1c7c03f`. The checked-in R8-6 acceptance row records the invoice result as a closing result.

> R8-2 reproduced 3/3 on the candidate store in `INTERNAL_TEST_ONLY`, recorded `delivered_to_internal_sink`, and observed zero external requests. The published R8-2 witness independently emitted its persisted JSON and `EXTERNAL REQUESTS: 0` in the pinned hosted run.

The connected-delivery row states the next dependency.

> AG-2 at the exact hosted candidate, held by environment or authorized hosting provisioning. Operational writer approval and installation evidence are also outstanding with David.

The Round 8 payment and candidate-readiness records identify the same case and print the same assertion shown in the Round 9 output below. [R8-2 candidate record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/1415fd6bf12d586e5e1220a91dfc193a5b209753/docs/release/R8_2_INVOICE_AND_PAYMENT_ADMISSION.md) · [R8-6 final acceptance](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md) · [Round 8 pinned hosted witness](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46340082546)

## Payment admission and candidate readiness

**DIAGNOSED-AND-OWNED, SG-1.** The failing check is `tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift`. Line 143 of the verifier compares the current ordinary-CI artifact bytes with the exact reviewed author. The caller verifier has Git blob `6ae6472991a28f7aa993504bef06b23767ceaa01` at both PR #424 and the candidate. The Stage 2 successor introduced an import of `originalFoundationWorkflow` and replaced two direct workflow reads in `tests/launch-foundation-trigger.test.ts`. The in-repository change is the byte mismatch observed by the payment and readiness selections.

| Exact input                                                                              | Bytes | SHA-256 of trigger test                                            |
| ---------------------------------------------------------------------------------------- | ----: | ------------------------------------------------------------------ |
| Reviewed ordinary-CI author `5108f01369fc9d81e7cba3e8cb9100070e654aa6` and PR #424 input | 3,999 | `92868fb69631d8dfa5f79280efc61ce1a5a9a1f687ad61c316c1ae719fc7e47f` |
| Stage 2 successor and R8-2 invoice candidate input                                       | 4,070 | `7217a516dd9a93cebc15ba8f9f9ec49cc6e6d87bf2ecefe8b0233b9ed1c6324b` |

The fresh four-file payment-admission run used Node 24.22.3, Vitest 5.0.5, the lockfile and two workers. The files were `tests/launch-caller-payment-integration.test.ts`, `tests/launch-invoice-payment-source.test.ts`, `tests/payment-ack-source-admission.test.ts` and `tests/invoice-caller-migration-source.test.ts`. Restoring the checked-in physical file modes and obtaining the public author history removed checkout-only denials. The candidate test run read the R8-2 checkout. Comparing the R8-2 and R8-6 trees returned seven release records and no application, test, or lockfile changes. The control used a detached checkout of exact PR #424 at `5699489e3015207f7a167b350776c129ae294198` and the same lockfile.

Candidate payment-admission output:

```text
 FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
 ❯ verify tests/launch-caller-payment-integration.test.ts:143:31
 Test Files  1 failed | 3 passed (4)
      Tests  1 failed | 52 passed (53)
   Duration  18.73s (tests 95%, import 4%, transform 1%)
```

Exact PR #424 control payment-admission output:

```text
 Test Files  4 passed (4)
      Tests  53 passed (53)
   Duration  19.12s (tests 95%, import 3%, transform 1%)
```

The Round 9 candidate readiness run used the SG-3 reconstruction's 16-file local selection and disposable PostgreSQL 17.12 over a private Unix socket. [Readiness selection and per-file counts](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)

```text
 FAIL  tests/launch-caller-payment-integration.test.ts > composes exact approved authors and NMI evidence without promotion or optional-source drift
AssertionError: expected Buffer[ 105, 109, 112, 111, 114, …(3955) ] to deeply equal Buffer[ 105, 109, 112, 111, 114, …(3884) ]
 ❯ verify tests/launch-caller-payment-integration.test.ts:143:31
 Test Files  1 failed | 15 passed (16)
      Tests  1 failed | 221 passed (222)
   Duration  43.80s (tests 93%, import 5%, transform 2%)
```

R9-5 owns the exact approved source-binding change under SG-1. The known-good historical bytes, changed successor bytes and common denial identify the failing check. Applying the successor as an accepted replacement still consumes the approved patch or its reviewed exact path-to-digest manifest and diff. R9-2 owns rerunning the 53-case payment and 222-case readiness selections against that candidate when the binding fix lands. The detached exact-PR control establishes causality and does not clear the Stage 2 candidate gate. [Stage 2 trigger-test delta](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/commit/d3592659004ae787966452d3fc1b2db8c6f34678)

## Round 9 invoice proof

**PASS, INTERNAL_TEST_ONLY.** Playwright ran the retained witness in its desktop, tablet and mobile projects with one worker. It served only the Vite dev candidate at `127.0.0.1:4206`. The harness aborts and records requests beyond that origin, checks that no payment/card/deposit controls are visible, and confirms that the send button is disabled after delivery. The witness reloads the page and independently reads the exact IndexedDB transaction row behind the candidate panel. [Browser witness](../../tests/browser/invoice-rehearsal.spec.ts)

Local reproduction used the system browser, which reported `Chromium 156.0.8078.79 built on Debian GNU/Linux 13 (trixie)`. The repository's browser pin is a separate R9-4 check. The retained witness output below includes the desktop receipt and aggregate count. Each tablet and mobile project emitted the same receipt fields with its own timestamp and `EXTERNAL REQUESTS: 0`.

```text
CREATE: TEST-INV-000001 (INTERNAL_TEST_ONLY)
SEND: synthetic recipient customer@example.test (internal inbox)
TRACK: {"invoiceNumber":"TEST-INV-000001","recipient":"customer@example.test","subject":"Invoice TEST-INV-000001","totalLine":"Total: $8,185.60","outcome":"delivered_to_internal_sink","mode":"INTERNAL_TEST_ONLY","sentAt":"2026-11-30T04:01:02.632Z"}
EXTERNAL REQUESTS: 0
  3 passed (6.0s)
```

**ACCESS-GATED, AG-2.** The authorized hosting provisioner supplies the exact candidate's protected preview for connected delivery and genuine delivery-status read-back. **Operational writer acceptance remains open.** R9-5 owns the protected-source promotion disposition. David holds the exact source- and target-bound operational writer decision and the installed authority, Auth/MFA, custody, receipt and recovery acceptance. The candidate's source evidence has `genuineCommercialWriter: null`, `commercialOperationalAcceptance: NOT_RUN` and `BLOCKED_NO_APPROVED_COMMERCIAL_WRITER`. [Invoice authority boundary](../FIRST_CONTRACTOR_INVOICE_BOUNDARY.json)
