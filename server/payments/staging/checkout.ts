import type { GatewaySql } from '../postgres-store';
import { testInvoice } from '../saul-test';
import { uuid } from '../../providers/safety';

// Only for an already authorized internal invoice reader. No payment authority.
export async function readTestCheckout(
  sql: GatewaySql,
  binding: Parameters<typeof testInvoice>[0],
  invoiceId: string,
) {
  const b = Object.freeze({ ...binding });
  if (
    !uuid.test(invoiceId) ||
    !uuid.test(b.organizationId) ||
    !uuid.test(b.merchantConfigId)
  )
    throw Error('Invalid TEST scope');
  const { rows } = await sql.query<{
    gate: string;
    checkout_enabled: boolean;
    total_minor: string;
    currency: string;
  }>(
    `select s.gate,s.checkout_enabled,i.total_minor::text,i.currency
 from private.contractor_checkout_state s join private.contractor_test_invoices i on i.organization_id=s.organization_id
 where s.organization_id=$1 and s.merchant_id=$2 and i.id=$3`,
    [b.organizationId, b.merchantConfigId, invoiceId],
  );
  const row = rows[0];
  if (
    rows.length !== 1 ||
    row.gate !== 'eligible' ||
    row.checkout_enabled !== true ||
    row.currency !== 'USD' ||
    !/^[1-9][0-9]{0,12}$/.test(row.total_minor) ||
    Number(row.total_minor) > 9000000000000
  )
    throw Error('Checkout unavailable');
  return testInvoice(b, {
    organizationId: b.organizationId,
    invoiceId,
    amountMinor: Number(row.total_minor),
    currency: row.currency,
  });
}
