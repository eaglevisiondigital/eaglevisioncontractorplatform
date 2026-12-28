import { expect, it } from 'vitest';
import type { InventoryRead } from '../server/netlify/read-only-inventory';
import { resolveStagingPointers } from '../server/netlify/staging-pointers';

const target = {
  siteId: '11111111-1111-4111-8111-111111111111',
  branch: 'codex/contractor-branding-preview-20261227',
  context: 'branch-deploy',
  commit: 'a'.repeat(40),
} as const;
const deploy = {
  id: 'b'.repeat(24),
  site_id: target.siteId,
  branch: target.branch,
  context: target.context,
  commit_ref: target.commit,
  state: 'ready',
  created_at: '2026-12-27T12:44:03Z',
  published_at: null,
  manual_deploy: false,
  build_id: 'c'.repeat(24),
  deploy_ssl_url: 'https://preview.invalid',
  skew_protection_token: 'PRIVATE',
};
const primary = {
  id: 'd'.repeat(24),
  site_id: target.siteId,
  state: 'ready',
  context: 'production',
  published_at: '2026-12-24T12:44:03Z',
};
const url = `https://api.netlify.com/api/v1/sites/${target.siteId}`;
const list = url + '/deploys?page=1&per_page=100';
const branchUrl = url + '/deploys/' + deploy.id;
const publishedUrl = url + '/deploys/' + primary.id;

function fixture() {
  const controller = new AbortController();
  const responses = new Map<string, unknown>([
    [url, { id: target.siteId, published_deploy: primary }],
    [list, [deploy]],
    [branchUrl, deploy],
    [publishedUrl, primary],
  ]);
  const requests: string[] = [];
  const read: InventoryRead = async (request, signal) => {
    expect(signal).toBe(controller.signal);
    requests.push(request);
    return {
      status: responses.has(request) ? 200 : 404,
      body: responses.get(request),
      link: null,
    };
  };
  return {
    requests,
    responses,
    read,
    controller,
    resolve: () => resolveStagingPointers(target, read, controller.signal),
  };
}

it('uses the site-scoped deploy ID for the newest exact branch and keeps the site pointer separate', async () => {
  const f = fixture();
  f.responses.set(list, [
    { ...deploy, id: '1'.repeat(24), branch: target.branch + '-other' },
    { ...deploy, id: '2'.repeat(24), context: 'deploy-preview' },
    { ...deploy, id: '3'.repeat(24), created_at: '2026-12-24T10:00:00Z' },
    deploy,
  ]);
  const result = await f.resolve();
  expect(f.requests.sort()).toEqual([list, branchUrl, url].sort());
  expect(result.branch).toEqual({
    status: 'MATCH',
    id: deploy.id,
    state: 'ready',
    commit: target.commit,
  });
  expect(result.published).toEqual({
    status: 'RESOLVED',
    id: primary.id,
    state: 'ready',
  });
  expect(JSON.stringify(result)).not.toMatch(/PRIVATE|https:|build_id/);
});

it('follows the bounded inventory to a preview on the next page even if the site read fails', async () => {
  const f = fixture();
  const next = url + '/deploys?page=2&per_page=100';
  const preview = { ...deploy, context: 'deploy-preview' as const };
  f.responses.set(next, [preview]);
  f.responses.set(branchUrl, preview);
  const result = await resolveStagingPointers(
    { ...target, context: preview.context },
    async (request, signal) => {
      if (request === url) throw Error('PRIVATE');
      if (request !== list) return f.read(request, signal);
      return {
        status: 200,
        link: `<${next}>; rel="next"`,
        body: Array.from({ length: 100 }, (_, i) => ({
          ...deploy,
          id: i.toString(16).padStart(24, '0'),
        })),
      };
    },
    f.controller.signal,
  );
  expect(f.requests).toEqual([next, branchUrl]);
  expect(result.branch.status).toBe('MATCH');
  expect(result.published).toEqual({ status: 'UNPROVEN', reason: 'SITE' });
});

it.each([
  [{ commit_ref: 'f'.repeat(40) }, 'DIFFERENT_COMMIT'],
  [{ commit_ref: null, manual_deploy: true }, 'MISSING_COMMIT'],
  [{ state: 'building' }, 'NOT_READY'],
  [{ draft: true }, 'NOT_READY'],
] as const)(
  'does not fall back to an older matching deploy for %o',
  async (change, status) => {
    const f = fixture();
    const latest = { ...deploy, ...change };
    f.responses.set(list, [
      latest,
      { ...deploy, id: '1'.repeat(24), created_at: '2026-12-24T10:00:00Z' },
    ]);
    f.responses.set(branchUrl, latest);
    expect((await f.resolve()).branch).toEqual({
      status,
      id: latest.id,
      state: latest.state,
      commit: latest.commit_ref,
    });
  },
);

it.each([
  { id: primary.id },
  { site_id: crypto.randomUUID() },
  { branch: target.branch + '-other' },
  { context: 'production' },
  { commit_ref: 'f'.repeat(40) },
  { created_at: '2026-12-24T10:00:00Z' },
  { state: 'error' },
])('rejects changed deploy detail %o', async (change) => {
  const f = fixture();
  f.responses.set(branchUrl, { ...deploy, ...change });
  expect((await f.resolve()).branch).toEqual({
    status: 'UNPROVEN',
    reason: 'DETAIL',
  });
});

