import {
  receiptHeaders,
  previewReceiptHeaders,
  type SenderReadback,
} from '../../server/communications/receipt-headers';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';
import senderConfig from '../../config/staging/contractor-resend.json';
import {
  saveContractorSender,
  contractorSenderProfile,
} from '../../server/communications/contractor-resend';
import { createTestDatabase, type TestDatabase } from './engine';

// A file-backed PGlite instance lets the local tests close and reopen the store.
const native =
  process.env.EV_TEST_PG_SOCKET ||
  (process.env.CI === 'true' && process.env.EV_TEST_PG_CI === 'true');
const directory = native
  ? undefined
  : mkdtempSync(join(tmpdir(), 'sender-profile-'));
let db: TestDatabase = directory ? new PGlite(directory) : createTestDatabase();
const tenantId = crypto.randomUUID();
const otherTenantId = crypto.randomUUID();
const ownerId = crypto.randomUUID();
const customerId = crypto.randomUUID();

async function asUser(session: TestDatabase, sub: string) {
  await session.exec('reset role');
  await session.query("select set_config('request.jwt.claims',$1,false)", [
    JSON.stringify({ sub, aal: 'aal2' }),
  ]);
  await session.exec('set role authenticated');
}

function configure(values: Record<string, unknown>, organization = tenantId) {
  return db.query(
    "select public.release_command($1,'configure_email',$2) = 'null'::jsonb as accepted",
    [organization, values],
  );
}

async function readProfile(session = db) {
  const result = await session.query(
    "select public.release_workspace($1)->'email_profile' profile",
    [tenantId],
  );
  return result.rows[0].profile;
}

beforeAll(async () => {
  if (!native)
    expect((await db.query('select current_database() as name')).rows).toEqual([
      { name: 'postgres' },
    ]);
  await db.exec(readFileSync('tests/database/bootstrap.sql', 'utf8'));
  for (const file of readdirSync('supabase/migrations').sort())
    await db.exec(readFileSync(`supabase/migrations/${file}`, 'utf8'));
  await db.query(
    "insert into auth.users(id,email,email_confirmed_at) values($1,'owner@example.test',now()), ($2,'customer@example.test',now())",
    [ownerId, customerId],
  );
  for (const id of [tenantId, otherTenantId]) {
    await db.query(
      "insert into public.organizations(id,name,slug,industry,status) values($1,'Synthetic sender test',$2,'construction','active')",
      [id, `release-${id}`],
    );
  }
  await db.query(
    "insert into public.memberships(organization_id,user_id,role) values($1,$2,'owner')",
    [tenantId, ownerId],
  );
  await db.query(
    "insert into private.release_test_users values($1,$2,'staff',now()+interval '1 day'),($1,$3,'customer',now()+interval '1 day')",
    [tenantId, ownerId, customerId],
  );
  await db.query(
    "update public.company_modules set enabled=true where organization_id=$1 and module='estimates'",
    [tenantId],
  );
  await db.exec(
    "update private.release_environment set mode='internal-development',approval_reference='Synthetic local approval'",
  );
  // Prove the installed command rejects the four-field profile before the proposal.
  await asUser(db, ownerId);
  await expect(configure(senderConfig)).rejects.toThrow(
    'Unexpected estimate fields',
  );
  await db.exec('reset role');
  await db.exec(
    'begin;\n' +
      readFileSync('server/communications/sender-reply-to.test.sql', 'utf8') +
      '\ncommit;',
  );
});

beforeEach(() => asUser(db, ownerId));
afterAll(async () => {
  await db.close();
  if (directory) rmSync(directory, { recursive: true });
});

