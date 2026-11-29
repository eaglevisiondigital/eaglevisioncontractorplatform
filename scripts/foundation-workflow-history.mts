import { execFileSync } from 'node:child_process';

// The last canonical Foundation workflow before it adopted the launch job layout.
export const originalFoundationSource =
  '5699489e3015207f7a167b350776c129ae294198';

export function workflowAt(source: string, path = '.github/workflows/ci.yml') {
  return execFileSync('git', [
    '--no-replace-objects',
    'show',
    `${source}:${path}`,
  ]);
}

export function originalFoundationWorkflow() {
  return workflowAt(originalFoundationSource);
}
