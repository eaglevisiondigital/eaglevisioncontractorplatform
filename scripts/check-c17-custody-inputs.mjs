import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import { preflight } from '../proposals/c17-launch-integration/qualify.mjs';
import {
  rows,
  sha,
  verifyContext,
  verifyLineage,
} from '../proposals/c17-launch-integration/retained-fixture.mjs';

function fingerprint(path) {
  let info;
  try {
    info = lstatSync(path);
  } catch (error) {
    if (error.code === 'ENOENT') return 'missing';
    return `cannot inspect (${error.code ?? error.message})`;
  }
  const mode = info.mode.toString(8);
  if (!info.isFile() || mode !== '100644') return `invalid mode ${mode}`;
  try {
    return `${mode} ${sha(readFileSync(path))}`;
  } catch (error) {
    return `cannot read (${error.code ?? error.message})`;
  }
}

async function check(label, verify) {
  try {
    const result = await verify();
    console.log(
      `${label}\tPASS${typeof result === 'string' ? ` (${result})` : ''}`,
    );
    return result;
  } catch (error) {
    console.error(`${label}\tFAIL\t${error.message}`);
    process.exitCode = 1;
  }
}

for (const [path, before, after] of rows) {
  const actual = fingerprint(path);
  const legacy = before ? `100644 ${before}` : 'missing';
  const integrated = `100644 ${after}`;
  const match =
    actual === integrated
      ? 'integrated'
      : actual === legacy
        ? 'legacy'
        : 'mismatch';
  console.log(`${path}\t${match}\t${actual}`);
  if (match === 'mismatch')
    console.log(`  expected legacy ${legacy}, integrated ${integrated}`);
}

const lineage = await check('C17 historical Git lineage', verifyLineage);
const mode = await check('C17 working-tree bundle', verifyContext);
if (lineage && mode) {
  await check('C17 integrated collection inputs', async () => {
    assert.equal(
      mode,
      'integrated',
      'The five-suite selection requires the integrated C17 bundle',
    );
    const result = await preflight();
    assert.equal(result.canonicalMode, mode, 'Stable C17 bundle required');
  });
}
