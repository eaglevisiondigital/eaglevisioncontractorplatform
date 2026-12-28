import {
  emailLogoHtml,
  escapeCommunicationText as escape,
} from '../../src/domain/communications/content';
import { receiptHeaders, type SenderReadback } from './receipt-headers';
import { tenantEmailLogo, type BrandingClient } from './tenant-logo';
import { uuid } from '../providers/safety';

// Render the hosted non-posting TEST record only. No recipient, payment URL or transport.
export async function testInvoiceEmail(
  client: BrandingClient,
  org: string,
  profile: SenderReadback,
  row: {
    organization_id: string;
    invoice_number: string;
    total_minor: number;
    currency: string;
    issued_at: string;
    estimate_id: string | null;
    estimate_number: string | null;
  },
) {
  const headers = receiptHeaders(org, profile);
  if (
    !uuid.test(org) ||
    row.organization_id !== org ||
    !/^TEST-[A-Z0-9-]{1,80}$/.test(row.invoice_number) ||
    row.currency !== 'USD' ||
    !Number.isSafeInteger(row.total_minor) ||
    row.total_minor < 1 ||
    row.total_minor > 9000000000000 ||
    (row.estimate_id === null
      ? row.estimate_number !== null
      : !uuid.test(row.estimate_id) ||
        !/^TEST-[A-Z0-9-]{1,80}$/.test(row.estimate_number ?? ''))
  )
    throw Error('Invalid TEST invoice');
  const number = row.invoice_number,
    amount = '$' + (row.total_minor / 100).toFixed(2) + ' USD';
  const date = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(row.issued_at));
  const source = row.estimate_number
    ? 'Converted from estimate ' + row.estimate_number
    : 'Direct invoice';
  const name = profile.sender_name;
  const logo = await tenantEmailLogo(client, org);
  return {
    headers,
    subject: `[TEST] Invoice ${number} — ${amount}`,
    text: `${name}\n\nTEST INVOICE\n${number}\nIssued ${date}\n${source}\n\nInvoice total: ${amount}\n\nThis is a test invoice. No payment is due. No card was charged.`,
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#f2f5f6;font:16px/1.55 Arial,sans-serif;color:#173443"><div style="max-width:540px;margin:24px auto;background:white;border-top:5px solid #12685c;padding:28px">${emailLogoHtml(logo)}<strong>${escape(name)}</strong><p style="color:#12685c;letter-spacing:2px;font-size:13px;font-weight:bold;margin-top:32px">TEST INVOICE</p><h1 style="font-size:21px;margin:0">${escape(number)}</h1><p>Issued ${date}<br>${escape(source)}</p><p style="border-top:1px solid #c9d6da;padding-top:18px">Invoice total<br><strong style="font-size:28px">${amount}</strong></p><p style="background:#edf7f4;padding:16px">This is a test invoice. <strong>No payment is due.</strong> No card was charged.</p></div></body></html>`,
    attachments: logo ? [logo.attachment] : [],
  };
}
