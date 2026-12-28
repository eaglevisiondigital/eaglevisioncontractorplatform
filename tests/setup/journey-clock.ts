import { relative } from 'node:path';
import { afterAll, beforeAll, expect } from 'vitest';

// These scenarios review consent or cost records as of December 8, 28 or 29,
// 2026. Start on the journey's first day so a new record never postdates its
// review. Preserve elapsed time even when no timer fires between two records.
const scenarios = new Set([
  'tests/program-growth-workflow.test.ts',
  'tests/workflows/cycle6-independent-review.test.ts',
  'tests/cycle8-integration.test.ts',
  'tests/cycle8-maintenance-desk.test.ts',
  'tests/cycle9-integration.test.ts',
  'tests/cycle9-operating-addons.test.ts',
  'tests/cycle9-portfolio-maintenance.test.ts',
  'tests/cycle10-advanced-handoffs.test.ts',
  'tests/cycle10-follow-up-admission.test.ts',
  'tests/cycle10-integration.test.ts',
  'tests/cycle11-atomic-consent-lab.test.ts',
  'tests/cycle11-integration.test.ts',
  'tests/cycle11-sync-admission-review.test.ts',
  'tests/cycle12-consent-cancellation-review.test.ts',
  'tests/cycle12-external-proposal-lifecycle.test.ts',
  'tests/cycle12-integration.test.ts',
  'tests/cycle13-addon-review-desk.test.ts',
  'tests/cycle13-follow-up-readiness.test.ts',
  'tests/cycle13-integration.test.ts',
  'tests/cycle14-integration.test.ts',
  'tests/cycle14-maintenance-planning-continuity.test.ts',
  'tests/cycle14-source-bound-addons.test.ts',
  'tests/cycle15-addon-task-continuity.test.ts',
  'tests/cycle15-integration.test.ts',
  'tests/cycle15-maintenance-review-path.test.ts',
  'tests/cycle16-addon-readiness-guide.test.ts',
  'tests/cycle16-integration.test.ts',
  'tests/cycle16-retention-review-guide.test.ts',
  'tests/cycle17-addon-task-desk.test.ts',
  'tests/cycle17-integration.test.ts',
  'tests/cycle17-retained-maintenance-desk.test.ts',
  'tests/cycle18-independent-integration-review.test.ts',
  'tests/cycle18-maintenance-agenda.test.ts',
  'tests/cycle19-independent-integration-review.test.ts',
  'tests/cycle19-maintenance-saved-revisions.test.ts',
  'tests/cycle20-maintenance-renewal-evidence.test.ts',
  'tests/cycle21-maintenance-plan-correction.test.ts',
  'tests/cycle22-independent-integration-review.test.ts',
  'tests/cycle22-maintenance-requirements-review.test.ts',
  'tests/cycle23-independent-integration-review.test.ts',
  'tests/cycle23-maintenance-revision-requirements.test.ts',
  'tests/cycle24-plan-cancellation-review.test.ts',
  'tests/cycle26-maintenance-revalidation.test.ts',
  'tests/cycle33-maintenance-occurrence-custody.test.ts',
  'tests/cycle33-maintenance-review-reference-custody.test.ts',
]);
const file = expect.getState().testPath;
if (
  file &&
  scenarios.has(relative(process.cwd(), file).replaceAll('\\', '/'))
) {
  const SystemDate = Date;
  // Cycle 22 creates records in nested beforeAll hooks and reads them over
  // multiple tests. Keep a single clock across those tests, including their
  // own vi.unstubAllGlobals() calls, so a later review cannot predate setup.
  const original = Object.getOwnPropertyDescriptor(globalThis, 'Date')!;
  beforeAll(() => {
    const offset = SystemDate.now() - SystemDate.parse('2026-12-07T12:00:00Z');
    const now = () => SystemDate.now() - offset;
    class JourneyDate extends SystemDate {
      static override now = now;
      constructor(...args: ConstructorParameters<DateConstructor> | []) {
        if (args.length) super(...args);
        else super(now());
      }
    }
    Object.defineProperty(globalThis, 'Date', {
      ...original,
      value: JourneyDate,
    });
  });
  afterAll(() => {
    Object.defineProperty(globalThis, 'Date', original);
  });
}
