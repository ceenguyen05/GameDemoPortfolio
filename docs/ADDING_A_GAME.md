# Adding a game

One entry in `src/content/games.ts` plus its images. No page, route, redirect,
sitemap, palette, or OG code changes. The build validates the entry and fails with
a message naming the slug and the problem.

## 1. Pick a slug

Lowercase words joined by hyphens, unique across the catalog: `my-game`. It becomes
`/games/my-game`, `/play/my-game`, and the asset folder `public/games/my-game/`.

## 2. Add the images

Put them in `public/games/<slug>/`, using these filename conventions:

| File                 | Size                            | Format                       | Notes                                                                         |
| -------------------- | ------------------------------- | ---------------------------- | ----------------------------------------------------------------------------- |
| `cover.webp`         | 16:9; 1280 × 720 or 1920 × 1080 | WebP, quality 80–88, ≤250 KB | Key art with the game's title: carousel, gallery #1, Quick look, makers page. |
| `title.webp`         | Same 16:9 dimensions            | WebP, ≤250 KB                | The title screen: gallery image 2.                                            |
| `card.webp`          | Same 16:9 dimensions            | WebP, ≤250 KB                | Optional key art for the narrow cover deck and library tile.                  |
| `screenshot-01.webp` | Same 16:9 dimensions            | WebP, ≤250 KB                | Gameplay captures; add as many as you like, numbered in order.                |
| `deck.webp`          | 5:6 portrait, e.g. 960 x 1152   | WebP, ≤250 KB                | Optional art for the cover-deck card only (`deckImage`).                      |
| `trailer.mp4`        | 1080p, H.264 + AAC, faststart   | MP4, ideally under 10 MB     | Optional trailer (`trailer`); plays over the cover on a click.                |

Use the actual pixel dimensions in the catalog. ACI uses 1920 x 1080 captures, all below 250 KB. A live game's cover is its key art (`cover.webp`, with the game's title), and its gallery opens with that cover and then the title screen (`title.webp`); a unit test checks this order. The hero deduplicates the cover's source URL.

To replace an image, overwrite the file and keep its name. The build adds a hash of
the game's image files to each of its URLs (`cover.webp?v=…`), so the new image reaches every
visitor on the next deploy, with no cache to clear. Keep the cover's subject in
the middle half of the frame: the homepage cover deck shows only a narrow portrait
slice of it, and library tiles crop it too. If the subject can't fit there (for
example, a title screen with its logo and character at opposite edges), or the
game deserves a titled poster there, add a `cardImage`: key art used only by those
two covers, while everything else keeps the cover. Devil 2, Clean The Moon!, and ACI
do this. If only the deck card's narrow crop fails (a wide title that the library
tile still fits, like Prism Dash's thumbnail), add a portrait `deckImage` instead;
it is used only by the deck card.
Keep the key art's title and characters in the middle 900 px of a 1920 × 1080 frame.
The carousel crops images to fit its frame from the center; if an image's subject
hugs an edge (like a title menu), set its `focus` to two percentages, e.g.
`focus: "0% 50%"` to keep the left edge. Clean The Moon!'s title screen does this.

No real art yet? Draw concept artwork as `art/covers/<slug>.svg`
(`viewBox="0 0 1280 720"`) and run `npm run render:covers` to write
`public/games/<slug>/cover.webp`. The catalog rejects SVG image paths.

Capture screenshots from a normal session: no debug values, cheats, or dev
overlays in the HUD.

## 3. Add the entry

Paste this into the `games` array in `src/content/games.ts`. Array order is display
order. The home page spotlight is pinned by `FEATURED_SLUG` in the same file
(falling back to the first `"live"` game). Replace every
value with confirmed information. If something isn't settled, leave it empty and
mark it with a TODO. Never guess controls, features, or dates.

