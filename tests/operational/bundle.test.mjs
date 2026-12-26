import { createHash } from 'node:crypto';
import {
  mkdtempDisposableSync,
  readFileSync,
  writeFileSync,
  unlinkSync,
  symlinkSync,
} from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bundle } from './bundle.mjs';

const hash = (x) => createHash('sha256').update(x).digest('hex');
function fixture(t) {
  const tmp = mkdtempDisposableSync(join(tmpdir(), 'review-'));
  t.after(() => tmp.remove());
  const path = tmp.path;
  const data = JSON.parse(
    readFileSync(join(import.meta.dirname, 'synthetic.json'), 'utf8'),
  );
  data.kind = 'internal-review';
  const s = data.scope;
  const binding = hash(
    JSON.stringify([
      data.kind,
      s.target,
      s.source,
      s.request,
      s.reviewer,
      s.authorization,
    ]),
  );
  for (const [id, row] of Object.entries(data.cases)) {
    const raw = 'private fictional evidence for ' + id;
    writeFileSync(join(path, id + '.evidence'), raw);
    row.artifact = hash(raw);
    row.binding = binding;
    if (id !== 'A12')
      data.cases.A12.observed.acceptedArtifacts[id] = row.artifact;
  }
  const save = () => {
    const raw = JSON.stringify(data);
    writeFileSync(join(path, 'review.json'), raw);
    return hash(raw);
  };
  return { path, data, save, pin: save() };
}
test('all twelve reviewed files, with no hosted credit or private bytes in output', (t) => {
  const { path, pin } = fixture(t);
  const report = bundle(path, pin);
  assert.equal(report.counts.PASS, 12);
  assert.doesNotMatch(JSON.stringify(report), /private fictional/);
});
test('cannot replace independent review, reuse one artifact or submit a synthetic packet', (t) => {
  const { path, pin, data, save } = fixture(t);
  assert.equal(bundle(path, hash(pin)).counts.FAIL, 12);
  data.kind = 'synthetic';
  assert.equal(bundle(path, save()).counts.FAIL, 12);
  data.kind = 'internal-review';
  data.cases.A02.artifact = data.cases.A01.artifact;
  assert.equal(bundle(path, save()).counts.FAIL, 12);
});
test('reject links, even to matching bytes', (t) => {
  const { path, pin } = fixture(t);
  const f = join(path, 'A01.evidence');
  const copy = join(path, 'copy');
  writeFileSync(copy, readFileSync(f));
  unlinkSync(f);
  symlinkSync(copy, f);
  assert.equal(bundle(path, pin).results[0].status, 'FAIL');
});
for (let i = 0; i < 12; i++)
  test('missing and modified artifact ' + (i + 1), (t) => {
    const { path, pin } = fixture(t);
    const file = join(path, 'A' + String(i + 1).padStart(2, '0') + '.evidence');
    unlinkSync(file);
    let report = bundle(path, pin);
    assert.equal(report.results[i].status, 'BLOCKED');
    assert.notEqual(report.results[11].status, 'PASS');
    writeFileSync(file, 'changed');
    report = bundle(path, pin);
    assert.equal(report.results[i].status, 'FAIL');
    assert.notEqual(report.results[11].status, 'PASS');
  });
