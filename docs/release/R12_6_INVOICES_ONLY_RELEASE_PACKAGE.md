# Saul 2 Paul invoices-only release package

**Prepared and unexecuted.** This release covers Saul 2 Paul Builders LLC, DBA Saul 2 Paul Builders and Gutters. DT's ship word must identify the eligible source, tenant and approved clean production target after gate review. The live invoice remains behind verified deliverability. [Round 11 package](R11_6_INVOICES_ONLY_RELEASE_PACKAGE.md)

## Sender prerequisites and deliverability

Use the From and Reply-To addresses in the restricted Saul 2 Paul invoice sender ruling and the display name `Saul 2 Paul Builders and Gutters`. The shipped sender configuration stored and returned the correct From/display/domain on disposable PostgreSQL. Its write route rejected `reply_to`. The offline preparation fixture captured the approved identity at `invoice-preview@example.test` and returned `delivery="disabled"`, `providerRequest=null`, and `externalRequests=0`. The approved production-like preview and its persistent three-field reader are under AG-2. Exact live readback is under AG-3. [Round 12 sender evidence](R12_6_REFUND_AND_SENDER_EVIDENCE.md#tenant-sender-readback-and-resend-domain)

1. David confirms the exact tenant-to-Resend account binding. The authorized Resend holder locates the exact approved invoice domain in that account and creates it if absent. Read back the exact name, status, sending capability, resource ID and generated `records` from the same account. The connected account available in Round 12 returned `Found 3 domains:` and zero matching records. This step supplies account-specific DNS inputs. [Resend domain read](https://resend.com/docs/api-reference/domains/get-domain)
2. The platform owner implements or supplies the reviewed persistent Reply-To route, writes all three identity values in the authorized preview, and reads back the exact tenant, sender revision, display name, From, Reply-To and bound provider account/domain. Verify the generated records against the platform verifier. It rejected the documented bare `p=...` DKIM example and currently expects an enforcing DMARC policy. Review actual record compatibility before handing the records to the DNS owner. [Verifier source](../../server/communications/dns.ts)
3. The client-side DNS owner, through David, confirms the DMARC policy, alignment choices and reporting mailbox if used. The owner publishes the exact reviewed set and returns the active values and activation time. Preserve existing inbound mail routing. At Round 12 close, the following has the identity of each record and the source of its expected value. The first two names and values require the exact provider readback. The DMARC value requires the DNS owner's decision.

   | Record                           | Name and required full value                                                                                                                                                                    | Owner                                                       |
   | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
   | SPF TXT                          | Exact Return-Path FQDN and complete SPF policy including the provider-specified include. Read both from Resend's `records`.                                                                     | Resend account holder supplies. Client DNS owner publishes. |
   | DKIM TXT                         | Exact generated selector at `._domainkey.<invoice-domain>` and complete TXT public key from Resend. Preserve its encoding and split into DNS TXT segments only if required by the DNS provider. | Resend account holder supplies. Client DNS owner publishes. |
   | DMARC TXT                        | `_dmarc.<invoice-domain>` and the DNS owner's exact `v=DMARC1` value with policy, alignment and reporting choice. Reporting mailbox remains to be confirmed by the DNS owner through David.     | Client DNS owner approves and publishes.                    |
   | Provider Return-Path MX or CNAME | Exact provider-generated host, target and MX priority if present in the selected provider layout.                                                                                               | Resend account holder supplies. Client DNS owner publishes. |

4. Authorized QA uses names from the approved set for the following commands after propagation. Join TXT segments within each DNS record and compare its complete value against the approved value. Compare any applicable MX or CNAME with the exact provider target. Require the same bound domain to return `verified` with sending enabled in Resend.

   ```sh
   dig +short TXT "$SPF_FQDN"
   dig +short TXT "$DKIM_FQDN"
   dig +short TXT "$DMARC_FQDN"
   dig +short MX "$RESEND_RETURN_PATH_FQDN"
   dig +short CNAME "$RESEND_RETURN_PATH_FQDN"
   ```

5. David confirms the exact authorized release team's controlled inbox. The authorized sender operator prepares one plain authentication probe from the read-back configuration. This builder emits the body only. The operator submits it in the correctly bound provider session after DNS verification. Record the provider message ID, timestamp and sender revision. Keep invoice dispatch held. [Resend send schema](https://resend.com/docs/api-reference/emails/send-email)

   ```sh
   jq -en \
     --arg from "${INVOICE_SENDER_NAME:?} <${INVOICE_FROM_ADDRESS:?}>" \
     --arg reply_to "${INVOICE_REPLY_TO:?}" \
     --arg inbox "${CONFIRMED_CONTROLLED_INBOX:?}" \
     --arg reference "${DELIVERABILITY_PROBE_REFERENCE:?}" \
     '{from: $from, reply_to: $reply_to, to: [$inbox],
       subject: ("Invoice sender authentication probe " + $reference),
       text: "Controlled mail authentication probe. No invoice is attached."}'
   ```

6. The controlled inbox holder quotes receiving `Authentication-Results`, From and Reply-To, and records inbox placement. Require `spf=pass` for the approved envelope sender and Return-Path, `dkim=pass` for the approved aligned signing domain, and `dmarc=pass` for the approved From domain. Require the expected From/display and Reply-To and an inbox placement record before the first live invoice send.

## Ordered launch

| Step                             | Actor and action                                                                                                                                                                                                                           | Completion evidence                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Prepare approved sender       | David, platform owner and authorized Resend account holder complete tenant binding, persistent three-field preview readback and provider-record review.                                                                                    | Exact tenant and sender revision, verified configuration route, account/domain binding and generated record set.                           |
| 2. Publish and verify mail DNS   | Client DNS owner publishes the approved DNS set through David. Authorized QA and inbox holder complete the controlled prelaunch authentication probe.                                                                                      | Approved DNS values, live lookups, verified Resend domain, received headers with all three results PASS and inbox placement.               |
| 3. Authorize exact launch        | DT reviews the release gates and Issue #388 sequence and issues the ship word for the eligible source, tenant and reviewed clean target.                                                                                                   | Dated DT record, exact source and target, completed hosted gate, promotion, writer and custody evidence.                                   |
| 4. Record rollback baseline      | Authorized release operator records deployment, sender revision, access/dispatch controls, queue state and recovery reference.                                                                                                             | Reviewed pre-launch snapshot and readback of dispatch hold.                                                                                |
| 5. Install exact invoice release | Authorized release/database operators install the approved source and writer/grants for Saul 2 Paul on the designated clean target. Hold customer access and invoice dispatch during smoke checks.                                         | Deployment ID/date, source/tenant binding, exact grants, operator acceptance.                                                              |
| 6. Verify live scope and sender  | Authorized QA verifies MFA, roles, isolation, writer, payment guards and the live three-field sender revision. Repeat the controlled non-invoice probe before dispatch if the live revision, provider account/domain or mail path changed. | Live three-field profile/readback, isolated access and writer evidence, payment guard denial, applicable fresh header and placement proof. |
| 7. Enable invoice-only dispatch  | Authorized release operator enables the exact approved tenant scope. Authorized billing operator sends its first approved invoice only after deliverability verification. David carries client communication.                              | Scoped invoice reference, immutable create/send receipts, provider message ID and persisted delivery status.                               |

## Rollback

1. Authorized release operator holds issuance and dispatch, freezes pending sends and revokes the new entry points. Record the resulting control state.
2. Operations owner reconciles pending send outcomes against exact invoice, outbox key and provider receipt. Hold `UNKNOWN` outcomes for read-only reconciliation and preserve the immutable receipts and audit record.
3. Authorized deployment and database operators restore the reviewed pre-launch deployment, scoped grants, access controls and sender revision where the recovery plan permits. The client DNS owner manages any approved DNS rollback through David.
4. Authorized QA verifies pre-launch controls, scoped isolation, payment guard denial and the exact rollback evidence for DT and David.

Provider acceptance of an invoice send is the dispatch point of no return. David handles any client-facing correction through the approved process.

## Post-release verification

| Check                                | Pass criterion                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Live sender readback                 | Exact tenant and approved revision return the three stored identity values and the approved provider binding.                                                                                                                                                                                        |
| Deliverability                       | The controlled probe shows inbox placement and SPF, DKIM and DMARC PASS before the first live invoice send. The first invoice uses the verified configuration.                                                                                                                                       |
| Live invoice create, send and status | Authorized creation and scoped readback, exactly one provider-accepted dispatch, and a durable linked provider delivery status.                                                                                                                                                                      |
| Isolation and payment guards         | Other tenants cannot read the invoice/receipt. Card charge and capture remain unavailable to this tenant.                                                                                                                                                                                            |
| First operating day                  | At launch and day-end, operators record queue age, accepted/delivered counts, bounces, complaints, duplicate/UNKNOWN outcomes, webhook lag, tenant denials and funds activity. Hold dispatch and reconcile unexplained UNKNOWN, missing/duplicate receipts, isolation discrepancies or funds events. |

## Refresh from Round 11

- Replaces the predecessor sender readback with the Round 12 native write/read and offline three-field capture. The existing persistent Reply-To route still fails with the same named cause.
- Refreshes the connected provider inventory and exact-document compatibility check. The actual bound Resend record and generated DNS inputs remain owner actions.
- Names the client-side DNS publication and pre-invoice controlled verification as explicit ordered steps, with the exact release gate and owners carried in the Round 12 consolidation.
