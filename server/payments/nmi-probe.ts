import sender from '../../config/staging/contractor-resend.json';
import { randomUUID } from 'node:crypto';
import { voidSale } from './nmi-void';
import { receiptDraft, testHistory, testInvoice } from './saul-test';
import { NmiSandboxPaymentReader } from './nmi-payment-lookup';
// Fixed isolated simulation. No user data, environment, database or network.
export async function probe() {
  const organizationId = randomUUID(),
    merchantConfigId = randomUUID();
  const scope = {
    organizationId,
    merchantConfigId,
    mode: 'sandbox' as const,
    provider: 'nmi' as const,
  };
  const merchant = {
    ...scope,
    approvalReference: 'synthetic-only',
    approvedUntil: new Date(Date.now() + 60000).toISOString(),
  };
  const key = { ...scope, processorId: 'fixture', apiKey: randomUUID() };
  const b = {
    ...merchant,
    processorId: key.processorId,
    partnerId: '24673',
    parentGatewayId: '1370122',
    legalName: 'Saul 2 Paul Builders LLC',
  };
  const target = {
    transactionId: 'fixture_sale',
    invoiceId: randomUUID(),
    captureKey: randomUUID(),
    amountMinor: 1234,
  };
  const sale = {
    ...scope,
    ...target,
    orderId: target.captureKey,
    status: 'succeeded' as const,
    settlementRecorded: false,
    currency: 'USD' as const,
    kind: 'capture' as const,
  };
  const profile = {
    ...sender,
    organization_id: organizationId,
    status: 'unverified',
    verification_reference: null,
  };
  const draft = receiptDraft(b, sale, sale, profile);
  let posts = 0,
    claimed = false,
    recorded = 'none',
    state = 'pending';
  const journal = {
    claim: async () => {
      if (claimed) return false;
      claimed = true;
      return true;
    },
    finish: async (s: string) => {
      recorded = s;
    },
  };
  const transport: typeof fetch = async (url, options) => {
    const base =
      'https://sandbox.nmi.com/api/v5/payments/' + target.transactionId;
    if (String(url) === base + '/void' && options?.method === 'POST') {
      posts++;
      state = 'voided';
      return Response.json({ id: target.transactionId, response: '1' });
    }
    if (String(url) !== base || options?.method !== 'GET') throw Error();
    const actions = ['sale', ...(state === 'voided' ? ['void'] : [])].map(
      (type) => ({
        id: type,
        type,
        response: '1',
        amount: '12.34',
        success: true,
      }),
    );
    return Response.json({
      object: 'transaction',
      id: target.transactionId,
      processor_id: key.processorId,
      amount: '12.34',
      currency: 'USD',
      status: state,
      response: '1',
      order_details: { order_id: target.captureKey },
      actions,
    });
  };
  const [row] = await testHistory(
    b,
    [sale],
    new NmiSandboxPaymentReader(merchant, key, transport),
  );
  const run = () => voidSale(merchant, key, target, journal, transport);
  const parallel = await Promise.all([run(), run()]);
  state = 'settled';
  const settled = await run();
  return {
    source: 'synthetic-only',
    dba: testInvoice(b, sale).name,
    amount: testInvoice(b, sale).amount,
    from: draft.from,
    replyTo: draft.reply_to,
    comparison: row.comparison,
    parallel: parallel.sort(),
    recorded,
    settled,
    posts,
  };
}
