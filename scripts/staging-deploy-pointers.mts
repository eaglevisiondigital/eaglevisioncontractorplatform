// Read only the Contractor staging site. Never follow a redirect with authorization.
import { execFileSync } from 'node:child_process';
import { resolveStagingPointers } from '../server/netlify/staging-pointers.ts';
const [branch, commit, context = 'deploy-preview', runId] =
  process.argv.slice(2);
if (
  !process.env.NETLIFY_AUTH_TOKEN ||
  !/^[0-9a-f]{40}$/.test(commit) ||
  !['deploy-preview', 'branch-deploy'].includes(context)
)
  throw Error('Use a Netlify-authenticated environment and a staging context');
const siteId = '757117d4-e660-40f2-8076-ddd207237006';
const result = await resolveStagingPointers(
  {
    siteId,
    ...(runId && {
      agent: {
        runId,
        tree: execFileSync(
          'git',
          ['--no-replace-objects', 'rev-parse', '--verify', commit + '^{tree}'],
          { encoding: 'utf8' },
        ).trim(),
      },
    }),
    branch,
    commit,
    context: context as 'deploy-preview' | 'branch-deploy',
  },
  async (url, signal) => {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + process.env.NETLIFY_AUTH_TOKEN },
      redirect: 'error',
      signal,
    });
    return {
      status: response.status,
      body: response.ok
        ? url.endsWith('?raw=true')
          ? await response.text()
          : await response.json()
        : null,
      link: response.headers.get('link'),
    };
  },
  AbortSignal.timeout(30_000),
);
console.log(JSON.stringify(result, null, 2));
if (result.branch.status !== 'MATCH' || result.published.status !== 'RESOLVED')
  process.exitCode = 1;
