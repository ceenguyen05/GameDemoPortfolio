# Clean The Moon! captures

Captured December 1, 2026 from https://cleanthemoon.vercel.app/, the production v1.0.0 build. All six are real 1920 x 1080 browser captures on WebGPU, using the game's High preset at native render scale (`?preset=high&scale=1`).

| Asset              | Scene                                                     | HUD                     |
| ------------------ | --------------------------------------------------------- | ----------------------- |
| cover.webp         | Custodian on the Landing Apron facing CleanUp Crew HQ     | Hidden (photo mode)     |
| screenshot-01.webp | Third person, sweeping the Landing Apron toward the HQ    | Normal HUD, first shift |
| screenshot-02.webp | Custodian at the end of a freshly swept lane              | Hidden (photo mode)     |
| screenshot-03.webp | First person with the Desk Duster at the start of a shift | Normal HUD, first shift |
| screenshot-04.webp | Survey Globe (M): worksites and Relay Pads                | Normal HUD, first shift |
| screenshot-05.webp | Motor Pool (P): Trundle, Skiff, Carryall, and Bulldust    | Normal HUD, first shift |

[Contact sheet](images/moon-captures.png). Files live in public/games/clean-the-moon/.

Capture method: fresh solo sessions in isolated Chromium (GPU through ANGLE/D3D11, WebGPU enabled) against the production game, with the same Pointer Lock stand-in used for the ACI captures so the Windows cursor is never trapped. The game was driven only with normal keyboard and mouse input: walking and sweeping with the left mouse button, V for third person, M and P for panels, and F2 photo mode. The two photo-mode images are the game's own **Take photo** downloads, with the HUD hidden by photo mode's default setting. No debug hooks, teleports, save edits, or game source changes were used. Each session was a new guest save, so the HUD shows a first shift (0 Lumens).

WebP encoding at quality 82 preserves full resolution. There was no retouching or HUD editing. Original PNGs, capture scripts, and HUD-text evidence remain locally in .cache/moon-captures/ (ignored by Git). The cover is reused as the fourth gallery entry, and the hero filters duplicate source URLs so it offers six distinct previews.

Observed in the game while capturing (not fixed here): twice, the first **Take photo** after entering photo mode from third person included a second custodian with coral accents. It was not in the scene just before, and the next photo from the same camera did not show it. Neither published image contains it.
