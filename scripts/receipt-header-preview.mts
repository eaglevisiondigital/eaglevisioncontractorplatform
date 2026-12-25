// Pipe a single private.contractor_test_receipt_sender readback to stdin.
// This command neither opens a connection nor accepts recipients.
import { readFileSync } from 'node:fs';
import { previewReceiptHeaders } from '../server/communications/receipt-headers.ts';

try {
  const row = JSON.parse(readFileSync(0, 'utf8'));
  const headers = previewReceiptHeaders(row);
  process.stdout.write(JSON.stringify(headers) + '\n');
} catch {
  process.stderr.write('Disabled approved TEST sender readback required\n');
  process.exitCode = 1;
}
