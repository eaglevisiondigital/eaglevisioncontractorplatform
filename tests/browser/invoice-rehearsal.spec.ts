import { expect, test } from '@playwright/test';
import type { InvoiceDelivery } from '../../src/domain/release/invoice-rehearsal';

test('creates, sends and tracks an invoice through the durable internal inbox', async ({
  page,
}) => {
  const externalRequests: string[] = [];
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === 'http://127.0.0.1:4206') {
      await route.continue();
      return;
    }
    externalRequests.push(url.origin);
    await route.abort();
  });
  await page.goto('http://127.0.0.1:4206/preview-invoice-rehearsal.html');
  await expect(page.getByText('No delivery recorded.')).toBeVisible();

  await page.getByRole('button', { name: 'Create test invoice' }).click();
  await expect(
    page.getByRole('heading', { name: 'TEST-INV-000001' }),
  ).toBeVisible();
  console.info('CREATE: TEST-INV-000001 (INTERNAL_TEST_ONLY)');

  await page.getByRole('button', { name: 'Send test invoice' }).click();
  const outcome = page.getByText(
    'TEST-INV-000001 delivered to the internal inbox',
  );
  await expect(outcome).toBeVisible();
  await expect(page.getByText('customer@example.test')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Send test invoice' }),
  ).toBeDisabled();
  console.info(
    'SEND: synthetic recipient customer@example.test (internal inbox)',
  );

  await page.reload();
  await expect(outcome).toBeVisible();
  await expect(page.getByText('customer@example.test')).toBeVisible();

  const receipt = await page.evaluate(
    () =>
      new Promise<InvoiceDelivery>((resolve, reject) => {
        const { organization_id, customer_id, id } = JSON.parse(
          sessionStorage.getItem('propel-invoice-rehearsal-current')!,
        );
        const open = indexedDB.open('propel-invoice-rehearsal', 1);
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const db = open.result;
          const transaction = db.transaction('recipient-inbox');
          const lookup = transaction
            .objectStore('recipient-inbox')
            .get([organization_id, customer_id, id]);
          transaction.oncomplete = () => {
            db.close();
            resolve(lookup.result);
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
  );
  expect(receipt).toMatchObject({
    invoiceNumber: 'TEST-INV-000001',
    recipient: 'customer@example.test',
    subject: 'Invoice TEST-INV-000001',
    outcome: 'delivered_to_internal_sink',
    mode: 'INTERNAL_TEST_ONLY',
  });
  const totalLine = receipt.body.match(/^Total: \$[\d,.]+$/m)?.[0];
  expect(totalLine).toBeDefined();
  expect(Number.isNaN(Date.parse(receipt.sentAt))).toBe(false);
  await expect(
    page.getByRole('button', { name: /payment|card|deposit/i }),
  ).toHaveCount(0);
  await expect(
    page.getByRole('link', { name: /payment|card|deposit/i }),
  ).toHaveCount(0);
  expect(externalRequests).toEqual([]);
  console.info(
    'TRACK:',
    JSON.stringify({
      invoiceNumber: receipt.invoiceNumber,
      recipient: receipt.recipient,
      subject: receipt.subject,
      totalLine,
      outcome: receipt.outcome,
      mode: receipt.mode,
      sentAt: receipt.sentAt,
    }),
  );
  console.info('EXTERNAL REQUESTS: 0');
});
