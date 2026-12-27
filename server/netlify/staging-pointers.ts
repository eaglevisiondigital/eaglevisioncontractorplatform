/** Read-only observations. A ready branch and a site's published deploy are different pointers. */
import { createHash } from 'node:crypto';
import {
  collectReadOnlyNetlifyInventory,
  type InventoryRead,
} from './read-only-inventory.ts';

export interface StagingTarget {
  siteId: string;
  branch: string;
  context: 'branch-deploy' | 'deploy-preview';
  commit: string;
  agent?: { runId: string; tree: string };
}

interface DeployPointer {
  id: string;
  state: string;
}

type BranchPointer =
  | {
      status: 'UNPROVEN';
      reason:
        | 'SOURCE'
        | 'INVENTORY'
        | 'NO_BRANCH'
        | 'AMBIGUOUS'
        | 'DETAIL_404'
        | 'DETAIL';
    }
  | (DeployPointer & {
      status: 'MATCH' | 'DIFFERENT_COMMIT' | 'MISSING_COMMIT' | 'NOT_READY';
      commit: string | null;
      evidence?: 'DEPLOY_FILES';
    });

type PublishedPointer =
  | { status: 'UNPROVEN'; reason: 'SITE' | 'MISSING_POINTER' | 'DETAIL' }
  | (DeployPointer & { status: 'RESOLVED' });

const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const sha = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const state = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-z_]{1,32}$/.test(value);
const publishedAt = (value: unknown) =>
  typeof value === 'string' && Number.isFinite(Date.parse(value));

// Agent previews use a provider alias and can have a null commit_ref. Require
// the named run and verify the source record and artifacts on the same deploy.
async function matchesPreviewFiles(
  target: StagingTarget,
  id: string,
  read: InventoryRead,
  signal: AbortSignal,
) {
  const file = async (path: string) => {
    const url = `https://api.netlify.com/api/v1/deploys/${id}/files/${path}?raw=true`;
    const result = await read(url, signal);
    if (result.status !== 200 || typeof result.body !== 'string')
      throw Error('Missing preview file');
    return result.body;
  };
  const source: unknown = JSON.parse(await file('test-email/source.json'));
  if (
    !record(source) ||
    source.source !== 'verified-archive' ||
    source.site_id !== target.siteId ||
    source.deploy_id !== id ||
    source.context !== target.context ||
    source.branch !== target.branch ||
    source.commit !== target.commit ||
    source.tree !== target.agent?.tree
  )
    return false;
  const digest = async (path: string) =>
    createHash('sha256')
      .update(await file(path))
      .digest('hex');
  return (
    source.index_sha256 === (await digest('index.html')) &&
    source.synthetic_proof_sha256 === (await digest('test-email/proof.json'))
  );
}

async function branchPointer(
  target: StagingTarget,
  siteUrl: string,
  read: InventoryRead,
  signal: AbortSignal,
): Promise<BranchPointer> {
  // The frozen inventory deliberately discards Git metadata. Keep only the
  // matching IDs and revisions, then use the collector's validated records.
  const alias = target.agent
    ? 'agent-' + target.agent.runId.slice(0, 10)
    : target.branch;
  const revisions = new Map<string, unknown>();
  const inventory = await collectReadOnlyNetlifyInventory(
    target.siteId,
    async (url, signal) => {
      const page = await read(url, signal);
      if (
        page.status === 200 &&
        Array.isArray(page.body) &&
        page.body.length <= 100
      ) {
        for (const row of page.body) {
          if (record(row) && typeof row.id === 'string' && row.branch === alias)
            revisions.set(row.id, row.commit_ref);
        }
      }
      return page;
    },
    signal,
  ).catch(() => null);
  if (!inventory) return { status: 'UNPROVEN', reason: 'INVENTORY' };
  const [latest, prior] = inventory.records
    .filter((d) => d.context === target.context && revisions.has(d.id))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  if (!latest) return { status: 'UNPROVEN', reason: 'NO_BRANCH' };
  if (prior && Date.parse(prior.created_at) === Date.parse(latest.created_at))
    return { status: 'UNPROVEN', reason: 'AMBIGUOUS' };

  // Use the provider's deploy ID. A branch name, build ID and commit SHA
  // identify different resources and cannot be used for this lookup.
  const detail = await read(`${siteUrl}/deploys/${latest.id}`, signal).catch(
    () => null,
  );
  if (detail?.status === 404)
    return { status: 'UNPROVEN', reason: 'DETAIL_404' };
  const body = detail?.body;
  const listed = revisions.get(latest.id);
  if (
    detail?.status !== 200 ||
    !record(body) ||
    body.site_id !== target.siteId ||
    body.id !== latest.id ||
    body.context !== target.context ||
    body.branch !== alias ||
    body.created_at !== latest.created_at ||
    body.state !== latest.state ||
    (listed !== undefined && body.commit_ref !== listed) ||
    (body.commit_ref != null && !sha(body.commit_ref))
  )
    return { status: 'UNPROVEN', reason: 'DETAIL' };

  const commit = body.commit_ref ?? null;
  const pointer = { id: latest.id, state: latest.state, commit };
  if (target.agent) {
    if (
      body.agent_runner_id !== target.agent.runId ||
      body.deploy_source !== 'agent_runner' ||
      body.published_at !== null ||
      (commit && commit !== target.commit)
    )
      return { status: 'UNPROVEN', reason: 'DETAIL' };
    if (latest.state !== 'ready' || latest.draft || body.draft === true)
      return { ...pointer, status: 'NOT_READY' };
    if (
      !(await matchesPreviewFiles(target, latest.id, read, signal).catch(
        () => false,
      ))
    )
      return { status: 'UNPROVEN', reason: 'SOURCE' };
    return {
      ...pointer,
      commit: target.commit,
      status: 'MATCH',
      evidence: 'DEPLOY_FILES',
    };
  }
  if (!commit) return { ...pointer, status: 'MISSING_COMMIT' };
  if (latest.state !== 'ready' || latest.draft || body.draft === true)
    return { ...pointer, status: 'NOT_READY' };
  return {
    ...pointer,
    status: commit === target.commit ? 'MATCH' : 'DIFFERENT_COMMIT',
  };
}

