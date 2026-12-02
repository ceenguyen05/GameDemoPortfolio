# Decisions and open items

Why the site is built the way it is, and what still needs content. The look and
behavior are described in [DESIGN.md](DESIGN.md).

## Product decisions

- **Brand:** Playroom. Dark, neutral, modern, and interactive, with no identity tied to
  one game or developer.
- **The hub never hosts a game.** Every Play now is a real link to the game's own site
  and opens in a new tab. So do the Source, GitHub, and share links on a game page.
- **Creators are credited per game and on `/makers`.** Shared identities and links
  live in `developers.ts`; extended profiles live in `makerProfiles.ts`. The directory
  derives each maker's games from the catalog. Home and About retain the hub identity.
- **Games:** Clean The Moon! and ACI: Series 1 are live, with Clean The Moon! featured
  first as the newest release. Devil 2 and Multi Player Obby are browser-first and
  coming soon.
- **ACI: Series 1** is listed at version 1.8.0, as confirmed by Casey, with the existing
  feature list. Its screenshots remain real captures of v1.7.6; see
  [ACI_CAPTURES.md](ACI_CAPTURES.md).
- **Clean The Moon!** replaced the Moon Sweeper placeholder at release and is listed at
  version 1.0.0, released December 1, 2026, as confirmed by Casey. Copy, controls, and
  release notes come from the game's README and player guide; captures are real
  production v1.0.0 screenshots. See [MOON_CAPTURES.md](MOON_CAPTURES.md).
- **Slugs stay** as `devil-game` and `untitled-obby` even though the titles changed, so
  links already shared keep working. Clean The Moon! was renamed to `clean-the-moon` at
  release instead: its `formerSlugs` entry makes `/games/moon-sweeper` (and its social
  image) a permanent redirect. Saved picks recognize current and former slugs.
  The server supplies the bookmark identifiers without shipping the full catalog.
- **No accounts, analytics, or tracking.** Saved picks live in the visitor's browser.

## Design and behavior

- **Makers:** native disclosure sections provide depth without a client-side tab
  system. Jump links use the shared navigation helper; hover/focus effects and
  scroll reveals respect reduced motion. Public links share one component with game
  credits. See [MAKERS.md](MAKERS.md) for content ownership and file structure.

- **Cover deck:** a raised cover would hide the cover to its right, so that neighbor
  stacks just beneath it. Moving across the fan in either direction reaches every cover
  (covered by a browser test).
- **Decorative motion is one-shot or a response.** Entrances and section reveals run
  once. The explicitly pausable hero slideshow advances every five seconds, with
  hover/focus/touch/hidden-tab pauses. Reduced motion disables its timer and all
  decorative motion, including when the setting changes while the page is open.
- **Scroll reveal is safe by default.** Sections are only hidden after the reveal script
  runs, and only if they start below the fold, so nothing is hidden without JavaScript.
- **Icons are SVG.** Unicode arrows and the asterisk are drawn as emoji on many phones.
- **Text floor:** body and labels are at least 12px; only the decorative cover-deck
  captions go to 10px.
- **Filters** only list statuses that have games. Upcoming games keep a disabled Play
  control and omit empty sections.
- **Sharing:** "Copy game link" copies the game page URL from the address being browsed
  (production, a preview deploy, or a local server), so the link always opens a page
  that exists there; a fixed production origin handed out 404s for pages not yet
  deployed. It falls back to a selectable field if the clipboard is blocked. Live games
  also have a `/play/<slug>` redirect, labelled with the same host in the fact sheet.
- **Dialogs** (Quick look, the gallery lightbox, search) render as native modals. Quick
  look is portaled to `<body>` so a library filter that hides its tile can't hide an
  open modal. A backdrop click closes a dialog only when the press also began on the
  backdrop, so dragging a text selection out of one doesn't.

## Browsing features

- **Saved picks:** bookmark a game and filter the library to saved ones. They are stored
  in the browser only. If storage is blocked they last for the visit, and stale or
  malformed saved data is ignored.
- **Quick look:** a dialog with a game's cover, pitch, key details, save action, and Play
  (or Coming soon), opened without leaving the library. It loads on demand and receives
  only a small public preview of each game, not the full catalog or developer profiles.
- **Previews:** the feature image supports touch swipes, arrow keys, numbered choices,
  previous/next controls, and a Play/Pause control. A shared component provides the
  same five-second carousel on the homepage and game details. Captions do not announce
  automatic changes to screen readers. Numbered controls wrap at narrow widths.
- **Pointer lighting:** library tiles get a small light and tilt that follow a mouse.
  Touch devices and reduced-motion visitors skip it.

## Section navigation

