# Round 9 browser gate pack

Use a clean authenticated terminal on Ubuntu 24.04, Node 24 and npm. The
local PostgreSQL browser profile additionally uses Docker and a disposable
loopback database. Keep ports 4173, 4206 and 5432 on loopback for the
corresponding profiles.

## Pin and policy evidence

| Local executable             | Exact version output                                           | Pin       |
| ---------------------------- | -------------------------------------------------------------- | --------- |
| `/usr/bin/chromium`          | `Chromium 156.0.8078.79 built on Debian GNU/Linux 13 (trixie)` | Different |
| `/usr/lib/chromium/chromium` | `Chromium 156.0.8078.79`                                       | Different |

The system executable paths, both standard Playwright cache locations,
workspaces and bundled toolchain locations yielded no installed Chromium
`156.0.8078.4` or matching headless shell. The checked-in npm lock installed
259 packages and the bundled Playwright 1.64.1 installer selected
`Chrome for Testing 156.0.8078.4 (playwright chromium v1248)` and
`Chrome Headless Shell 156.0.8078.4 (playwright chromium-headless-shell v1248)`.

The Round 8 turn-level approval R8-4-NET-1 requested the following.

> Allow cdn.playwright.dev and storage.googleapis.com to download pinned Chromium 156.0.8078.4 for PR #424’s local CI gate (Browser 1–3 and browser-dependent readiness), preserving package-manager domains.

