# Deploying

The hub deploys through Vercel's Git integration: every push to `main` goes to
production at <https://playroom-inc.vercel.app>, and every pull request gets a
preview URL. No GitHub workflow deploys anything; CI only checks.

## Before pushing

Use Node 22 (`nvm use` or `fnm use`) and a clean `npm ci` install, as in the
[README](../README.md#run-locally). Then run the checks:

```sh
npm run lint
npm run typecheck
npm run format:check
npm audit --audit-level=high
npm test
npm run build
npm run test:browser
npm run check:links
```

For a new release, run `npm version <x.y.z> --no-git-tag-version` (it updates
`package.json` and the lockfile) and set the same number as `siteConfig.version` in
`src/lib/siteConfig.ts`. The footer shows the version, and `npm test` fails if the two differ.

The browser suite starts an isolated production server. Set `TEST_PORT` if 3100 is occupied.
Local checks use Google Chrome plus the Firefox and WebKit builds installed with
`npx playwright install firefox webkit`. CI uses Playwright Chromium for the full
suite and repeats layout and interaction checks in desktop Firefox and mobile WebKit.

GitHub CI and Vercel's Git deploy start independently on a push. A failing CI job does not automatically prevent Vercel from publishing the same commit. Use a preview branch and required checks before merging when you need that gate. No push or deployment is performed by the local checks.

After deployment, verify that the footer shows the new version; Prism Dash leads the homepage deck, spotlight, home tiles, and `/games`, followed by Clean The Moon!, ACI: Series 1, and Devil 2; Prism Dash's Play trailer button plays the trailer in the spotlight and in its gallery; each live game's carousel and seven-image gallery open with its key art, then its title screen, and Quick look shows the key art; Play now and each game page's Share link (`/play/<slug>`) open the game in a new tab; `/games/devil-game` redirects to `/games/devil-2` and `/games/untitled-obby` is a 404; "Copy game link" copies a link that opens; and the security headers are present (see [Security headers](#security-headers)). Vercel/Next.js generates image variants from the committed WebP assets. Every image URL carries a hash of its game's image files (`?v=…`, added at build by `src/lib/imageVersions.ts`), so a replaced image gets a new URL and reaches every visitor on the next deploy; no browser, CDN, or optimizer cache needs clearing.

References: [Vercel Git deployments](https://vercel.com/docs/deployments/git) and
[project architecture decisions](DECISIONS.md).

## If the site shows Vercel's `NOT_FOUND` page

**Symptom:** `/` returns "404: NOT_FOUND", but files like `/icons/favicon.svg` load.

**Cause:** the Vercel project was imported while the repo held only a README, so
Vercel saved the Framework Preset as **Other**. With "Other", Vercel publishes
`public/` as a plain static folder and never runs Next.js, so no page exists.

**Fix (already in the repo):** `vercel.json` pins the framework, which overrides the
dashboard setting on the next deploy:

```json
{ "$schema": "https://openapi.vercel.sh/vercel.json", "framework": "nextjs" }
```

After pushing, open **Project → Settings → Build and Deployment** and confirm:

| Setting          | Value                                                         |
| ---------------- | ------------------------------------------------------------- |
| Framework Preset | Next.js                                                       |
| Root Directory   | empty (repo root)                                             |
| Build Command    | default (`npm run build`), override **off**                   |
| Output Directory | default, override **off**. A leftover `public` here breaks it |
| Install Command  | default (`npm install`), override **off**                     |
| Node.js Version  | 22.x                                                          |

Then **Deployments → ⋯ → Redeploy** the latest commit. The build log should show
`Validated 4 games and their assets.` followed by `▲ Next.js`.

## Connecting from scratch

1. In Vercel: **Add New → Project → Import Git Repository**, then pick
   `ceenguyen05/GameDemoPortfolio`.
2. Framework: **Next.js**. It's auto-detected, and `vercel.json` pins it either way.
   Leave root, build, output, and install at their defaults.
3. **Settings → Git → Production Branch:** `main`.
4. Deploy, then check `/`, `/makers`, each live game page (`/games/devil-2`,
   `/games/clean-the-moon`, `/games/aci-series-1`), and each `/play/<slug>` link.

No environment variables are required. For a custom domain, add it under
**Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL=https://your-domain` so
canonical URLs, the sitemap, and social images use it. It's read at build time,
so redeploy after changing it.

## Preview deploys

Each pull request gets its own URL, posted on the PR by the Vercel bot, and it
updates with every push. Test Play links and `/play/<slug>` there before merging.
Previews keep Vercel's automatic `noindex`. Metadata still points at the
production origin, so previews never compete in search.

## Share links: `/play/<slug>`

`next.config.ts` generates one redirect per **live** game from `src/content/games.ts`
at build time:

- `/play/prism-dash` → **307 Temporary Redirect** → `https://playprismdash.vercel.app/`
- `/play/devil-2` → **307 Temporary Redirect** → `https://devil2.vercel.app/`
- `/play/clean-the-moon` → **307 Temporary Redirect** → `https://cleanthemoon.vercel.app/`
- `/play/aci-series-1` → **307 Temporary Redirect** → `https://aci-series1.vercel.app/`
- Temporary on purpose: browsers don't cache it, so changing a game's `playUrl` and
  redeploying moves every shared link.
- Games that aren't live get no redirect. Any unknown `/play/...` path falls through
  to the site's 404 page, which links back to the library.
- `robots.txt` disallows `/play/` so crawlers index game pages, not redirects.
- The **Share link** on a game page always shows and opens the deployed address
  (`siteConfig.url`, e.g. `playroom-inc.vercel.app/play/<slug>`), never the host
  the page is served from, so a link copied from a local or preview server works.
- A renamed game lists its old slugs in `formerSlugs`. Those `/games/<old-slug>` pages
  get a **308 Permanent Redirect** to the current page, e.g. `/games/devil-game` →
  `/games/devil-2`.

On the site itself, every **Play now** button is a real link to the game's own URL
and opens it in a new tab. Middle-click and "Open in new tab" work as usual.

## Security headers

Every response carries the headers from `src/lib/securityHeaders.ts` (see
[DECISIONS.md](DECISIONS.md#engineering)); Vercel adds HSTS. After a deploy,
`curl -sI https://playroom-inc.vercel.app/` should list `content-security-policy`,
`x-frame-options: DENY`, and `x-content-type-options: nosniff`. Adding anything that
loads from another origin (analytics, embeds, remote images) needs a matching CSP
allowance there, or the browser checks fail on the console error.

## Protect `main`

After CI has run once on GitHub:

1. **Repo → Settings → Rules → Rulesets → New branch ruleset.**
2. Target branch: `main`. Enforcement: **Active**.
3. Turn on **Require a pull request before merging** and **Require status checks to
   pass**. Add the check **`checks`** (the CI job).
4. Turn on **Block force pushes**. Leave Lighthouse (`audit`) optional: it only warns.

## What the workflows do

- **`ci.yml`** (push to `main`, PRs): `npm ci`, a dependency audit that fails on high
  or critical advisories, lint, typecheck, format check, unit
  tests, build, browser installation, and browser interaction checks. The live external-game browser scenario is excluded from the required job; the separate live-link check warns without failing.
- **`lighthouse.yml`** (PRs): builds, starts the site, audits `/`, `/makers`, `/games`,
  and every game page (`lighthouserc.json`) three times on mobile, and warns below 95. It uploads reports
  to temporary public storage and links them in the job summary.

CI uses `npm ci` because a fresh runner has nothing to lock files, and `npm ci` fails
loudly if `package-lock.json` drifts from `package.json`. Locally, use `npm install`.

## Local troubleshooting (Windows)

- **`npm ci` fails with `EPERM`/`EBUSY`, or leaves `node_modules` half-deleted.**
  `npm ci` deletes `node_modules` first, and Windows won't delete files that a
  running `npm run dev`, `npm start`, or editor process holds open. Stop the dev
  server, then run `npm install`.
- **`npm run dev` can't find `next`.** `node_modules` is incomplete (often from the
  above). Run `npm install` again.
- **Port 3000 is busy.** `npm run dev -- -p 3001`.
- **"Unsupported engine: wanted node 22.x".** The terminal is on another Node version
  (for example a game repo's Node 26). Run `nvm use` or `fnm use` here; `.nvmrc` pins 22.
- **Ran `pnpm` or `yarn` by mistake.** They ignore `package-lock.json`, install
  different versions, and rearrange `node_modules`. Stop the dev server, delete
  `node_modules` and any `pnpm-lock.yaml`, `pnpm-workspace.yaml`, or `yarn.lock`,
  then run `npm ci`. The `packageManager` field in `package.json` makes pnpm refuse
  to run here.
- **`node_modules` breaks again right after `npm ci` succeeds** (`npm ls` reports
  `invalid`, or the npm log shows `TAR_ENTRY_ERROR ENOENT`). Another install ran in
  this folder at the same time, such as an editor extension or a second coding
  agent. Let it finish, then run `npm ci` once with nothing else installing.

## Local release verification: November 10, 2026

- Production build, lint, typecheck, formatting, unit tests (13), browser scenarios (34), and screenshot generation (4) passed. All six ACI captures decode; the title-screen cover is verified in the homepage deck, spotlight, library, quick look, and ACI page.
- Repeat section navigation is covered from the homepage, all four game pages, About, the 404 page, and search. Back/Forward, same-page top links, keyboard focus, modifier clicks, and reduced motion pass. Navigation helpers are shared, with dedicated regression tests in `tests/browser/navigation.spec.ts`.
- The live game link returned HTTP 200; new-tab launch and the share redirect passed.
- npm audit reported zero vulnerabilities, including development dependencies. Package and lockfile dependencies match. Local documentation links resolve, workflow YAML parses, and generated caches and original capture-session files remain ignored.
- Previous screenshot-release audit (not rerun for the navigation-only update): mobile Lighthouse, three local runs per page: home performance 63-73 (median 72), ACI 63-77 (median 69). Accessibility, best practices, and SEO were 100 on every run; layout shift was zero. The advisory 95 performance target is not met. Long main-thread tasks remain a performance follow-up; these measurements are local lab results, not Vercel field data. No scores or reports were uploaded.

GitHub Actions and Vercel run after changes are committed and pushed. Local checks
do not verify those remote runs. The required workflow excludes the external-game
browser scenario; external game availability is checked separately as advisory.

## Local release verification: November 12, 2026

- Lint, TypeScript, formatting, all 16 unit tests, catalog/asset validation, and the
  production build passed. The build statically renders `/makers` and all game pages.
- All 49 browser scenarios and six documentation screenshot captures passed against
  an isolated production server. CI runs the 48 site-owned scenarios; the live-game
  scenario also passed locally, and the separate link check returned HTTP 200.
- Every page fits 320px, 390px, and 768px viewports without horizontal overflow.
  Maker profiles also pass at 1440px. Keyboard navigation, no-JavaScript maker
  disclosures, reduced motion, touch swipes, and the five-second carousel's pause,
  resume, and wraparound behavior are covered. Two 320px overflow issues in the
  homepage cover deck and game share link were corrected.
- Source/import and asset-reference reviews found no orphan source modules or unused
  public assets. Strict unused-symbol checks found no project-source diagnostics.
  Concept SVGs remain intentional cover-generation sources. Generated caches and
  browser artifacts are ignored; the six documentation screenshots are intentional.
- Local documentation links resolve, package and lockfile dependencies match, and
  npm audit reports zero vulnerabilities, including development dependencies.
- The performance measurements above remain historical; Lighthouse was not rerun
  for this final revision. Its advisory 95 performance target remains a follow-up.
  No commit, push, or remote deployment was performed during this verification.

## Local release verification: December 2, 2026

Clean The Moon! release, security hardening, and the pre-commit review.

- Clean `npm ci` on Node 22 (npm 10.9.3): no invalid packages, and `npm audit`
  reports zero vulnerabilities. Workflow YAML parses; the pinned action SHAs match
  the `actions/checkout` v7.0.1, `actions/setup-node` v7.2.0, and `actions/cache`
  v6.1.0 release tags.
- Lint, TypeScript, formatting, all 22 unit tests, catalog/asset validation (4 games),
  and the production build passed.
- All 72 browser scenarios passed against an isolated production server: Chrome for
  the full suite, plus desktop Firefox and mobile WebKit. Every page fits from 320×568
  to 3840×2160, including landscape phones and the 901px and 1024px breakpoints, with
  no console errors or CSP violations. Six documentation screenshots were regenerated.
- A crawl of every page found no broken internal links, section anchors, or images,
  and every external link opens in a new tab with `noopener`. Both live game links
  returned HTTP 200.
- Mobile Lighthouse, local lab runs: accessibility, best practices, and SEO 100 on `/`,
  `/makers`, `/games/clean-the-moon`, and `/games/aci-series-1`; layout shift 0;
  performance 72–83, limited by main-thread blocking time on this machine. The
  advisory 95 performance target remains a follow-up.
- No commit, push, or remote deployment was performed during this verification.

## Local release verification: December 2, 2026 (Devil 2)

Version 3.0.0: Devil 2 merged from Trea Edwards's `trea-vercely` branch and featured, key
art for every live game, and a UI pass at every screen size. Multi Player Obby is the
only coming-soon game.

- The merge brought Trea's catalog entry and screenshots without conflicts. The
  outdated demo URL (`test-lemon-pi-19.vercel.app`, now HTTP 404) was replaced by
  <https://devil2.vercel.app/>, and the slug moved to `devil-2`, with
  `/games/devil-game` redirecting (308). Clean The Moon!'s old redirect was removed.
- Each live game leads with key art: a wide cover for its carousel, seven-image gallery,
  and Quick look, and a tighter card for the cover deck and library tile, which keeps
  the key art on hover. The title screen is the second image. Every image URL carries
  a hash of the file's bytes, so a replaced image is never served stale.
- Lint, TypeScript, formatting, all 30 unit tests (including the footer version
  matching `package.json`), catalog validation (4 games, 28 image references), the
  production build, and `npm audit` (zero vulnerabilities) passed. A dead-code scan
  found no unreferenced modules, unused CSS classes, or orphaned public files.
- All 77 browser scenarios passed on the final build in Chrome, desktop Firefox, and
  mobile WebKit, including library tiles lining up, the gallery lightbox sized to its
  image, and the footer version (v3.0.0). Five that timed out while the machine was
  under heavy load passed when rerun. Six documentation screenshots and the three
  capture contact sheets were regenerated.
- A responsive audit of all eight pages (the 404 included) at 29 screen sizes, from
  320×568 phones through landscape phones and tablets to 3840×2160, found no sideways
  scrolling, content past the screen edge, touch targets under 44px, text under 11px,
  broken images, console errors, or CSP reports. A screenshot review of every size
  found and fixed carousel controls covering key-art titles, lone words and chips on
  their own lines, and tap targets in the footer, maker links, and gallery.
- A crawl found no broken links, anchors, or images, and all three live game links
  returned HTTP 200. Site copy uses American English and US dates, and names only
  Playroom's own games.
- Lighthouse was not rerun for this release.
- No commit, push, or remote deployment was performed during this verification.

## Local release verification: December 7, 2026 (Prism Dash)

Version 4.0.0: Prism Dash replaces the Multi Player Obby placeholder and takes the
spotlight and first place everywhere. Its key art leads the gallery and plays the
self-hosted trailer. All four games are live.

- Image URLs now carry one hash per game (all of that game's images), so the site
  needs one `images.localPatterns` entry per game instead of one per image. The
  per-image patterns had passed Next's limit of 25 and failed the build. The trailer
  carries its own file hash. `/games/untitled-obby` now returns 404.
- Lint, TypeScript, formatting, all 34 unit tests, catalog validation, and the
  production build passed. `npm audit --audit-level=high` passes; it reports four
  moderate findings in development-only Lighthouse CLI dependencies, whose suggested
  fix is a breaking downgrade.
- 80 browser scenarios passed in Chrome, desktop Firefox, and mobile WebKit; the
  single-image carousel scenario is skipped while every game has a gallery. The
  trailer, share-link, and deck scenarios also passed with the bundled Chromium that
  CI uses. Six documentation screenshots were regenerated.
- A screenshot review at phone (390×844), tablet (768×1024), and desktop (1440×900)
  sizes covered the home page, library, Prism Dash, makers, and About pages, with no
  sideways scrolling or console errors. The trailer plays at all three sizes. Two
  fixes: a Prism Dash library-tile card that keeps the title clear of the tile's
  number and save button, and a 24px tap target for the trailer's music credit.
- The game page's share link always points to the deployed site. All four live game
  links returned HTTP 200. `/play/prism-dash` works on production only after deploy.
- Lighthouse was not rerun for this release.
- No commit, push, or remote deployment was performed during this verification.