async function publishedPointer(
  siteId: string,
  siteUrl: string,
  read: InventoryRead,
  signal: AbortSignal,
): Promise<PublishedPointer> {
  const site = await read(siteUrl, signal).catch(() => null);
  if (site?.status !== 200 || !record(site.body) || site.body.id !== siteId)
    return { status: 'UNPROVEN', reason: 'SITE' };
  const published = site.body.published_deploy;
  if (
    !record(published) ||
    typeof published.id !== 'string' ||
    !/^[a-f0-9]{24}$/.test(published.id) ||
    (published.site_id !== undefined && published.site_id !== siteId) ||
    (published.context !== undefined && published.context !== 'production') ||
    (published.published_at !== undefined &&
      !publishedAt(published.published_at)) ||
    published.draft === true
  )
    return { status: 'UNPROVEN', reason: 'MISSING_POINTER' };
  const id = published.id;
  if (state(published.state))
    return { status: 'RESOLVED', id, state: published.state };

  // Only an explicit site pointer permits a detail lookup to supply a missing
  // state. Old publication timestamps and ready previews do not identify it.
  const detail = await read(`${siteUrl}/deploys/${id}`, signal).catch(
    () => null,
  );
  const body = detail?.body;
  if (
    detail?.status !== 200 ||
    !record(body) ||
    body.id !== id ||
    body.site_id !== siteId ||
    body.context !== 'production' ||
    body.draft === true ||
    !state(body.state) ||
    !publishedAt(body.published_at)
  )
    return { status: 'UNPROVEN', reason: 'DETAIL' };
  return { status: 'RESOLVED', id, state: body.state };
}

export async function resolveStagingPointers(
  { siteId, branch, context, commit, agent }: StagingTarget,
  read: InventoryRead,
  signal: AbortSignal,
) {
  if (
    typeof siteId !== 'string' ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(siteId) ||
    typeof branch !== 'string' ||
    !/^(?:staging|codex(?:\/[a-zA-Z0-9_-][a-zA-Z0-9._-]*)+)$/.test(branch) ||
    branch.includes('..') ||
    (context !== 'branch-deploy' && context !== 'deploy-preview') ||
    !sha(commit) ||
    (agent !== undefined &&
      (context !== 'deploy-preview' ||
        !agent ||
        typeof agent.runId !== 'string' ||
        !/^[a-f0-9]{24}$/.test(agent.runId) ||
        !sha(agent.tree)))
  )
    throw Error('NETLIFY_STAGING_TARGET_INVALID');
  const siteUrl = `https://api.netlify.com/api/v1/sites/${siteId}`;
  const target = {
    siteId,
    branch,
    context,
    commit,
    ...(agent && { agent: { runId: agent.runId, tree: agent.tree } }),
  };
  const get: InventoryRead = async (url, signal) => {
    signal.throwIfAborted();
    return read(url, signal);
  };
  const [attempt, published] = await Promise.all([
    branchPointer(target, siteUrl, get, signal),
    publishedPointer(siteId, siteUrl, get, signal),
  ]);
  signal.throwIfAborted();
  return { target, branch: attempt, published };
}
