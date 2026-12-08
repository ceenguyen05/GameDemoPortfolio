import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Game, GameImage } from "../types/game";

/**
 * Content-addressed image URLs. Each catalog image is served as
 * `/games/<slug>/<file>.webp?v=<hash>`, where the hash comes from the bytes of
 * all of that game's images together, so one game shares one version. Replacing
 * any of its images changes every one of its image URLs, so browsers, the CDN,
 * and Next's image optimizer can never serve a stale copy after a deploy, and
 * no cache ever needs clearing by hand. A game's trailer video carries the hash
 * of its own bytes.
 *
 * One version per game keeps the optimizer's allow-list to one entry per game
 * (`imagePatterns`): Next accepts at most 25 `images.localPatterns`, which one
 * entry per image outgrew.
 *
 * Build-time only: it reads files from public/. The catalog is evaluated at
 * build (every page is prerendered), and no client module imports it.
 */
export const VERSION_QUERY = /^\?v=[0-9a-f]{10}$/;

/** "/games/x/cover.webp?v=…" → "/games/x/cover.webp" */
export function imagePath(src: string): string {
  const query = src.indexOf("?");
  return query === -1 ? src : src.slice(0, query);
}

/** Every image a game entry references: cover, optional card and deck art, screenshots. */
export function gameImages(game: Game): GameImage[] {
  return [
    game.coverImage,
    ...(game.cardImage ? [game.cardImage] : []),
    ...(game.deckImage ? [game.deckImage] : []),
    ...game.screenshots,
  ];
}

// Hashed on every evaluation, never cached across them, so a dev server that
// re-evaluates the catalog after an image is replaced picks up the new hash too.
function hashFiles(paths: string[], slug: string): string {
  const hash = createHash("sha256");
  for (const path of [...new Set(paths)].sort()) {
    try {
      hash
        .update(path)
        .update(readFileSync(join(process.cwd(), "public", path)));
    } catch {
      throw new Error(
        `[games] ${slug}: missing asset public${path} (src/content/games.ts)`,
      );
    }
  }
  return hash.digest("hex").slice(0, 10);
}

/** The version every image of a game carries: a hash of all its image files. */
export function gameImageVersion(game: Game): string {
  return hashFiles(
    gameImages(game).map((image) => imagePath(image.src)),
    game.slug,
  );
}

/** Adds the game's image version to each image URL, and the trailer's own hash to its URL. */
export function withImageVersions(entries: Game[]): Game[] {
  return entries.map((game) => {
    const v = gameImageVersion(game);
    const version = (image: GameImage): GameImage => ({
      ...image,
      src: `${imagePath(image.src)}?v=${v}`,
    });
    const trailerPath = game.trailer && imagePath(game.trailer.src);
    return {
      ...game,
      coverImage: version(game.coverImage),
      ...(game.cardImage && { cardImage: version(game.cardImage) }),
      ...(game.deckImage && { deckImage: version(game.deckImage) }),
      screenshots: game.screenshots.map(version),
      ...(game.trailer &&
        trailerPath && {
          trailer: {
            ...game.trailer,
            src: `${trailerPath}?v=${hashFiles([trailerPath], game.slug)}`,
          },
        }),
    };
  });
}

/** Next's limit on `images.localPatterns`. */
export const MAX_IMAGE_PATTERNS = 25;

/**
 * Next image `localPatterns` that admit exactly the catalog's versioned URLs:
 * one pattern per game, its folder with its current version, so arbitrary
 * query strings (and stale versions) are still refused.
 */
export function imagePatterns(entries: Game[]) {
  const patterns = entries.map((game) => ({
    pathname: `/games/${game.slug}/*`,
    search: game.coverImage.src.slice(imagePath(game.coverImage.src).length),
  }));
  if (patterns.length > MAX_IMAGE_PATTERNS)
    throw new Error(
      `[games] ${patterns.length} games need ${patterns.length} image patterns, over Next's limit of ${MAX_IMAGE_PATTERNS} (src/lib/imageVersions.ts)`,
    );
  return patterns;
}
