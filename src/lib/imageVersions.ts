import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Game, GameImage } from "../types/game";

/**
 * Content-addressed image URLs. Each catalog image is served as
 * `/games/<slug>/<file>.webp?v=<hash>`, where the hash comes from the file's
 * bytes. Replacing an image under the same name changes its URL, so browsers,
 * the CDN, and Next's image optimizer can never serve a stale copy after a
 * deploy, and no cache ever needs clearing by hand.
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

/** Every image a game entry references: cover, optional card, screenshots. */
export function gameImages(game: Game): GameImage[] {
  return [
    game.coverImage,
    ...(game.cardImage ? [game.cardImage] : []),
    ...game.screenshots,
  ];
}

// Hashed on every evaluation, never cached across them, so a dev server that
// re-evaluates the catalog after an image is replaced picks up the new hash too.
function versionOf(path: string, slug: string): string {
  let bytes: Buffer;
  try {
    bytes = readFileSync(join(process.cwd(), "public", path));
  } catch {
    throw new Error(
      `[games] ${slug}: missing asset public${path} (src/content/games.ts)`,
    );
  }
  return createHash("sha256").update(bytes).digest("hex").slice(0, 10);
}

/** Adds each image's content hash to its URL. */
export function withImageVersions(entries: Game[]): Game[] {
  const version = (image: GameImage, slug: string): GameImage => {
    const path = imagePath(image.src);
    return { ...image, src: `${path}?v=${versionOf(path, slug)}` };
  };
  return entries.map((game) => ({
    ...game,
    coverImage: version(game.coverImage, game.slug),
    ...(game.cardImage && { cardImage: version(game.cardImage, game.slug) }),
    screenshots: game.screenshots.map((image) => version(image, game.slug)),
  }));
}

/**
 * Next image `localPatterns` that admit exactly the catalog's versioned URLs:
 * one pattern per image, so arbitrary query strings are still refused.
 */
export function imagePatterns(entries: Game[]) {
  const patterns = new Map<string, { pathname: string; search: string }>();
  for (const game of entries)
    for (const image of gameImages(game)) {
      const pathname = imagePath(image.src);
      patterns.set(image.src, {
        pathname,
        search: image.src.slice(pathname.length),
      });
    }
  return [...patterns.values()];
}
