# Playroom

**Small games. Good company.** · **[Explore Playroom](https://playroom-inc.vercel.app/)**

![Playroom's homepage](docs/images/screenshot.png)

Playroom is a portfolio of browser-first games made by friends. Each live game gets
a page with key art, screenshots (and a trailer when it has one), controls, release
notes, and its maker's credits. **Play now** opens the game on its own site in a new
tab.

## The collection

Four picks lead the home page; the [game library](https://playroom-inc.vercel.app/games)
lists every game, and [the makers](https://playroom-inc.vercel.app/makers) page
introduces who built them.

| Game                                                                        | About                                                          | Status   |
| --------------------------------------------------------------------------- | -------------------------------------------------------------- | -------- |
| **[Prism Dash](https://playroom-inc.vercel.app/games/prism-dash)**          | Platformer: 20 courses, five worlds, three forms               | Play now |
| **[Clean The Moon!](https://playroom-inc.vercel.app/games/clean-the-moon)** | Co-op lunar cleanup with low-gravity sweeping and automation   | Play now |
| **[ACI: Series 1](https://playroom-inc.vercel.app/games/aci-series-1)**     | Tactical FPS with Search & Destroy and Zombies                 | Play now |
| **[Devil 2](https://playroom-inc.vercel.app/games/devil-2)**                | Dark isometric action RPG with two classes and a dungeon quest | Play now |

## Tech stack

- **Next.js, React, TypeScript, and Tailwind CSS**, hosted on **Vercel**.
- **Playwright, ESLint, and Prettier**. GitHub Actions audits dependencies, lints,
  type-checks, runs unit tests, builds, and runs browser tests in Chromium, Firefox,
  and WebKit on every push and pull request to `main`.
- **Security headers** limit every resource to the site's own origin and block
  framing. Image URLs carry a content hash, so a replaced image never shows stale.

The games are separate projects with their own builds and technology.

## Run locally

Requires **Node 22** (`.nvmrc`) and **npm** (`package-lock.json` is the lockfile).

```sh
nvm use
npm ci
npm run dev        # http://localhost:3000
```

Checks, builds, and browser tests: [Development & deployment](docs/DEPLOYING.md).

## Repository layout

| Path                   | Contents                                                       |
| ---------------------- | -------------------------------------------------------------- |
| `src/content/`         | Game catalog and maker profiles, the site's source of truth    |
| `src/app/`             | Routes, metadata, social images, sitemap, and robots           |
| `src/components/`      | Game, layout, search, maker, and shared UI components          |
| `src/lib/`             | Catalog validation, redirects, security headers, image hashing |
| `public/games/<slug>/` | Each game's key art, title screen, screenshots, and trailer    |
| `tests/`               | Unit tests and Playwright browser checks                       |
| `docs/`                | Decisions, design, deployment, and capture records             |

## Credits

- **Casey Nguyen**: Playroom, Prism Dash, Clean The Moon!, and ACI: Series 1.
  [GitHub](https://github.com/ceenguyen05) ·
  [LinkedIn](https://www.linkedin.com/in/caseynguyen2327)
- **Trea Edwards**: Devil 2.
  [GitHub](https://github.com/64trea) ·
  [LinkedIn](https://www.linkedin.com/in/trea-edwards/)
