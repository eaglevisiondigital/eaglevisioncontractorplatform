import { isDeepStrictEqual } from 'node:util';
import sender from '../../config/staging/contractor-resend.json';
import { uuid } from '../providers/safety';
import { verifyTenantSender, type TenantSenderProfile } from './preparation';
import {
  assertResendSenderDns,
  verifyResendSenderDns,
  type ResendSenderDns,
} from './dns';
import { resendRecords } from './resend-records';

// Supplied by the trusted server for this tenant. No ID, account or credential
// can come from configure_email or be inferred from the public domain name.
type Binding = Omit<
  TenantSenderProfile,
  'companyName' | 'fromEmail' | 'domain' | 'replyTo'
>;
type StaffWorkspace = {
  actor: string;
  internal_test: boolean;
  email_profile?: Record<string, unknown> | null;
};

/** The selected staging staff session supplies authority. This command cannot
 * set verification fields or fall back to the legacy three-field payload. */
export async function saveContractorSender(
  organizationId: string,
  staff: {
    rpc(
      name: 'release_command',
      args: {
        p_org: string;
        p_action: 'configure_email';
        p_input: typeof sender;
      },
    ): PromiseLike<{ data: unknown; error: unknown }>;
  },
) {
  if (!uuid.test(organizationId)) throw Error('Staging tenant required');
  const result = await staff.rpc('release_command', {
    p_org: organizationId,
    p_action: 'configure_email',
    p_input: { ...sender },
  });
  if (result.error !== null || result.data !== null)
    throw Error(
      'Sender save not confirmed. Check the staff workspace before retrying.',
    );
}

export function contractorSenderProfile(
  workspace: StaffWorkspace,
  binding: Binding,
) {
  const profile = workspace.email_profile;
  if (
    workspace.internal_test !== true ||
    workspace.actor !== 'staff' ||
    !profile ||
    profile.organization_id !== binding.organizationId ||
    profile.status !== 'unverified' ||
    profile.verification_reference !== null ||
    !Object.entries(sender).every(([key, value]) => profile[key] === value)
  )
    throw Error(
      'Staging sender readback does not match approved tenant profile',
    );
  return Object.freeze({
    ...binding,
    companyName: sender.sender_name,
    fromEmail: sender.sender_email,
    domain: sender.domain,
    replyTo: sender.reply_to,
  });
}

/** Verify the saved identity against a fresh account read and independent DNS.
 * No message submission, profile promotion or persistent verification receipt. */
export async function verifyContractorSender(
  workspace: StaffWorkspace,
  binding: Binding,
  approved: ResendSenderDns,
  deps: Pick<
    Parameters<typeof verifyTenantSender>[1],
    'credential' | 'transport'
  > & {
    resolveTxt: Parameters<typeof verifyResendSenderDns>[2];
    resolveMx: Parameters<typeof verifyResendSenderDns>[3];
  },
) {
  const profile = contractorSenderProfile(workspace, binding);
  const dns = structuredClone(approved);
  assertResendSenderDns(profile.domain, dns);
  const receipt = await verifyTenantSender(profile, {
    credential: deps.credential,
    transport: deps.transport,
    verifyDns: (domain, records) => {
      const exported = resendRecords(domain, records, dns.dmarc);
      if (!exported.verified || !isDeepStrictEqual(exported.dns, dns))
        throw Error('Resend records pending or changed since DNS review');
      return verifyResendSenderDns(
        domain,
        dns,
        deps.resolveTxt,
        deps.resolveMx,
      );
    },
  });
  return { profile, receipt };
}
