import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { it, expect, vi } from 'vitest';
import { probe } from '../server/payments/nmi-probe';
import { voidSale } from '../server/payments/nmi-void';
import handler from '../netlify/functions/nmi-void.mts';
it('allows one concurrent mutation and denies a settled sale', async () => {
  expect(await probe()).toMatchObject({
    parallel: ['blocked', 'voided'],
    recorded: 'voided',
    settled: 'ineligible',
    posts: 1,
    comparison: 'ACTION_MATCH',
  });
});
it('denies production, missing auth and user-selected input', async () => {
  vi.stubGlobal('Netlify', { env: { get: () => undefined } });
  try {
    const ctx = {
      site: {
        id: '757117d4-e660-40f2-8076-ddd207237006',
        name: 'eaglevision-contractor-staging',
      },
      deploy: { context: 'deploy-preview', published: false },
    };
    const req = new Request('https://example.invalid', { method: 'POST' });
    expect((await handler(req, ctx)).status).toBe(401);
    expect((await handler(new Request(req, { body: '{}' }), ctx)).status).toBe(
      400,
    );
    ctx.deploy.published = true;
    expect((await handler(req, ctx)).status).toBe(403);
  } finally {
    vi.unstubAllGlobals();
  }
});
it('keeps an uncertain POST reserved and never retries', async () => {
  const scope = {
    organizationId: randomUUID(),
    merchantConfigId: randomUUID(),
    mode: 'sandbox' as const,
    provider: 'nmi' as const,
  };
  const target = {
    captureKey: randomUUID(),
    transactionId: 'fixture',
    invoiceId: randomUUID(),
    amountMinor: 100,
  };
  let posts = 0;
  const transport: typeof fetch = async (_, opts) => {
    if (opts?.method === 'POST') {
      posts++;
      throw Error();
    }
    return Response.json({
      object: 'transaction',
      id: 'fixture',
      processor_id: 'test',
      amount: '1.00',
      currency: 'USD',
      status: 'pending',
      response: '1',
      order_details: { order_id: target.captureKey },
      actions: [
        { id: 'a', type: 'sale', success: true, response: '1', amount: '1.00' },
      ],
    });
  };
  const journal = {
    claim: vi.fn().mockResolvedValueOnce(true).mockResolvedValue(false),
    finish: vi.fn(),
  };
  const run = () =>
    voidSale(
      {
        ...scope,
        approvalReference: 'fixture-only',
        approvedUntil: new Date(Date.now() + 60000).toISOString(),
      },
      { ...scope, processorId: 'test', apiKey: randomUUID() },
      target,
      journal,
      transport,
    );
  expect(await run()).toBe('unknown');
  expect(await run()).toBe('blocked');
  expect(posts).toBe(1);
  expect(journal.finish).toHaveBeenCalledWith('unknown', null);
});
it('checks SQL reservation, settlement, scope, refund and terminal state in disposable void_fixture', async () => {
  const db = new PGlite('memory://void_fixture');
  try {
    expect((await db.query('select current_database() as name')).rows).toEqual([
      { name: 'postgres' },
    ]);
    await db.exec(`create schema private;
 create role anon;create role authenticated;create role service_role;
 create function private.require_provider_workload(uuid,uuid,text) returns uuid language sql as 'select $1';
 create table private.merchant_configurations(organization_id uuid,id uuid,provider text,environment text,status text);
 create table private.sandbox_gateway_attempts(organization_id uuid,merchant_id uuid,idempotency_key uuid,invoice_id uuid,kind text,status text,amount_minor bigint,result jsonb,capture_key uuid,primary key(organization_id,idempotency_key));
 create table private.sandbox_gateway_settlements(organization_id uuid,capture_key uuid);`);
    await db.exec(readFileSync('server/payments/nmi-void.sql', 'utf8'));
    const org = randomUUID(),
      merchant = randomUUID(),
      invoice = randomUUID();
    await db.query(
      "insert into private.merchant_configurations values($1,$2,'nmi','sandbox','approved')",
      [org, merchant],
    );
    for (const variant of ['clean', 'settled', 'refund', 'unknown']) {
      const cap = randomUUID();
      await db.query(
        "insert into private.sandbox_gateway_attempts values($1,$2,$3,$4,'capture','succeeded',100,$5,null)",
        [
          org,
          merchant,
          cap,
          invoice,
          JSON.stringify({
            provider: 'nmi',
            mode: 'sandbox',
            transactionId: variant,
          }),
        ],
      );
      if (variant === 'settled')
        await db.query(
          'insert into private.sandbox_gateway_settlements values($1,$2)',
          [org, cap],
        );
      if (variant === 'refund')
        await db.query(
          "insert into private.sandbox_gateway_attempts values($1,$2,$3,$4,'refund','pending',100,null,$5)",
          [org, merchant, randomUUID(), invoice, cap],
        );
      const call = async (op: string, aid: string | null = null, amt = 100) =>
        (
          await db.query(
            'select private.nmi_test_void_control($1,$2,$3,$4,$5,$6,$7,$8) ok',
            [org, merchant, cap, invoice, variant, amt, op, aid],
          )
        ).rows[0];
      expect(await call('claim', null, 99)).toEqual({ ok: false });
      expect(await call('claim')).toEqual({
        ok: ['clean', 'unknown'].includes(variant),
      });
      expect(await call('claim')).toEqual({ ok: false });
      if (variant === 'clean')
        expect(await call('voided', 'action')).toEqual({ ok: true });
      if (variant === 'unknown')
        expect(await call('unknown')).toEqual({ ok: true });
      expect(await call('voided', 'again')).toEqual({ ok: false });
    }
  } finally {
    await db.close();
  }
});
