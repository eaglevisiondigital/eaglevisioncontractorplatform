import { brandingFixture } from './branding-fixture';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it, vi } from 'vitest';
import sender from '../config/staging/contractor-resend.json';
import {
  saveContractorSender,
  prepareContractorInvoice,
  verifyContractorSender,
} from '../server/communications/contractor-resend';
import { prepareTenantNotification } from '../server/communications/preparation';
import { resendRecords } from '../server/communications/resend-records';

// Synthetic team, selector, region and return path. Never query a real service.
const { domain } = sender;
it.each([
  { data: null, error: { code: '42501' } },
  { data: {}, error: null },
])('never retries an unconfirmed four-field save', async (response) => {
  const rpc = vi.fn(async () => response);
  await expect(
    saveContractorSender(crypto.randomUUID(), { rpc }),
  ).rejects.toThrow(/not confirmed/);
  expect(rpc).toHaveBeenCalledOnce();
});
const dmarc = {
  name: '_dmarc.' + domain,
  value: 'v=DMARC1; p=quarantine; aspf=r; adkim=r',
};
function setup() {
  const organizationId = crypto.randomUUID();
  const binding = {
    organizationId,
    configurationId: crypto.randomUUID(),
    version: 1,
    providerAccountId: 'test-account',
    domainId: crypto.randomUUID(),
    primaryColor: '#007a5e',
  };
  const workspace = {
    actor: 'staff',
    internal_test: true,
    email_profile: {
      organization_id: organizationId,
      ...sender,
      status: 'unverified',
      verification_reference: null,
    },
  };
  const data = {
    id: binding.domainId,
    name: domain,
    region: 'eu-west-1',
    status: 'verified',
    capabilities: { sending: 'enabled' },
    records: [
      {
        record: 'DKIM',
        type: 'TXT',
        name: 'fixture._domainkey',
        value: 'p=U1lOVEhFVElD',
        ttl: 'Auto',
        status: 'verified',
      },
      {
        record: 'SPF',
        type: 'TXT',
        name: 'bounce',
        value: 'v=spf1 include:amazonses.com ~all',
        ttl: '600',
        status: 'verified',
      },
      {
        record: 'SPF',
        type: 'MX',
        name: 'bounce.' + domain + '.',
        value: 'feedback-smtp.eu-west-1.amazonses.com',
        priority: 15,
        ttl: '300',
        status: 'verified',
      },
    ],
  };
  const { dns } = resendRecords(domain, data.records, dmarc);
  const deps = {
    credential: {
      organizationId,
      providerAccountId: binding.providerAccountId,
      value: 'test-only',
    },
    transport: vi.fn<typeof fetch>(async () => Response.json(data)),
    resolveTxt: vi.fn(async (name: string) =>
      [dns.spf, dns.dkim, dns.dmarc]
        .filter((r) => r.name === name)
        .map((r) => [r.value]),
    ),
    resolveMx: vi.fn(async () => [
      { exchange: dns.mx.value, priority: dns.mx.priority },
    ]),
  };
  return {
    binding,
    workspace,
    data,
    deps,
    verify: () => verifyContractorSender(workspace, binding, dns, deps),
  };
}

it('uses the approved stored Reply-To through invoice preparation with delivery disabled', async () => {
  const { binding, verify, deps } = setup();
  const { profile, receipt } = await verify();
  const { organizationId } = binding;
  const customerId = crypto.randomUUID();
  const message = await prepareTenantNotification(
    {
      organizationId,
      customerId,
      documentId: crypto.randomUUID(),
      purpose: 'invoice_ready',
      reference: 'TEST',
    },
    receipt,
    {
      branding: brandingFixture(organizationId).client,
      load: async () => ({
        organizationId,
        customerId,
        customerEmail: 'fixture@example.test',
        contactVerified: true,
        consent: true,
        suppressed: false,
        profile,
      }),
    },
  );
  expect(profile).toMatchObject({
    domain: 'saul2paulgutters.com',
    companyName: 'Saul 2 Paul Builders and Gutters',
  });
  expect(message).toMatchObject({
    from: 'billing@saul2paulgutters.com',
    replyTo: 'info@saul2paulgutters.com',
    delivery: 'disabled',
    providerRequest: null,
  });
  expect(deps.transport).toHaveBeenCalledExactlyOnceWith(
    'https://api.resend.com/domains/' + binding.domainId,
    expect.objectContaining({ method: 'GET' }),
  );
});

it.each([
  { reply_to: null },
  { reply_to: 'someone@' + domain },
  { domain: 'other.test' },
  { sender_email: 'wrong@' + domain },
  { sender_name: 'Another company' },
  { organization_id: crypto.randomUUID() },
  { status: 'verified' },
  { verification_reference: 'self' },
])('rejects a mismatched saved field %o before I/O', async (change) => {
  const s = setup();
  Object.assign(s.workspace.email_profile, change);
  await expect(s.verify()).rejects.toThrow(/readback/);
  expect(s.deps.transport).not.toHaveBeenCalled();
});

it.each([
  'pending domain',
  'pending key',
  'rotated key',
  'wrong domain',
  'foreign credential',
  'customer',
])('stops at %s without DNS lookups', async (mode) => {
  const { workspace, data, deps, verify } = setup();
  if (mode === 'pending domain') data.status = 'pending';
  if (mode === 'pending key') data.records[0].status = 'pending';
  if (mode === 'rotated key') data.records[0].value = 'p=Q0hBTkdFRA==';
  if (mode === 'wrong domain') data.name = 'wrong.example.test';
  if (mode === 'foreign credential')
    deps.credential.providerAccountId = 'another-account';
  if (mode === 'customer') workspace.actor = 'customer';
  await expect(verify()).rejects.toThrow();
  expect(deps.resolveTxt).not.toHaveBeenCalled();
  expect(deps.resolveMx).not.toHaveBeenCalled();
});

