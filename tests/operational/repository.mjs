import { createHash } from 'node:crypto';
import { lstatSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';

// Review baseline f637e5a. Only a byte-for-byte matching manifest may name files.
export function readRepository(root) {
  const evidence = [];
  const failures = [];
  const blockers = [];

  function verify(file, sha256, report = true) {
    const path = resolve(root, file);
    let data;
    try {
      const stat = lstatSync(path);
      if (!stat.isFile() || realpathSync(path) !== path) {
        failures.push(`${file} must be a regular file without symlinks`);
        return null;
      }
      if (stat.size > 1024 * 1024) {
        failures.push(`${file} exceeds the reviewed file size limit`);
        return null;
      }
      data = readFileSync(path);
    } catch {
      blockers.push(`${file} missing or unreadable`);
      return null;
    }
    if (createHash('sha256').update(data).digest('hex') !== sha256) {
      failures.push(`${file} SHA-256 mismatch`);
      return null;
    }
    if (report) evidence.push(`${file} sha256=${sha256}`);
    return data;
  }

  function manifest(path, sha256) {
    const data = verify(path, sha256);
    return data && JSON.parse(data);
  }

  function group(label, entries, prefix = '') {
    let count = 0;
    let bytes = 0;
    for (const { file, sha256 } of entries) {
      const data = verify(prefix + file, sha256, false);
      if (data) {
        count++;
        bytes += data.length;
      }
    }
    evidence.push(
      `${label} verified ${count}/${entries.length} files, ${bytes} bytes`,
    );
  }

  verify(
    'docs/program/CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.md',
    'ecca4d3c95f32878b541a00b6a46974071ed867203e152f7dac6ba8a2b3f4ee9',
  );
  const register = manifest(
    'docs/program/CYCLE31_OPERATIONAL_OWNER_DECISIONS.json',
    '48bb57c484ca1c3e0f5145f19d83dab327afec0792be1987e2bc743b3e96f43e',
  );
  if (register)
    evidence.push(
      `Register hosted_acceptance_authorized=${register.hosted_acceptance_authorized}, ${register.decision_groups.map(({ id, status }) => id + '=' + status).join(', ')}`,
    );
  const broker = manifest(
    'docs/CUSTOMER_BROKER_REVIEW.json',
    '998b7ad32caf8d5b334317204a93b628d53cf893c1deb66598cca032979510fb',
  );
  if (broker) group('Broker sources', broker.sources);
  const requests = manifest(
    'docs/CUSTOMER_REQUESTS_FORWARD_REVIEW.json',
    '666970070f216c915b1db232e8b6feb68422f1e43721f9e946c44e0b648f442c',
  );
  if (requests) {
    verify(requests.proposal.file, requests.proposal.sha256);
    const dir = 'supabase/migrations';
    group(dir, requests.dependencies, dir + '/');
    try {
      const known = new Set(requests.dependencies.map(({ file }) => file));
      if (readdirSync(resolve(root, dir)).some((file) => !known.has(file)))
        failures.push('Unexpected entry in supabase/migrations');
    } catch {
      blockers.push('Cannot read the migration inventory');
    }
  }
  verify(
    'src/lib/customer-requests.ts',
    '4da5caa8e48ef723a5068338768b62fd175519a8d91a5c187ea04873673ebe9a',
  );
  return { register, evidence, failures, blockers };
}
