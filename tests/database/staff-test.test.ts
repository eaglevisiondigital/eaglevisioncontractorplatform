import { PGlite } from '@electric-sql/pglite';
import { randomUUID } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { afterAll, afterEach, beforeAll, beforeEach, expect, it } from 'vitest';

// Only disposable, in-memory PostgreSQL. These synthetic claims exercise SQL
// authorization and never stand in for a hosted sign-in or MFA ceremony.
const db = new PGlite();
const org = randomUUID();
const actor = randomUUID();
const session = randomUUID();
const customer = randomUUID();
const email = 'saul-staff-613@example.invalid';
const company = 'Saul 2 Paul Builders and Gutters';
const project = 'abcdefghijklmnopqrst';
const estimate = {
  action: 'estimate',
  description: 'Gutter install',
  quantity: 3,
  unit_minor: 128,
};
const direct = { action: 'direct', total_minor: 567 };
const initial = {
  company,
  checkout_enabled: false,
  gate: 'disabled',
  estimate: null,
  converted: null,
  direct: null,
};
type Document = { id: string; number: string; total_minor: number };
type View = {
  estimate: (Document & { version_id: string }) | null;
  converted: Document | null;
  direct: Document | null;
};

const provision = (uid = actor, tenant = org) =>
  db.query(readFileSync('server/payments/staging/staff-access.sql', 'utf8'), [
    tenant,
    uid,
    project,
  ]);
const install = (path: string) => db.exec(readFileSync(path, 'utf8'));
const staging = (name: string) =>
  install(`server/payments/staging/${name}.sql`);
beforeAll(async () => {
  await install('tests/database/bootstrap.sql');
  for (const file of readdirSync('supabase/migrations').sort())
    await install(`supabase/migrations/${file}`);
  await staging('designations');
  await db.query(
    `insert into public.organizations(id,name,slug,industry,status,business_info)
     values($1,$2,'saul-2-paul-test','construction','onboarding','{"environment":"TEST"}')`,
    [org, company],
  );
  // Existing release constraints keep commercial invoices and payments off.
  // This workflow writes only to the private, nonposting TEST invoice table.
  expect(
    (
      await db.query(
        "select module,enabled from public.company_modules where organization_id=$1 and module in ('estimates','invoices','payments') order by module",
        [org],
      )
    ).rows,
  ).toEqual([
    { module: 'estimates', enabled: true },
    { module: 'invoices', enabled: false },
    { module: 'payments', enabled: false },
  ]);
  await db.query(
    `insert into private.contractor_test_designations(organization_id,owner_name,owner_email,admin_name)
     values($1,'TEST Owner','owner@example.invalid','TEST Admin')`,
    [org],
  );
  // Reuse the local schema's pending placeholder. No provider is connected.
  const pending = readFileSync(
    'server/payments/staging/checkout.sql',
    'utf8',
  ).match(/m\.merchant_reference='([^']+-test-pending)'/)?.[1];
  if (!pending) throw Error('Missing sandbox fixture');
  await db.query(
    `insert into private.merchant_configurations(organization_id,provider,environment,merchant_reference)
     values($1,'nmi','sandbox',$2)`,
    [org, pending],
  );
  await staging('checkout');
  await staging('invoices');
  await db.query(
    "insert into public.customers(id,organization_id,display_name) values($1,$2,'Internal TEST no contact')",
    [customer, org],
  );
  await db.query(
    'insert into auth.users(id,email,email_confirmed_at) values($1,$2,now())',
    [actor, email],
  );
  await db.query(
    "insert into auth.sessions(id,user_id,not_after) values($1,$2,now()+interval '1 hour')",
    [session, actor],
  );
  await staging('staff');
  expect((await provision(actor, randomUUID())).rows).toEqual([]);
  expect((await provision(randomUUID())).rows).toEqual([]);
  expect((await provision()).rows).toHaveLength(1);
});
beforeEach(async () => {
  await db.exec('begin');
});
afterEach(async () => {
  await db.exec('rollback');
});
afterAll(() => db.close());

