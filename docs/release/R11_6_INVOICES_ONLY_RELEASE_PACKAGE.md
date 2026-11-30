# Saul 2 Paul invoices-only release package

**Prepared. Round 11 did not execute this package.** The release is scoped to Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters. DT's ship word must identify the eligible source, tenant and reviewed clean production target after gate review. Current eligibility is recorded in [Round 11 consolidated acceptance](R11_6_FINAL_ACCEPTANCE.md). [Round 10 package](R10_6_INVOICES_ONLY_RELEASE_PACKAGE.md)

## Sender configuration and DNS

The sender is the billing address in the approved tenant sender ruling. The display name is `Saul 2 Paul Builders and Gutters`. Reply-To is the Casey contact address in that same ruling. The approved mailboxes are carried in the restricted release record. A local disposable tenant stored and returned the display name and From address with `status=unverified`. Its staff command rejected the Reply-To field with `Unexpected estimate fields`. The separate offline preparation port carried all three fields through a synthetic sender binding with `externalRequests=0`. The complete persistent three-field readback from an authorized preview is open under AG-2. Exact live readback is under AG-3. [Round 11 sender evidence](R11_6_REFUND_AND_SENDER_EVIDENCE.md)

The connected Resend inventory returned `Found 3 domains:` with zero exact matches for the approved sender domain. The authorized Resend account holder, coordinated by David, confirms the intended account binding, adds the approved domain if it is absent there, and retrieves the record using Resend's domain reader. Return the exact domain name, sending state, account binding and generated `records` from that account. The platform owner verifies the reviewed record set and installs the version-bound profile for the exact tenant. [Verified domains](https://resend.com/docs/dashboard/domains/introduction) · [Retrieve domain](https://resend.com/docs/api-reference/domains/get-domain)

| Record                         | Owner and expected published value                                                                                                                                                                                                                                                                                                                   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPF TXT                        | Resend account holder supplies the generated Return-Path host and complete value. Resend's documented legacy example uses `send` and `v=spf1 include:amazonses.com ~all`. The accountable host and value come from the domain record.                                                                                                                |
| DKIM TXT                       | Resend account holder supplies the exact selector and public key for the approved domain. The repository verifier currently rejects Resend's documented bare `p=...` form before lookup. If the actual provider record uses that form, the platform owner reviews and verifies compatible support against the exact generated value before adoption. |
| DMARC TXT                      | DNS holder provides the approved whole record at `_dmarc.<approved-invoice-domain>`, including policy, alignment mode and the reporting mailbox if used. The platform verifier accepts `p=quarantine` or `p=reject`. David obtains the policy and reporting decision from the domain owner.                                                          |
| Provider-generated MX or CNAME | Resend account holder returns the exact Return-Path records if required by the account's selected layout. Preserve the client's existing inbound mail routing.                                                                                                                                                                                       |

