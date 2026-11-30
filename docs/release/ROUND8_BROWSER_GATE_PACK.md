# Round 8 browser gate pack

Use an authenticated terminal with a clean repository checkout, Ubuntu 24.04, Node 24, npm, and Docker for the optional disposable local PostgreSQL 17 profile. Run from the repository root with ports 4173, 4206, and 5432 available on loopback. Browser installation uses the pinned lockfile, the standard package registry, and the exact managed browser download hosts.

## Established gate state

Round 7's exact candidate completed hosted Browser 1, 2, and 3 with `202 passed (13.0m)`, `186 passed (15.6m)`, and `194 passed (5.3m)`. The Round 7 local pinned browser scopes were still open. Their installer returned HTTP 403 after the turn card cleared. The Round 7 system-browser diagnostic reported 23 passing cases and a mobile screenshot timeout on the 24th case. The diagnostic used Chromium `156.0.8078.79`. [Round 7 candidate jobs](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105) · [Round 7 local gate pack](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/8de3ff720d16b4059b84c609412decd34c98fcf8/docs/release/ROUND7_BROWSER_GATE_PACK.md)

| Local executable             | Exact `--version` output                                       | Eligibility for pin                |
| ---------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| `/usr/bin/chromium`          | `Chromium 156.0.8078.79 built on Debian GNU/Linux 13 (trixie)` | Ineligible for pin `156.0.8078.4`. |
| `/usr/lib/chromium/chromium` | `Chromium 156.0.8078.79`                                       | Ineligible for pin `156.0.8078.4`. |

System paths, both standard Playwright cache roots, and workspace and bundled toolchain locations yielded those two executable paths. The bundled Playwright library declares Chromium `143.0.7499.4` and supplied no installed binary. The project's `playwright install --dry-run chromium` emitted Chrome for Testing and Chrome Headless Shell `156.0.8078.4`, both revision `1248`. The official MCR manifest endpoints for the exact Playwright package's `v1.64.1-noble` and `v1.64.1-jammy` tags returned HTTP 404. The same endpoint for the older `v1.56.1-noble` tag returned HTTP 200 as a registry connectivity control.

After the turn card cleared, both exact host probes returned `curl: (56) CONNECT tunnel failed, response 403`. The lockfile installer repeated this download five times and exited 1.

```text
Downloading Chrome for Testing 156.0.8078.4 (playwright chromium v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
Error: Download failed: server returned code 403 body 'Domain forbidden'. URL: https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
Failed to install browsers
Error: Failed to download Chrome for Testing 156.0.8078.4 (playwright chromium v1248), caused by
Error: Download failure, code=1
```

The managed runtime reported the current state as restricted and enforced, with the `package_managers` preset and zero custom hosts. The effective allowlist excludes `cdn.playwright.dev` and `storage.googleapis.com`. A request to add exactly those two hosts while retaining the preset returned `INVALID_ARGUMENT` and `Could not verify the selected instance. No settings changed.` The implicit-current-instance retry returned the same response. Neither response opened an observable approval card or applied a setting.

**ACCESS-GATED at AG-1 local browser provisioning.** The access-consuming step is installing exact Chromium and headless shell for Stage 2 local Browser 1–3, PR #424 local unsharded browser, the native PostgreSQL browser case, and pinned browser readiness. The managed environment holder can install the exact package under the path below or apply the two exact egress entries while retaining the package manager preset. Local browser collection reached these exact native plans.

```json
{"index":1,"full":579,"selected":201,"native_status_total":201,"declared_skips":0,"other_status":0}
{"index":2,"full":579,"selected":189,"native_status_total":189,"declared_skips":0,"other_status":0}
{"index":3,"full":579,"selected":189,"native_status_total":189,"declared_skips":0,"other_status":0}
```

### Card register

| Card       | Exact request                                                                                                                                                                                               | Scope                                                                                                                                           | Closing state                                                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R8-4-NET-1 | Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 for PR #424’s local CI gate (Browser 1–3 and browser-dependent readiness), preserving package-manager domains. | Turn network permission for download of the pinned browser, with only the two named hosts in the request and package-manager domains preserved. | Cleared. The permission result was `{"permissions":{"network":{"enabled":true},"file_system":null},"scope":"turn"}`. The managed proxy still returned HTTP 403. |

## Stage 2 Browser 1–3

Set `R8_4_HEAD` to the full GitHub-resolved handoff head in the closing report. The branch carries documentation over the admitted Stage 2 executable source. If a separately reviewed correction supplies new executable bytes, use that exact independently resolved checkout for its own acceptance run with its own workflow.

