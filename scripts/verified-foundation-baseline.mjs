// Historical feature reviews pin the single-runner workflow. Require the
// exact successor as well, including its triggers, matrices and verify gate.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const path = '.github/workflows/ci.yml';
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');

export function verifiedFoundationBaseline(read = readFileSync) {
  const current = read(path);
  if (
    digest(current) !==
    'e8a3b26cd8f2b34cb36fa28106ad7ef963f2c220987f53abe1140f012b5cd570'
  )
    throw Error('Foundation workflow changed');
  const original = execFileSync('git', [
    '--no-replace-objects',
    'show',
    '9621674530b45aac2b07e872b1031995a3c9c9c2:' + path,
  ]);
  if (
    digest(original) !==
    'df337433bfde1768ccbe396326793559f21113aa7c24e37fbd5955c4c29f87be'
  )
    throw Error('Original Foundation workflow changed');
  return original;
}
