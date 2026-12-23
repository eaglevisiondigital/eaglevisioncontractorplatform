import { expect, it, vi } from 'vitest';
import {
  verifyApprovedSenderDns,
  verifyResendSenderDns,
  type ResendSenderDns,
} from '../server/communications/dns';

const domain = 'contractor.example.test';
const returnPath = 'bounces.' + domain;
const exchange = 'feedback-smtp.us-east-1.amazonses.com';
const approved: ResendSenderDns = {
  domain,
  spf: { name: returnPath, value: 'v=spf1 include:amazonses.com ~all' },
  mx: { name: returnPath, priority: 10, value: exchange },
  dkim: { name: 'resend._domainkey.' + domain, value: 'p=U1lOVEhFVElD' },
  dmarc: { name: '_dmarc.' + domain, value: 'v=DMARC1; p=quarantine;' },
};
const mx = { priority: 10, exchange };
function setup() {
  const config = structuredClone(approved);
  const resolveTxt = vi.fn(async (name: string) => {
    const { value } = [config.spf, config.dkim, config.dmarc].find(
      (r) => r.name === name,
    )!;
    return [[value.slice(0, 3), value.slice(3)]];
  });
  const resolveMx = vi.fn(async (name: string) =>
    name === returnPath ? [mx] : [],
  );
  const check = () =>
    verifyResendSenderDns(domain, config, resolveTxt, resolveMx);
  return { config, resolveTxt, resolveMx, check };
}

it.each(['', 'v=DKIM1; k=rsa; '])(
  'checks split TXT and a matching custom return path with DKIM prefix "%s"',
  async (prefix) => {
    const { config, resolveTxt, resolveMx, check } = setup();
    config.dkim.name = 'invoice._domainkey.' + domain;
    config.dkim.value = prefix + config.dkim.value;
    resolveMx.mockResolvedValue([
      { priority: 10, exchange: exchange.toUpperCase() + '.' },
    ]);
    expect(await check()).toMatchObject({
      domain,
      spf: true,
      mx: true,
      dkim: true,
      dmarc: true,
    });
    expect(resolveTxt).toHaveBeenCalledWith(returnPath);
    expect(resolveMx).toHaveBeenCalledWith(returnPath);
  },
);

it.each([
  { issue: 'missing', records: [] },
  { issue: 'duplicate', records: [mx, mx] },
  { issue: 'wrong priority', records: [{ ...mx, priority: 20 }] },
  {
    issue: 'wrong exchange',
    records: [{ ...mx, exchange: 'mail.other.test' }],
  },
])('rejects $issue MX even when SPF TXT matches', async ({ records }) => {
  const { resolveMx, check } = setup();
  resolveMx.mockResolvedValue(records);
  expect(await check()).toMatchObject({ spf: false, mx: false });
});

it.each(['spf', 'dkim', 'dmarc'] as const)(
  'rejects duplicate %s records',
  async (key) => {
    const { config, resolveTxt, check } = setup();
    const resolve = resolveTxt.getMockImplementation()!;
    resolveTxt.mockImplementation(async (name) =>
      name === config[key].name
        ? [[config[key].value], [config[key].value]]
        : resolve(name),
    );
    expect((await check())[key]).toBe(false);
  },
);

it.each([
  ['mx', 'name', 'send.' + domain],
  ['mx', 'value', 'feedback-smtp.us-east-1.amazonses.com.other.test'],
  ['dkim', 'name', 'resend._domainkey.other.' + domain],
  ['dkim', 'value', 'p='],
  ['spf', 'value', 'v=spf1 include:amazonses.com +all'],
  ['dmarc', 'value', 'v=DMARC1; p=none; p=reject;'],
] as const)('blocks invalid %s %s before lookup', async (key, field, value) => {
  const { config, resolveTxt, resolveMx, check } = setup();
  config[key][field] = value;
  await expect(check()).rejects.toThrow();
  expect(resolveTxt).not.toHaveBeenCalled();
  expect(resolveMx).not.toHaveBeenCalled();
});

it('rejects oversized TXT responses', async () => {
  const { resolveTxt, check } = setup();
  resolveTxt.mockResolvedValue([['x'.repeat(4096), 'x']]);
  await expect(check()).rejects.toThrow('DNS response limit');
});

it('withholds evidence on a failed MX lookup', async () => {
  const { resolveMx, check } = setup();
  resolveMx.mockRejectedValue(new Error('private resolver detail'));
  await expect(check()).rejects.toThrow('DNS verification unavailable');
});

it('accepts the exact versionless provider DKIM key and rejects changed, duplicate or revoked keys', async () => {
  const domain = 'company.example.test';
  const config = {
    domain,
    spf: {
      name: `send.${domain}`,
      value: 'v=spf1 include:approved.example.test -all',
    },
    dkim: {
      name: `resend._domainkey.${domain}`,
      value: 'p=c3ludGhldGljLWtleQ==',
    },
    dmarc: { name: `_dmarc.${domain}`, value: 'v=DMARC1; p=quarantine' },
  };
  const verify = (dkim: string[][]) =>
    verifyApprovedSenderDns(domain, config, async (name) => {
      if (name === config.dkim.name) return dkim;
      return [
        [name === config.spf.name ? config.spf.value : config.dmarc.value],
      ];
    });
  await expect(verify([['p=c3ludGhldG', 'ljLWtleQ==']])).resolves.toMatchObject(
    {
      spf: true,
      dkim: true,
      dmarc: true,
    },
  );
  for (const records of [
    [['p=Y2hhbmdlZA==']],
    [[`v=DKIM1; ${config.dkim.value}`]],
    [[config.dkim.value], [`v=DKIM1; ${config.dkim.value}`]],
    [[config.dkim.value], ['p=']],
  ]) {
    await expect(verify(records)).resolves.toMatchObject({ dkim: false });
  }
});
