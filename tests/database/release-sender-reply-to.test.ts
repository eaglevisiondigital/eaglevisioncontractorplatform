import { readFileSync, readdirSync } from 'node:fs';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { createTestDatabase } from './engine';

const db = createTestDatabase();
const tenantId = crypto.randomUUID();
const otherTenantId = crypto.randomUUID();
const ownerId = crypto.randomUUID();

beforeAll(async () => {
  await db.exec(readFileSync('tests/database/bootstrap.sql', 'utf8'));
  for (const file of readdirSync('supabase/migrations').sort())
    await db.exec(readFileSync(`supabase/migrations/${file}`, 'utf8'));
  await db.exec(
    readFileSync('server/communications/sender-reply-to.proposed.sql', 'utf8'),
  );
  await db.query(
    'insert into auth.users(id,email,email_confirmed_at) values($1,$2,now())',
    [ownerId, 'owner@example.test'],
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
    "insert into private.release_test_users values($1,$2,'staff',now()+interval '1 day')",
    [tenantId, ownerId],
  );
  await db.query(
    "update public.company_modules set enabled=true where organization_id=$1 and module='estimates'",
    [tenantId],
  );
  await db.exec(
    "update private.release_environment set mode='internal-development',approval_reference='Synthetic local approval'",
  );
  await db.query("select set_config('request.jwt.claims',$1,false)", [
    JSON.stringify({ sub: ownerId, aal: 'aal2' }),
  ]);
  await db.exec('set role authenticated');
});

afterAll(() => db.close());

it('persists same-tenant Reply-To without inheriting another domain or claiming verification', async () => {
  const sender = {
    sender_name: 'Synthetic Contractor',
    sender_email: 'billing@example.test',
    domain: 'example.test',
  };
  const configure = (
    values: Record<string, unknown>,
    organization = tenantId,
  ) =>
    db.query("select public.release_command($1,'configure_email',$2)", [
      organization,
      values,
    ]);
  const readProfile = async () =>
    (
      await db.query<{ profile: Record<string, unknown> }>(
        "select public.release_workspace($1)->'email_profile' profile",
        [tenantId],
      )
    ).rows[0].profile;

  await configure(sender);
  expect(await readProfile()).toMatchObject({ reply_to: null });
  await expect(
    configure({ ...sender, reply_to: 'reply@other.test' }),
  ).rejects.toThrow('Reply-To must match configured domain');
  await expect(
    configure({ ...sender, reply_to: 'reply@example.test' }, otherTenantId),
  ).rejects.toThrow();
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
