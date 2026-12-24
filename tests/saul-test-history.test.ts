import { randomUUID } from 'node:crypto';
import { expect, it, vi } from 'vitest';
import {
  testHistory,
  testInvoice,
  receiptDraft,
} from '../server/payments/saul-test';
import { NmiSandboxPaymentReader } from '../server/payments/nmi-payment-lookup';
const organizationId = randomUUID(),
  merchantConfigId = randomUUID(),
  approvedUntil = new Date(Date.now() + 600000).toISOString();
const merchant = {
  organizationId,
  merchantConfigId,
  provider: 'nmi' as const,
  mode: 'sandbox' as const,
  approvedUntil,
  approvalReference: 'fixture-approval',
};
const b = {
  ...merchant,
  partnerId: '24673',
  parentGatewayId: '1370122',
  processorId: 'test_processor',
  legalName: 'Saul 2 Paul Builders LLC',
};
const sale = {
  organizationId,
  merchantConfigId,
  invoiceId: randomUUID(),
  orderId: randomUUID(),
  amountMinor: 1234,
  currency: 'USD' as const,
  kind: 'capture' as const,
  transactionId: 'sale_1',
  status: 'succeeded' as const,
  settlementRecorded: false,
};
function setup(status = 'pending', order = sale.orderId) {
  const transport = vi.fn<typeof fetch>(async (url) => {
    const id = String(url).split('/').pop();
    return Response.json({
      object: 'transaction',
      id,
      amount: '12.34',
      currency: 'USD',
      processor_id: b.processorId,
      status,
      response: '1',
      order_details: { order_id: order },
      actions: [
        {
          id: 'test',
          type: id === 'refund_1' ? 'refund' : 'sale',
          amount: '12.34',
          success: true,
          response: '1',
        },
      ],
    });
  });
  const reader = new NmiSandboxPaymentReader(
    merchant,
    {
      organizationId,
      merchantConfigId,
      mode: 'sandbox',
      provider: 'nmi',
      apiKey: randomUUID(),
      processorId: b.processorId,
    },
    transport,
  );
  return { reader, transport };
}
it('uses the approved DBA and exact invoice amount for the TEST receipt draft', () => {
  expect(testInvoice(b, sale)).toMatchObject({
    name: 'Saul 2 Paul Builders and Gutters',
    amount: '$12.34',
  });
  expect(receiptDraft(b, sale, sale)).toMatchObject({
    from: 'Saul 2 Paul Builders and Gutters <billing@saul2paulgutters.com>',
    reply_to: 'info@saul2paulgutters.com',
    text: expect.stringContaining('$12.34 USD'),
  });
  expect(() => receiptDraft(b, sale, { ...sale, amountMinor: 12 })).toThrow();
});
it.each([
  'mode',
  'partnerId',
  'organizationId',
  'parentGatewayId',
  'provider',
  'approvedUntil',
])('rejects mismatched %s before lookup', async (field) => {
  const { reader, transport } = setup();
  await expect(
    testHistory({ ...b, [field]: 'wrong' }, [sale], reader),
  ).rejects.toThrow();
  expect(transport).not.toHaveBeenCalled();
});
it('keeps sale, unknown and refund in order with no settlement inference', async () => {
  const { reader, transport } = setup();
  const rows = await testHistory(
    b,
    [
      sale,
      {
        ...sale,
        status: 'unknown',
        transactionId: null,
        orderId: randomUUID(),
      },
      {
        ...sale,
        transactionId: 'refund_1',
        kind: 'refund',
        orderId: randomUUID(),
      },
    ],
    reader,
  );
  expect(rows.map((r) => r.comparison)).toEqual([
    'ACTION_MATCH',
    'NO_TRANSACTION_ID',
    'ACTION_MATCH',
  ]);
  expect(rows[0].gateway?.settlement).toBe('UNVERIFIED');
  expect(transport).toHaveBeenCalledTimes(2);
});
it('flags a foreign order and void for review', async () => {
  expect(
    (await testHistory(b, [sale], setup('pending', randomUUID()).reader))[0]
      .comparison,
  ).toBe('ORDER_MISMATCH');
  expect(
    (await testHistory(b, [sale], setup('voided').reader))[0].comparison,
  ).toBe('VOID_REVIEW');
});
it('preserves a failed lookup without retry or silent omission', async () => {
  const { reader, transport } = setup();
  transport.mockRejectedValueOnce(Error());
  expect((await testHistory(b, [sale], reader))[0].comparison).toBe(
    'LOOKUP_UNVERIFIED',
  );
  expect(transport).toHaveBeenCalledOnce();
});
