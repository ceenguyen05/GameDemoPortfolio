# Devil 2 captures

Six captures: two from Trea Edwards's `trea-vercely` branch ("Version 2.0.0",
December 1, 2026) and four captured from the live build at
https://devil2.vercel.app/ on December 2, 2026 (the build Playroom lists as v1.0.0).
Two key-art images, made from the game's own painted art, complete the set: the
main image (`cover.webp`) and a tighter card for the homepage cover deck and the
library tile (`card.webp`).

| Asset              | Scene                                                        | Source                              |
| ------------------ | ------------------------------------------------------------ | ----------------------------------- |
| cover.webp         | Key art: the party faces a giant Ash Imp (main image)        | Composed from game art, 1920 × 1080 |
| card.webp          | Key art for the cover deck and library tile only             | Composed from game art, 1920 × 1080 |
| title.webp         | Title screen on first load (Paladin selected)                | Live capture, 1920 × 1080           |
| screenshot-01.webp | Lantern Refuge: tents, campfires, and the palisade           | Trea's capture, 1280 × 720          |
| screenshot-02.webp | A Paladin fighting hollow creatures outside the refuge       | Trea's capture, 1280 × 720          |
| screenshot-03.webp | Sorcerer casting Ember Lance at hollow creatures by the cave | Live capture, 1920 × 1080           |
| screenshot-04.webp | Warden Mara offering the quest Silence the Hollow            | Live capture, 1920 × 1080           |
| screenshot-05.webp | The Sorcerer's skills screen, The forbidden arts             | Live capture, 1920 × 1080           |

[Contact sheet](images/devil2-captures.png). Files live in public/games/devil-2/.

Capture method for the live images: fresh single-player sessions in isolated Chromium
(GPU through ANGLE/D3D11) against the production game, driven only with normal input:
loading the title screen in a fresh browser with no saves, choosing the Sorcerer, accepting Warden Mara's quest,
pressing T for skills, walking out of the refuge, and casting with right-click. No
debug hooks, save edits, or game source changes were used, and each session started a
new character, so the HUD shows a level 1 Sorcerer. The game's normal HUD is visible.

## Key art (cover.webp and card.webp)

Made December 2, 2026, with Casey's direction: a party of heroes confronting a
towering demon in a torchlit dungeon.
Every character is the game's own original painted art, loaded from the live build:
the Paladin and Sorcerer class figures, and the Ash Imp (scaled up as the giant),
Warden Mara, Hollow Zombies, a Thorn Fiend, and a Cinder Acolyte from its concept
atlas. The wall and floor stone are the game's surface materials, and the wordmark
follows the title screen's own typography and tagline. The dungeon, gateway fire,
torches, fog, fire bolt, embers, bones, and all lighting and grading were made for the
shot; figures were rescaled, mirrored, and color-graded, not redrawn.

`cover.webp` is the main image: the carousel, gallery image 1, Quick look, and the
makers page. `card.webp` recomposes the same scene with the title, the Paladin, and
the Ash Imp in the middle 900 px, for the cover deck and library tile
(`cardImage`). The staging page and renderer are in .cache/devil2-keyart/ (local,
ignored by Git). WebP quality 88.

WebP encoding preserves full resolution: quality 82, except screenshot 03 at quality 72
to stay within the 250 KB image budget. Original PNGs and capture scripts remain
locally in .cache/devil2-captures/ (ignored by Git). The gallery opens with the key
art (the cover, reused) and then the title screen; the hero filters duplicate source
URLs, so it offers seven distinct previews.

Controls on the game page come from the game's own Field notes (the title screen's
Controls button). Features in the release notes were observed in play: the class
choice, Warden Mara's quest and its rewards, skills, attributes, the pack and
equipment, the belt, the automap, and the death rule. The tech stack lists what the
shipped bundle shows (Phaser, a Vite build, Web Workers, IndexedDB, Web Audio); Trea
can refine it.
