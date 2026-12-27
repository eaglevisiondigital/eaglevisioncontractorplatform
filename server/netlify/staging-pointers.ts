/** Read-only observations. A ready branch and a site's published deploy are different pointers. */
import {
  collectReadOnlyNetlifyInventory,
  type InventoryRead,
} from './read-only-inventory.ts';

export interface StagingTarget {
  siteId: string;
  branch: string;
  context: 'branch-deploy' | 'deploy-preview';
  commit: string;
}

interface DeployPointer {
  id: string;
  state: string;
}

type BranchPointer =
  | {
      status: 'UNPROVEN';
      reason: 'INVENTORY' | 'NO_BRANCH' | 'AMBIGUOUS' | 'DETAIL_404' | 'DETAIL';
    }
  | (DeployPointer & {
      status: 'MATCH' | 'DIFFERENT_COMMIT' | 'MISSING_COMMIT' | 'NOT_READY';
      commit: string | null;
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

async function branchPointer(
  target: StagingTarget,
  siteUrl: string,
  read: InventoryRead,
  signal: AbortSignal,
): Promise<BranchPointer> {
  // The frozen inventory deliberately discards Git metadata. Keep only the
  // matching IDs and revisions, then use the collector's validated records.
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
          if (
            record(row) &&
            typeof row.id === 'string' &&
            row.branch === target.branch
          )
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
    body.branch !== target.branch ||
    body.created_at !== latest.created_at ||
    body.state !== latest.state ||
    (listed !== undefined && body.commit_ref !== listed) ||
    (body.commit_ref != null && !sha(body.commit_ref))
  )
    return { status: 'UNPROVEN', reason: 'DETAIL' };

  const commit = body.commit_ref ?? null;
  const pointer = { id: latest.id, state: latest.state, commit };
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
  { siteId, branch, context, commit }: StagingTarget,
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
    !sha(commit)
  )
    throw Error('NETLIFY_STAGING_TARGET_INVALID');
  const siteUrl = `https://api.netlify.com/api/v1/sites/${siteId}`;
  const target = { siteId, branch, context, commit };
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