it('reads the staging sender from a fresh staff session after a legacy same-domain save', async () => {
  const expected = {
    organization_id: tenantId,
    ...senderConfig,
    status: 'unverified',
    verification_reference: null,
  };
  await saveContractorSender(tenantId, {
    async rpc(name, args) {
      expect(name).toBe('release_command');
      const result = await db.query(
        "select public.release_command($1,$2,$3) = 'null'::jsonb as accepted",
        [args.p_org, args.p_action, args.p_input],
      );
      expect(result.rows).toEqual([{ accepted: true }]);
      return { data: null, error: null };
    },
  });
  expect(await readProfile()).toEqual(expected);
  const { sender_name, sender_email, domain } = senderConfig;
  await configure({ sender_name, sender_email, domain });
  async function verifyReadback(session: TestDatabase) {
    await asUser(session, ownerId);
    const { rows } = await session.query<{
      workspace: Parameters<typeof contractorSenderProfile>[0];
    }>('select public.release_workspace($1) as workspace', [tenantId]);
    expect(rows[0].workspace.email_profile).toEqual(expected);
    expect(
      receiptHeaders(
        tenantId,
        rows[0].workspace.email_profile as SenderReadback,
      ),
    ).toEqual({
      from: 'Saul 2 Paul Builders and Gutters <billing@saul2paulgutters.com>',
      reply_to: 'info@saul2paulgutters.com',
    });
    expect(
      contractorSenderProfile(rows[0].workspace, {
        organizationId: tenantId,
        configurationId: crypto.randomUUID(),
        version: 1,
        providerAccountId: 'test-only',
        domainId: crypto.randomUUID(),
        primaryColor: '#007a5e',
      }),
    ).toMatchObject({
      companyName: sender_name,
      fromEmail: sender_email,
      domain,
      replyTo: senderConfig.reply_to,
    });
  }
  if (db.fork) {
    const peer = await db.fork();
    try {
      await verifyReadback(peer);
    } finally {
      await peer.close();
    }
  } else {
    if (!directory) throw Error('Expected a disk-backed test database');
    await db.close();
    db = new PGlite(directory);
    await verifyReadback(db);
  }
});

it('keeps the staging sender private from customer sessions', async () => {
  await configure(senderConfig);
  await asUser(db, customerId);
  await expect(configure(senderConfig)).rejects.toThrow('Denied');
  expect(await readProfile()).toBeNull();
});

it('persists same-tenant Reply-To without inheriting another domain or claiming verification', async () => {
  const sender = {
    sender_name: 'Synthetic Contractor',
    sender_email: 'billing@example.test',
    domain: 'example.test',
  };
  await configure(sender);
  expect(await readProfile()).toMatchObject({ reply_to: null });
  await expect(
    configure({ ...sender, sender_email: 'billing@other.test' }),
  ).rejects.toThrow('Sender must match configured domain');
  await expect(
    configure({ ...sender, reply_to: 'reply@other.test' }),
  ).rejects.toThrow('Reply-To must match configured domain');
  await expect(
    configure({ ...sender, reply_to: 'reply@example.test' }, otherTenantId),
  ).rejects.toThrow('Internal test grant required');
  await expect(
    configure({
      ...sender,
      reply_to: 'reply@example.test',
      status: 'verified',
    }),
  ).rejects.toThrow('Unexpected estimate fields');

  await configure({ ...sender, reply_to: 'Reply@EXAMPLE.test' });
  expect(await readProfile()).toMatchObject({
    ...sender,
    reply_to: 'Reply@example.test',
    status: 'unverified',
    verification_reference: null,
  });
  await configure(sender);
  expect(await readProfile()).toMatchObject({ reply_to: 'Reply@example.test' });
  await configure({ ...sender, reply_to: null });
  expect(await readProfile()).toMatchObject({ reply_to: null });
  await configure({ ...sender, reply_to: 'reply@example.test' });
  await configure({
    ...sender,
    sender_email: 'office@new.test',
    domain: 'new.test',
  });
  expect(await readProfile()).toMatchObject({
    domain: 'new.test',
    reply_to: null,
  });
});

it('keeps the unbound TEST template private and unable to send', async () => {
  await expect(
    db.query('select * from private.contractor_test_receipt_sender'),
  ).rejects.toThrow();
  await db.exec('reset role');
  const { rows } = await db.query<Parameters<typeof previewReceiptHeaders>[0]>(
    'select * from private.contractor_test_receipt_sender',
  );
  expect(rows).toHaveLength(1);
  expect(previewReceiptHeaders(rows[0])).toEqual({
    from: 'Saul 2 Paul Builders and Gutters <billing@saul2paulgutters.com>',
    reply_to: 'info@saul2paulgutters.com',
  });
  await expect(
    db.exec(
      'update private.contractor_test_receipt_sender set send_enabled=true',
    ),
  ).rejects.toThrow();
  await expect(
    db.exec(
      "update private.contractor_test_receipt_sender set reply_to='info@other.test'",
    ),
  ).rejects.toThrow();
  expect(
    (
      await db.query(
        'select count(*)::int as n from private.provider_email_outbox',
      )
    ).rows,
  ).toEqual([{ n: 0 }]);
});
