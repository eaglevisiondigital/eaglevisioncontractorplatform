import { createHmac } from 'node:crypto';
import { ProviderControl } from '../providers/control';
import { constantEqual, digestPattern, sha256 } from '../providers/safety';
import type { GatewaySql } from './postgres-store';
import { decodePaymentResponse } from './response-json';

const stripeId = /^evt_[a-zA-Z0-9]{1,96}$/;
const toleranceSeconds = 300;
type Receipt = Readonly<{ eventId: string; digest: string }>;

// The signing secret belongs to one direct-account sandbox destination.
// Never select an account, merchant or organization from request metadata.
export function verifyStripeTestEvent(
  raw: Buffer,
  signature: string,
  secret: string,
): Receipt {
  if (
    !raw.length ||
    raw.length > 65536 ||
    signature.length > 2048 ||
    !/^whsec_[A-Za-z0-9]{16,}$/.test(secret)
  )
    throw Error('Invalid Stripe envelope');
  const fields = signature.split(',').map((field) => field.trim());
  const timestamps = fields.filter((field) => field.startsWith('t='));
  if (
    timestamps.length !== 1 ||
    !/^t=[1-9]\d{9}$/.test(timestamps[0]) ||
    Math.abs(Math.floor(Date.now() / 1000) - Number(timestamps[0].slice(2))) >
      toleranceSeconds
  )
    throw Error('Invalid Stripe timestamp');

  // Stripe v1 signs timestamp + "." + the exact raw bytes. During rotation,
  // several v1 signatures may be present. Only the configured key is trusted.
  const expected = createHmac('sha256', secret)
    .update(timestamps[0].slice(2) + '.')
    .update(raw)
    .digest('hex');
  if (
    !fields.some(
      (field) =>
        /^v1=[a-f0-9]{64}$/.test(field) &&
        constantEqual(field.slice(3), expected),
    )
  )
    throw Error('Invalid Stripe signature');

  // Strict decoder rejects ambiguous duplicate members, including livemode.
  const event = decodePaymentResponse(raw);
  if (
    event.object !== 'event' ||
    event.livemode !== false ||
    'account' in event ||
    'context' in event ||
    typeof event.type !== 'string' ||
    !event.type ||
    typeof event.id !== 'string' ||
    !stripeId.test(event.id)
  )
    throw Error('Direct Stripe test event required');
  return { eventId: event.id, digest: sha256(raw) };
}

// Reuse the existing SQL workload, approved sandbox merchant and immutable inbox.
// Stripe is deliberately absent from the capture and refund provider types.
export async function recordStripeTestEvent(
  sql: GatewaySql,
  organizationId: string,
  merchantConfigId: string,
  event: Receipt,
): Promise<'recorded' | 'duplicate'> {
  if (!stripeId.test(event.eventId) || !digestPattern.test(event.digest))
    throw Error('Invalid Stripe receipt');
  const control = new ProviderControl(sql, {
    organizationId,
    scopeId: merchantConfigId,
    service: 'payment',
  });
  const result = await control.command('webhook', {
    provider: 'stripe',
    eventId: event.eventId,
    digest: event.digest,
  });
  if (result.status !== 'recorded' && result.status !== 'duplicate')
    throw Error('Unconfirmed Stripe receipt');
  return result.status;
}
