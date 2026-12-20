import { createHmac, createHash, randomBytes, randomUUID } from 'node:crypto';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import handler, { config } from '../netlify/functions/stripe-webhook.mts';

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

const secret = 'whsec_' + randomBytes(24).toString('hex');
const site = { id: randomUUID(), name: 'eaglevision-contractor-staging' };
const deploy = { context: 'deploy-preview', published: false };
const org = randomUUID();
const merchant = randomUUID();
const project = 'a'.repeat(20) + '.supabase.co';
const env = {
  STRIPE_WEBHOOK_SECRET: secret,
  STRIPE_TEST_SITE_ID: site.id,
  STRIPE_TEST_ORGANIZATION_ID: org,
  STRIPE_TEST_MERCHANT_ID: merchant,
  SUPABASE_URL: 'https://' + project,
  STRIPE_TEST_DATABASE_URL:
    'postgresql://propel_provider_fixture:fake@db.' + project + '/postgres',
  STRIPE_TEST_DATABASE_CA_PEM: 'fictional CA for mocked client',
};
const event = {
  object: 'event',
  id: 'evt_Test123',
  type: 'checkout.session.completed',
  livemode: false,
  data: {
    object: { metadata: { organizationId: 'ignored' }, description: 'Café' },
  },
};
const raw = JSON.stringify(event, null, 2) + '\n';
function sign(payload = raw, offset = 0) {
  const timestamp = Math.floor(Date.now() / 1000) + offset;
  const mac = createHmac('sha256', secret)
    .update(timestamp + '.' + payload)
    .digest('hex');
  return 't=' + timestamp + ',v1=' + mac;
}
function request(body = raw, signature = sign(body)) {
  return new Request('https://example.invalid/api/webhooks/stripe', {
    method: 'POST',
    body,
    headers: { 'Stripe-Signature': signature },
  });
}
let settings: Record<string, string>;
beforeEach(() => {
  settings = { ...env };
  vi.stubGlobal('Netlify', { env: { get: (key: string) => settings[key] } });
  db.query.mockResolvedValue({ rows: [{ result: { status: 'recorded' } }] });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it('binds the exact URL and POST method', async () => {
  expect(config.path).toBe('/api/webhooks/stripe');
  const response = await handler(new Request('https://example.invalid/'), {
    site,
    deploy,
  });
  expect(response.status).toBe(405);
  expect(response.headers.get('allow')).toBe('POST');
  expect(db.connect).not.toHaveBeenCalled();
});

it('authenticates exact bytes, ignores client scope and records only ID and digest', async () => {
  const response = await handler(
    request(raw, sign() + ',v1=' + '0'.repeat(64)),
    { site, deploy },
  );
  expect(response.status).toBe(204);
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(db.query).toHaveBeenCalledTimes(1);
  const [sql, params] = db.query.mock.calls[0];
  expect(sql).toContain('private.sandbox_gateway_control(');
  expect(params).toEqual([
    org,
    merchant,
    'webhook',
    JSON.stringify({
      provider: 'stripe',
      eventId: event.id,
      digest: createHash('sha256').update(raw).digest('hex'),
    }),
  ]);
  expect(db.end).toHaveBeenCalledOnce();
});

it('accepts only durable acknowledgments and never retries on loss', async () => {
  db.query
    .mockResolvedValueOnce({ rows: [{ result: { status: 'duplicate' } }] })
    .mockResolvedValueOnce({ rows: [{ result: { status: 'unknown' } }] })
    .mockRejectedValueOnce(new Error('sensitive database error'));
  for (const status of [204, 503, 503]) {
    const response = await handler(request(), { site, deploy });
    expect(response.status).toBe(status);
    expect(await response.text()).toBe('');
  }
  expect(db.query).toHaveBeenCalledTimes(3);
  expect(db.end).toHaveBeenCalledTimes(3);
});

it('refuses production, published previews, and other sites', async () => {
  for (const context of [
    { site, deploy: { ...deploy, context: 'production' } },
    { site, deploy: { ...deploy, published: true } },
    { site: { ...site, id: randomUUID() }, deploy },
    { site: { ...site, name: 'different' }, deploy },
  ])
    expect((await handler(request(), context)).status).toBe(403);
  expect(db.connect).not.toHaveBeenCalled();
});

it('rejects unsigned, stale, future, ambiguous, and tampered input before SQL', async () => {
  for (const req of [
    request(raw, ''),
    request(raw, 't=0,v1=bad'),
    request(raw, sign(raw, -301)),
    request(raw, sign(raw, 3600)),
    request(raw, sign() + ',' + sign()),
    request(raw.trimEnd(), sign(raw)),
    request(raw, sign(raw).replace('v1=', 'v0=')),
    request('x'.repeat(65537)),
    request('{'),
    request('{"livemode":true,' + raw.slice(1)),
  ])
    expect((await handler(req, { site, deploy })).status).toBe(400);
  expect(db.connect).not.toHaveBeenCalled();
});

it.each([
  { livemode: true },
  { livemode: undefined },
  { livemode: 'false' },
  { object: 'v2.core.event' },
  { id: 'other' },
  { account: 'acct_connected' },
  { context: 'acct_organization' },
])(
  'rejects a signed event outside direct-account test scope %j',
  async (extra) => {
    const req = request(JSON.stringify({ ...event, ...extra }));
    expect((await handler(req, { site, deploy })).status).toBe(400);
    expect(db.connect).not.toHaveBeenCalled();
  },
);

it('rejects a different endpoint secret', async () => {
  settings.STRIPE_WEBHOOK_SECRET = 'whsec_' + randomBytes(24).toString('hex');
  expect((await handler(request(), { site, deploy })).status).toBe(400);
  expect(db.connect).not.toHaveBeenCalled();
});

it.each([
  { STRIPE_WEBHOOK_SECRET: '' },
  { STRIPE_TEST_MERCHANT_ID: '' },
  { STRIPE_TEST_ORGANIZATION_ID: '' },
  {
    STRIPE_TEST_DATABASE_URL: env.STRIPE_TEST_DATABASE_URL + '?sslmode=disable',
  },
  {
    STRIPE_TEST_DATABASE_URL: env.STRIPE_TEST_DATABASE_URL.replace(
      'propel_provider_fixture',
      'postgres',
    ),
  },
  { SUPABASE_URL: 'https://' + 'b'.repeat(20) + '.supabase.co' },
  { STRIPE_TEST_DATABASE_CA_PEM: '' },
])(
  'fails closed on missing or inconsistent server configuration',
  async (extra) => {
    Object.assign(settings, extra);
    expect((await handler(request(), { site, deploy })).status).toBe(503);
    expect(db.connect).not.toHaveBeenCalled();
  },
);
