import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { digest } from './checks.mjs';
import { evaluate } from './run.mjs';
import { readRepository } from './repository.mjs';

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const ids = Array.from(
  { length: 12 },
  (_, i) => 'A' + String(i + 1).padStart(2, '0'),
);
function bytes(path) {
  const stat = lstatSync(path);
  if (
    !stat.isFile() ||
    stat.size === 0 ||
    stat.size > 1048576 ||
    realpathSync(path) !== path
  )
    throw Error();
  return readFileSync(path);
}

// An independent reviewer pins the summary. Never fetch URLs, open a path
// supplied by a case or print an observation, an identity or a private path.
export function bundle(directory, pin) {
  const repo = readRepository(resolve(import.meta.dirname, '../..'));
  let data;
  try {
    const base = resolve(directory);
    const raw = bytes(join(base, 'review.json'));
    if (!digest(pin) || hash(raw) !== pin) throw Error();
    const input = JSON.parse(
      new TextDecoder('utf8', { fatal: true }).decode(raw),
    );
    if (
      input.kind !== 'internal-review' ||
      !input.cases ||
      typeof input.cases !== 'object' ||
      Array.isArray(input.cases)
    )
      throw Error();
    repo.evidence.push('independent review sha256=' + pin);
    const seen = new Set();
    for (const id of ids) {
      const row = input.cases[id];
      if (row == null) continue;
      if (!digest(row.artifact) || seen.has(row.artifact)) throw Error();
      seen.add(row.artifact);
      try {
        const actual = hash(bytes(join(base, id + '.evidence')));
        if (actual !== row.artifact) {
          row.artifact = false;
          continue;
        }
        repo.evidence.push(id + ' artifact bytes verified');
      } catch (error) {
        if (error.code === 'ENOENT') delete input.cases[id];
        else row.artifact = false;
      }
    }
    data = input;
  } catch {
    repo.failures.push(
      'Invalid internal review, digest, duplicate artifact or unsafe file',
    );
  }
  const report = evaluate(repo, data);
  return {
    ...report,
    notice:
      'Evidence file checks only. Independent review required. No automatic hosted credit.',
  };
}
if (import.meta.main) {
  if (process.argv.length !== 4) {
    console.error(
      'Usage: node tests/operational/bundle.mjs DIRECTORY REVIEW_SHA256',
    );
    process.exit(1);
  }
  const report = bundle(...process.argv.slice(2));
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.counts.FAIL ? 1 : report.counts.BLOCKED ? 2 : 0;
}
