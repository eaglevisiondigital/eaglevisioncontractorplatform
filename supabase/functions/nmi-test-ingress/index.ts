import { selfCheck } from './self-check.ts';
import { Client } from 'npm:pg@8.23.1';
import { receive } from './handler.ts';
const get = (name: string) => Deno.env.get(name);
async function record(
  org: string,
  merchant: string,
  eventId: string,
  digest: string,
) {
  const ref = get('NMI_TEST_PROJECT_REF');
  if (
    !ref ||
    !/^[a-z]{20}$/.test(ref) ||
    get('SUPABASE_URL') !== 'https://' + ref + '.supabase.co'
  )
    throw Error();
  const url = new URL(get('NMI_TEST_DATABASE_URL') ?? '');
  const ca = get('NMI_TEST_DATABASE_CA_PEM');
  if (
    !ca ||
    url.protocol !== 'postgresql:' ||
    url.hostname !== 'db.' + ref + '.supabase.co' ||
    (url.port && url.port !== '5432') ||
    url.pathname !== '/postgres' ||
    url.search ||
    url.hash ||
    !url.password ||
    !/^propel_provider_[a-z0-9_]+$/.test(url.username)
  )
    throw Error();
  const client = new Client({
    connectionString: url.href,
    ssl: { ca, rejectUnauthorized: true },
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
    query_timeout: 6000,
  });
  client.on('error', () => {
    /* never log connection details */
  });
  try {
    await client.connect();
    const r = await client.query(
      "select private.sandbox_gateway_control($1::uuid,$2::uuid,'webhook',$3::jsonb) as receipt",
      [org, merchant, JSON.stringify({ provider: 'nmi', eventId, digest })],
    );
    return r.rows.length === 1 ? r.rows[0].receipt?.status : null;
  } finally {
    await client.end();
  }
}
await selfCheck();
Deno.serve(async (req) => {
  const reply = await receive(req, get, record);
  reply.headers.set('X-NMI-Test-Receiver', 'v2');
  return reply;
});
