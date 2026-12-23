import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { checks, digest } from './checks.mjs';
import { readRepository } from './repository.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const scopeKeys = ['target', 'source', 'request', 'reviewer', 'authorization'];

// Only names from the contract enter the report. Never print a supplied value,
// unexpected key, path, parse error or original observation.
function compare(expected, value, path, result) {
  if (value === undefined || value === null) {
    result.blockers.push(`missing ${path}`);
    return;
  }
  if (object(expected) && object(value)) {
    if (Object.keys(value).some((key) => !Object.hasOwn(expected, key)))
      result.failures.push(`unexpected field in ${path}`);
    for (const [key, rule] of Object.entries(expected))
      compare(rule, value[key], `${path}.${key}`, result);
    return;
  }
  const match =
    typeof expected === 'function'
      ? expected(value)
      : isDeepStrictEqual(value, expected);
  if (match === undefined)
    result.blockers.push(`missing reference for ${path}`);
  else if (match) result.matched.push(path);
  else result.failures.push(`mismatch at ${path}`);
}

function readInput(path, common) {
  if (!path) return;
  let bytes;
  try {
    const stat = lstatSync(path);
    if (!stat.isFile() || stat.size > 1024 * 1024) {
      common.failures.push('expected a regular evidence file up to 1 MiB');
      return;
    }
    bytes = readFileSync(path);
  } catch {
    common.blockers.push('evidence file missing or unreadable');
    return;
  }
  common.evidence.push(`input sha256=${sha256(bytes)}`);
  try {
    const data = JSON.parse(
      new TextDecoder('utf-8', { fatal: true }).decode(bytes),
    );
    if (object(data)) return data;
  } catch {
    // A malformed packet must still yield all twelve results.
  }
  common.failures.push('invalid evidence JSON object');
}

export function evaluate(repo, data) {
  const { register } = repo;
  const shared = {
    failures: [...repo.failures],
    blockers: [...repo.blockers],
    matched: [],
  };
  const scope = object(data?.scope) ? data.scope : {};
  const records = object(data?.cases) ? data.cases : {};
  const cases = checks(register, scope, records);

  if (data) {
    compare(
      {
        kind: (v) => v === 'synthetic' || v === 'internal-review',
        scope: Object.fromEntries(scopeKeys.map((key) => [key, digest])),
        cases: (v) =>
          object(v) && Object.keys(v).every((key) => Object.hasOwn(cases, key)),
      },
      data,
      'input',
      shared,
    );
  }
  const validHeader = !shared.failures.length && !shared.blockers.length;
  const binding =
    validHeader && data
      ? sha256(JSON.stringify([data.kind, ...scopeKeys.map((k) => scope[k])]))
      : null;
  const results = [];
  for (const [id, check] of Object.entries(cases)) {
    const index = results.length;
    const row = {
      id,
      name: check.name,
      evidence: [`CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md:${80 + index}`],
      matched: [],
      failures: [...shared.failures],
      blockers: [...shared.blockers],
    };
    if (register) {
      const entry = register.acceptance[index];
      const roles =
        id === 'A01'
          ? register.roles
          : register.roles.filter((r) => r.acceptance_cases.includes(id));
      const unassigned = roles.filter(
        (r) => r.accountable_person === 'UNASSIGNED',
      ).length;
      row.evidence.push(
        `CYCLE31_OPERATIONAL_OWNER_DECISIONS.json#/acceptance/${index}=${entry.status}`,
        `${unassigned}/${roles.length} roles unassigned in register`,
      );
      if (entry.id !== id) row.failures.push('case register mismatch');
      if (id === 'A01') {
        const writers = register.writer_inventory.filter(
          (w) => w.installed_target_inventory === 'UNVERIFIED',
        );
        row.evidence.push(`${writers.length} writer categories unverified`);
      }
    }
    const record = records[id];
    if (record == null) {
      row.blockers.push(`missing evidence for ${check.needs}`);
    } else if (validHeader) {
      if (digest(record.artifact))
        row.evidence.push(`cases.${id} artifact sha256=${record.artifact}`);
      compare(
        { binding, artifact: digest, accepted: true, observed: check.observed },
        record,
        id,
        row,
      );
    }
    // A01–04 are independent preflight checks. No subsequent evidence can
    // clear a missing preflight, and A12 requires every preceding acceptance.
    const prerequisites =
      id === 'A12'
        ? results
        : index < 4
          ? []
          : results.slice(0, ['A06', 'A08', 'A09'].includes(id) ? 5 : 4);
    const pending = prerequisites.filter((r) => r.status !== 'PASS');
    if (pending.length)
      row.blockers.push(`awaiting ${pending.map((r) => r.id).join(', ')}`);
    row.status = row.failures.length
      ? 'FAIL'
      : row.blockers.length
        ? 'BLOCKED'
        : 'PASS';
    results.push(row);
  }
  const counts = { PASS: 0, FAIL: 0, BLOCKED: 0 };
  for (const row of results) counts[row.status]++;
  return {
    mode:
      data?.kind === 'synthetic'
        ? 'synthetic'
        : data?.kind === 'internal-review'
          ? 'internal-review'
          : 'repository',
    notice:
      'Offline evidence checks only. Hosted acceptance NOT_RUN. No release authorization.',
    evidence: repo.evidence,
    results,
    counts,
  };
}

function print(report) {
  console.log(`Contractor / ${report.mode} / ${report.notice}`);
  for (const fact of report.evidence) console.log(`  ${fact}`);
  for (const row of report.results) {
    const facts = [...row.evidence, ...row.failures, ...row.blockers];
    if (row.matched.length) facts.push(`${row.matched.length} fields matched`);
    console.log(
      `${row.id} ${row.status}  ${row.name} [${report.mode}] | ${facts.join(' | ')}`,
    );
  }
  const { PASS, FAIL, BLOCKED } = report.counts;
  console.log(
    `${report.results.length} checks / ${PASS} PASS / ${FAIL} FAIL / ${BLOCKED} BLOCKED`,
  );
}

if (import.meta.main) {
  let options;
  try {
    options = parseArgs({
      options: { json: { type: 'boolean' }, evidence: { type: 'string' } },
    }).values;
    if (options.evidence === '') throw Error();
  } catch {
    console.error(
      'Usage: node tests/operational/run.mjs [--json] [--evidence FILE]',
    );
    process.exit(1);
  }
  const repo = readRepository(root);
  const report = evaluate(repo, readInput(options.evidence, repo));
  if (options.json) console.log(JSON.stringify(report, null, 2));
  else print(report);
  process.exitCode = report.counts.FAIL ? 1 : report.counts.BLOCKED ? 2 : 0;
}
