/** Exact approved provider DNS records, obtained through account-bound domain
 * configuration review. A domain string or arbitrary existing SPF is not proof. */
export interface ApprovedSenderDns {
  domain: string;
  spf: { name: string; value: string };
  dkim: { name: string; value: string };
  dmarc: { name: string; value: string };
}
export interface ResendSenderDns extends ApprovedSenderDns {
  mx: { name: string; priority: number; value: string };
}
type ResolveTxt = (name: string) => Promise<string[][]>;

function assertTxtRecords(domain: string, config: ApprovedSenderDns) {
  if (
    typeof domain !== 'string' ||
    domain.length > 253 ||
    domain !== config?.domain ||
    !/^([a-z0-9-]+\.)+[a-z]{2,63}$/.test(domain)
  )
    throw new Error('Approved authenticated DNS configuration required');
  for (const record of [config.spf, config.dkim, config.dmarc]) {
    if (
      typeof record?.name !== 'string' ||
      !(record.name === domain || record.name.endsWith('.' + domain)) ||
      !/^[a-zA-Z0-9_.-]{1,253}$/.test(record.name) ||
      typeof record.value !== 'string' ||
      record.value.length > 4096 ||
      /[\r\n\t]/.test(record.value)
    )
      throw new Error('DNS tenant scope denied');
  }
  if (
    !config.spf.value.startsWith('v=spf1 ') ||
    /\s\+?all(?:\s|$)/i.test(config.spf.value) ||
    !(
      config.dkim.value.startsWith('v=DKIM1;') ||
      /^p=[A-Za-z0-9+/]+={0,2}$/.test(config.dkim.value)
    ) ||
    !/^v=DMARC1;/.test(config.dmarc.value) ||
    !/(?:^|;)\s*p=(?:quarantine|reject)(?:;|$)/.test(config.dmarc.value) ||
    config.dmarc.value.split(';').filter((tag) => /^\s*p\s*=/i.test(tag))
      .length !== 1
  )
    throw new Error('Approved authenticated DNS configuration required');
  if (
    config.dmarc.name !== `_dmarc.${domain}` ||
    !config.dkim.name.includes('._domainkey.')
  )
    throw new Error('DNS authentication labels required');
}

async function lookup<T>(resolve: () => Promise<T>) {
  try {
    return await resolve();
  } catch {
    throw new Error('DNS verification unavailable');
  }
}

async function verifyTxtRecords(
  config: ApprovedSenderDns,
  resolveTxt: ResolveTxt,
) {
  async function check(
    record: { name: string; value: string },
    isCandidate: RegExp,
  ) {
    const result = await lookup(() => resolveTxt(record.name));
    if (
      !Array.isArray(result) ||
      result.length > 64 ||
      result.some(
        (parts) =>
          !Array.isArray(parts) ||
          parts.length > 64 ||
          parts.some(
            (part) => typeof part !== 'string' || part.length > 4096,
          ) ||
          parts.join('').length > 4096,
      )
    )
      throw new Error('DNS response limit');
    const candidates = result
      .map((parts) => parts.join(''))
      .filter((value) => isCandidate.test(value));
    return candidates.length === 1 && candidates[0] === record.value;
  }
  const [spf, dkim, dmarc] = await Promise.all([
    check(config.spf, /^v=spf1/i),
    // A selector must resolve to one key, including when Resend omits v=DKIM1.
    check(config.dkim, /^v=DKIM1|(?:^|;)\s*p\s*=/i),
    check(config.dmarc, /^v=DMARC1/i),
  ]);
  return { domain: config.domain, spf, dkim, dmarc, checkedAt: Date.now() };
}

export async function verifyApprovedSenderDns(
  domain: string,
  configuration: ApprovedSenderDns,
  resolveTxt: ResolveTxt,
) {
  const config = structuredClone(configuration);
  assertTxtRecords(domain, config);
  return Object.freeze(await verifyTxtRecords(config, resolveTxt));
}

function validLabels(name: string) {
  return name
    .split('.')
    .every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function assertResendSenderDns(
  domain: string,
  config: ResendSenderDns,
): void {
  assertTxtRecords(domain, config);
  const { spf, mx, dkim } = config;
  const selectorSuffix = `._domainkey.${domain}`;
  if (
    !spf.name.endsWith('.' + domain) ||
    !validLabels(spf.name) ||
    !/^v=spf1 include:amazonses\.com [~-]all$/.test(spf.value) ||
    !dkim.name.endsWith(selectorSuffix) ||
    !validLabels(dkim.name.slice(0, -selectorSuffix.length)) ||
    !/^(?:v=DKIM1; *(?:k=rsa; *)?)?p=[A-Za-z0-9+/]+={0,2};?$/.test(
      dkim.value,
    ) ||
    mx?.name !== spf.name ||
    !Number.isInteger(mx.priority) ||
    mx.priority < 0 ||
    mx.priority > 65535 ||
    typeof mx.value !== 'string' ||
    !/^feedback-smtp\.[a-z0-9-]{1,63}\.amazonses\.com\.?$/i.test(mx.value) ||
    !validLabels(mx.value.replace(/\.$/, ''))
  )
    throw new Error('Matching Resend DNS configuration required');
}

export async function verifyResendSenderDns(
  domain: string,
  configuration: ResendSenderDns,
  resolveTxt: ResolveTxt,
  resolveMx: (
    name: string,
  ) => Promise<{ priority: number; exchange: string }[]>,
) {
  const config = structuredClone(configuration);
  assertResendSenderDns(domain, config);
  const [txt, answers] = await Promise.all([
    verifyTxtRecords(config, resolveTxt),
    lookup(() => resolveMx(config.mx.name)),
  ]);
  const mx =
    Array.isArray(answers) &&
    answers.length === 1 &&
    answers[0]?.priority === config.mx.priority &&
    typeof answers[0].exchange === 'string' &&
    answers[0].exchange.length <= 254 &&
    answers[0].exchange.toLowerCase().replace(/\.$/, '') ===
      config.mx.value.toLowerCase().replace(/\.$/, '');
  // Existing preparation requires SPF. The Resend return path needs both records.
  return Object.freeze({ ...txt, mx, spf: txt.spf && mx });
}