```bash
set -euo pipefail
umask 022
: "${R8_4_HEAD:?Set the full codex/r8-4 SHA from the closing report}"
git clone --no-tags --no-single-branch \
  https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r8-gate
cd contractor-r8-gate
git fetch --no-tags origin 'refs/pull/424/head:refs/remotes/origin/r8-pack-pr424'
test "$(git ls-remote origin refs/heads/codex/r8-4 | cut -f1)" = "$R8_4_HEAD"
test "$(git rev-parse 'origin/codex/r8-4^{commit}')" = "$R8_4_HEAD"
git switch --detach "$R8_4_HEAD"
test "$(git rev-parse HEAD)" = "$R8_4_HEAD"
git diff --exit-code d3592659004ae787966452d3fc1b2db8c6f34678 HEAD -- . ':!docs'
export CI=true PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r8-playwright"
npm ci --cache "$PWD/.git/r8-npm-cache"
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
  if (
    node scripts/cycle33-foundation-evidence.mjs plan browser "$shard" &&
    PLAYWRIGHT_JSON_OUTPUT_NAME="$dir/results.json" \
      npx --no-install playwright test --shard="$shard/3" --reporter=list,json &&
    node scripts/cycle33-foundation-evidence.mjs validate browser "$shard"
  ) > "$dir/console.log" 2>&1; then
    node -e 'const {index,passed,declared_skipped,verdict}=require("./"+process.argv[1]); console.log({index,passed,declared_skipped,verdict}); if(verdict!=="EXACT_SHARD_COMPLETE") process.exitCode=1' "$dir/verified.json"
  else
    status=1
  fi
  cat "$dir/console.log"
done
test "$status" -eq 0
```

Pin verification expects `156.0.8078.4` and exit zero. Each native runner and validator must exit zero. For admitted Stage 2, expected counts are 201, 189 and 189 respectively, with zero declared skips and the validator's `EXACT_SHARD_COMPLETE`. Keep native logs, JSON results, and previews under the exact tested head.

## PR #424 unsharded browser and readiness

Run these commands in a separate fresh checkout, using the clone instructions above but checking out the independently verified original PR head. Keep results under its own exact SHA and reuse the downloaded browser path only after the version probe.

```bash
set -euo pipefail
umask 022
git fetch --no-tags origin 'refs/pull/424/head:refs/remotes/origin/r8-pack-pr424'
test "$(git rev-parse origin/r8-pack-pr424)" = 5699489e3015207f7a167b350776c129ae294198
git switch --detach 5699489e3015207f7a167b350776c129ae294198
export CI=true
: "${PLAYWRIGHT_BROWSERS_PATH:?Use the verified Stage 2 browser path}"
npm ci --cache "$PWD/.git/r8-npm-cache"
npm run test:browser | tee .git/r8-original-browser.log
npx --no-install playwright test tests/browser/release.spec.ts --reporter=list | tee .git/r8-release-browser.log
npx --no-install playwright test tests/browser/customer-change-requests.spec.ts --reporter=list | tee .git/r8-customer-requests-browser.log
```

The full original Playwright selection expects 579 cases and zero failed or flaky results. The two named selections expect 6 and 18 passing cases respectively across desktop, tablet and mobile. The historical Round 5 six-check readiness selection is still missing its exact case list under SG-3. These current selections are named so their results can be compared when the original selection becomes available.

## PostgreSQL 17 browser-bearing gate

Run from the prepared Stage 2 repository root. Start a disposable loopback-only database and load only the checked-in synthetic CI service configuration.

```bash
set -euo pipefail
umask 022
export CI=true EV_TEST_PG_CI=true EV_CUSTOMER_REQUEST_BROWSER=true
: "${PLAYWRIGHT_BROWSERS_PATH:?Use the verified Stage 2 browser path}"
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
npx --no-install vitest run tests/database --reporter=verbose | tee .git/r8-postgres17-browser.log
```

The full test invocation must exit zero with the named browser case `actual native customer form to persisted staff queue is responsive and accessible across all brands` passing. Save its `artifacts/property/customer-requests-native-*.png` and terminal result. The previous exact-candidate hosted profile reported `Test Files 29 passed (29)` and `Tests 740 passed | 1 skipped (741)`. This local profile consumes the browser prerequisite directly. [Round 7 hosted PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46308965105/job/141490732136)

The referenced environment variable names are `R8_4_HEAD`, `CI`, `PLAYWRIGHT_BROWSERS_PATH`, `PLAYWRIGHT_JSON_OUTPUT_NAME`, `EV_TEST_PG_CI`, `EV_CUSTOMER_REQUEST_BROWSER`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB`. Connected Auth/MFA consumes AG-1 provisioning, candidate preview consumes AG-2, and the hosted canonical acceptance consumes HG-1 under AG-6.
