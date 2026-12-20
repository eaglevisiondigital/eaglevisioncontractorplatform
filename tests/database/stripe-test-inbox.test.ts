import { readFileSync, readdirSync } from 'node:fs';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { recordStripeTestEvent } from '../../server/payments/stripe-test-webhook';
import { createTestDatabase } from './engine';

// Disposable fixtures only. Exercise the installed thirteen-migration boundary.
const db = createTestDatabase();
const role = 'stripe_fixture_' + crypto.randomUUID().replaceAll('-', '');
const event = { eventId: 'evt_fictional123', digest: 'a'.repeat(64) };
let owner: string;

beforeAll(async () => {
  owner = String((await db.query('select session_user u')).rows[0].u);
  expect(owner).toMatch(/^[a-z_]+$/);
  await db.exec(readFileSync('tests/database/bootstrap.sql', 'utf8'));
  for (const file of readdirSync('supabase/migrations').sort().slice(0, 13))
    await db.exec(readFileSync('supabase/migrations/' + file, 'utf8'));
  await db.exec(`create role ${role} login nosuperuser nobypassrls;
    grant usage on schema private to ${role};
    grant execute on function private.sandbox_gateway_control(uuid,uuid,text,jsonb) to ${role}`);
});
afterAll(async () => {
  await db.exec(`drop owned by ${role}; drop role ${role}`);
  await db.close();
});

async function fixture(
  provider = 'stripe',
  status = 'approved',
  lease = 'active',
) {
  const org = crypto.randomUUID(),
    merchant = crypto.randomUUID();
  await db.query(
    "insert into public.organizations(id,name,slug,industry) values($1,'Fictional inbox',$2,'construction')",
    [org, 'fixture-' + org],
  );
  await db.query(
    `insert into private.merchant_configurations
       (id,organization_id,provider,merchant_reference,environment,status)
     values($1,$2,$3,'fictional','sandbox',$4)`,
    [merchant, org, provider, status],
  );
  await db.query(
    `insert into private.provider_workloads
       (organization_id,db_role,service,scope_id,created_at,expires_at,revoked_at,approval_sha256)
     values($1,$2,'payment',$3,now()-interval '2 minutes',
       case when $4='expired' then now()-interval '1 minute' else now()+interval '10 minutes' end,
       case when $4='revoked' then now() end,$5)`,
    [org, role, merchant, lease, 'b'.repeat(64)],
  );
  return {
    async record(input = event, tenant = org) {
      await db.exec(`set session authorization ${role}`);
      try {
        return await recordStripeTestEvent(db, tenant, merchant, input);
      } finally {
        await db.exec(`set session authorization ${owner}; reset role`);
      }
    },
    async inbox() {
      return (
        await db.query(
          'select event_id, body_digest from private.sandbox_gateway_inbox where organization_id=$1',
          [org],
        )
      ).rows;
    },
  };
}

it('records only one event, rejects a conflicting replay and creates no payment attempt', async () => {
  const test = await fixture();
  await expect(test.record()).resolves.toBe('recorded');
  await expect(test.record()).resolves.toBe('duplicate');
  await expect(
    test.record({ ...event, digest: 'c'.repeat(64) }),
  ).rejects.toThrow(/Conflicting webhook replay/);
  expect(await test.inbox()).toEqual([
    { event_id: event.eventId, body_digest: event.digest },
  ]);
  expect(
    (await db.query('select 1 from private.sandbox_gateway_attempts')).rows,
  ).toEqual([]);
});

it('rejects the same merchant under another tenant', async () => {
  const test = await fixture();
  await expect(test.record(event, crypto.randomUUID())).rejects.toThrow(
    /workload denied/,
  );
  expect(await test.inbox()).toEqual([]);
});

it.each([
  ['nmi', 'approved', 'active', /Provider merchant binding conflict/],
  ['stripe', 'pending_review', 'active', /Current sandbox approval required/],
  ['stripe', 'approved', 'revoked', /workload denied/],
  ['stripe', 'approved', 'expired', /workload denied/],
] as const)(
  'rejects provider %s, status %s, lease %s',
  async (provider, status, lease, error) => {
    const test = await fixture(provider, status, lease);
    await expect(test.record()).rejects.toThrow(error);
    expect(await test.inbox()).toEqual([]);
  },
);
