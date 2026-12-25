import { createHmac, randomUUID } from 'node:crypto';
import { receive } from './handler.ts';

// Once per isolate. No external input, gateway, environment or database.
// The generated key is never installed in the public request handler.
export async function selfCheck() {
  const env: Record<string, string> = {
    NMI_TEST_MODE: 'sandbox',
    NMI_TEST_PARTNER_ID: '24673',
    NMI_TEST_PARENT_GATEWAY_ID: '1370122',
    NMI_TEST_WEBHOOK_SECRET: randomUUID(),
    NMI_TEST_ORGANIZATION_ID: randomUUID(),
    NMI_TEST_MERCHANT_ID: randomUUID(),
  };
  const body = '{"event_id":"synthetic_only"}';
  const signature = createHmac('sha256', env.NMI_TEST_WEBHOOK_SECRET)
    .update('test.' + body)
    .digest('hex');
  let first = '',
    writes = 0;
  async function check(data: string) {
    const req = new Request('https://example.invalid/nmi-test-ingress', {
      method: 'POST',
      headers: { 'Webhook-Signature': 't=test,s=' + signature },
      body: data,
    });
    const r = await receive(
      req,
      (n) => env[n],
      async (org, merchant, event, digest) => {
        if (
          org !== env.NMI_TEST_ORGANIZATION_ID ||
          merchant !== env.NMI_TEST_MERCHANT_ID ||
          event !== 'synthetic_only'
        )
          throw Error();
        writes++;
        if (first === digest) return 'duplicate';
        if (first) throw Error();
        first = digest;
        return 'recorded';
      },
    );
    return r.status;
  }
  if (
    (await check(body)) !== 204 ||
    (await check(body)) !== 204 ||
    (await check(body + ' ')) !== 401 ||
    writes !== 2
  )
    throw Error('Ingress self-check failed');
}
