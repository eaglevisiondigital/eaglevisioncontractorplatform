# Round 6 browser GATE PACK

Run from an authenticated terminal for
`eaglevisiondigital/eaglevisioncontractorplatform`. Use a fresh checkout on
Ubuntu 24.04, Node 24, npm, and Docker for a disposable PostgreSQL 17 service.
Run on an isolated machine with ports 4173, 4206 and 5432 available on loopback.
Authenticate to GitHub through your own signed-in session. Allow the lockfile
package registry and the Playwright browser download hosts. No production,
preview deployment, contractor account, or payment integration is needed.

## Version and network record

On the Round 6 runner these were the only Chromium binaries found in the
system, toolchain, workspace and browser-cache search.

| Path                         | Exact version                                                  | Gate eligibility                          |
| ---------------------------- | -------------------------------------------------------------- | ----------------------------------------- |
| `/usr/bin/chromium`          | `Chromium 156.0.8078.79 built on Debian GNU/Linux 13 (trixie)` | Version differs from 156.0.8078.4.        |
| `/usr/lib/chromium/chromium` | `Chromium 156.0.8078.79`                                       | Same installed version and same mismatch. |

Playwright from the clean lockfile install pins `chromium` and
`chromium-headless-shell` at revision `1248`, version `156.0.8078.4`.
The canonical browser configuration has no executable path override.
Rehearsal at `4b5fa2bad7a5c276630537208cf4052f9d8e20f6` configures Python
and Vitest compatibility checks without a browser path or browser result.

The request covered `cdn.playwright.dev` and `storage.googleapis.com` to
download the pinned Chromium for PR #424, with package-manager access
preserved. The permission request returned turn-scoped `network.enabled=true`.
Both host probes still returned `curl: (56) CONNECT tunnel failed, response 403`.
The lockfile install succeeded with a writable npm cache
(`added 259 packages in 7s`). The actual pinned install exited 1 with
`Error: Download failed: server returned code 403 body 'Domain forbidden'`
for `https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip`
and ended with `Failed to install browsers`. This is a setup result. The
browser assertions had no result.

## Browser 1–3 on the Stage 2 branch

Use Bash. The commands in this section run from the fresh repository root.
Use this exact Stage 2 head for comparison. A later candidate needs a separate
run at its verified SHA using the workflow at that SHA.

```bash
set -euo pipefail
git clone --no-tags https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r6-gate
cd contractor-r6-gate
git fetch --no-tags origin '+refs/heads/*:refs/remotes/origin/*' refs/pull/424/head:refs/remotes/origin/r6-pack-pr424
git switch --detach d3592659004ae787966452d3fc1b2db8c6f34678
test "$(git rev-parse HEAD)" = d3592659004ae787966452d3fc1b2db8c6f34678
test "$(git rev-parse origin/codex/pr424-canonical-ci-fix)" = "$(git rev-parse HEAD)"
export PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r6-playwright"
npm ci --cache "$PWD/.git/r6-npm-cache"
npm run build
npx --no-install playwright install --with-deps chromium
node --input-type=module <<'NODE'
import { chromium } from 'playwright';
const browser = await chromium.launch();
try {
  console.log(browser.version());
  if (browser.version() !== '156.0.8078.4') process.exitCode = 1;
} finally {
  await browser.close();
}
NODE

status=0
for shard in 1 2 3; do
  dir="artifacts/foundation/browser-$shard"
  mkdir -p "$dir"
  if ! (
    node scripts/cycle33-foundation-evidence.mjs plan browser "$shard" &&
    PLAYWRIGHT_JSON_OUTPUT_NAME="$dir/results.json" \
      npx --no-install playwright test --shard="$shard/3" --reporter=list,json &&
    node scripts/cycle33-foundation-evidence.mjs validate browser "$shard"
  ) > "$dir/console.log" 2>&1; then
    status=1
  fi
  cat "$dir/console.log"
  if test -f "$dir/verified.json"; then
    node -e 'const {index,passed,declared_skipped,verdict}=require("./"+process.argv[1]); console.log({index,passed,declared_skipped,verdict});' "$dir/verified.json"
  fi
done
test "$status" = 0
```

A shard passes when the native Playwright command and the repo validator exit
zero and `verified.json` records `EXACT_SHARD_COMPLETE`. The validator compares
the planned IDs, declared skips and actual outcomes, and rejects flaky or
unexpected results. Archive `artifacts/foundation/browser-*/`, console logs
and `test-results/` with the full head SHA. Passing stdout for these three
shards has yet to be retrieved. The quoted verdict is the validator's
success criterion. Downstream coverage consumes all three shard records
along with the eight application records and genuine preflight, application
and browser job results as specified by
`.github/workflows/cycle33-foundation-runtime.yml` at the test head.

