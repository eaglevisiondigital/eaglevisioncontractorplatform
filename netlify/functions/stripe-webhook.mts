import { Client } from 'pg';
import { boundedBytes, uuid } from '../../server/providers/safety';
import {
  recordStripeTestEvent,
  verifyStripeTestEvent,
} from '../../server/payments/stripe-test-webhook';

declare const Netlify: { env: { get(name: string): string | undefined } };
type Context = {
  site: { name: string; id: string };
  deploy: { context: string; published: boolean };
};

export const config = { path: '/api/webhooks/stripe' };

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

function required(name: string) {
  const value = Netlify.env.get(name);
  if (!value) throw Error('Missing staging configuration');
  return value;
}

function inboxClient() {
  const url = new URL(required('STRIPE_TEST_DATABASE_URL'));
  const project = new URL(required('SUPABASE_URL'));
  if (
    project.protocol !== 'https:' ||
    !/^[a-z0-9]{20}\.supabase\.co$/.test(project.hostname) ||
    url.protocol !== 'postgresql:' ||
    url.hostname !== 'db.' + project.hostname ||
    (url.port && url.port !== '5432') ||
    url.pathname !== '/postgres' ||
    !/^propel_provider_[a-z0-9_]+$/.test(url.username) ||
    !url.password ||
    url.search ||
    url.hash
  )
    throw Error('Dedicated staging workload required');
  return new Client({
    connectionString: url.href,
    ssl: {
      rejectUnauthorized: true,
      ca: required('STRIPE_TEST_DATABASE_CA_PEM'),
    },
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
  });
}

export default async function handler(request: Request, context: Context) {
  if (
    context?.deploy?.context !== 'deploy-preview' ||
    context.deploy.published !== false ||
    context.site?.name !== 'eaglevision-contractor-staging' ||
    !context.site.id ||
    context.site.id !== Netlify.env.get('STRIPE_TEST_SITE_ID')
  )
    return reply(403);
  if (request.method !== 'POST') return reply(405);
  const signature = request.headers.get('stripe-signature');
  if (!signature || !request.body) return reply(400);

  const secret = Netlify.env.get('STRIPE_WEBHOOK_SECRET');
  if (!secret || !/^whsec_[A-Za-z0-9]{16,}$/.test(secret)) return reply(503);
  let event;
  try {
    const raw = await boundedBytes(new Response(request.body), 65536);
    event = verifyStripeTestEvent(raw, signature, secret);
  } catch {
    // Do not expose or log payloads, signatures or parser errors.
    return reply(400);
  }

  try {
    const organization = required('STRIPE_TEST_ORGANIZATION_ID');
    const merchant = required('STRIPE_TEST_MERCHANT_ID');
    if (!uuid.test(organization) || !uuid.test(merchant)) return reply(503);
    const client = inboxClient();
    try {
      await client.connect();
      await recordStripeTestEvent(client, organization, merchant, event);
    } finally {
      await client.end();
    }
    return reply(204);
  } catch {
    // A lost acknowledgment can mean the insert committed. No local retry.
    return reply(503);
  }
}
