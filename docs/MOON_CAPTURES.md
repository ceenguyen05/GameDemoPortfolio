# Clean The Moon! captures

Captured from https://cleanthemoon.vercel.app/, the production v1.0.0 build: the title screen on December 2, 2026 after the game's update, the rest on December 1. The six captures are real 1920 x 1080 browser captures on WebGPU, using the game's High preset at native render scale (`?preset=high&scale=1`). The gallery opens with the key art (below), then shows the captures in this order.

| Asset              | Scene                                                     | HUD                     |
| ------------------ | --------------------------------------------------------- | ----------------------- |
| cover.webp         | Key art: the sweep crew at Outpost Boreal (main image)    | None (title artwork)    |
| title.webp         | Title screen over CleanUp Crew HQ, Outpost Boreal         | Title menu              |
| screenshot-01.webp | Custodian on the Landing Apron facing CleanUp Crew HQ     | Hidden (photo mode)     |
| screenshot-02.webp | Custodian at the end of a freshly swept lane              | Hidden (photo mode)     |
| screenshot-03.webp | First person with the Desk Duster at the start of a shift | Normal HUD, first shift |
| screenshot-04.webp | Survey Globe (M): worksites and Relay Pads                | Normal HUD, first shift |
| screenshot-05.webp | Motor Pool (P): Trundle, Skiff, Carryall, and Bulldust    | Normal HUD, first shift |
| card.webp          | Key art for the cover deck and library tile only          | None (title artwork)    |

[Contact sheet](images/moon-captures.png). Files live in public/games/clean-the-moon/.

Capture method: fresh solo sessions in isolated Chromium (GPU through ANGLE/D3D11, WebGPU enabled) against the production game, with the same Pointer Lock stand-in used for the ACI captures so the Windows cursor is never trapped. The game was driven only with normal keyboard and mouse input: walking and sweeping with the left mouse button, V for third person, M and P for panels, and F2 photo mode. The two photo-mode images are the game's own **Take photo** downloads, with the HUD hidden by photo mode's default setting. No debug hooks, teleports, save edits, or game source changes were used. Each session was a new guest save, so the HUD shows a first shift (0 Lumens).

The title screen is the one a person sees on a first visit: a fresh browser with no saves, nothing clicked, captured as the title camera slowly circles the outpost. The game hides its title screen from automated browsers, so the session used `?title=1`, the game's own switch for showing it to them. One frame was chosen from six taken eight seconds apart. It replaced the third-person HUD shot of the Landing Apron, which repeated the photo-mode view of the same scene; the photo-mode shot, the cover until then, moved to screenshot-01.

WebP encoding at quality 82 preserves full resolution. There was no retouching or HUD editing. Original PNGs, capture scripts, and HUD-text evidence remain locally in .cache/moon-captures/ (ignored by Git). The cover (the key art) is reused as the first gallery entry and the title screen is second; the hero filters duplicate source URLs, so it offers seven distinct previews.

## Key art (cover.webp and card.webp)

Two staged renders made on December 2, 2026, neither a gameplay capture. The main image (`cover.webp`) shows Outpost Boreal at work: the hero custodian sweeping a clean lane, crewmates in other player colors driving a Skiff, walking with a lane broom, and pushing a Trundle among sweeper robots, with the hab modules, the railshot conveyor, and Earth behind. It is the carousel's first image, gallery image 1, Quick look, and the makers page thumbnail. The card (`card.webp`) is a tighter version for the homepage cover deck and library tile only (`cardImage` in the catalog), with the title and both custodians in the middle of the frame.

The custodians, brooms, vehicles (Skiff, Carryall, Trundle), sweeper robots, hab modules, service hall, beacon tower, conveyor, heliostats, sun fan, and power poles are the game's shipped models, loaded from its runtime assets with the same three.js release the game uses, colored with its suit palette and player colors, and posed by hand. The terrain, lanes, rocks, sky, Earth, dust, and lighting were built for the shot. The title uses the game's wordmark font (Space Grotesk) and the moon from its title screen as the first O. The staging pages (`cm.html`, `cm-wide.html`) and renderer are in .cache/keyart/ (local, ignored by Git); the game's repository was only read, never changed. WebP quality 82 (card) and 86 (cover).

Observed in the game while capturing (not fixed here): twice, the first **Take photo** after entering photo mode from third person included a second custodian with coral accents. It was not in the scene just before, and the next photo from the same camera did not show it. Neither published image contains it.
