import type { Game } from "../types/game";
import { contrastRatio } from "./color";
import { gameImages, imagePath, VERSION_QUERY } from "./imageVersions";
import { theme } from "./theme";

/** Lowercase words separated by hyphens: game slugs, former slugs, maker slugs. */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** An image focus point: horizontal and vertical percentages, "0% 50%". */
const FOCUS = /^(?:100|[1-9]?\d)% (?:100|[1-9]?\d)%$/;
/** Covers and screenshots must be raster so the image optimizer can resize them. */
const RASTER = /\.(webp|avif|png|jpe?g)$/i;

function isHttpsUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

/** A real calendar date. Date.parse rolls "2026-02-31" over to March 3, so round-trip it. */
function isDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value
  );
}

/**
 * Checks the catalog and throws on the first problem. games.ts calls this on
 * import, so a bad entry fails `next build`, `next.config.ts`, and every script.
 */
export function validateGames(entries: Game[]): Game[] {
  const slugs = new Set<string>();
  const current = new Set(entries.map((game) => game.slug));
  const former = new Set<string>();
  for (const game of entries) {
    const fail = (reason: string): never => {
      throw new Error(
        `[games] ${game.slug || "<missing slug>"}: ${reason} (src/content/games.ts)`,
      );
    };

    if (!SLUG.test(game.slug))
      fail("slug must be lowercase words separated by hyphens");
    if (slugs.has(game.slug))
      fail("duplicate slug; each game needs a unique slug");
    slugs.add(game.slug);
    for (const old of game.formerSlugs ?? []) {
      if (!SLUG.test(old))
        fail(
          `formerSlugs "${old}" must be lowercase words separated by hyphens`,
        );
      if (current.has(old) || former.has(old))
        fail(
          `formerSlugs "${old}" is already in use; a retired slug can only redirect to one game`,
        );
      former.add(old);
    }

    if (!game.developer?.name?.trim()) fail("developer.name is required");
    if (!SLUG.test(game.developer.slug ?? ""))
      fail("developer.slug must be lowercase words separated by hyphens");
    for (const field of ["githubUrl", "linkedinUrl", "websiteUrl"] as const) {
      const value = game.developer[field];
      if (value !== undefined && !isHttpsUrl(value))
        fail(`developer.${field} must be an https:// URL`);
    }
    if (
      game.developer.email !== undefined &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(game.developer.email)
    )
      fail("developer.email must be a valid address");

    if (!game.title.trim() || !game.tagline.trim())
      fail("title and tagline are required");
    if (!game.description.short.trim() || !game.description.long.trim())
      fail("description.short and description.long are required");

    if (game.status === "live" && !isHttpsUrl(game.playUrl))
      fail(
        'status "live" requires a valid https:// playUrl without credentials',
      );
    // The type forbids this already; the runtime check covers data that slips
    // past the compiler (casts, JSON, plain JS).
    const { playUrl } = game as { playUrl?: unknown };
    if (game.status !== "live" && playUrl !== undefined)
      fail(`a "${game.status}" game must not set playUrl`);
    if (game.repoUrl !== undefined && !isHttpsUrl(game.repoUrl))
      fail("repoUrl must be an https:// URL");
    if (game.trailer !== undefined) {
      const { src, duration, caption, credit } = game.trailer;
      const path = imagePath(src);
      const query = src.slice(path.length);
      if (!path.startsWith(`/games/${game.slug}/`) || path.includes(".."))
        fail(`${src}: the trailer must live in public/games/${game.slug}/`);
      if (query && !VERSION_QUERY.test(query))
        fail(`${src}: the trailer path takes no query string`);
      if (!/\.mp4$/i.test(path))
        fail(
          `${src}: the trailer must be an .mp4 (H.264 + AAC plays everywhere)`,
        );
      if (!Number.isFinite(duration) || duration <= 0)
        fail("trailer.duration must be a positive number of seconds");
      if (!caption.trim()) fail("trailer.caption is required");
      if (credit !== undefined && !credit.text.trim())
        fail("trailer.credit.text must not be empty when set");
      if (credit?.url !== undefined && !isHttpsUrl(credit.url))
        fail("trailer.credit.url must be an https:// URL");
    }

    if (!/^#[0-9a-f]{6}$/i.test(game.accentColor))
      fail("accentColor must be a six-digit hex color like #ff743d");
    // Dark glyphs (the Play triangle, card arrows) sit on the accent.
    const contrast = contrastRatio(game.accentColor, theme.onAccent);
    if (contrast < 3)
      fail(
        `accentColor ${game.accentColor} has ${contrast.toFixed(2)}:1 contrast against the dark glyph color ${theme.onAccent}; pick a lighter color (needs 3:1)`,
      );

    for (const asset of gameImages(game)) {
      const path = imagePath(asset.src);
      const query = asset.src.slice(path.length);
      if (!path.startsWith(`/games/${game.slug}/`) || path.includes(".."))
        fail(`${asset.src}: images must live in public/games/${game.slug}/`);
      // The only query an image may carry is the content hash added by imageVersions.
      if (query && !VERSION_QUERY.test(query))
        fail(`${asset.src}: image paths take no query string`);
      if (!RASTER.test(path))
        fail(
          `${asset.src}: use WebP, AVIF, PNG or JPEG. SVG images render on the main thread and slow the page; render concept art with "npm run render:covers"`,
        );
      if (!asset.alt.trim() || asset.width <= 0 || asset.height <= 0)
        fail(`${asset.src}: needs alt text and positive width/height`);
      if (asset.focus !== undefined && !FOCUS.test(asset.focus))
        fail(
          `${asset.src}: focus "${asset.focus}" must be two percentages, like "0% 50%"`,
        );
    }

    if (game.releaseDate !== null && !isDate(game.releaseDate))
      fail("releaseDate must be YYYY-MM-DD or null");

    for (const entry of game.changelog ?? []) {
      if (!entry.version.trim()) fail("changelog entries need a version");
      if (!isDate(entry.date))
        fail(`changelog ${entry.version}: date must be YYYY-MM-DD`);
      if (!entry.notes.length || entry.notes.some((note) => !note.trim()))
        fail(`changelog ${entry.version}: needs at least one non-empty note`);
    }
  }
  return entries;
}
