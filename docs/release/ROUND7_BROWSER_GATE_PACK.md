# Round 7 browser GATE PACK

Run from an authenticated terminal for
`eaglevisiondigital/eaglevisioncontractorplatform`. Use a fresh checkout on
Ubuntu 24.04, Node 24, npm, and Docker for a disposable PostgreSQL 17 service.
Run on an isolated machine with ports 4173, 4206 and 5432 available on loopback.
Authenticate to GitHub through your own signed-in session. Allow the lockfile
package registry and the Playwright browser download hosts. No production,
preview deployment, contractor account, or payment integration is needed.

## Version and network record

Round 7 refreshed the existing Round 6 pack from
`codex/r6-1-browser-gate` at
`4ebc88a85b39015cece5682e6fb3c57d0845eff5`. GitHub returned this ref
at that exact value and the checkout resolved it as a commit. Check the
Stage 2 branch ref before running. If it moved, retain the baseline run
as historical comparison and use the successor's workflow and full SHA
for a separate acceptance run.

| Path                         | Exact version output                                           | Eligibility                                            |
| ---------------------------- | -------------------------------------------------------------- | ------------------------------------------------------ |
| `/usr/bin/chromium`          | `Chromium 156.0.8078.79 built on Debian GNU/Linux 13 (trixie)` | Ineligible. The browser version differs from the lock. |
| `/usr/lib/chromium/chromium` | `Chromium 156.0.8078.79`                                       | Ineligible. The browser version differs from the lock. |

The system executable search, workspace, toolchain and browser cache
inventory found no other Chromium or headless shell. The original
Playwright config provides no executable path override. The
`ci/pr424-rehearsal-ubuntu24` compatibility workflow defines no browser
path or browser assertions. The clean Playwright lockfile install identifies
Chrome for Testing and Chrome Headless Shell as revision `1248`,
version `156.0.8078.4`. The npm install returned `added 259 packages in 15s`.

**R7-3-NET-1**, cleared. The request named `cdn.playwright.dev` and
`storage.googleapis.com` to download the pinned Chromium for PR #424
Browser 1–3 and browser-dependent readiness, with package-manager
domains preserved. The permission tool returned turn-scoped
`network.enabled=true`. Both hosts still returned
`curl: (56) CONNECT tunnel failed, response 403` after the grant.
Playwright retried the locked download and printed:

```text
Error: Download failed: server returned code 403 body 'Domain forbidden'. URL: https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
Failed to install browsers
Error: Failed to download Chrome for Testing 156.0.8078.4 (playwright chromium v1248), caused by
Error: Download failure, code=1
```

Browser 1–3, the original unsharded browser gate, the PostgreSQL browser
case, and pinned browser readiness are **ACCESS-GATED** at the binary
download. Provision the exact locked browser in the local runtime or
execute this pack in an authenticated environment that permits the two
download hosts. The cleared card did not change the proxy decision, so
there are no CARD-PENDING cases on this request. The install output is a
setup result. All pinned-browser assertions remain unexecuted locally.

## Browser 1–3 on the Stage 2 branch

Use Bash. The commands in this section run from the fresh repository root.
Use this exact Stage 2 head for comparison. A later candidate needs a separate
run at its verified SHA using the workflow at that SHA.

