import type { Developer } from "./developer";

export type GameStatus = "live" | "in-development" | "coming-soon";

export type GameImage = {
  /** Path under /public, always inside /games/<slug>/. */
  src: string;
  alt: string;
  /** Short mono caption, e.g. "ACI HQ / Loading yard". */
  caption: string;
  width: number;
  height: number;
  /**
   * Where to anchor the image when the carousel crops it to fit its frame
   * (CSS object-position, e.g. "0% 50%" keeps the left edge). Defaults to the
   * center. Use it when the subject sits near an edge, like a title menu.
   */
  focus?: string;
};

export type GameControl = {
  /** Keys shown as keycaps, in order. */
  keys: string[];
  action: string;
};

/**
 * A self-hosted trailer. It plays in place of the cover: the cover becomes its
 * poster, with a play button, in the game's preview and gallery.
 */
export type GameTrailer = {
  /** Path under /public, always inside /games/<slug>/, an .mp4 (H.264 + AAC). */
  src: string;
  /** Length in seconds, read to screen readers on the play button. */
  duration: number;
  /** Short mono caption shown while the trailer is selected. */
  caption: string;
  /**
   * Attribution the trailer's license asks for (e.g. its music), shown under
   * it in the gallery; url links the license.
   */
  credit?: { text: string; url?: string };
};

export type ChangelogEntry = {
  version: string;
  /** YYYY-MM-DD */
  date: string;
  notes: string[];
};

type GameBase = {
  slug: string;
  /**
   * Slugs this game was published under before a rename. Their /games/ pages
   * redirect permanently to the current slug, so shared links keep working.
   */
  formerSlugs?: string[];
  /** Shared maker identity used by game credits and the /makers directory. */
  developer: Developer;
  title: string;
  tagline: string;
  description: { short: string; long: string };
  genre: string[];
  platforms: string[];
  controls: GameControl[];
  /** One or two sentences shown above the controls, e.g. how input capture works. */
  controlsNote?: string;
  techStack: string[];
  repoUrl?: string;
  /** YYYY-MM-DD, or null until confirmed. */
  releaseDate: string | null;
  /** Six-digit hex. Tints the game's card and pages; needs 3:1 against dark glyphs. */
  accentColor: string;
  coverImage: GameImage;
  /**
   * Art for the two tightly cropped covers, the homepage cover deck and the
   * library tile: key art, for when the cover's subject can't survive those
   * crops or the game wants a titled poster there. Defaults to coverImage.
   * Everywhere else shows coverImage (and the deck prefers deckImage).
   */
  cardImage?: GameImage;
  /**
   * Portrait art (5:6) for the narrow homepage cover-deck card only, for when
   * a wide key art's title can't survive that crop. Defaults to cardImage.
   */
  deckImage?: GameImage;
  screenshots: GameImage[];
  trailer?: GameTrailer;
  changelog?: ChangelogEntry[];
};

export type LiveGame = GameBase & { status: "live"; playUrl: string };

export type UpcomingGame = GameBase & {
  status: "in-development" | "coming-soon";
  playUrl?: never;
};

export type Game = LiveGame | UpcomingGame;