All internal links share `components/ui/SiteLink.tsx`. Next.js handles new routes; links within the current route explicitly scroll and focus their destination, even when the URL already ends in the same hash. Repeated clicks do not add duplicate history entries. Modifier clicks and new-tab links retain browser behavior. Links to the current page without a hash return to the top. The native skip link remains a plain anchor.

The library is a programmatic focus target. A small lime marker settles once on arrival, and the visible result count updates with filters. Reduced motion skips the cue and uses instant scrolling. These interactions use no additional dependency or ongoing animation loop.

## Engineering

- **Security headers on every route.** `src/lib/securityHeaders.ts`, applied in
  `next.config.ts`, sends a Content Security Policy that keeps scripts, styles,
  images, fonts, and connections on this origin, blocks plugins and framing
  (`frame-ancestors 'none'`, plus `X-Frame-Options: DENY`), and restricts `base-uri`
  and `form-action`. Inline HTML event handlers, base elements and form submissions
  are disabled. Image optimization accepts local game assets without query strings.
  Prerendered pages can't carry per-request nonces, so scripts and
  styles allow `'unsafe-inline'` for Next's bootstrap and per-game style variables;
  `'unsafe-eval'` and `ws:` are added only in development, and Vercel's preview-only
  feedback toolbar (`vercel.live`) is allowed only in preview builds. The site also sends
  `nosniff`, a strict referrer policy, a Permissions-Policy that turns off camera,
  microphone, location, payment, USB, and Topics, and `Cross-Origin-Opener-Policy:
same-origin`. Production also requires cross-origin resources to opt in through
  `Cross-Origin-Embedder-Policy: require-corp`. Vercel adds HSTS. Browser tests fail on any console error, so a CSP
  violation breaks CI.
- **One source of truth.** Routes, metadata, social images, the sitemap, search entries,
  and `/play/<slug>` redirects all come from `src/content/games.ts`. The catalog is
  validated at build time, and a bad entry fails the build with a message naming it.
- **Covers are WebP, never SVG.** On the home page, three SVG covers cost about 2 s of
  blocked main-thread time under Lighthouse's phone throttling (performance 70–73; 97
  with them removed). The vector sources live in `art/covers/` and
  `npm run render:covers` renders them. The catalog rejects `.svg` image paths.
- **The hero image on a game page is preloaded with high fetch priority.** The home
  page's cover deck loads eagerly because it is in the first view on every screen. The
  spotlight's visible slide is never lazy-loaded either: on tall monitors it is the
  largest image in the first view. It isn't preloaded, so it doesn't compete with the
  deck on phones, where it sits below the fold.
- **No generated `AGENTS.md`.** `agentRules: false` in `next.config.ts` stops `next dev`
  from writing one into the repo.
- **Stylesheets are split by area** under `src/styles/components/`.
- **`src/lib/theme.ts`** holds the palette for code that can't read CSS variables. A unit
  test compares it with `tokens.css`.
- **Dialogs ignore a late `close` event.** Browsers fire `close` shortly after a dialog
  closes; if the dialog was reopened in between, that event used to close it again.
- **Browser tests run against their own production server** and never reuse one that is
  already running, so they can't validate an old build by mistake. Set `TEST_PORT` if
  port 3100 is taken.
- **Screenshots for the README** are generated by `npm run screenshots`, separate from
  the browser checks, so running tests never rewrites tracked files.
- **TypeScript 6 and ESLint 9**, not 7 and 10: the lint tooling doesn't support the newer
  majors yet. Dependabot ignores those majors.
- **`vercel.json` pins the framework to Next.js**, so the Vercel project can't fall back
  to serving `public/` as a plain static folder.
- **npm and Node 22 only.** `package-lock.json` is the single lockfile; the
  `packageManager` field makes pnpm refuse to run, and other package managers'
  lockfiles are git-ignored so Vercel never switches installers. `.nvmrc` and
  `engines` pin Node 22. Use `npm ci` for a clean install (CI does the same) and
  `npm install` only when changing dependencies. See
  [DEPLOYING.md](DEPLOYING.md#local-troubleshooting-windows).

## Open items

Marked `TODO(casey)` in `src/content/` where they apply.

1. **Concept covers:** Devil 2 and Multi Player Obby use concept art rendered from
   `art/covers/`. Replace each `cover.webp` with a real capture when the
   game has one, then delete its SVG source.
2. **Devil 2 genre:** empty until it's settled.
3. **Trea's public links** (`src/content/developers.ts`): add them if he supplies them.
   His current bio and maker profile use the confirmed engineering and AI interests.
4. **Which game Devil 2 remakes:** the copy stays general until that's confirmed. See
   [CONTENT_SOURCES.md](CONTENT_SOURCES.md).
5. **Upcoming games:** add controls, screenshots, play URLs, versions, and dates as
   builds become ready.
