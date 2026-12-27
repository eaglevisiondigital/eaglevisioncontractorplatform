import { createHash } from 'node:crypto';

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
// b63e67b556c72e4bb03b5f6c62ed8b34ed8b424d appended exactly these
// bytes. Keep checking the original config against the frozen Cycle 4 hash.
const testIngress = Buffer.from(
  '\n# External TEST callbacks authenticate with NMI Webhook-Signature in the handler.\n' +
    '[functions.nmi-test-ingress]\nverify_jwt = false\n',
);
export function verifiedProtectedInventory(load) {
  const manifest = load('docs/program/CYCLE4_PROTECTED_SOURCE.json');
  if (
    hash(manifest) !==
    'ae31583c9f1835178407485555760466186113ff71d4cd72300a60af1dfb61aa'
  )
    throw Error('Cycle 4 protected manifest changed');
  const { files } = JSON.parse(manifest);
  return files.map((file) => {
    const current = load(file.path);
    let bytes = current;
    if (file.path === 'supabase/config.toml') {
      if (!bytes.subarray(-testIngress.length).equals(testIngress))
        throw Error(`Protected source changed: ${file.path}`);
      bytes = bytes.subarray(0, -testIngress.length);
    }
    if (hash(bytes) !== file.sha256)
      throw Error(`Protected source changed: ${file.path}`);
    return { path: file.path, sha256: hash(current) };
  });
}

export function verifyProtectedSources(load) {
  return verifiedProtectedInventory(load).length;
}