it('reaches DNS but issues no receipt while the return path is missing', async () => {
  const { deps, verify } = setup();
  deps.resolveMx.mockResolvedValue([]);
  await expect(verify()).rejects.toThrow(
    'Current tenant DNS authentication required',
  );
  expect(deps.resolveTxt).toHaveBeenCalledTimes(3);
  expect(deps.resolveMx).toHaveBeenCalledWith('bounce.' + domain);
});

it('renders a pending export exactly and never emits a partial DNS sheet', () => {
  const { data } = setup();
  data.status = 'pending';
  for (const record of data.records) record.status = 'pending';
  const dir = mkdtempSync(join(tmpdir(), 'resend-export-'));
  const review = join(dir, 'review.json'),
    source = join(dir, 'domain.json');
  function run() {
    writeFileSync(source, JSON.stringify(data));
    return spawnSync(
      process.execPath,
      ['scripts/contractor-resend-dns.mts', review, source],
      { encoding: 'utf8' },
    );
  }
  try {
    writeFileSync(
      review,
      JSON.stringify({ domainId: data.id, dmarc: dmarc.value, ttl: '900' }),
    );
    expect(run()).toMatchObject({
      status: 0,
      stdout: [
        `fixture._domainkey.${domain}\tTXT\tp=U1lOVEhFVElD\tAuto\t`,
        `bounce.${domain}\tTXT\tv=spf1 include:amazonses.com ~all\t600\t`,
        `bounce.${domain}\tMX\tfeedback-smtp.eu-west-1.amazonses.com\t300\t15`,
        `_dmarc.${domain}\tTXT\t${dmarc.value}\t900\t`,
        '',
      ].join('\n'),
    });
    data.id = crypto.randomUUID();
    expect(run()).toMatchObject({ status: 1, stdout: '' });
  } finally {
    rmSync(dir, { recursive: true });
  }
});

it.each(['alias', 'additional selector', 'foreign owner', 'missing SPF'])(
  'holds unsupported DNS export with %s',
  (mode) => {
    const {
      data: { records },
    } = setup();
    if (mode === 'alias') records[0].type = 'CNAME';
    if (mode === 'additional selector')
      records.push({ ...records[0], name: 'also._domainkey' });
    if (mode === 'foreign owner')
      records[0].name = 'selector._domainkey.other.test.';
    if (mode === 'missing SPF') records.splice(1, 1);
    expect(() => resendRecords(domain, records, dmarc)).toThrow();
  },
);

it('renders exact Resend invoice fields with no recipient or send operation', async () => {
  const { workspace, binding, verify, deps } = setup();
  const { profile, receipt } = await verify();
  const input = {
    organizationId: binding.organizationId,
    customerId: crypto.randomUUID(),
    documentId: crypto.randomUUID(),
    purpose: 'invoice_ready' as const,
    reference: 'TEST-26',
  };
  const context = {
    organizationId: input.organizationId,
    customerId: input.customerId,
    customerEmail: 'fixture@example.test',
    contactVerified: true,
    consent: true,
    suppressed: false,
    profile,
  };
  const prepare = () =>
    prepareContractorInvoice(workspace, binding, input, receipt, {
      branding: brandingFixture(input.organizationId).client,
      load: async () => context,
    });
  const invoice = await prepare();
  expect(invoice.headers).toEqual({
    from: 'Saul 2 Paul Builders and Gutters <billing@saul2paulgutters.com>',
    reply_to: 'info@saul2paulgutters.com',
  });
  expect(invoice.delivery).toBe('disabled');
  expect(invoice.providerRequest).toBeNull();
  expect(invoice).not.toHaveProperty('to');
  expect(invoice.subject).toContain('Invoice TEST-26');
  context.profile = { ...profile, replyTo: 'other@example.test' };
  await expect(prepare()).rejects.toThrow('Sender changed');
  expect(deps.transport).toHaveBeenCalledOnce();
});

it('passes the current inline logo through invoice and estimate preparation', async () => {
  const { workspace, binding, verify } = setup();
  const { profile, receipt } = await verify();
  const { organizationId } = binding,
    customerId = crypto.randomUUID();
  const { default: sharp } = await import('sharp');
  const png = await sharp({
    create: { width: 24, height: 18, channels: 3, background: 'blue' },
  })
    .png()
    .toBuffer();
  const branding = brandingFixture(
    organizationId,
    new Blob([new Uint8Array(png)], { type: 'image/png' }),
  );
  const repository = {
    branding: branding.client,
    load: async () => ({
      organizationId,
      customerId,
      customerEmail: 'fixture@example.test',
      contactVerified: true,
      consent: true,
      suppressed: false,
      profile,
    }),
  };
  const input = {
    organizationId,
    customerId,
    documentId: crypto.randomUUID(),
    purpose: 'invoice_ready' as const,
    reference: 'TEST-27',
  };
  const invoice = await prepareContractorInvoice(
    workspace,
    binding,
    input,
    receipt,
    repository,
  );
  const estimate = await prepareTenantNotification(
    { ...input, purpose: 'estimate_ready' },
    receipt,
    repository,
  );
  for (const draft of [invoice, estimate]) {
    expect(draft.attachments).toHaveLength(1);
    expect(draft.html).toContain('cid:' + draft.attachments[0].contentId);
    expect(draft.html.indexOf('<img')).toBeLessThan(draft.html.indexOf('<h1>'));
    expect(draft.providerRequest).toBeNull();
  }
  expect(branding.download).toHaveBeenCalledTimes(2);
});