The local planner collected 201, 189 and 189 tests for shards 1, 2 and 3
with zero declared skips on the original head. An initial collection from
the thin checkout returned `Incomplete or changed native Foundation evidence`
and recorded `MISSING_GIT_OBJECT` and `SOURCE_GUARD`. Collection succeeded
after the required history was available, so keep a complete clone even when
running only one shard.

## PR #424 original unsharded browser check

If the unmodified PR #424 gate is being verified separately, use another
fresh checkout and verify `5699489e3015207f7a167b350776c129ae294198` before
installing dependencies.

```bash
set -euo pipefail
git clone --no-tags https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r6-original
cd contractor-r6-original
git fetch --no-tags origin '+refs/heads/*:refs/remotes/origin/*' refs/pull/424/head:refs/remotes/origin/r6-pack-pr424
git switch --detach 5699489e3015207f7a167b350776c129ae294198
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/r6-pack-pr424)"
export PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r6-playwright"
npm ci --cache "$PWD/.git/r6-npm-cache"
npx --no-install playwright install --with-deps chromium
npm run test:browser | tee .git/r6-original-browser.log
```

The original browser check passes when the build and full native test command
exit zero. Preserve console summary and test artifacts. Compare against the
results from this exact head. The synthetic compatibility rehearsal did not
exercise the original browser check.
At the original head, `npm run build` completed with `✓ built in 913ms`
and native listing printed `Total: 579 tests in 32 files`. A listing
confirms selection only.

## PostgreSQL 17 browser-bearing job

Start from the Stage 2 checkout after installing the pinned browser. Apply
the same procedure in a fresh checkout for subsequent heads and retain each
run's output independently. Use a disposable local synthetic database.

```bash
set -euo pipefail
export PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r6-playwright"
export CI=true EV_TEST_PG_CI=true EV_CUSTOMER_REQUEST_BROWSER=true
pg_container=$(docker run --rm -d -p 127.0.0.1:5432:5432 --env-file <(
  awk '/^[[:space:]]+POSTGRES_(USER|PASSWORD|DB): /{
    sub(/^[[:space:]]+/, ""); sub(/: /, "="); print
  }' .github/workflows/ci.yml
) postgres:17)
trap 'docker stop "$pg_container" >/dev/null' EXIT
ready() {
  docker exec "$pg_container" sh -c 'pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
}
for attempt in $(seq 1 30); do
  if ready; then break; fi
  sleep 1
done
ready
node scripts/prepare-ci-db.mjs
npm run types:check
npx --no-install vitest run tests/database | tee .git/r6-postgres17-browser.log
```

The job passes when the native PostgreSQL suite exits zero and its browser
case, `actual native customer form to persisted staff queue is responsive
and accessible across all brands`, executes successfully. It should emit
previews under `artifacts/property/customer-requests-native-*.png`. Keep
the full suite output and the preview files. To get a named case result
when the default reporter only emits file totals, append
`--reporter=verbose` to the Vitest invocation in a separate fresh run.

For the recorded Round 5 readiness remainder, the bundle gives the count
of six but no individual check identifiers, commands or head. The bundle
also gives a count of 18 remaining Playwright tests without an identity
list. Neither count identifies a native shard or the PostgreSQL browser
case by itself. Match the Round 5 selection record to these new outputs
before marking those subsets complete.

The repository's original head has two identifiable file groups with these
counts. Run the commands below from the original checkout after installing
the browser. Each passes when Playwright exits zero with its listed case
count and no skipped, failed or flaky cases. These selections are independently
identifiable local evidence and need historical selection confirmation before
comparison to Round 5.

```bash
npm run build
npx --no-install playwright test tests/browser/release.spec.ts --reporter=list
npx --no-install playwright test tests/browser/customer-change-requests.spec.ts --reporter=list
```

The release selection has 6 cases across desktop, tablet and mobile. The
customer change request selection has 18 cases across the same projects.

Environment names used by this pack include `PLAYWRIGHT_BROWSERS_PATH`,
`PLAYWRIGHT_JSON_OUTPUT_NAME`, `CI`, `EV_TEST_PG_CI`,
`EV_CUSTOMER_REQUEST_BROWSER`, `POSTGRES_USER`, `POSTGRES_PASSWORD`,
and `POSTGRES_DB`. The PostgreSQL command uses the repository's fixture-only
profile from `.github/workflows/ci.yml` and `scripts/prepare-ci-db.mjs`.