```bash
set -euo pipefail
git clone --no-tags https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r7-gate
cd contractor-r7-gate
git fetch --no-tags origin '+refs/heads/*:refs/remotes/origin/*' refs/pull/424/head:refs/remotes/origin/r7-pack-pr424
git switch --detach d3592659004ae787966452d3fc1b2db8c6f34678
test "$(git rev-parse HEAD)" = d3592659004ae787966452d3fc1b2db8c6f34678
test "$(git rev-parse origin/codex/pr424-canonical-ci-fix)" = "$(git rev-parse HEAD)"
export CI=true PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r7-playwright"
npm ci --cache "$PWD/.git/r7-npm-cache"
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

The Round 6 Stage 2 pack recorded planning counts of 201, 189 and 189
with zero declared skips for shards 1, 2 and 3. An initial collection from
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
git clone --no-tags https://github.com/eaglevisiondigital/eaglevisioncontractorplatform.git contractor-r7-original
cd contractor-r7-original
git fetch --no-tags origin '+refs/heads/*:refs/remotes/origin/*' refs/pull/424/head:refs/remotes/origin/r7-pack-pr424
git switch --detach 5699489e3015207f7a167b350776c129ae294198
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/r7-pack-pr424)"
export CI=true PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r7-playwright"
npm ci --cache "$PWD/.git/r7-npm-cache"
npx --no-install playwright install --with-deps chromium
npm run test:browser | tee .git/r7-original-browser.log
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
export CI=true PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/r7-playwright"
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
npx --no-install vitest run tests/database | tee .git/r7-postgres17-browser.log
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

## Readiness remainder

The [R6-5 readiness sheets RECONSTRUCTION](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/c41be0c463fb64b6f59f85a7f6354db6f7547fab/docs/release/R6-5_READINESS_SHEETS_RECONSTRUCTION.md)
is retrievable on `codex/r6-5-readiness-refunds` and carries SG-3. It
identifies 16 non-browser suites totaling 222 Vitest checks at
`5699489e3015207f7a167b350776c129ae294198`. It recorded:

```text
 Test Files  16 passed (16)
      Tests  222 passed (222)
   Duration  62.91s (tests 94%, import 5%, transform 1%)
```

The Round 7 bundle separately attributes 22 Playwright cases to a 222-check
Round 6 closing report. The repository record's 222-case list comprises 16
Vitest files, and the Round 6 closing task transcript and its exact
selection are unavailable through the environment. Keep the two scopes
separate. Likewise, keep the Round 5 216-of-222 record distinct. Its six
missing browser check IDs cannot be inferred from the count. **SG-3**
remains open at historical row and case attribution. The clearing inputs are
the original sheets/check manifest and the Round 5 and Round 6 exact commands
or per-case results.

| Current in-repo browser selection                                              | Desktop | Tablet | Mobile | Pinned status |
| ------------------------------------------------------------------------------ | ------: | -----: | -----: | ------------- |
| Internal approval, signature, invoicing, deposit and refund                    |       1 |      1 |      1 | ACCESS-GATED  |
| Internal workflow accessibility and ordinary-workspace live feature visibility |       1 |      1 |      1 | ACCESS-GATED  |
| Customer change request scenarios in `customer-change-requests.spec.ts`        |       6 |      6 |      6 | ACCESS-GATED  |

Both contractors remain FAIL for launch readiness. The exact pin is the
shared local browser blocker. Separately, connected Auth/MFA, revocation
and tenant access need the connected runtime and test identities (**AG-1**).
Hosted candidate delivery, receipts and preview acceptance need the
candidate preview (**AG-2**). Genuine hosted refund verification needs
David's signed-in session or dedicated hosted access (**AG-4**) and the
merchant's own confirmed payment-source and settlement binding (**AG-5**).
Hosted canonical CI requires HG-1 (**AG-6**). For merchant acceptance and
custody, use the individual contractor rows in the SG-3 reconstruction.
The synthetic Vite surface exercises fixture paths only.

## Round 7 local evidence

The original PR #424 build completed with `✓ built in 610ms`. A
separate diagnostic used a temporary configuration that imported the
original Playwright config and set only
`use.launchOptions.executablePath` to
`/usr/lib/chromium/chromium`. It ran
`npx --no-install playwright test --config r7-3-diagnostic-playwright.config.ts --workers=2 tests/browser/release.spec.ts tests/browser/customer-change-requests.spec.ts --reporter=list`.
The config was never committed. The diagnostic does not confer pinned
browser acceptance.

```text
  1 failed
    [mobile] › tests/browser/customer-change-requests.spec.ts:9:1 › exact-version customer change requests preserve brands, evidence, text safety and accessible responsive confirmation
  23 passed (1.8m)
```

All six release cases and 17 of 18 customer change request cases passed.
The one mobile case reached the screenshot at line 95 and printed
`Error: page.screenshot: Test timeout of 30000ms exceeded.` Its call log
printed `waiting for fonts to load...` and `fonts loaded`. The
diagnostic established the timeout point. It did not establish an
application defect or a result on the required Chromium build.

The exact original `5699489e3015207f7a167b350776c129ae294198` checkout
reproduced the R6-5 16-suite manifest against disposable PostgreSQL 17.12
on a private Unix socket. The first attempt used a dot in the temporary
directory name and the fixture rejected it with
`Native database tests require a local temporary Unix socket`.
The same command and tests passed after choosing a directory name that
matched the fixture's allowed socket pattern.

```text
 Test Files  16 passed (16)
      Tests  222 passed (222)
   Duration  84.40s (tests 96%, import 3%, transform 1%)
