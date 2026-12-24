import {
  NmiSandboxPaymentReader,
  type NmiLookupCredential,
} from './nmi-payment-lookup';
import { minorDecimal, type SandboxMerchant } from './sandbox';
import { boundedBytes, referencePattern, uuid } from '../providers/safety';
import { decodePaymentResponse } from './response-json';
export type Target = {
  invoiceId: string;
  captureKey: string;
  transactionId: string;
  amountMinor: number;
};
export type VoidResult = 'voided' | 'unknown';
export interface VoidJournal {
  claim(): Promise<boolean>;
  finish(status: VoidResult, actionId: string | null): Promise<void>;
}
// Server-supplied, one approved capture only. A committed reservation survives
// timeouts, function restarts and concurrent requests. Never retry a mutation.
export async function voidSale(
  merchant: SandboxMerchant,
  key: NmiLookupCredential,
  target: Target,
  journal: VoidJournal,
  transport: typeof fetch,
) {
  const m = Object.freeze({ ...merchant }),
    c = Object.freeze({ ...key }),
    t = Object.freeze({ ...target });
  if (
    !uuid.test(t.invoiceId) ||
    !uuid.test(t.captureKey) ||
    !referencePattern.test(t.transactionId) ||
    t.transactionId === '0'
  )
    throw Error('Invalid capture');
  const reader = new NmiSandboxPaymentReader(m, c, transport);
  const amount = minorDecimal(t.amountMinor);
  const row = {
    organizationId: m.organizationId,
    merchantConfigId: m.merchantConfigId,
    provider: 'nmi' as const,
    mode: 'sandbox' as const,
    transactionId: t.transactionId,
    kind: 'capture' as const,
    amountMinor: t.amountMinor,
    currency: 'USD' as const,
  };
  const before = await reader.read(row);
  const sale = before.actions[0];
  if (
    before.orderReference !== t.captureKey ||
    before.reportedStatus !== 'pending' ||
    before.reportedResponse !== '1' ||
    before.actions.length !== 1 ||
    sale.type !== 'sale' ||
    sale.amount !== amount ||
    !sale.success ||
    sale.response !== '1'
  )
    return 'ineligible';
  const checked = Date.now();
  if ((await journal.claim()) !== true) return 'blocked';
  let result: VoidResult = 'unknown',
    actionId: string | null = null;
  try {
    if (
      Date.now() - checked > 5000 ||
      Date.now() >= Date.parse(m.approvedUntil)
    )
      throw Error();
    const response = await transport(
      'https://sandbox.nmi.com/api/v5/payments/' +
        encodeURIComponent(t.transactionId) +
        '/void',
      {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
        headers: {
          Authorization: c.apiKey,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: '{}',
      },
    );
    if (response.redirected || !response.ok) throw Error();
    const ack = decodePaymentResponse(await boundedBytes(response, 65536));
    if (ack.response !== '1' || ack.id !== t.transactionId) throw Error();
    const after = await reader.read(row);
    const [original, v] = after.actions;
    if (
      after.reportedStatus === 'voided' &&
      after.reportedResponse === '1' &&
      after.orderReference === t.captureKey &&
      after.actions.length === 2 &&
      original.id === sale.id &&
      original.type === 'sale' &&
      original.success &&
      original.response === '1' &&
      original.amount === amount &&
      v.type === 'void' &&
      v.amount === amount &&
      v.success &&
      v.response === '1'
    ) {
      result = 'voided';
      actionId = v.id;
    }
  } catch {
    /* Uncertain mutations remain reserved for independent reconciliation. */
  }
  try {
    await journal.finish(result, actionId);
  } catch {
    return 'unknown';
  }
  return result;
}