The domain's generated SPF and DKIM values and the domain owner's DMARC decision are still pending. The client-side DNS owner publishes the approved record set and confirms publication through David. David confirms an inbox the release team controls. [Resend DMARC guide](https://resend.com/docs/dashboard/domains/dmarc)

## Deliverability verification

1. Authorized platform owner reads back the exact tenant, sender configuration revision, approved From address, display name and Reply-To on the approved preview. The Resend account holder returns the tenant-bound current provider record and generated DNS data. Compare the generated layout with the platform verifier and retain the review.
2. The client-side DNS owner publishes the approved records and returns the names, values and activation time to David.
3. Authorized QA sets the FQDN variables below from the approved record set and runs the lookups after propagation. For each TXT record, join returned segments in order and expect one active authentication record with a value exactly matching the approved set. Where supplied, check the exact provider target and MX priority. The Resend holder confirms current status `verified` and sending enabled for the bound account and domain.

   ```sh
   dig +short TXT "$SPF_FQDN"
   dig +short TXT "$DKIM_FQDN"
   dig +short TXT "$DMARC_FQDN"
   dig +short MX "$RESEND_RETURN_PATH_FQDN"
   dig +short CNAME "$RESEND_RETURN_PATH_FQDN"
   ```

4. Authorized sender operator runs one plain, non-invoice authentication probe through the configured sender to the exact controlled inbox confirmed by David. Use a unique reference and the approved From display/address and Reply-To. Record the provider message ID, timestamp and sender revision. Keep invoice dispatch disabled during this probe. [Send email API](https://resend.com/docs/api-reference/emails/send-email)

   Build the request body below with the read-back identity and confirmed inbox. Submit it through the authorized Resend session only after the previous steps pass.

   ```sh
   jq -n \
     --arg from "${INVOICE_SENDER_NAME} <${INVOICE_FROM_ADDRESS}>" \
     --arg reply_to "$INVOICE_REPLY_TO" \
     --arg inbox "$CONFIRMED_CONTROLLED_INBOX" \
     --arg reference "$DELIVERABILITY_PROBE_REFERENCE" \
     '{from: $from, reply_to: $reply_to, to: [$inbox],
       subject: ("Invoice sender authentication probe " + $reference),
       text: "Controlled mail authentication probe. No invoice is attached."}'
   ```

5. Controlled inbox holder records the received `Authentication-Results`, `From` and `Reply-To` headers and where the message landed. Pass when the message reaches the inbox and the receiving headers show `spf=pass` for the approved envelope sender, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved visible From domain.

## Ordered launch

| Step                                   | Actor and action                                                                                                                                                                                                                                       | Required evidence                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Clear sender and DNS prerequisites  | David coordinates the platform, Resend, DNS and controlled inbox holders to complete the verification procedure above on the approved prelaunch surface.                                                                                               | Three-field sender readback, verified provider domain, published values and lookups, three authentication pass results and inbox placement. |
| 2. Record exact launch authorization   | DT reviews all release gates and Issue #388's three-part sequence, then issues the ship word identifying exact eligible source, tenant and clean production target.                                                                                    | Dated DT decision and exact source, target and completed hosted gate record.                                                                |
| 3. Record a rollback baseline          | Authorized release operator records current deployment, sender revision, access and dispatch controls, queue state and rollback reference.                                                                                                             | Reviewed baseline and pre-launch readback with dispatch held.                                                                               |
| 4. Install approved invoice release    | Authorized release and database operators install the exact approved source, writer and grants on the approved clean target for Saul 2 Paul. Keep customer access and invoice dispatch held for smoke checks.                                          | Deployment ID, source and tenant binding, grant checks and named operator.                                                                  |
| 5. Verify live scope and sender        | Authorized QA verifies tenant access and MFA, role boundaries, sender revision, writer and payment guards. If the approved sender revision, provider account, domain or mail path changed, repeat the controlled deliverability probe before dispatch. | Live three-field readback, identity and permission evidence, applicable header and placement proof, and payment guard denial.               |
| 6. Enable and observe invoice dispatch | Authorized release operator enables approved invoice-only access and dispatch for this tenant. Authorized billing operator runs the first approved live invoice after deliverability passes. David coordinates client communication.                   | Scoped invoice reference, immutable create and send receipts, provider message ID and persisted delivery status.                            |

## Rollback

1. Authorized release operator places the tenant into an issuance and dispatch hold and revokes the new entry points. Read back the hold and freeze queued sends.
2. Operations owner reconciles each pending send using the exact invoice, outbox key and provider receipt. Hold `UNKNOWN` outcomes for exact read-only reconciliation. Preserve immutable receipts, status and audit evidence.
3. Authorized deployment/database operators restore the approved pre-launch deployment, access controls and sender revision where the recovery plan permits. Revert only release-specific grants and flags. The domain owner acts on any mail DNS rollback through David.
4. Verify pre-launch controls, independent tenant isolation, payment guard denial and recorded rollback evidence for DT and David.

Provider acceptance of an invoice send is the dispatch point of no return. Any client-facing correction follows the approved process through David.

## Post-release verification

| Check                                    | Passing evidence                                                                                                                                                                                                                                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Live sender readback                     | Exact approved tenant and configuration revision with stored approved From, display name and Reply-To.                                                                                                                                                                                                |
| Deliverability                           | Controlled pre-invoice probe shows inbox placement and all three authentication mechanisms PASS. The first approved live invoice uses the same verified sender binding.                                                                                                                               |
| Invoice create, send and delivery status | Authorized creation and exact tenant readback, one provider-accepted dispatch, and a durable provider receipt linked to invoice delivery status.                                                                                                                                                      |
| Isolation and payment guard              | Another tenant cannot read the invoice or receipt, and the tenant's card charge/capture paths remain denied.                                                                                                                                                                                          |
| First operating day                      | Operations records queue age, accepted and delivered counts, bounces, complaints, duplicate/UNKNOWN events, webhook lag, tenant denials and funds activity at launch and at day-end. Hold dispatch and reconcile any unexplained UNKNOWN, missing or duplicate receipt, tenant issue, or funds event. |

## Refresh from Round 10

- Added the Round 11 candidate workflow and current gate disposition to the approval step.
- Added fresh sender command readback, offline payload capture, connected Resend inventory and a tested DKIM-format incompatibility. The generated account-specific record set and reporting mailbox remain owner actions.
