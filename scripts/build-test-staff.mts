import { build } from 'vite';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { assertIsolatedBuild } from '../server/staging/build-policy.ts';

const env = process.env;
assertIsolatedBuild(env);
const ref = env.EV_STAFF_TEST_PROJECT_REF;
if (
  env.CONTEXT !== 'deploy-preview' ||
  env.SITE_ID !== '757117d4-e660-40f2-8076-ddd207237006' ||
  env.BRANCH !== 'codex/contractor-branding-preview-20261227' ||
  !ref ||
  !/^[a-z]{20}$/.test(ref) ||
  // Pin this preview to the approved project, even if both variables drift.
  createHash('sha256').update(ref).digest('hex') !==
    '416e8fb16dfdfe3b7ece3648bfa916a8a56bd06d93f817b888b3f78ec926c30b' ||
  env.VITE_SUPABASE_URL !== 'https://' + ref + '.supabase.co' ||
  !env.VITE_SUPABASE_PUBLISHABLE_KEY?.startsWith('sb_publishable_')
)
  throw Error('Isolated TEST staff preview and publishable client required');
await build({
  configFile: false,
  envFile: false,
  root: resolve('src/components/staging'),
  base: '/test-staff/',
  publicDir: false,
  define: { __STAFF_TEST_PROJECT__: JSON.stringify(ref) },
  build: { outDir: resolve('dist/test-staff'), emptyOutDir: false },
});
