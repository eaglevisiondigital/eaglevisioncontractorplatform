import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
import { decodePaymentResponse } from '../../../server/payments/response-json.ts';

type Settings = (name: string) => string | undefined;
type RecordEvent = (
  org: string,
  merchant: string,
  eventId: string,
  digest: string,
) => Promise<unknown>;
const uuid =
  /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const limit = 65536;
function reply(status: number) {
  return new Response(null, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(status === 405 ? { Allow: 'POST' } : {}),
    },
  });
}
async function bounded(req: Request) {
  const reader = req.body!.getReader(),
    buf = new Uint8Array(limit);
  let length = 0;
  const timer = setTimeout(() => {
    void reader.cancel().catch(() => {});
  }, 5000);
  const start = Date.now();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (Date.now() - start >= 5000) throw Error();
      if (done) break;
      if (length + value.length > limit) {
        void reader.cancel().catch(() => {});
        return null;
      }
      buf.set(value, length);
      length += value.length;
    }
    return buf.subarray(0, length);
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
}

// The only externally accepted identity is a signature over nonce + dot + raw bytes.
// No browser session, service key, bearer token or payload field selects a merchant.
export async function receive(
  req: Request,
  get: Settings,
  record: RecordEvent,
) {
  if (req.method !== 'POST') return reply(405);
  const url = new URL(req.url);
  if (url.search || !url.pathname.endsWith('/nmi-test-ingress'))
    return reply(400);
  const match = /^t=([A-Za-z0-9_-]{1,128}),s=([a-fA-F0-9]{64})$/.exec(
    req.headers.get('webhook-signature') ?? '',
  );
  if (!match) return reply(401);
  if (!req.body || req.headers.has('content-encoding')) return reply(400);
  if (Number(req.headers.get('content-length')) > limit) return reply(413);
  const secret = get('NMI_TEST_WEBHOOK_SECRET');
  const org = get('NMI_TEST_ORGANIZATION_ID'),
    merchant = get('NMI_TEST_MERCHANT_ID');
  if (
    !secret ||
    secret.trim().length < 16 ||
    !org ||
    !merchant ||
    !uuid.test(org) ||
    !uuid.test(merchant) ||
    get('NMI_TEST_MODE') !== 'sandbox' ||
    get('NMI_TEST_PARTNER_ID') !== '24673' ||
    get('NMI_TEST_PARENT_GATEWAY_ID') !== '1370122'
  )
    return reply(503);
  let eventId: string, digest: string;
  try {
    const raw = await bounded(req);
    if (!raw) return reply(413);
    if (!raw.length) return reply(400);
    const expected = createHmac('sha256', secret)
      .update(match[1] + '.')
      .update(raw)
      .digest();
    const supplied = Uint8Array.from(match[2].match(/../g)!, (pair) =>
      parseInt(pair, 16),
    );
    if (!timingSafeEqual(expected, supplied)) return reply(401);
    const data = decodePaymentResponse(raw);
    if (
      typeof data.event_id !== 'string' ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(data.event_id)
    )
      return reply(400);
    eventId = data.event_id;
    digest = createHash('sha256').update(raw).digest('hex');
  } catch {
    return reply(400);
  }
  try {
    const ack = await record(org, merchant, eventId, digest);
    return reply(ack === 'recorded' || ack === 'duplicate' ? 204 : 503);
  } catch {
    return reply(503);
  }
}