async function signIn(overrides: Record<string, unknown> = {}) {
  const now = Math.floor(Date.now() / 1000);
  await db.query("select set_config('request.jwt.claims',$1,true)", [
    JSON.stringify({
      sub: actor,
      session_id: session,
      email,
      is_anonymous: false,
      role: 'authenticated',
      aud: 'authenticated',
      aal: 'aal2',
      iss: `https://${project}.supabase.co/auth/v1`,
      iat: now,
      exp: now + 3600,
      ...overrides,
    }),
  ]);
  await db.exec('set local role authenticated');
}

// Roll back failed requests independently to test the next read in the same session.
async function call(command: unknown = { action: 'read' }) {
  await db.exec('savepoint request');
  try {
    const result = await db.query<{ view: View }>(
      'select public.contractor_test_staff($1::jsonb) as view',
      [JSON.stringify(command)],
    );
    return result.rows[0].view;
  } catch (error) {
    await db.exec('rollback to request');
    throw error;
  } finally {
    await db.exec('release savepoint request');
  }
}

it('persists an issued estimate, its exact conversion and an independent TEST invoice with checkout off', async () => {
  await signIn();
  expect(await call()).toEqual(initial);
  const issued = await call(estimate);
  expect(issued).toEqual({
    ...initial,
    estimate: {
      id: expect.any(String),
      version_id: expect.any(String),
      number: expect.any(String),
      description: estimate.description,
      quantity: 3,
      unit_minor: 128,
      total_minor: 384,
    },
  });
  const source = issued.estimate!;
  const convert = {
    action: 'convert',
    estimate_id: source.id,
    version_id: source.version_id,
  };
  await expect(call(estimate)).rejects.toThrow();
  await expect(
    call({ ...convert, estimate_id: randomUUID() }),
  ).rejects.toThrow();
  await expect(
    call({ ...convert, version_id: randomUUID() }),
  ).rejects.toThrow();
  expect(await call()).toEqual(issued);
  const converted = await call(convert);
  expect(converted).toEqual({
    ...issued,
    converted: {
      id: expect.any(String),
      number: expect.stringMatching(/^TEST-/),
      estimate_id: source.id,
      version_id: source.version_id,
      total_minor: 384,
    },
  });
  await expect(call(convert)).rejects.toThrow();
  const complete = await call(direct);
  expect(complete).toEqual({
    ...converted,
    direct: {
      id: expect.any(String),
      number: expect.stringMatching(/^TEST-/),
      estimate_id: null,
      version_id: null,
      total_minor: 567,
    },
  });
  await expect(call(direct)).rejects.toThrow();
  expect(await call()).toEqual(complete);
  await db.exec('reset role');
  expect(
    (
      await db.query(
        `select e.id,e.current_version_id,v.status,v.created_by,v.issued_by,e.total_minor
     from public.estimates e join public.estimate_versions v on v.id=e.current_version_id
     where e.organization_id=$1 and e.customer_id=$2 and e.status='issued'`,
        [org, customer],
      )
    ).rows,
  ).toEqual([
    {
      id: source.id,
      current_version_id: source.version_id,
      status: 'issued',
      created_by: actor,
      issued_by: actor,
      total_minor: 384,
    },
  ]);
  expect(
    (
      await db.query(
        `select id,invoice_number as number,estimate_id,version_id,total_minor
     from private.contractor_test_invoices where organization_id=$1 and customer_id=$2 order by total_minor`,
        [org, customer],
      )
    ).rows,
  ).toEqual([complete.converted, complete.direct]);
  expect(
    (
      await db.query(
        `select checkout_enabled,gate,
      (select count(*) from public.release_invoices) as commercial,
      (select count(*) from public.release_messages) as messages,
      (select count(*) from private.provider_email_outbox) as outbox,
      (select count(*) from public.release_payment_events) as payments,
      (select count(*) from private.sandbox_gateway_attempts) as attempts
     from private.contractor_checkout_state`,
      )
    ).rows,
  ).toEqual([
    {
      checkout_enabled: false,
      gate: 'disabled',
      commercial: 0,
      messages: 0,
      outbox: 0,
      payments: 0,
      attempts: 0,
    },
  ]);
});

