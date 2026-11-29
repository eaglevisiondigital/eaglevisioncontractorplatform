import { expect, test } from '@playwright/test';

test('creates, sends and tracks an invoice through the durable internal inbox', async ({
  page,
}) => {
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
  await expect(
    page.getByRole('button', { name: /payment|card|deposit/i }),
  ).toHaveCount(0);
  console.info(
    'TRACK: delivered outcome reloaded from the persisted invoice record',
  );
});
