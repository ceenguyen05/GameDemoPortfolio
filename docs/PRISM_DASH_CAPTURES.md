# Prism Dash captures

Captured on December 7, 2026 from https://playprismdash.vercel.app/, the production v1.0.0 build (the same files as [github.com/ceenguyen05/PrismDash](https://github.com/ceenguyen05/PrismDash) at `f2d86f2`). The six captures are real 1920 x 1080 browser captures at a device pixel ratio of 1, the game's Auto graphics setting, in Chrome. As Casey asked, the gallery opens with the thumbnail (which plays the trailer), then the title screen, one course from each world past Prism Plains, and the skin editor.

| Asset              | Scene                                                                  | HUD                   |
| ------------------ | ---------------------------------------------------------------------- | --------------------- |
| cover.webp         | The thumbnail: three cube heroes over the five worlds (main image)     | None (title artwork)  |
| title.webp         | Title screen over Prism Plains, first visit                            | Title menu            |
| screenshot-01.webp | Molten Core, Magma Flight: Ship form over lava past an erupting geyser | Course HUD, attempt 1 |
| screenshot-02.webp | Skyward Isles, Upside Isle: running the underside of a bridge          | Course HUD, attempt 1 |
| screenshot-03.webp | Glacier Drift, Whiteout: two icicles falling toward the cube           | Course HUD, attempt 1 |
| screenshot-04.webp | Neon Nebula, Night Orbit: a low-gravity jump to a phase bridge         | Course HUD, attempt 1 |
| screenshot-05.webp | Skin editor with 60 prisms: star eyes, rainbow trail                   | Skins screen          |
| card.webp          | The thumbnail set lower for the library tile only                      | None (title artwork)  |
| deck.webp          | The thumbnail restacked for the narrow cover-deck card only            | None (title artwork)  |
| trailer.mp4        | The official trailer, re-encoded for the web                           | None (edited trailer) |

[Contact sheet](images/prism-dash-captures.png). Files live in public/games/prism-dash/.

Capture method: a fresh Chrome profile per shot, driven by Playwright against the production game. The title screen is a first visit with no save, captured as the menu loads (the music toggle reads "Play music" because the browser blocks audio until a click). For each world shot, the game's own save (`prismdash.save.v1` in localStorage) was seeded so that every earlier course is cleared, which is what the world map requires, and the next course started from the map. A small script then played it through the game's own input hook (`window.__omGame.sendAction`), following the course's shipped reference route (`levels/<course>.json`), the same route the game's self-tests use. Frames were taken every 0.7 seconds and one was chosen per world; every chosen frame is from the first attempt. For the skin editor, the save held all 60 prisms and a blue cube with star eyes and a rainbow trail, chosen in the editor's own palette.

WebP encoding at quality 86 keeps full resolution. There was no retouching or HUD editing. Original PNGs, frame logs, contact sheets, and the scripts remain locally in .cache/prism-dash-captures/ (ignored by Git). The cover is reused as the first gallery entry and the title screen is second; the hero filters duplicate source URLs, so it offers seven distinct previews.

## Key art (cover.webp, card.webp and deck.webp)

The cover is the game's own thumbnail (`media/prism-dash-thumbnail.png`, 1280 x 720), encoded to WebP without changes. It is the carousel's first image, gallery image 1, Quick look, and the makers page thumbnail.

The cover deck's card is narrow, and a center crop of the thumbnail shows only "SM DA". The deck card (`deckImage` in the catalog, 960 x 1152) is the same thumbnail recomposed: the title's letters were cut out along their dark outline, the sky behind them was filled in from its surroundings, and the two words were restacked as PRISM / DASH above the hero cube, with a soft shadow. Nothing was painted by hand; the script is `compose-deck.mjs` in the local folder above.

The library tile's title fits its crop but sat under the tile's number badge and save button. The tile card (`cardImage`, 1280 x 720) is the thumbnail moved 80 px down, with the title-free sky above it stretched to fill the top; the script is `compose-card.cjs` in the same folder.

## Trailer (trailer.mp4)

The official trailer (`media/prism-dash-trailer.mp4`: 27.5 seconds, 1080p, 60 fps, 20.5 MB), re-encoded with ffmpeg as H.264 (High profile, CRF 23, `+faststart`) with 128 kbps AAC audio: 7.1 MB at the same resolution and frame rate. It downloads only when a visitor presses Play trailer. Its music is an excerpt of DJVI's "Back on Track" under CC BY-NC-SA 3.0; the trailer's end card carries the credit, and the gallery repeats it with a link to the license.
