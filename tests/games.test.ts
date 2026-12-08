import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  featuredGame,
  games,
  homeGames,
  liveGames,
  upcomingCount,
} from "../src/content/games";
import { validateGames } from "../src/lib/validateGames";
import { createGameRedirects } from "../src/lib/gameRedirects";
import { contrastRatio } from "../src/lib/color";
import { formatDate } from "../src/lib/format";
import { siteConfig } from "../src/lib/siteConfig";
import { theme } from "../src/lib/theme";
import type { Game } from "../src/types/game";

const live = liveGames.find((game) => game.slug === "devil-2")!;
// The catalog has no unreleased game right now; validation still covers one.
const upcoming = {
  ...live,
  status: "coming-soon",
  playUrl: undefined,
} as unknown as Game;
const bySlug = (slug: string) => games.find((game) => game.slug === slug)!;

test("the catalog itself is valid and features Prism Dash", () => {
  assert.doesNotThrow(() => validateGames(games));
  assert.doesNotThrow(() => validateGames([upcoming]));
  assert.equal(featuredGame?.slug, "prism-dash");
  assert.equal(live.playUrl, "https://devil2.vercel.app/");
  assert.deepEqual(
    games.map((game) => game.slug),
    ["prism-dash", "clean-the-moon", "aci-series-1", "devil-2"],
  );
  assert.deepEqual(
    liveGames.map((game) => game.slug),
    ["prism-dash", "clean-the-moon", "aci-series-1", "devil-2"],
  );
  assert.equal(upcomingCount, 0);
});

test("the home page shows Casey's four picks, left to right", () => {
  assert.deepEqual(
    homeGames.map((game) => game.slug),
    ["prism-dash", "clean-the-moon", "aci-series-1", "devil-2"],
  );
});

test("Prism Dash ships v1.0.0 on December 7, 2026 with its trailer and deck art", () => {
  const prism = bySlug("prism-dash");
  assert.equal(prism.status, "live");
  assert.equal(prism.releaseDate, "2026-12-07");
  assert.equal(prism.changelog?.[0]?.version, "1.0.0");
  assert.equal(prism.changelog?.[0]?.date, "2026-12-07");
  // Content-hashed like the images, so a re-encoded trailer is never stale.
  assert.match(
    prism.trailer?.src ?? "",
    /^\/games\/prism-dash\/trailer\.mp4\?v=[0-9a-f]{10}$/,
  );
  assert.match(
    prism.deckImage?.src ?? "",
    /^\/games\/prism-dash\/deck\.webp\?v=[0-9a-f]{10}$/,
  );
  // The gallery: key art, title screen, four worlds past Prism Plains, skins.
  assert.deepEqual(
    prism.screenshots.map((image) => image.caption.split(" / ")[0]),
    [
      "Key art",
      "Title",
      "Molten Core",
      "Skyward Isles",
      "Glacier Drift",
      "Neon Nebula",
      "Skins",
    ],
  );
});

test("each live game's gallery opens on its key art cover, then its title screen", () => {
  for (const game of liveGames) {
    assert.equal(game.screenshots[0]?.src, game.coverImage.src, game.slug);
    assert.match(game.screenshots[1]?.src ?? "", /\/title\.webp/, game.slug);
  }
});

test("rejects duplicate slugs with a clear content error", () => {
  assert.throws(() => validateGames([live, live]), /duplicate slug/);
});

test("rejects missing, non-HTTPS, and credential-bearing launch targets", () => {
  for (const url of [
    undefined,
    "",
    "/local",
    "http://game.example",
    "javascript:alert(1)",
    "https://user:pass@game.example",
  ]) {
    assert.throws(
      () => validateGames([{ ...live, playUrl: url } as Game]),
      /https:\/\/ playUrl/,
    );
  }
});

