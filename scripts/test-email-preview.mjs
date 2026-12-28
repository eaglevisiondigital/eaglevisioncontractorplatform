// Generate two static, non-interactive email proofs only for the dedicated TEST build.
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import sharp from 'sharp';
import sender from '../config/staging/contractor-resend.json' with { type: 'json' };

if (
  !['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT) ||
  process.env.EV_ISOLATED_STAGING_BUILD !== 'approved-internal-only' ||
  process.env.BRANCH !== 'codex/contractor-branding-preview-20261227'
)
  throw Error('Isolated TEST build required');
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { testInvoiceEmail } = await vite.ssrLoadModule(
    '/server/communications/test-invoice-email.ts',
  );
  const org = '11111111-1111-4111-8111-111111111111',
    id = '22222222-2222-4222-8222-222222222222';
  const profile = {
    ...sender,
    organization_id: org,
    status: 'unverified',
    verification_reference: null,
  };
  const row = {
    organization_id: org,
    invoice_number: 'TEST-DIRECT-20261226-01',
    total_minor: 567,
    currency: 'USD',
    issued_at: '2026-12-26T14:13:50Z',
    estimate_id: null,
    estimate_number: null,
  };
  const bytes = await sharp(
    Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="96"><rect width="320" height="96" rx="12" fill="#12685c"/><path stroke="white" stroke-width="7" fill="none" d="M18 48L54 19L90 48M30 43V76H78V43M122 26H158M140 26V70M208 26H176V70H208M176 48H204M260 26H226V48H258V70H224M274 26H310M292 26V70"/></svg>',
    ),
  )
    .png()
    .toBuffer();
  const doc = {
    id,
    organization_id: org,
    object_name: org + '/' + id,
    content_type: 'image/png',
    byte_size: bytes.length,
    scan_status: 'clean',
  };
  const dir = 'dist/test-email';
  await mkdir(dir, { recursive: true });
  const proof = {};
  for (const mode of ['logo', 'fallback']) {
    const selected = mode === 'logo';
    const client = {
      from(table) {
        const data =
          table === 'organizations'
            ? { id: org, logo_document_id: selected ? id : null }
            : doc;
        return {
          select() {
            return this;
          },
          eq(k, v) {
            assert.equal(data[k], v);
            return this;
          },
          async single() {
            return { data };
          },
        };
      },
      storage: {
        from(bucket) {
          assert.equal(bucket, 'company-documents');
          return {
            async download(key) {
              assert.equal(key, doc.object_name);
              return { data: new Blob([bytes], { type: 'image/png' }) };
            },
          };
        },
      },
    };
    const mail = await testInvoiceEmail(client, org, profile, row);
    assert.equal(mail.attachments.length, Number(selected));
    assert.equal(mail.html.includes('<img '), selected);
    let html = mail.html;
    if (selected) {
      const [a] = mail.attachments;
      assert.ok(html.includes('cid:' + a.contentId));
      assert.equal(a.contentType, 'image/png');
      assert.equal(
        (await sharp(Buffer.from(a.content, 'base64')).metadata()).width,
        320,
      );
      html = html.replace(
        'cid:' + a.contentId,
        'data:image/png;base64,' + a.content,
      );
    }
    assert.doesNotMatch(html, /cid:|href=|<script|<form/);
    assert.ok(html.includes(sender.sender_name) && html.includes('$5.67 USD'));
    await writeFile(dir + '/' + mode + '.html', html);
    proof[mode] = {
      attachments: mail.attachments.length,
      sha256: createHash('sha256').update(html).digest('hex'),
    };
  }
  await writeFile(dir + '/proof.json', JSON.stringify(proof, null, 2));
  console.log('TEST email render checks passed', JSON.stringify(proof));
} finally {
  await vite.close();
}