it('reports a 404 without trying a branch URL or discarding the independent site pointer', async () => {
  const f = fixture();
  f.responses.delete(branchUrl);
  const result = await f.resolve();
  expect(result.branch).toEqual({ status: 'UNPROVEN', reason: 'DETAIL_404' });
  expect(result.published.status).toBe('RESOLVED');
  expect(f.requests.sort()).toEqual([list, branchUrl, url].sort());
});

it.each([
  [[], 'NO_BRANCH'],
  [[deploy, { ...deploy, id: '2'.repeat(24) }], 'AMBIGUOUS'],
  [[{ ...deploy, site_id: crypto.randomUUID() }], 'INVENTORY'],
  [[{ ...deploy, id: '../../other' }], 'INVENTORY'],
  [[deploy, deploy], 'INVENTORY'],
] as const)(
  'does not fetch details for absent, ambiguous or invalid inventory %#',
  async (rows, reason) => {
    const f = fixture();
    f.responses.set(list, rows);
    expect((await f.resolve()).branch).toEqual({ status: 'UNPROVEN', reason });
    expect(f.requests.sort()).toEqual([list, url].sort());
  },
);

it.each([
  null,
  {},
  { id: '../other' },
  deploy,
  { ...primary, published_at: 'not a timestamp' },
  { ...primary, site_id: crypto.randomUUID() },
])(
  'does not infer publication from previews or old timestamps for %o',
  async (pointer) => {
    const f = fixture();
    f.responses.set(url, { id: target.siteId, published_deploy: pointer });
    f.responses.set(list, [deploy, { ...deploy, ...primary }]);
    const result = await f.resolve();
    expect(result.published).toEqual({
      status: 'UNPROVEN',
      reason: 'MISSING_POINTER',
    });
    expect(result.branch.status).toBe('MATCH');
  },
);

it('fills an explicitly identified published deploy’s missing state only from its own detail', async () => {
  const f = fixture();
  f.responses.set(url, {
    id: target.siteId,
    published_deploy: { id: primary.id },
  });
  expect((await f.resolve()).published).toEqual({
    status: 'RESOLVED',
    id: primary.id,
    state: 'ready',
  });
  expect(f.requests).toContain(publishedUrl);
  f.responses.set(publishedUrl, { ...deploy, id: primary.id });
  expect((await f.resolve()).published).toEqual({
    status: 'UNPROVEN',
    reason: 'DETAIL',
  });
});

it('refuses a foreign site summary and rejects aborted reads and invalid targets', async () => {
  const f = fixture();
  f.responses.set(url, { id: crypto.randomUUID(), published_deploy: primary });
  expect((await f.resolve()).published).toEqual({
    status: 'UNPROVEN',
    reason: 'SITE',
  });
  f.requests.length = 0;
  for (const change of [
    { siteId: '../other' },
    { commit: '9621674' },
    { branch: 'main' },
    { branch: 'codex/../main' },
  ])
    await expect(
      resolveStagingPointers(
        { ...target, ...change },
        f.read,
        f.controller.signal,
      ),
    ).rejects.toThrow('NETLIFY_STAGING_TARGET_INVALID');
  f.controller.abort();
  await expect(f.resolve()).rejects.toThrow();
  expect(f.requests).toEqual([]);
});

it('binds an unpublished agent preview to its run, tree and immutable deployed files', async () => {
  const { createHash } = await import('node:crypto');
  const hash = (s: string) => createHash('sha256').update(s).digest('hex');
  const f = fixture();
  const agent = { runId: 'f'.repeat(24), tree: '1'.repeat(40) };
  const request = { ...target, context: 'deploy-preview', agent } as const;
  const row = {
    ...deploy,
    context: request.context,
    branch: 'agent-ffffffffff',
    commit_ref: null,
    agent_runner_id: agent.runId,
    deploy_source: 'agent_runner',
  };
  f.responses.set(list, [row]);
  f.responses.set(branchUrl, row);
  const files = 'https://api.netlify.com/api/v1/deploys/' + row.id + '/files/';
  const source = {
    source: 'verified-archive',
    site_id: row.site_id,
    deploy_id: row.id,
    context: row.context,
    branch: target.branch,
    commit: target.commit,
    tree: agent.tree,
    index_sha256: hash('entry'),
    synthetic_proof_sha256: hash('proof'),
  };
  const marker = files + 'test-email/source.json?raw=true';
  const entry = files + 'index.html?raw=true';
  f.responses.set(entry, 'entry');
  f.responses.set(files + 'test-email/proof.json?raw=true', 'proof');
  const resolve = async () =>
    (await resolveStagingPointers(request, f.read, f.controller.signal)).branch;
  expect((await resolve()).status).toBe('UNPROVEN');
  for (const key of Object.keys(source)) {
    f.responses.set(marker, JSON.stringify({ ...source, [key]: 'foreign' }));
    expect(await resolve()).toEqual({ status: 'UNPROVEN', reason: 'SOURCE' });
  }
  f.responses.set(marker, JSON.stringify(source));
  expect(await resolve()).toMatchObject({
    status: 'MATCH',
    id: row.id,
    commit: target.commit,
    evidence: 'DEPLOY_FILES',
  });
  f.responses.set(entry, 'another build');
  expect((await resolve()).status).toBe('UNPROVEN');
  f.responses.set(entry, 'entry');
  f.responses.set(branchUrl, { ...row, agent_runner_id: '2'.repeat(24) });
  expect((await resolve()).status).toBe('UNPROVEN');
});
