# Playroom

**Small games. Good company.**

**[Explore Playroom](https://playroom-inc.vercel.app/)**

![Playroom's homepage](docs/images/screenshot.png)

## Overview

Playroom is a growing demo portfolio for browser-first games made by friends.
It gives each project a place to show what it is, who made it, and how to play.

Browse the collection, preview screenshots, save games for later, and explore
individual game pages for controls and release notes. When something catches your
eye, **Play now** opens the game on its own website in a new tab.

The collection brings different genres and creators together under one welcoming
design, built for discovering games and sharing them with friends.

## The collection

| Game                  | About                                                        | Status      |
| --------------------- | ------------------------------------------------------------ | ----------- |
| **Clean The Moon!**   | Co-op lunar cleanup with low-gravity sweeping and automation | Play now    |
| **ACI: Series 1**     | Tactical FPS with Search & Destroy and Zombies               | Play now    |
| **Multi Player Obby** | Cooperative obstacle course                                  | Coming soon |
| **Devil 2**           | Browser remake in development                                | Coming soon |

## Tech stack

- **Next.js, React, and TypeScript** for the website.
- **Tailwind CSS and CSS animations** for layout and motion.
- **Playwright, ESLint, and Prettier** for browser checks and code quality.
- **Vercel** for hosting, with **GitHub Actions** for automated checks.
- **Security headers** restrict resources to the site's own origin in production
  and prevent other sites from framing its pages.

The games are separate projects with their own builds and technology.

## Run locally

Playroom uses **Node 22** (pinned in `.nvmrc`) and **npm** only. `package-lock.json`
is the lockfile that CI and Vercel install from. pnpm refuses to run here, and
other package managers' lockfiles are git-ignored.

```sh
nvm use            # or: fnm use (switches to Node 22)
npm ci             # exact versions from package-lock.json
npm run dev        # http://localhost:3000
```

Checks, builds, browser tests, and Windows troubleshooting are in
[Development & deployment](docs/DEPLOYING.md).

## Credits

- Casey Nguyen — creator of Playroom,
  Clean The Moon!, ACI: Series 1, and Multi Player Obby.
  [GitHub](https://github.com/ceenguyen05) ·
  [LinkedIn](https://www.linkedin.com/in/caseynguyen2327)
- **Trea Edwards** — creator of the Devil 2 browser project.

Each game's page includes its creator's credits and available links.
The makers page brings those profiles together, with GitHub, LinkedIn, and email
links where supplied.

## What's next

Playroom will grow as more games and demos become ready to share. Upcoming projects
will gain gameplay previews, controls, and launch links as development progresses.
The goal is to keep the collection easy to explore while giving every new game
room to stand out.

---

[Development & deployment](docs/DEPLOYING.md) · [Adding a game](docs/ADDING_A_GAME.md) · [Maintaining maker profiles](docs/MAKERS.md)
