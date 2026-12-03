import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { games } from "../src/content/games";
import { validateGames } from "../src/lib/validateGames";
import {
  gameImages,
  imagePath,
  imagePatterns,
  VERSION_QUERY,
} from "../src/lib/imageVersions";

const images = games.flatMap(gameImages);

test("every image URL carries the content hash of its file", () => {
  for (const { src } of images) {
    const path = imagePath(src);
    const hash = createHash("sha256")
      .update(readFileSync(join(process.cwd(), "public", path)))
      .digest("hex")
      .slice(0, 10);
    // Replacing a file therefore changes its URL, so no cache can serve the old one.
    assert.equal(src, `${path}?v=${hash}`);
  }
});

test("the image optimizer admits exactly the catalog's versioned URLs", () => {
  const patterns = imagePatterns(games);
  const unique = new Set(images.map(({ src }) => src));
  assert.equal(patterns.length, unique.size);
  for (const { pathname, search } of patterns)
    assert.ok(unique.has(pathname + search), pathname + search);
  assert.ok(patterns.every(({ search }) => VERSION_QUERY.test(search)));
});

test("images accept only the content-hash query", () => {
  const [game] = games;
  const withSrc = (src: string) => ({
    ...game,
    coverImage: { ...game.coverImage, src },
  });
  assert.throws(
    () => validateGames([withSrc("/games/devil-2/cover.webp?x=1")]),
    /take no query string/,
  );
  assert.throws(
    () => validateGames([withSrc("/games/devil-2/cover.webp?v=ZZZZZZZZZZ")]),
    /take no query string/,
  );
  assert.doesNotThrow(() => validateGames([withSrc(game.coverImage.src)]));
  assert.doesNotThrow(() =>
    validateGames([withSrc(imagePath(game.coverImage.src))]),
  );
});