it('does not expose the private scope or invoice machinery to staff', async () => {
  await signIn();
  expect(
    (
      await db.query(
        `select has_table_privilege('private.contractor_test_staff_scope','select,insert,update,delete') as scope,
            has_table_privilege('private.contractor_test_invoices','select,insert,update,delete') as invoices,
            has_function_privilege('private.issue_contractor_test_invoice(uuid,uuid,text,uuid,bigint)','execute') as issue,
            has_function_privilege('private.set_test_checkout(uuid,boolean)','execute') as checkout`,
      )
    ).rows,
  ).toEqual([{ scope: false, invoices: false, issue: false, checkout: false }]);
  expect(
    (await db.query('select organization_id from public.memberships')).rows,
  ).toEqual([]);
});

it('does not accept anonymous calls or expose staff scope to anonymous users', async () => {
  await db.exec('set local role anon');
  await expect(call()).rejects.toMatchObject({ code: '42501' });
});

it('does not regrant, replace or extend a staff membership', async () => {
  expect((await provision()).rows).toEqual([]);
});

it('opens the independent direct path without any estimate', async () => {
  await signIn();
  const created = await call(direct);
  expect(created).toEqual({
    ...initial,
    direct: {
      id: expect.any(String),
      number: expect.stringMatching(/^TEST-/),
      estimate_id: null,
      version_id: null,
      total_minor: 567,
    },
  });
  expect(await call()).toEqual(created);
});

it('rejects unexpected actions, target overrides, invalid amounts and malformed items without changing the view', async () => {
  await signIn();
  for (const command of [
    null,
    {},
    { action: 'send' },
    { action: 'read', organization_id: randomUUID() },
    { ...estimate, customer_id: randomUUID() },
    { ...estimate, description: '!' },
    { ...estimate, description: 'a'.repeat(101) },
    { ...estimate, quantity: 0 },
    { ...estimate, quantity: 101, unit_minor: 1 },
    { ...estimate, quantity: 1.5 },
    { ...estimate, unit_minor: 0 },
    { ...estimate, unit_minor: 3334 },
    { ...direct, total_minor: 0 },
    { ...direct, total_minor: 10001 },
    { ...direct, total_minor: 1.5 },
    { ...direct, estimate_id: randomUUID() },
  ])
    await expect(call(command), JSON.stringify(command)).rejects.toThrow();
  expect(await call()).toEqual(initial);
});

it.each([
  { aal: 'aal1' },
  { sub: randomUUID() },
  { session_id: randomUUID() },
  { iss: 'https://other.example.invalid/auth/v1' },
  { exp: 1 },
])('refuses an unverified caller %j', async (claims) => {
  await signIn(claims);
  await expect(call()).rejects.toThrow();
  await expect(call(direct)).rejects.toThrow();
});

it.each([
  'update public.memberships set active=false',
  "update public.memberships set staff_type='field_staff'",
  'update auth.users set email_confirmed_at=null',
  'update auth.users set is_anonymous=true',
  'delete from auth.sessions',
  "update private.contractor_test_staff_scope set expires_at=now()-interval '1 minute'",
  "update public.organizations set status='active'",
  "update public.organizations set business_info='{}'",
  'update private.contractor_test_checkout set checkout_enabled=true',
  "update public.customers set email='no-contact@example.invalid'",
])('rechecks access on every call after %s', async (change) => {
  await signIn();
  expect(await call()).toEqual(initial);
  await db.exec('reset role');
  await db.exec(change);
  await db.exec('set local role authenticated');
  await expect(call()).rejects.toThrow();
  await expect(call(estimate)).rejects.toThrow();
});

it('refuses a future-dated scope', async () => {
  await expect(
    db.exec(
      "update private.contractor_test_staff_scope set created_at=now()+interval '1 day',expires_at=now()+interval '1 day 30 minutes'",
    ),
  ).rejects.toThrow();
});
it('refuses an authorization longer than one hour', async () => {
  await expect(
    db.exec(
      "update private.contractor_test_staff_scope set expires_at=now()+interval '2 hours'",
    ),
  ).rejects.toThrow();
});
it('reports a conflicting stored invoice as unavailable instead of an empty slot', async () => {
  await db.exec(`insert into private.contractor_test_invoices(organization_id,customer_id,invoice_number,total_minor)
    select organization_id,customer_id,'TEST-CONVERT-' || upper(replace(run_id::text,'-','')),100
    from private.contractor_test_staff_scope`);
  await signIn();
  await expect(call()).rejects.toThrow('Unverified TEST invoice');
});
