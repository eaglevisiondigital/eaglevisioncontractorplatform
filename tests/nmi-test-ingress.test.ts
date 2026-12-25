import { createHmac, randomUUID, createHash } from 'node:crypto';
import { expect, it, vi } from 'vitest';
import { receive } from '../supabase/functions/nmi-test-ingress/handler';
const url = 'https://example.invalid/functions/v1/nmi-test-ingress';
const raw = '{"event_id":"fixture_9","organizationId":"untrusted","memo":"ñ"}';
function setup() {
  const env: Record<string, string> = {
    NMI_TEST_WEBHOOK_SECRET: randomUUID(),
    NMI_TEST_ORGANIZATION_ID: randomUUID(),
    NMI_TEST_MERCHANT_ID: randomUUID(),
    NMI_TEST_MODE: 'sandbox',
    NMI_TEST_PARTNER_ID: '24673',
    NMI_TEST_PARENT_GATEWAY_ID: '1370122',
  };
  const record = vi.fn().mockResolvedValue('recorded');
  const send = (
    body = raw,
    signed = body,
    extra: Record<string, string> = {},
  ) => {
    const digest = createHmac('sha256', env.NMI_TEST_WEBHOOK_SECRET)
      .update('test.' + signed)
      .digest('hex');
    return receive(
      new Request(url, {
        method: 'POST',
        headers: { 'Webhook-Signature': 't=test,s=' + digest, ...extra },
        body,
      }),
      (name) => env[name],
      record,
    );
  };
  return { env, record, send };
}
it('rejects unsigned, malformed and duplicate signatures before accessing configuration', async () => {
  for (const sig of [
    '',
    'invalid',
    't=x,s=' + 'a'.repeat(64) + ',t=x,s=' + 'a'.repeat(64),
  ]) {
    const get = vi.fn(),
      record = vi.fn();
    expect(
      (
        await receive(
          new Request(url, {
            method: 'POST',
            body: raw,
            headers: { 'Webhook-Signature': sig },
          }),
          get,
          record,
        )
      ).status,
    ).toBe(401);
    expect(get).not.toHaveBeenCalled();
    expect(record).not.toHaveBeenCalled();
  }
});
it('rejects tampered bytes, duplicate JSON members and oversized bodies', async () => {
  const { send, record } = setup();
  expect((await send(raw + ' ', raw)).status).toBe(401);
  expect((await send('{"event_id":"a","event_id":"b"}')).status).toBe(400);
  expect((await send('x'.repeat(65537))).status).toBe(413);
  expect(record).not.toHaveBeenCalled();
});
it.each([
  'NMI_TEST_MODE',
  'NMI_TEST_PARTNER_ID',
  'NMI_TEST_PARENT_GATEWAY_ID',
  'NMI_TEST_ORGANIZATION_ID',
  'NMI_TEST_MERCHANT_ID',
  'NMI_TEST_WEBHOOK_SECRET',
])('requires %s', async (name) => {
  const { env, record, send } = setup();
  env[name] = 'wrong';
  expect((await send()).status).toBe(503);
  expect(record).not.toHaveBeenCalled();
});
it('persists only scoped metadata and acknowledges exact duplicate', async () => {
  const { env, record, send } = setup();
  expect((await send()).status).toBe(204);
  expect(record).toHaveBeenCalledWith(
    env.NMI_TEST_ORGANIZATION_ID,
    env.NMI_TEST_MERCHANT_ID,
    'fixture_9',
    createHash('sha256').update(raw).digest('hex'),
  );
  record.mockResolvedValueOnce('duplicate');
  expect((await send()).status).toBe(204);
  record.mockRejectedValueOnce(Error('conflicting replay'));
  expect((await send(raw + ' ')).status).toBe(503);
  record.mockResolvedValueOnce('unknown');
  expect((await send()).status).toBe(503);
});
it('passes isolated startup vectors without provider configuration', async () => {
  const { selfCheck } =
    await import('../supabase/functions/nmi-test-ingress/self-check');
  await expect(selfCheck()).resolves.toBeUndefined();
});
