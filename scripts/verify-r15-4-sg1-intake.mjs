import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { posix } from 'node:path';

// Run from the root of a disposable, independently reviewed target worktree.
const git = (...args) =>
  execFileSync(
    'git',
    ['--no-replace-objects', '--literal-pathspecs', ...args],
    {
      maxBuffer: 32 * 1024 * 1024,
    },
  );

function fileFingerprint(location, path) {
  const entries = (
    location === 'before'
      ? git('ls-tree', '-z', '--full-tree', 'HEAD', '--', path)
      : git('ls-files', '--stage', '-z', '--', path)
  )
    .toString()
    .split('\0')
    .filter(Boolean);
  if (entries.length === 0) return null;

  assert.equal(entries.length, 1, `Expected one Git entry for ${path}`);
  const split = entries[0].indexOf('\t');
  const [mode, second, third] = entries[0].slice(0, split).split(' ');
  assert.equal(
    entries[0].slice(split + 1),
    path,
    `Unexpected Git path for ${path}`,
  );
  if (location === 'before') {
    assert.equal(second, 'blob', `Expected a base blob for ${path}`);
  } else {
    assert.equal(
      third,
      '0',
      `Expected a non-conflicted staged blob for ${path}`,
    );
  }
  const object = location === 'before' ? third : second;
  const sha256 = createHash('sha256')
    .update(git('cat-file', 'blob', object))
    .digest('hex');
  return { mode, sha256 };
}

function reviewedPaths(rows, section) {
  assert(Array.isArray(rows), `Expected reviewed ${section} rows`);
  const paths = new Set();
  for (const { path, before, after } of rows) {
    assert(
      typeof path === 'string' &&
        path !== '.' &&
        path !== '..' &&
        !path.startsWith('../') &&
        !path.startsWith('/') &&
        !/[\r\n\t\0]/.test(path) &&
        posix.normalize(path) === path,
      `Invalid reviewed path in ${section}`,
    );
    assert(!paths.has(path), `Duplicate reviewed path in ${section}: ${path}`);
    paths.add(path);
    for (const [location, expected] of [
      ['before', before],
      ['after', after],
    ]) {
      if (expected !== null) {
        assert(
          /^(100644|100755|120000)$/.test(expected?.mode),
          `Invalid mode for ${path}`,
        );
        assert(
          /^[a-f0-9]{64}$/.test(expected?.sha256),
          `Invalid SHA-256 for ${path}`,
        );
      }
      assert.deepEqual(
        fileFingerprint(location, path),
        expected,
        `Unreviewed ${location} fingerprint for ${path}`,
      );
    }
  }
  return [...paths].sort();
}

try {
  const reviewFile = process.argv[2];
  assert(
    reviewFile && process.argv.length === 3,
    'Usage: node verify-r15-4-sg1-intake.mjs <authenticated-review.json>',
  );
  const { target, tree, changes, bindings } = JSON.parse(
    readFileSync(reviewFile, 'utf8'),
  );
  assert(/^[a-f0-9]{40}$/.test(target), 'Expected a full reviewed base commit');
  assert(/^[a-f0-9]{40}$/.test(tree), 'Expected a full reviewed staged tree');
  assert.equal(
    git('rev-parse', 'HEAD').toString().trim(),
    target,
    'Wrong base checkout',
  );
  assert.equal(
    git('rev-parse', '--show-prefix').toString().trim(),
    '',
    'Run at the worktree root',
  );
  git('diff', '--quiet');
  git('diff', '--cached', '--check');
  assert.equal(
    git('write-tree').toString().trim(),
    tree,
    'Unreviewed staged tree',
  );

  const stagedPaths = git(
    'diff',
    '--cached',
    '--name-only',
    '--no-renames',
    '-z',
    'HEAD',
    '--',
  )
    .toString()
    .split('\0')
    .filter(Boolean)
    .sort();
  assert(stagedPaths.length > 0, 'Expected a nonempty staged change');
  assert.deepEqual(
    reviewedPaths(changes, 'changes'),
    stagedPaths,
    'Unreviewed changed-path inventory',
  );
  assert.equal(
    reviewedPaths(bindings, 'bindings').length,
    3,
    'Expected all three approved binding rows',
  );
  assert(
    bindings.every(({ before, after }) => before && after),
    'Expected both preimage and postimage for each binding',
  );
  process.stdout.write(
    `SG-1 staged verification PASS at ${target}, tree ${tree}, ${stagedPaths.length} changed paths, 3 bindings\n`,
  );
} catch (error) {
  process.stderr.write(`SG-1 staged verification FAIL: ${error.message}\n`);
  process.exitCode = 1;
}
