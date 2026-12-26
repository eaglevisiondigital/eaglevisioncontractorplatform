import sender from '../../config/staging/contractor-resend.json' with { type: 'json' };

export type SenderReadback = typeof sender & {
  organization_id: string;
  status: string;
  verification_reference: string | null;
};

function headers(row: typeof sender) {
  if (
    !row ||
    !Object.entries(sender).every(
      ([key, value]) => row[key as keyof typeof sender] === value,
    )
  )
    throw Error('Approved TEST receipt identity required');
  return Object.freeze({
    from: row.sender_name + ' <' + row.sender_email + '>',
    reply_to: row.reply_to,
  });
}

// This template is for inspecting headers before tenant provisioning only.
export function previewReceiptHeaders(
  row: typeof sender & { scope: string; status: string; send_enabled: boolean },
) {
  if (
    row.scope !== 'unbound-test' ||
    row.status !== 'unverified' ||
    row.send_enabled !== false
  )
    throw Error('Disabled TEST template required');
  return headers(row);
}

// Use the staff workspace readback, never a payer-supplied sender or a fallback.
export function receiptHeaders(org: string, profile: SenderReadback) {
  if (
    !profile ||
    profile.organization_id !== org ||
    profile.status !== 'unverified' ||
    profile.verification_reference !== null
  )
    throw Error('Tenant TEST profile required');
  return headers(profile);
}

// Invoice preparation carries bare addresses. Resend's HTTP interface takes
// a display mailbox and reply_to. Construct both from one checked identity.
export function invoiceSenderFields(
  row: typeof sender,
  prepared: {
    from: string;
    replyTo: string;
    delivery: 'disabled';
    providerRequest: null;
  },
) {
  if (
    prepared.from !== row.sender_email ||
    prepared.replyTo !== row.reply_to ||
    prepared.delivery !== 'disabled' ||
    prepared.providerRequest !== null
  )
    throw Error('Invoice sender readback mismatch');
  return headers(row);
}