test("rejects a playUrl on a game that is not live", () => {
  assert.throws(
    () =>
      validateGames([
        { ...upcoming, playUrl: "https://early.example/" } as unknown as Game,
      ]),
    /must not set playUrl/,
  );
});

test("rejects non-HTTPS repo links", () => {
  assert.throws(
    () => validateGames([{ ...live, repoUrl: "http://github.com/x" }]),
    /repoUrl/,
  );
});

test("a trailer must be a local .mp4 with a length, caption, and HTTPS credit link", () => {
  const trailer = {
    src: `/games/${live.slug}/trailer.mp4`,
    duration: 30,
    caption: "Trailer / Test",
    credit: { text: "Music: test", url: "https://example.com/license" },
  };
  assert.doesNotThrow(() => validateGames([{ ...live, trailer }]));
  for (const [change, error] of [
    [{ src: "https://cdn.example/trailer.mp4" }, /must live in public/],
    [{ src: "/games/other-game/trailer.mp4" }, /must live in public/],
    [{ src: `/games/${live.slug}/trailer.webm` }, /must be an \.mp4/],
    [{ src: `/games/${live.slug}/trailer.mp4?x=1` }, /no query string/],
    [{ duration: 0 }, /duration/],
    [{ caption: " " }, /caption/],
    [{ credit: { text: "" } }, /credit\.text/],
    [{ credit: { text: "Music", url: "http://example.com" } }, /credit\.url/],
  ] as const)
    assert.throws(
      () => validateGames([{ ...live, trailer: { ...trailer, ...change } }]),
      error,
      JSON.stringify(change),
    );
});

test("rejects dates that don't exist instead of rolling them over", () => {
  for (const releaseDate of ["2026-02-31", "2026-04-31", "2026-13-01"])
    assert.throws(
      () => validateGames([{ ...live, releaseDate }]),
      /releaseDate must be YYYY-MM-DD/,
      releaseDate,
    );
  assert.doesNotThrow(() =>
    validateGames([{ ...live, releaseDate: "2028-02-29" }]),
  );
});

test("rejects malformed changelog entries", () => {
  assert.throws(
    () =>
      validateGames([
        {
          ...live,
          changelog: [{ version: "1.0", date: "Nov 9", notes: ["x"] }],
        },
      ]),
    /date must be YYYY-MM-DD/,
  );
  assert.throws(
    () =>
      validateGames([
        {
          ...live,
          changelog: [{ version: "1.0", date: "2026-11-09", notes: [] }],
        },
      ]),
    /non-empty note/,
  );
});

test("rejects accents too dark to sit behind dark glyphs", () => {
  assert.throws(
    () => validateGames([{ ...live, accentColor: "#24302b" }]),
    /contrast against the dark glyph color/,
  );
  for (const game of games)
    assert.ok(contrastRatio(game.accentColor, theme.onAccent) >= 3, game.slug);
});

test("play links redirect temporarily; a renamed game's old pages redirect permanently", () => {
  const devil = "https://devil2.vercel.app/";
  const moon = "https://cleanthemoon.vercel.app/";
  assert.deepEqual(createGameRedirects(games), [
    {
      source: "/play/prism-dash",
      destination: "https://playprismdash.vercel.app/",
      permanent: false,
    },
    { source: "/play/clean-the-moon", destination: moon, permanent: false },
    {
      source: "/play/aci-series-1",
      destination: "https://aci-series1.vercel.app/",
      permanent: false,
    },
    { source: "/play/devil-2", destination: devil, permanent: false },
    {
      source: "/games/devil-game",
      destination: "/games/devil-2",
      permanent: true,
    },
    {
      source: "/games/devil-game/:path+",
      destination: "/games/devil-2/:path+",
      permanent: true,
    },
    { source: "/play/devil-game", destination: devil, permanent: false },
  ]);
  for (const redirect of createGameRedirects(games))
    if (redirect.source.startsWith("/play/"))
      assert.equal(redirect.permanent, false, redirect.source);
});

