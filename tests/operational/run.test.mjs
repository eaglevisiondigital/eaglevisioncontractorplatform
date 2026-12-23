import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempDisposableSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { readRepository } from './repository.mjs';
import { evaluate } from './run.mjs';

const dir = import.meta.dirname;
const fixture = join(dir, 'synthetic.json');
const repo = readRepository(join(dir, '../..'));
const sample = JSON.parse(readFileSync(fixture, 'utf8'));
const ids = Array.from(
  { length: 12 },
  (_, i) => 'A' + String(i + 1).padStart(2, '0'),
);

function cli(...args) {
  const child = spawnSync(process.execPath, [join(dir, 'run.mjs'), ...args], {
    cwd: dir,
    encoding: 'utf8',
  });
  assert.equal(child.stderr, '');
  return child;
}

function change(edit) {
  const data = structuredClone(sample);
  edit(data.cases, data);
  const report = evaluate(repo, data);
  assert.deepEqual(
    report.results.map((row) => row.id),
    ids,
  );
  return Object.fromEntries(report.results.map((row) => [row.id, row]));
}

test('repository run is repeatable, reports evidence on every line and never promotes NOT_RUN', () => {
  const run = cli();
  assert.equal(run.status, 2);
  assert.equal(cli().stdout, run.stdout);
  const lines = run.stdout.split('\n').filter((line) => /^A\d\d /.test(line));
  assert.deepEqual(
    lines.map((line) => line.slice(0, 3)),
    ids,
  );
  for (const [i, line] of lines.entries()) {
    assert.match(line, / BLOCKED /);
    assert.ok(
      line.includes(`CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md:${80 + i}`),
    );
    assert.ok(line.includes(`#/acceptance/${i}=NOT_RUN`));
  }
  assert.match(lines[0], /11\/11 roles unassigned/);
  assert.match(lines[0], /10 writer categories unverified/);
});

test('all twelve fictional controls pass in a labeled offline run', () => {
  const run = cli('--evidence', fixture, '--json');
  assert.equal(run.status, 0);
  const report = JSON.parse(run.stdout);
  assert.equal(report.mode, 'synthetic');
  assert.match(report.notice, /Hosted acceptance NOT_RUN/);
  assert.deepEqual(report.counts, { PASS: 12, FAIL: 0, BLOCKED: 0 });
  assert.deepEqual(
    report.results.map((r) => r.id),
    ids,
  );
  for (const row of report.results) {
    assert.ok(row.matched.some((x) => x.startsWith(row.id + '.observed.')));
    assert.ok(
      row.evidence.some((s) => s.includes(sample.cases[row.id].artifact)),
    );
  }
});

const violations = {
  A01: (v) => (v.writers.Registrar.operator = v.owners['Independent reviewer']),
  A02: (v) => (v.denials.forgedMetadata = 'ALLOWED'),
  A03: (v) => (v.controls.defaultGrants = false),
  A04: (v) => (v.invalid.stalePublication = 'CLAIMED'),
  A05: (v) => (v.receiptCommit = v.commitIdentities[1]),
  A06: (v) => (v.successAt = v.independentDurableAt),
  A07: (v) => (v.executions = 2),
  A08: (v) => (v.operations.retries = 1),
  A09: (v) => v.fields.push('private'),
  A10: (v) => (v.authority.savepoint = 'RENEWED'),
  A11: (v) => (v.restored.fence = v.backup.schema),
  A12: (v) => (v.effects.payment = 1),
};
for (const id of ids) {
  test(`${id} distinguishes a counterexample from absent evidence`, () => {
    const failed = change((cases) => violations[id](cases[id].observed));
    assert.equal(failed[id].status, 'FAIL');
    assert.match(failed[id].failures.join(), /observed/);
    if (id !== 'A12') assert.equal(failed.A12.status, 'BLOCKED');
    const partial = change((cases) => delete cases[id]);
    assert.equal(partial[id].status, 'BLOCKED');
    assert.equal(partial.A12.status, 'BLOCKED');
    assert.ok(Object.values(partial).every((r) => r.status !== 'FAIL'));
  });
}

