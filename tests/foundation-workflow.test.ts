import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { verifiedFoundationBaseline } from '../scripts/verified-foundation-baseline.mjs';

const active = readFileSync('.github/workflows/ci.yml', 'utf8');
it('retains Foundation triggers and the entire PostgreSQL job across the split', () => {
  const original = verifiedFoundationBaseline().toString('utf8');
  expect(active.split('jobs:\n')[0]).toBe(original.split('jobs:\n')[0]);
  expect(active.split('  postgres17:\n')[1]).toBe(
    original.split('  postgres17:\n')[1],
  );
  expect(active).toContain('needs: [preflight, application, browser]');
  expect(active).toContain('shard: [1, 2, 3, 4, 5, 6, 7, 8]');
  expect(active).toContain('shard: [1, 2, 3]');
  expect(active).toContain('npm test -- --shard=${{ matrix.shard }}/8');
  expect(active).toContain('npx playwright test --shard=${{ matrix.shard }}/3');
  expect(active).not.toMatch(
    /--(?:exclude|testNamePattern|retry|testTimeout)|continue-on-error/,
  );
});

it.each([
  'npm run lint',
  'npm run staging:plan',
  'npm run test:recovery',
  'npx playwright test',
  'npm test --',
  'postgres17:',
  'needs: [preflight, application, browser]',
])(
  'rejects changes to %s in the active workflow even with an intact original',
  (step) => {
    expect(() =>
      verifiedFoundationBaseline(() =>
        Buffer.from(active.replace(step, 'changed')),
      ),
    ).toThrow('Foundation workflow changed');
  },
);
