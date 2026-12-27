// A protected preview can have no Netlify commit_ref. Keep the source identity
// and the digest of its entry point in that deploy, alongside the render proof.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { assertIsolatedBuild } from '../server/staging/build-policy.ts';

const env = process.env;
assertIsolatedBuild(env);
if (
  env.BRANCH !== 'codex/contractor-branding-preview-20261227' ||
  env.SITE_ID !== '757117d4-e660-40f2-8076-ddd207237006' ||
  !/^[a-f0-9]{24}$/.test(env.DEPLOY_ID ?? '')
)
  throw Error('Protected Contractor staging deploy required');

const git = (...args: string[]) =>
  execFileSync('git', ['--no-replace-objects', ...args], {
    encoding: 'utf8',
  }).trim();
// Git-connected builds use the checkout. The isolated preview wrapper verifies
// the exact source archive and checks its reconstructed Git tree before build.
const archive = env.EV_VERIFIED_SOURCE_COMMIT !== undefined;
const commit = archive
  ? env.EV_VERIFIED_SOURCE_COMMIT
  : git('rev-parse', 'HEAD');
const tree = archive
  ? env.EV_VERIFIED_SOURCE_TREE
  : git('rev-parse', 'HEAD^{tree}');
if (
  !/^[a-f0-9]{40}$/.test(commit ?? '') ||
  !/^[a-f0-9]{40}$/.test(tree ?? '') ||
  (archive && env.CONTEXT !== 'deploy-preview') ||
  (!archive && (env.COMMIT_REF !== commit || git('status', '--porcelain')))
)
  throw Error('Staging source identity unavailable');

const sha = (path: string) =>
  createHash('sha256').update(readFileSync(path)).digest('hex');
const source = {
  site_id: env.SITE_ID,
  deploy_id: env.DEPLOY_ID,
  context: env.CONTEXT,
  branch: env.BRANCH,
  commit,
  tree,
  source: archive ? 'verified-archive' : 'git',
  index_sha256: sha('dist/index.html'),
  synthetic_proof_sha256: sha('dist/test-email/proof.json'),
};
writeFileSync(
  'dist/test-email/source.json',
  JSON.stringify(source, null, 2) + '\n',
);
console.log('Contractor staging source', JSON.stringify(source));
