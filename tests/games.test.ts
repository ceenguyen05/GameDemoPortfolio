import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { games, liveGames } from "../src/content/games";
import { validateGames } from "../src/lib/validateGames";
import { createGameRedirects } from "../src/lib/gameRedirects";
import { contrastRatio } from "../src/lib/color";
import { theme } from "../src/lib/theme";
import type { Game } from "../src/types/game";

const live = liveGames[0];
const upcoming = games.find((game) => game.status !== "live")!;

test("the catalog itself is valid and features Clean The Moon!", () => {
  assert.doesNotThrow(() => validateGames(games));
  assert.equal(live.slug, "clean-the-moon");
  assert.equal(live.playUrl, "https://cleanthemoon.vercel.app/");
  assert.deepEqual(
    liveGames.map((game) => game.slug),
    ["clean-the-moon", "aci-series-1"],
  );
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

test("rejects non-HTTPS repo and trailer links", () => {
  assert.throws(
    () => validateGames([{ ...live, repoUrl: "http://github.com/x" }]),
    /repoUrl/,
  );
  assert.throws(
    () => validateGames([{ ...live, trailerUrl: "ftp://video" }]),
    /trailerUrl/,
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
  const moon = "https://cleanthemoon.vercel.app/";
  assert.deepEqual(createGameRedirects(games), [
    { source: "/play/clean-the-moon", destination: moon, permanent: false },
    {
      source: "/games/moon-sweeper",
      destination: "/games/clean-the-moon",
      permanent: true,
    },
    {
      source: "/games/moon-sweeper/:path+",
      destination: "/games/clean-the-moon/:path+",
      permanent: true,
    },
    { source: "/play/moon-sweeper", destination: moon, permanent: false },
    {
      source: "/play/aci-series-1",
      destination: "https://aci-series1.vercel.app/",
      permanent: false,
    },
  ]);
  for (const redirect of createGameRedirects(games))
    if (redirect.source.startsWith("/play/"))
      assert.equal(redirect.permanent, false, redirect.source);
});

test("rejects former slugs that are malformed or already taken", () => {
  assert.throws(
    () => validateGames([{ ...live, formerSlugs: ["Moon Sweeper"] }]),
    /formerSlugs "Moon Sweeper" must be lowercase/,
  );
  const aci = games.find((game) => game.slug === "aci-series-1")!;
  assert.throws(
    () => validateGames([live, { ...aci, formerSlugs: ["clean-the-moon"] }]),
    /already in use/,
  );
  assert.throws(
    () => validateGames([live, { ...aci, formerSlugs: ["moon-sweeper"] }]),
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
  assert.equal(
    games.find((game) => game.slug === "devil-game")?.developer.name,
    "Trea Edwards",
  );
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
