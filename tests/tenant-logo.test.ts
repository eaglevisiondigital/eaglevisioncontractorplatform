import sharp from 'sharp';
import { expect, it } from 'vitest';
import { brandingFixture } from './branding-fixture';
import { testInvoiceEmail } from '../server/communications/test-invoice-email';
import { tenantEmailLogo } from '../server/communications/tenant-logo';
import sender from '../config/staging/contractor-resend.json';
const org = crypto.randomUUID();
const profile = {
  ...sender,
  organization_id: org,
  status: 'unverified',
  verification_reference: null,
};
const direct = {
  organization_id: org,
  invoice_number: 'TEST-DIRECT-20261226-01',
  total_minor: 567,
  currency: 'USD',
  issued_at: '2026-12-26T14:13:50Z',
  estimate_id: null,
  estimate_number: null,
};
async function fixture(
  format: 'png' | 'jpeg' | 'webp' = 'png',
  color = 'blue',
) {
  const img = await sharp({
    create: { width: 800, height: 400, channels: 3, background: color },
  })
    .toFormat(format)
    .toBuffer();
  return brandingFixture(
    org,
    new Blob([new Uint8Array(img)], { type: 'image/' + format }),
  );
}
it.each(['png', 'jpeg', 'webp'] as const)(
  'embeds a bounded %s logo without a public URL',
  async (format) => {
    const { client, doc, download } = await fixture(format);
    const draft = await testInvoiceEmail(client, org, profile, direct);
    expect(download).toHaveBeenCalledWith(doc.object_name);
    expect(draft.attachments).toHaveLength(1);
    const [img] = draft.attachments;
    expect(draft.html).toContain('src="cid:' + img.contentId + '"');
    expect(draft.html.indexOf('<img')).toBeLessThan(
      draft.html.indexOf(sender.sender_name),
    );
    expect(draft.html).not.toMatch(/https?:|href=|company-documents/);
    expect(draft.text).toContain('Invoice total: $5.67 USD');
    expect(draft.text).toContain('No payment is due.');
    expect(draft.headers.reply_to).toBe(sender.reply_to);
    expect(
      await sharp(Buffer.from(img.content, 'base64')).metadata(),
    ).toMatchObject({ format: 'png', width: 304, height: 152 });
  },
);
it('picks up a changed logo, preserves conversion text and omits cleared branding', async () => {
  const a = await fixture(),
    b = await fixture('png', 'red');
  const converted = {
    ...direct,
    invoice_number: 'TEST-CONVERT-20261226-01',
    total_minor: 1234,
    estimate_id: crypto.randomUUID(),
    estimate_number: 'TEST-EST-20261226-01',
  };
  const render = (client: typeof a.client) =>
    testInvoiceEmail(client, org, profile, converted);
  const first = await render(a.client),
    second = await render(b.client);
  expect(second.attachments[0].contentId).not.toEqual(
    first.attachments[0].contentId,
  );
  expect(second.text).toContain('Converted from estimate TEST-EST-20261226-01');
  expect(second.html).toContain('$12.34 USD');
  b.company.logo_document_id = null;
  const cleared = await render(b.client);
  expect(cleared.html).not.toContain('<img');
  expect(cleared.attachments).toEqual([]);
  expect(cleared.text).toBe(first.text);
});
it.each([
  { scan_status: 'quarantined' },
  { organization_id: crypto.randomUUID() },
  { id: crypto.randomUUID() },
  { object_name: 'other/file' },
  { content_type: 'image/svg+xml' },
  { byte_size: 10485761 },
])('blocks unsafe document %j before download', async (change) => {
  const f = await fixture();
  Object.assign(f.doc, change);
  await expect(tenantEmailLogo(f.client, org)).rejects.toThrow();
  expect(f.download).not.toHaveBeenCalled();
});
it('rejects a different organization and invalid bytes', async () => {
  const f = brandingFixture(org, new Blob(['invalid'], { type: 'image/png' }));
  await expect(
    tenantEmailLogo(f.client, crypto.randomUUID()),
  ).rejects.toThrow();
  expect(f.download).not.toHaveBeenCalled();
  await expect(tenantEmailLogo(f.client, org)).rejects.toThrow();
});