Its cleared response was
`{"permissions":{"network":{"enabled":true},"file_system":null},"scope":"turn"}`.
The Round 8 closing evidence separately gated local Browser 1–3, the local
PR #424 unsharded browser run, the local native PostgreSQL browser case and
pinned browser readiness. The hosted candidate and Stage 2 groups ran their
own pinned binaries. [Round 8 browser gate and card](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/78ba46dc0dd78dd0d06de36b0c33318967993f7f/docs/release/ROUND8_BROWSER_GATE_PACK.md) · [Round 8 closing record](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6159f80a4e1345db48d0650de7b1725fb1c7c03f/docs/release/R8_6_FINAL_ACCEPTANCE.md#round-8-test-matrix)

The current managed environment status returned `observations_current: true`,
`mode: restricted`, `state: enforced`, `allowed_hosts: []`, and
`presets: ["package_managers"]`. Its effective allowlist omitted both pinned
download hosts. Fresh inherited-proxy requests to both exact archive URLs
returned these lines.

```text
HTTP/1.1 403 Forbidden
content-length: 16
content-type: text/plain
server: envoy
connection: close
curl: (56) CONNECT tunnel failed, response 403
```

The locked installer made five attempts, exited 1 and emitted these lines.

```text
Downloading Chrome for Testing 156.0.8078.4 (playwright chromium v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
Error: Download failed: server returned code 403 body 'Domain forbidden'. URL: https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
Failed to install browsers
Error: Failed to download Chrome for Testing 156.0.8078.4 (playwright chromium v1248), caused by
Error: Download failure, code=1
```

The turn-level tool approval and the managed environment's enforced HTTP
destination list are separate controls. The approved turn permission
coexisted with the still restricted destination list. The denied CONNECT
response arrives before the destination can serve a browser archive.

The permitted Microsoft Container Registry returned HTTP 200 for the official
`v1.64.1-noble-amd64` tag manifest. Its body matched
`sha256:2c29acf61fc2e7a697c293765202e319d138b7de4108d0dbce059c6096d52da6`.
The exact digest manifest route returned HTTP 404 and the managed Docker
pull by digest returned `manifest unknown`. The config blob redirected to
`centralus.data.mcr.microsoft.com` and hit proxy CONNECT HTTP 403. The tag
metadata alone supplied no executable or independent product-version
output. [Official Playwright container usage](https://playwright.dev/docs/docker)

**ENVIRONMENTAL-OWNED, AG-1.** The managed environment/network holder clears
this by applying exact egress rules for `cdn.playwright.dev` and
`storage.googleapis.com` to the active instance while retaining the
`package_managers` preset. The managed request supplied both exact hosts
and the preset, with this reason.

> Allow cdn.playwright.dev and storage.googleapis.com to download Playwright’s locked Chromium and Chrome Headless Shell 156.0.8078.4 for PR #424’s local Browser 1–3, native PostgreSQL browser case, and browser-dependent candidate readiness. Preserve the package_managers preset.

The tool returned `INVALID_ARGUMENT` and
`Could not verify the selected instance. No settings changed.`. No Round 9
card opened, so this handoff has zero rows in the Round 9 card register.
The quote above records the failed request's exact scope. R8-4-NET-1
remains a cleared historical Round 8 card.

## Stage 2 Browser 1–3

Run from a clean terminal parent directory. Set `R9_4_HEAD` to the full GitHub
SHA in the Round 9 closing report. GitHub ref and commit checks must match.
A separately approved source correction uses its independently resolved
head and its own acceptance record.

```bash
set -euo pipefail
umask 022
: "${R9_4_HEAD:?Set the full GitHub codex/r9-4 SHA from the closing report}"
git clone --no-tags --no-single-branch \
  https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r9-stage2
cd contractor-r9-stage2
test "$(git ls-remote origin refs/heads/codex/r9-4 | cut -f1)" = "$R9_4_HEAD"
test "$(git rev-parse 'origin/codex/r9-4^{commit}')" = "$R9_4_HEAD"
git switch --detach "$R9_4_HEAD"
git diff --exit-code d3592659004ae787966452d3fc1b2db8c6f34678 HEAD -- . ':!docs'
export CI=true PLAYWRIGHT_BROWSERS_PATH="$PWD/.git/r9-playwright"
npm ci --cache "$PWD/.git/r9-npm-cache"
npm run build
npx --no-install playwright install --with-deps chromium
node --input-type=module <<'NODE'
import { chromium } from 'playwright';
for (const options of [{channel: 'chromium'}, {}]) {
  const browser = await chromium.launch(options);
  try {
    console.log(browser.version());
    if (browser.version() !== '156.0.8078.4') process.exitCode = 1;
  } finally {
    await browser.close();
  }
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

Both browser-version lines must be `156.0.8078.4`. Every native runner and
validator must exit zero. The exact Stage 2 counts are 201, 189 and 189
passing, zero declared skips, and `EXACT_SHARD_COMPLETE` for each shard.
Retain each console log, JSON result and preview under the tested SHA.

## PR #424 local browser and readiness

Run from the same terminal, return to its clean parent directory and preserve
the checked browser cache path. This creates a separate checkout and runs
under the exact PR SHA.

```bash
set -euo pipefail
umask 022
: "${PLAYWRIGHT_BROWSERS_PATH:?Use the verified Stage 2 browser cache}"
git clone --no-tags --no-single-branch \
  https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r9-pr424
cd contractor-r9-pr424
git fetch --no-tags origin 'refs/pull/424/head:refs/remotes/origin/r9-pack-pr424'
test "$(git rev-parse origin/r9-pack-pr424)" = 5699489e3015207f7a167b350776c129ae294198
git switch --detach 5699489e3015207f7a167b350776c129ae294198
export CI=true PLAYWRIGHT_BROWSERS_PATH
npm ci --cache "$PWD/.git/r9-npm-cache"
npm run test:browser | tee .git/r9-original-browser.log
npx --no-install playwright test tests/browser/release.spec.ts --reporter=list | tee .git/r9-release-browser.log
npx --no-install playwright test tests/browser/customer-change-requests.spec.ts --reporter=list | tee .git/r9-customer-requests-browser.log
```

Expect 579 passing in the full selection, 6 in the release browser file and
18 in the customer-request browser file, with zero failed or flaky results.
The two selected files are current named browser coverage. The exact six
historical Round 5 readiness cases still require their vetted manifest
under SG-3.

## PostgreSQL 17 browser-bearing gate

Return to the prepared Stage 2 repository root and keep the verified
`PLAYWRIGHT_BROWSERS_PATH`. Start only the disposable local database. Use the
checked-in synthetic runtime configuration.

```bash
set -euo pipefail
umask 022
export CI=true EV_TEST_PG_CI=true EV_CUSTOMER_REQUEST_BROWSER=true
: "${PLAYWRIGHT_BROWSERS_PATH:?Use the verified Stage 2 browser cache}"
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
npx --no-install vitest run tests/database --reporter=verbose | tee .git/r9-postgres17-browser.log
```

Expect 29 test files passing, 740 cases passing and one declared skip. The
named browser case `actual native customer form to persisted staff queue is
responsive and accessible across all brands` must pass. Keep the test log
and `artifacts/property/customer-requests-native-*.png` files. The hosted
candidate previously reached those outcomes using the exact browser pin.
[Round 8 hosted PostgreSQL](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/actions/runs/46339741299/job/141588313521)

The referenced variables are `R9_4_HEAD`, `CI`,
`PLAYWRIGHT_BROWSERS_PATH`, `PLAYWRIGHT_JSON_OUTPUT_NAME`, `EV_TEST_PG_CI`,
`EV_CUSTOMER_REQUEST_BROWSER`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and
`POSTGRES_DB`. Hosted Auth/MFA stays under AG-1, the preview under AG-2 and
the exact hosted canonical gate under AG-6.