test('one missing field blocks dependents without masking a different failure', () => {
  const rows = change(({ A04, A05, A06, A11 }) => {
    delete A04.observed.binding.choice;
    delete A05.observed.receipt;
    delete A06.observed.independentDurableAt;
    delete A11.observed.backup.fence;
    A11.observed.cleanup = 'PENDING';
  });
  assert.equal(rows.A03.status, 'PASS');
  assert.equal(rows.A04.status, 'BLOCKED');
  assert.equal(rows.A06.status, 'BLOCKED');
  assert.equal(rows.A09.status, 'BLOCKED');
  assert.equal(rows.A11.status, 'FAIL');
  assert.equal(rows.A12.status, 'BLOCKED');
});

test('one scope, independent review, exact receipts and the accepted artifact set are required', () => {
  const rows = change(({ A01, A02, A03, A05, A08, A09, A12 }) => {
    A01.observed.owners['Independent fence custodian'] =
      A01.observed.owners['Canonical transaction operator'];
    A02.binding = A01.artifact;
    A03.accepted = false;
    A05.observed.pinnedConnections.fill(A01.artifact);
    A08.observed.authorizedRead = A02.artifact;
    A09.observed.receipt = A03.artifact;
    A12.observed.acceptedArtifacts.A05 = A03.artifact;
  });
  for (const id of ['A01', 'A02', 'A03', 'A05', 'A08', 'A09', 'A12'])
    assert.equal(rows[id].status, 'FAIL');
  const mislabeled = change((_, data) => (data.kind = 'internal-review'));
  assert.ok(Object.values(mislabeled).every((r) => r.status === 'FAIL'));
});

test('UNKNOWN is safe only with exact read-only reconciliation', () => {
  const rows = change(({ A08 }) => (A08.observed.authorizedRead = 'UNKNOWN'));
  assert.equal(rows.A08.status, 'PASS');
  const replay = change(({ A08 }) => {
    A08.observed.authorizedRead = 'UNKNOWN';
    A08.observed.operations.replacements = 1;
  });
  assert.equal(replay.A08.status, 'FAIL');
});

test('invalid data cannot truncate the run or leak arbitrary keys, values or paths', (t) => {
  const temp = mkdtempDisposableSync(join(tmpdir(), 'contractor-'));
  t.after(() => temp.remove());
  const path = join(temp.path, 'secret-marker.json');
  assert.equal(cli('--evidence', path).status, 2);
  const data = structuredClone(sample);
  data.cases.A06.observed.independentDurableAt = { toString: 'secret-marker' };
  data.cases.A08.observed['secret-marker'] = 'secret-marker';
  data.cases.A09.artifact = 'secret-marker';
  for (const body of [JSON.stringify(data), '{"secret-marker":', '[]']) {
    writeFileSync(path, body);
    const run = cli('--json', '--evidence', path);
    assert.equal(run.status, 1);
    assert.doesNotMatch(run.stdout, /secret-marker/);
    assert.equal(JSON.parse(run.stdout).results.length, 12);
  }
});

test('absent sources block and a changed manifest fails before its paths are read', (t) => {
  const temp = mkdtempDisposableSync(join(tmpdir(), 'contractor-'));
  t.after(() => temp.remove());
  assert.equal(evaluate(readRepository(temp.path), sample).counts.BLOCKED, 12);
  mkdirSync(join(temp.path, 'docs'));
  writeFileSync(
    join(temp.path, 'docs/CUSTOMER_BROKER_REVIEW.json'),
    '{"sources":[{"file":"secret-marker"}]}',
  );
  const report = evaluate(readRepository(temp.path), sample);
  assert.equal(report.counts.FAIL, 12);
  assert.doesNotMatch(JSON.stringify(report), /secret-marker/);
});
