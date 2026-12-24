import { required, inboxClient } from '../../server/payments/nmi-preview';
import {
  boundedBytes,
  referencePattern,
  uuid,
} from '../../server/providers/safety';
import { nmiPaymentWebhook } from '../../server/providers/webhooks';
import { ProviderControl } from '../../server/providers/control';
import { decodePaymentResponse } from '../../server/payments/response-json';

declare const Netlify: { env: { get(name: string): string | undefined } };
type Context = {
  site: { name: string; id: string };
  deploy: { context: string; published: boolean };
};

export const config = { path: '/api/webhooks/nmi' };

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

export default async function handler(request: Request, context: Context) {
  if (
    context?.deploy?.context !== 'deploy-preview' ||
    context.deploy.published !== false ||
    context.site?.name !== 'eaglevision-contractor-staging' ||
    !context.site.id ||
    context.site.id !== Netlify.env.get('NMI_TEST_SITE_ID')
  )
    return reply(403);
  if (request.method !== 'POST') return reply(405);
  const signature = request.headers.get('webhook-signature');
  if (!signature || !request.body) return reply(400);

  // Configure only after partner-side TEST verification. Never share a live secret.
  const secret = Netlify.env.get('NMI_TEST_WEBHOOK_SECRET');
  if (
    !secret ||
    secret.trim().length < 16 ||
    Netlify.env.get('NMI_TEST_PARTNER_ID') !== '24673' ||
    Netlify.env.get('NMI_TEST_PARENT_GATEWAY_ID') !== '1370122' ||
    Netlify.env.get('NMI_TEST_MODE') !== 'sandbox'
  )
    return reply(503);

  let digest: string, eventId: string;
  try {
    const raw = await boundedBytes(new Response(request.body), 65536);
    digest = nmiPaymentWebhook(raw, signature, secret).bodyDigest;
    const event = decodePaymentResponse(raw);
    if (
      typeof event.event_id !== 'string' ||
      !referencePattern.test(event.event_id)
    )
      return reply(400);
    eventId = event.event_id;
  } catch {
    return reply(400);
  }

  try {
    const organizationId = required('NMI_TEST_ORGANIZATION_ID');
    const scopeId = required('NMI_TEST_MERCHANT_ID');
    if (!uuid.test(organizationId) || !uuid.test(scopeId)) return reply(503);
    const client = await inboxClient();
    try {
      await client.connect();
      const control = new ProviderControl(client, {
        organizationId,
        scopeId,
        service: 'payment',
      });
      const receipt = await control.command('webhook', {
        provider: 'nmi',
        eventId,
        digest,
      });
      if (receipt.status !== 'recorded' && receipt.status !== 'duplicate')
        return reply(503);
    } finally {
      await client.end();
    }
    return reply(204);
  } catch {
    // A lost acknowledgment may follow a committed insert. Never post a payment.
    return reply(503);
  }
}
