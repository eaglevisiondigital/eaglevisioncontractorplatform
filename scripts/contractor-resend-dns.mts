// Offline review only. Inputs must come from the designated tenant's team
// and the DNS owner. A domain export alone cannot prove team membership.
import { readFileSync } from 'node:fs';
import sender from '../config/staging/contractor-resend.json' with { type: 'json' };
import { resendRecords } from '../server/communications/resend-records.ts';
import { uuid } from '../server/providers/safety.ts';

const [reviewPath, exportPath] = process.argv.slice(2);
if (!reviewPath || !exportPath)
  throw Error('Expected private review.json and Resend domain.json paths');

try {
  const review = JSON.parse(readFileSync(reviewPath, 'utf8'));
  const data = JSON.parse(readFileSync(exportPath, 'utf8'));
  if (
    typeof review.domainId !== 'string' ||
    !uuid.test(review.domainId) ||
    data.id !== review.domainId ||
    data.name !== sender.domain ||
    data.capabilities?.sending !== 'enabled' ||
    !/^[a-z]{2}-[a-z]+-[0-9]+$/.test(data.region) ||
    typeof review.dmarc !== 'string' ||
    typeof review.ttl !== 'string' ||
    !/^(?:auto|[0-9]{1,10})$/i.test(review.ttl)
  )
    throw Error('Invalid review inputs');

  const dmarc = { name: '_dmarc.' + sender.domain, value: review.dmarc };
  const { dns, rows } = resendRecords(sender.domain, data.records, dmarc);
  if (
    dns.mx.value.toLowerCase().replace(/\.$/, '') !==
    `feedback-smtp.${data.region}.amazonses.com`
  )
    throw Error('Unexpected region');
  rows.push([dmarc.name, 'TXT', dmarc.value, review.ttl, '']);
  console.log(rows.map((row) => row.join('\t')).join('\n'));
} catch {
  console.error(
    'Cannot produce a complete DNS sheet. Check the account export, TXT/MX layout and approved DMARC input.',
  );
  process.exitCode = 1;
}
