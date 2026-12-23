import { assertResendSenderDns } from './dns.ts';

// The API can return relative labels or absolute names. Never invent a
// selector, a return path, or a region when an account export is missing.
function owner(name: string, domain: string) {
  const host = name.toLowerCase().replace(/\.$/, '');
  if (host.endsWith('.' + domain)) return host;
  if (!name.endsWith('.') && /^[a-z0-9-]+(?:\._domainkey)?$/.test(host))
    return host + '.' + domain;
  throw Error('Record owner outside sending domain');
}

export function resendRecords(
  domain: string,
  records: unknown,
  dmarc: { name: string; value: string },
) {
  if (!Array.isArray(records) || records.length > 64)
    throw Error('Resend DNS export required');
  const sending = records.filter(
    (row) => !['Receiving', 'Tracking', 'TrackingCAA'].includes(row?.record),
  );
  // Refuse to produce a partial sheet for aliases or additional selectors.
  if (sending.length !== 3)
    throw Error('Review the full Resend sending record set');
  function one(record: 'DKIM' | 'SPF', type: 'TXT' | 'MX') {
    const matches = sending.filter(
      (row) => row?.record === record && row.type === type,
    );
    const row = matches[0];
    if (
      matches.length !== 1 ||
      typeof row.name !== 'string' ||
      typeof row.value !== 'string' ||
      (row.ttl !== undefined &&
        (typeof row.ttl !== 'string' ||
          !/^(?:auto|[0-9]{1,10})$/i.test(row.ttl)))
    )
      throw Error('Missing, duplicate or unsupported Resend DNS record');
    return {
      name: owner(row.name, domain),
      value: row.value,
      ttl: row.ttl ?? '',
      priority: row.priority,
    };
  }
  const dkim = one('DKIM', 'TXT');
  const spf = one('SPF', 'TXT');
  const mx = one('SPF', 'MX');
  const dns = {
    domain,
    dkim: { name: dkim.name, value: dkim.value },
    spf: { name: spf.name, value: spf.value },
    mx: { name: mx.name, value: mx.value, priority: mx.priority },
    dmarc,
  };
  assertResendSenderDns(domain, dns);
  return {
    dns,
    verified: sending.every((row) => row.status === 'verified'),
    rows: [
      [dkim.name, 'TXT', dkim.value, dkim.ttl, ''],
      [spf.name, 'TXT', spf.value, spf.ttl, ''],
      [mx.name, 'MX', mx.value, mx.ttl, mx.priority],
    ],
  };
}
