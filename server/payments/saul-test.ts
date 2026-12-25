import {
  receiptHeaders,
  type SenderReadback,
} from '../communications/receipt-headers';
import sender from '../../config/staging/contractor-resend.json';
import { uuid, referencePattern } from '../providers/safety';
import { minorDecimal } from './sandbox';
import type { NmiSandboxPaymentReader } from './nmi-payment-lookup';
import type { StatementRow } from './reconciliation';

// Only for server-side records from the TEST tenant and independent partner read-back.
// A checkout projection cannot grant payment authority or select a gateway.
type Binding = {
  organizationId: string;
  merchantConfigId: string;
  processorId: string;
  partnerId: string;
  parentGatewayId: string;
  mode: string;
  provider: string;
  legalName: string;
  approvedUntil: string;
};
type Invoice = {
  organizationId: string;
  invoiceId: string;
  amountMinor: number;
  currency: 'USD';
};
export function testInvoice(b: Binding, i: Invoice) {
  if (
    b.partnerId !== '24673' ||
    b.parentGatewayId !== '1370122' ||
    b.provider !== 'nmi' ||
    b.mode !== 'sandbox' ||
    b.legalName !== 'Saul 2 Paul Builders LLC' ||
    !(Date.parse(b.approvedUntil) > Date.now()) ||
    ![b.organizationId, b.merchantConfigId, i.invoiceId].every(
      (v) => typeof v === 'string' && uuid.test(v),
    ) ||
    typeof b.processorId !== 'string' ||
    !referencePattern.test(b.processorId) ||
    i.organizationId !== b.organizationId ||
    i.currency !== 'USD'
  )
    throw Error('TEST invoice scope denied');
  return Object.freeze({
    name: sender.sender_name,
    invoiceId: i.invoiceId,
    amount: '$' + minorDecimal(i.amountMinor),
    currency: i.currency,
  });
}
type Attempt = Invoice & {
  merchantConfigId: string;
  orderId: string;
  kind: 'capture' | 'refund';
  transactionId: string | null;
  status: 'pending' | 'succeeded' | 'declined' | 'unknown';
  settlementRecorded: boolean;
};
export async function testHistory(
  binding: Binding,
  attempts: readonly Attempt[],
  reader: NmiSandboxPaymentReader,
) {
  const b = Object.freeze({ ...binding });
  const rows = attempts.map((a) => Object.freeze({ ...a }));
  const seen = new Set<string>();
  for (const a of rows) {
    testInvoice(b, a);
    if (
      a.merchantConfigId !== b.merchantConfigId ||
      !uuid.test(a.orderId) ||
      !['capture', 'refund'].includes(a.kind) ||
      !['pending', 'succeeded', 'declined', 'unknown'].includes(a.status) ||
      (a.status === 'succeeded'
        ? typeof a.transactionId !== 'string' ||
          !referencePattern.test(a.transactionId) ||
          a.transactionId === '0' ||
          seen.has(a.transactionId)
        : a.transactionId !== null)
    )
      throw Error('Invalid TEST history');
    if (a.transactionId) seen.add(a.transactionId);
  }
  const result = [];
  for (const a of rows) {
    const invoice = testInvoice(b, a);
    const suite = {
      ...invoice,
      kind: a.kind,
      transactionId: a.transactionId,
      status: a.status,
      settlementRecorded: a.settlementRecorded,
    };
    if (!a.transactionId) {
      result.push({ suite, gateway: null, comparison: 'NO_TRANSACTION_ID' });
      continue;
    }
    const expected: StatementRow = {
      organizationId: b.organizationId,
      merchantConfigId: b.merchantConfigId,
      provider: 'nmi',
      mode: 'sandbox',
      transactionId: a.transactionId,
      amountMinor: a.amountMinor,
      currency: 'USD',
      kind: a.kind,
    };
    try {
      const g = await reader.read(expected);
      if (g.processorId !== b.processorId) throw Error('Wrong processor');
      const action = a.kind === 'capture' ? 'sale' : 'refund';
      const confirmed = g.actions.some(
        (x) =>
          x.type === action &&
          x.success &&
          x.response === '1' &&
          x.amount === minorDecimal(a.amountMinor),
      );
      const voided = g.actions.some(
        (x) => x.type === 'void' && x.success && x.response === '1',
      );
      const comparison =
        g.reportedResponse !== '1' || !confirmed
          ? 'ACTION_UNCONFIRMED'
          : a.kind === 'capture' && g.orderReference !== a.orderId
            ? 'ORDER_MISMATCH'
            : voided || g.reportedStatus === 'voided'
              ? 'VOID_REVIEW'
              : a.settlementRecorded && g.reportedStatus !== 'settled'
                ? 'SETTLEMENT_CONFLICT'
                : 'ACTION_MATCH';
      result.push({
        suite,
        gateway: {
          status: g.reportedStatus,
          actions: g.actions,
          settlement: g.settlement,
        },
        comparison,
      });
    } catch {
      result.push({ suite, gateway: null, comparison: 'LOOKUP_UNVERIFIED' });
    }
  }
  if (!(Date.parse(b.approvedUntil) > Date.now()))
    throw Error('Expired TEST scope');
  return result;
}

// Draft only. No recipient or sending capability. A gateway status alone never issues a receipt.
export function receiptDraft(
  b: Binding,
  invoice: Invoice,
  attempt: Attempt,
  profile: SenderReadback,
) {
  const view = testInvoice(b, invoice);
  if (
    attempt.kind !== 'capture' ||
    attempt.status !== 'succeeded' ||
    attempt.merchantConfigId !== b.merchantConfigId ||
    attempt.organizationId !== b.organizationId ||
    attempt.invoiceId !== invoice.invoiceId ||
    attempt.amountMinor !== invoice.amountMinor ||
    attempt.currency !== invoice.currency ||
    !attempt.transactionId ||
    attempt.transactionId === '0' ||
    !referencePattern.test(attempt.transactionId)
  )
    throw Error('TEST capture required');
  return Object.freeze({
    ...receiptHeaders(b.organizationId, profile),
    subject: 'TEST payment receipt for ' + view.amount,
    text: [
      view.name,
      'TEST payment received',
      view.amount + ' USD',
      'Invoice ' + view.invoiceId,
      'Transaction ' + attempt.transactionId,
    ].join('\n'),
  });
}