```

All three browser planners also completed on the independently checked out
Stage 2 baseline `d3592659004ae787966452d3fc1b2db8c6f34678`. Their
`plan.json` results reported:

```json
{"index":1,"full":579,"selected":201,"declared_skips":0}
{"index":2,"full":579,"selected":189,"declared_skips":0}
{"index":3,"full":579,"selected":189,"declared_skips":0}
```

A shard's collection confirms selection. Its gate still requires the
pinned binary, native execution and the validator.

<details>
<summary>All 24 diagnostic case outcomes on system Chromium</summary>

```text
  ✓   1 [desktop] › tests/browser/release.spec.ts:4:1 › three contractors complete internal approval, signature, invoicing, deposit and refund (8.7s)
  ✓   3 [desktop] › tests/browser/release.spec.ts:129:1 › internal workflow is accessible and live features stay hidden in the ordinary workspace (3.0s)
  ✓   2 [desktop] › tests/browser/customer-change-requests.spec.ts:9:1 › exact-version customer change requests preserve brands, evidence, text safety and accessible responsive confirmation (17.6s)
  ✓   5 [desktop] › tests/browser/customer-change-requests.spec.ts:125:1 › acknowledgment and offer expiry fail closed in the visible review (2.1s)
  ✓   6 [desktop] › tests/browser/customer-change-requests.spec.ts:158:1 › unsaved version, property and contractor switches clear the note and acknowledgment (2.9s)
  ✓   7 [desktop] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after property switch (2.0s)
  ✓   8 [desktop] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after contractor switch (2.2s)
  ✓   9 [desktop] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after version switch (2.4s)
  ✓   4 [tablet] › tests/browser/customer-change-requests.spec.ts:9:1 › exact-version customer change requests preserve brands, evidence, text safety and accessible responsive confirmation (22.8s)
  ✓  11 [tablet] › tests/browser/customer-change-requests.spec.ts:125:1 › acknowledgment and offer expiry fail closed in the visible review (2.0s)
  ✓  12 [tablet] › tests/browser/customer-change-requests.spec.ts:158:1 › unsaved version, property and contractor switches clear the note and acknowledgment (3.1s)
  ✓  13 [tablet] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after property switch (2.2s)
  ✓  10 [tablet] › tests/browser/release.spec.ts:4:1 › three contractors complete internal approval, signature, invoicing, deposit and refund (12.9s)
  ✓  14 [tablet] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after contractor switch (2.1s)
  ✓  15 [tablet] › tests/browser/release.spec.ts:129:1 › internal workflow is accessible and live features stay hidden in the ordinary workspace (3.9s)
  ✓  16 [tablet] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after version switch (2.5s)
  ✓  18 [mobile] › tests/browser/release.spec.ts:4:1 › three contractors complete internal approval, signature, invoicing, deposit and refund (16.9s)
  ✓  19 [mobile] › tests/browser/release.spec.ts:129:1 › internal workflow is accessible and live features stay hidden in the ordinary workspace (4.0s)
  ✘  17 [mobile] › tests/browser/customer-change-requests.spec.ts:9:1 › exact-version customer change requests preserve brands, evidence, text safety and accessible responsive confirmation (30.2s)
  ✓  20 [mobile] › tests/browser/customer-change-requests.spec.ts:125:1 › acknowledgment and offer expiry fail closed in the visible review (2.8s)
  ✓  21 [mobile] › tests/browser/customer-change-requests.spec.ts:158:1 › unsaved version, property and contractor switches clear the note and acknowledgment (4.8s)
  ✓  22 [mobile] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after property switch (4.5s)
  ✓  23 [mobile] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after contractor switch (3.8s)
  ✓  24 [mobile] › tests/browser/customer-change-requests.spec.ts:202:3 › delayed real-component response cannot display success after version switch (4.1s)
```

</details>

An isolated rerun selected only the mobile case with one worker and its
unchanged timeout. It also returned `1 failed` and
`Test timeout of 30000ms exceeded.` It reached the detail screenshot
at line 99 before reporting
`Error: locator.screenshot: Target page, context or browser has been closed`.