```ts
{
  slug: "my-game",
  // formerSlugs: ["old-slug"], // optional: old /games/ URLs redirect here permanently
  title: "My Game",
  developer: developers.casey, // shared maker identity; see MAKERS.md for new creators
  tagline: "One line that says what you do in it.",
  description: {
    short: "One or two sentences for cards and search results.",
    long: "A paragraph for the game page: modes, goal, what makes it worth a click.",
  },
  status: "live", // or "in-development" | "coming-soon" (then delete playUrl)
  genre: ["Puzzle"],
  platforms: ["Desktop browser", "Keyboard + mouse"],
  controlsNote: "Optional: how input capture works, where to rebind keys.",
  controls: [
    { keys: ["W", "A", "S", "D"], action: "Move" },
    { keys: ["Space"], action: "Jump" },
  ],
  techStack: ["TypeScript"],
  playUrl: "https://my-game.vercel.app/", // live games only; must be https://
  repoUrl: "https://github.com/ceenguyen05/my-game", // optional
  releaseDate: "2026-12-01", // YYYY-MM-DD, or null
  accentColor: "#5fb3a1", // see step 4
  coverImage: {
    src: "/games/my-game/cover.webp",
    alt: "Describe what the image shows, not what the game is.",
    caption: "Level 1 / Rooftops",
    width: 1280,
    height: 720,
  },
  // cardImage: { ... }, // optional: art for the cover deck and library tile only
  // deckImage: { ... }, // optional: 5:6 portrait art for the cover-deck card only
  screenshots: [
    // A live game's gallery opens with its cover, then its title screen.
    { src: "/games/my-game/cover.webp", alt: "Same as coverImage.", caption: "Key art / …", width: 1280, height: 720 },
    {
      src: "/games/my-game/title.webp",
      alt: "Describe the title screen.",
      caption: "Title / Main menu",
      width: 1280,
      height: 720,
    },
    {
      src: "/games/my-game/screenshot-01.webp",
      alt: "Describe the moment shown.",
      caption: "Level 2 / Boss",
      width: 1280,
      height: 720,
    },
  ],
  // trailer: {                                // optional: plays over the cover
  //   src: "/games/my-game/trailer.mp4",       // in public/games/<slug>/, .mp4 only
  //   duration: 30,                            // seconds, read to screen readers
  //   caption: "Trailer / First look",
  //   credit: { text: "Music: …", url: "https://…" }, // when its license asks
  // },
  changelog: [
    // newest first; omit the field until there's a release
    { version: "1.0.0", date: "2026-12-01", notes: ["First release."] },
  ],
},
```

## 4. Choose the accent

`accentColor` colors the game's swatch, its hero rule, its Play button's launch
block and base, and its gallery hover frames. It always sits behind ink (`#101210`)
glyphs, so it needs **at least 3:1 contrast against `#101210`**. The build checks
this and suggests a lighter color if it fails. Mid-to-light, saturated colors work
best. Avoid near-blacks and grays.

## 5. Check it

```sh
npm install
npm run lint && npm run typecheck && npm run format && npm test
npm run build        # validates the catalog and that every image file exists
npm run check:links  # confirms each live playUrl answers 2xx/3xx
npm start            # http://localhost:3000
```

In the running build, check:

- The library tile on `/games` (key art, hover/focus lift, Play) and `/games/my-game`.
  The home page and the About page's Find your way in show only the four games in
  `HOME_SLUGS`; add a new game there only when Casey picks it.
- **Play now** opens `playUrl` in a new tab, and `/play/my-game` redirects there.
- `/games/my-game/opengraph-image` renders, and the game appears in ⌘K / Ctrl+K.
- The page at 360px wide, and using only the keyboard.
- `/makers` credits the game to the correct creator; the game-page maker link opens
  their profile. See [MAKERS.md](MAKERS.md) for shared identities and extended bios.

## Retiring a placeholder

An upcoming entry is ordinary data. When it ships, update it in place: set
`status: "live"`, add `playUrl` and real art, and delete its
`art/covers/<slug>.svg` source. If you rename its slug, rename the asset folder to
match and list the old slug in `formerSlugs` so shared `/games/<old-slug>` links
redirect permanently. Devil 2 (formerly `devil-game`) shipped this way.

A placeholder can also be replaced by a different game, as Prism Dash replaced
Multi Player Obby: add the new entry, delete the old one and its
`public/games/<slug>/` folder and concept-art source, and either list the old
slug in the new game's `formerSlugs` (a redirect) or leave it out (a 404). For
Multi Player Obby, Casey chose the 404.
