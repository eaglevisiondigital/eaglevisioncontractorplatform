import { createHmac, randomUUID } from 'node:crypto';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import handler from '../netlify/functions/nmi-webhook.mts';

const db = vi.hoisted(() => ({
  connect: vi.fn(),
  query: vi.fn(),
  end: vi.fn(),
}));
vi.mock('pg', () => ({
  Client: class {
    connect = db.connect;
    query = db.query;
    end = db.end;
  },
}));
const context = {
  site: { name: 'eaglevision-contractor-staging', id: randomUUID() },
  deploy: { context: 'deploy-preview', published: false },
};
const project = 'a'.repeat(20);
const env: Record<string, string> = {
  NMI_TEST_SITE_ID: context.site.id,
  NMI_TEST_MODE: 'sandbox',
  NMI_TEST_PARTNER_ID: '24673',
  NMI_TEST_PARENT_GATEWAY_ID: '1370122',
  NMI_TEST_ORGANIZATION_ID: randomUUID(),
  NMI_TEST_MERCHANT_ID: randomUUID(),
  NMI_TEST_WEBHOOK_SECRET: randomUUID(),
  NMI_TEST_PROJECT_REF: project,
  SUPABASE_URL: 'https://' + project + '.supabase.co',
  NMI_TEST_DATABASE_URL:
    'postgresql://propel_provider_fixture:' +
    randomUUID() +
    '@db.' +
    project +
    '.supabase.co/postgres',
  NMI_TEST_DATABASE_CA_PEM: randomUUID(),
};
beforeEach(() => {
  vi.resetAllMocks();
  vi.stubGlobal('Netlify', { env: { get: (name: string) => env[name] } });
});
afterEach(() => {
  vi.unstubAllGlobals();
});
const body = JSON.stringify({
  event_id: 'fixture_1',
  organizationId: randomUUID(),
});
function request(raw = body, signed = raw) {
  const headers = new Headers();
  if (signed)
    headers.set(
      'Webhook-Signature',
      't=test,s=' +
        createHmac('sha256', env.NMI_TEST_WEBHOOK_SECRET)
          .update('test.' + signed)
          .digest('hex'),
    );
  return new Request('https://example.invalid/api/webhooks/nmi', {
    method: 'POST',
    body: raw,
    headers,
  });
}
it('rejects published deployments', async () => {
  expect(
    (
      await handler(request(), {
        ...context,
        deploy: { ...context.deploy, published: true },
      })
    ).status,
  ).toBe(403);
  expect(db.connect).not.toHaveBeenCalled();
});
it('rejects unsigned, modified, ambiguous and oversized requests before SQL', async () => {
  for (const r of [
    request(body, ''),
    request(body + ' ', body),
    request('{"event_id":"a","event_id":"b"}'),
    request('x'.repeat(65537)),
    request('{}'),
  ]) {
    expect((await handler(r, context)).status).toBe(400);
  }
  expect(db.connect).not.toHaveBeenCalled();
});
it.each([
  'NMI_TEST_MODE',
  'NMI_TEST_PARTNER_ID',
  'NMI_TEST_PARENT_GATEWAY_ID',
  'NMI_TEST_PROJECT_REF',
])('fails closed for wrong %s', async (field) => {
  vi.stubGlobal('Netlify', {
    env: { get: (name: string) => (name === field ? 'wrong' : env[name]) },
  });
  expect((await handler(request(), context)).status).toBe(503);
  expect(db.connect).not.toHaveBeenCalled();
});
it.each(['recorded', 'duplicate', 'unknown'])(
  'handles %s with server-bound scope',
  async (status) => {
    db.query.mockResolvedValue({ rows: [{ result: { status } }] });
    expect((await handler(request(), context)).status).toBe(
      status === 'unknown' ? 503 : 204,
    );
    const [org, merchant, action, data] = db.query.mock.calls[0][1];
    expect([org, merchant, action]).toEqual([
      env.NMI_TEST_ORGANIZATION_ID,
      env.NMI_TEST_MERCHANT_ID,
      'webhook',
    ]);
    expect(JSON.parse(data)).toEqual({
      provider: 'nmi',
      eventId: 'fixture_1',
      digest: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    expect(db.end).toHaveBeenCalledOnce();
  },
);