test("rejects former slugs that are malformed or already taken", () => {
  assert.throws(
    () => validateGames([{ ...live, formerSlugs: ["Old Name"] }]),
    /formerSlugs "Old Name" must be lowercase/,
  );
  const devil = bySlug("devil-2");
  const aci = bySlug("aci-series-1");
  assert.throws(
    () => validateGames([devil, { ...aci, formerSlugs: ["devil-2"] }]),
    /already in use/,
  );
  assert.throws(
    () => validateGames([devil, { ...aci, formerSlugs: ["devil-game"] }]),
    /already in use/,
  );
});

test("a new game entry automatically creates a new redirect", () => {
  const game = {
    ...live,
    slug: "another-game",
    formerSlugs: [],
    playUrl: "https://another.example/",
    coverImage: { ...live.coverImage, src: "/games/another-game/cover.webp" },
    cardImage: undefined,
    deckImage: undefined,
    screenshots: [],
  } satisfies Game;
  assert.equal(
    createGameRedirects([...games, game]).at(-1)?.destination,
    "https://another.example/",
  );
});

test("rejects cross-project asset paths", () => {
  assert.throws(
    () =>
      validateGames([
        { ...live, coverImage: { ...live.coverImage, src: "/other.webp" } },
      ]),
    /images must live/,
  );
  assert.throws(
    () =>
      validateGames([
        { ...live, cardImage: { ...live.coverImage, src: "/other.webp" } },
      ]),
    /images must live/,
  );
  assert.throws(
    () =>
      validateGames([
        { ...live, deckImage: { ...live.coverImage, src: "/other.webp" } },
      ]),
    /images must live/,
  );
});

test("creator names and links are validated per game", () => {
  assert.throws(
    () =>
      validateGames([{ ...live, developer: { ...live.developer, name: "" } }]),
    /developer.name/,
  );
  assert.throws(
    () =>
      validateGames([
        {
          ...live,
          developer: { ...live.developer, githubUrl: "javascript:alert(1)" },
        },
      ]),
    /developer.githubUrl/,
  );
  assert.throws(
    () =>
      validateGames([
        { ...live, developer: { ...live.developer, email: "invalid" } },
      ]),
    /developer.email/,
  );
  assert.equal(bySlug("devil-2").developer.name, "Trea Edwards");
});

test("rejects SVG covers, which are slow to render as images", () => {
  assert.throws(
    () =>
      validateGames([
        {
          ...live,
          coverImage: {
            ...live.coverImage,
            src: `/games/${live.slug}/cover.svg`,
          },
        },
      ]),
    /use WebP, AVIF, PNG or JPEG/,
  );
});

test("theme.ts matches the CSS tokens it mirrors", () => {
  const css = readFileSync(
    new URL("../src/styles/tokens.css", import.meta.url),
    "utf8",
  );
  const token = (name: string) =>
    css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1];
  const { onAccent, ...rest } = theme;
  assert.equal(token("on-accent"), onAccent);
  for (const [name, value] of Object.entries(rest))
    assert.equal(token(name), value, name);
});

test("the footer's site version matches package.json", () => {
  const pkg = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  ) as { version: string };
  assert.match(siteConfig.version, /^\d+\.\d+\.\d+$/);
  assert.equal(siteConfig.version, pkg.version);
});

test("image focus points must be two percentages", () => {
  const withFocus = (focus: string) => ({
    ...live,
    coverImage: { ...live.coverImage, focus },
  });
  assert.doesNotThrow(() => validateGames([withFocus("0% 50%")]));
  for (const focus of ["left", "0 50%", "50%", "101% 0%", "0% 50%; color: red"])
    assert.throws(() => validateGames([withFocus(focus)]), /focus/, focus);
});

test("dates read in American English", () => {
  assert.equal(formatDate("2026-11-09"), "Nov 9, 2026");
  assert.equal(formatDate("2026-12-02"), "Dec 2, 2026");
});
