import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const {
  verifyProtectedSources,
}: {
  verifyProtectedSources: (read: (path: string) => Buffer) => number;
} = await import(
  new URL('../../scripts/verify-cycle6-protected-sources.mjs', import.meta.url)
    .href
);

const config = 'supabase/config.toml';
const current = readFileSync(config, 'utf8');
function withChange(target: string, replacement: string) {
  return () =>
    verifyProtectedSources((path) =>
      path === target ? Buffer.from(replacement) : readFileSync(path),
    );
}

it('verifies all 128 frozen sources and the exact TEST config addition', () => {
  expect(verifyProtectedSources(readFileSync)).toBe(128);
});

it.each([
  ['changed baseline', '# new\n' + current],
  ['removed addition', current.slice(0, current.indexOf('\n# External TEST'))],
  ['changed addition', current.replace('nmi-test-ingress', 'other')],
  ['extra trailing bytes', current + '\n'],
])('rejects a %s in the protected config', (_, replacement) => {
  expect(withChange(config, replacement)).toThrow(
    'Protected source changed: ' + config,
  );
});

it('rejects unrelated protected changes and a rewritten manifest', () => {
  expect(withChange('README.md', '')).toThrow(
    'Protected source changed: README.md',
  );
  expect(
    withChange('docs/program/CYCLE4_PROTECTED_SOURCE.json', '{"files":[]}'),
  ).toThrow('Cycle 4 protected manifest changed');
});
