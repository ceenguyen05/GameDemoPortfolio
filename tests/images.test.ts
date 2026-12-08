import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { games } from "../src/content/games";
import { validateGames } from "../src/lib/validateGames";
import {
  gameImages,
  gameImageVersion,
  imagePath,
  imagePatterns,
  MAX_IMAGE_PATTERNS,
  VERSION_QUERY,
} from "../src/lib/imageVersions";

test("every image URL carries its game's version, a hash of all its image files", () => {
  for (const game of games) {
    const paths = [
      ...new Set(gameImages(game).map(({ src }) => imagePath(src))),
    ];
    const hash = createHash("sha256");
    for (const path of paths.sort())
      hash
        .update(path)
        .update(readFileSync(join(process.cwd(), "public", path)));
    const version = hash.digest("hex").slice(0, 10);
    assert.equal(gameImageVersion(game), version, game.slug);
    // Replacing any of a game's files therefore changes its URLs, so no cache
    // can serve the old image.
    for (const { src } of gameImages(game))
      assert.equal(src, `${imagePath(src)}?v=${version}`, src);
  }
});

test("a trailer URL carries the hash of its own file", () => {
  for (const game of games.filter((entry) => entry.trailer)) {
    const path = imagePath(game.trailer!.src);
    const hash = createHash("sha256")
      .update(path)
      .update(readFileSync(join(process.cwd(), "public", path)))
      .digest("hex")
      .slice(0, 10);
    assert.equal(game.trailer!.src, `${path}?v=${hash}`);
  }
});

test("the image optimizer admits exactly the catalog's versioned URLs, one pattern per game", () => {
  const patterns = imagePatterns(games);
  assert.equal(patterns.length, games.length);
  assert.ok(patterns.length <= MAX_IMAGE_PATTERNS);
  assert.ok(patterns.every(({ search }) => VERSION_QUERY.test(search)));
  for (const game of games)
    for (const { src } of gameImages(game)) {
      const path = imagePath(src);
      const matches = patterns.filter(
        ({ pathname, search }) =>
          path.startsWith(pathname.slice(0, -1)) &&
          !path.slice(pathname.length - 1).includes("/") &&
          src.slice(path.length) === search,
      );
      assert.equal(matches.length, 1, src);
    }
  assert.throws(
    () =>
      imagePatterns(
        Array.from({ length: MAX_IMAGE_PATTERNS + 1 }, (_, i) => ({
          ...games[0],
          slug: `game-${i}`,
        })),
      ),
    /over Next's limit/,
  );
});

test("images accept only the content-hash query", () => {
  const [game] = games;
  const withSrc = (src: string) => ({
    ...game,
    coverImage: { ...game.coverImage, src },
  });
  assert.throws(
    () => validateGames([withSrc(`/games/${game.slug}/cover.webp?x=1`)]),
    /take no query string/,
  );
  assert.throws(
    () =>
      validateGames([withSrc(`/games/${game.slug}/cover.webp?v=ZZZZZZZZZZ`)]),
    /take no query string/,
  );
  assert.doesNotThrow(() => validateGames([withSrc(game.coverImage.src)]));
  assert.doesNotThrow(() =>
    validateGames([withSrc(imagePath(game.coverImage.src))]),
  );
});
