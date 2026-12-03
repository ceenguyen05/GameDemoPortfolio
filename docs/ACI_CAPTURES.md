# ACI screenshot refresh

Captured November 10, 2026 from https://aci-series1.vercel.app/, showing version 1.7.6. The six captures are real 1920 x 1080 browser captures using High graphics; the two key-art images are described below.

| Asset              | Scene                                     | Health          |
| ------------------ | ----------------------------------------- | --------------- |
| cover.webp         | Key art: the squad's last stand (main)    | No gameplay HUD |
| title.webp         | Animated title screen over ACI HQ factory | No gameplay HUD |
| screenshot-01.webp | ACI HQ loading yard                       | 100 / 100       |
| screenshot-02.webp | ACI HQ assembly line                      | 100 / 100       |
| screenshot-03.webp | ACI Building 2 main entrance              | 100 / 100       |
| screenshot-04.webp | ACI Building 2 prototype lab              | 100 / 100       |
| screenshot-05.webp | Zombies first wave in the main lobby      | 100 / 100       |
| card.webp          | Key art for the cover deck and tile only  | No gameplay HUD |

[Contact sheet](images/aci-captures.png). Files live in public/games/aci-series-1/.

Capture method: isolated Chromium sessions against the production game, with the game's existing pointer-lock test helper to avoid trapping the Windows cursor. Ordinary graphics/tip settings were set in an isolated profile. The title screen was captured during its unmodified camera fly-through. Offline matches were paused internally after the round began; the game's existing camera-position helper framed the four map shots. Zombies spawned naturally in a solo first wave; only the view direction was adjusted before capture. No health, damage, ammo, inventory, enemies, HUD text, or game source files were changed. The five gameplay captures were checked against both the rendered HUD and player health/maxHealth (100/100).

WebP encoding at quality 82 preserves full resolution. There was no retouching or HUD replacement. Original PNGs, capture scripts, and machine-readable session evidence remain locally in .cache/aci-captures/ (ignored by Git). The gallery opens with the key art (the cover, reused) and then the title screen; the hero filters duplicate source URLs, so it offers seven distinct previews.

## Key art (cover.webp and card.webp)

Two staged renders made on December 2, 2026. The main image (`cover.webp`) shows the full squad: a Metro Tactical gunner, an ACI Security officer, a Night Shift operator, and a Rapid Response operator holding the main hall against a deep horde led by a brute and a tank. It is the carousel's first image, gallery image 1, Quick look, and the makers page thumbnail. The card (`card.webp`) is a tighter version for the homepage cover deck and the library tile only (`cardImage` in the catalog).

Neither is a gameplay capture. Both use the game's own renderer, the ACI HQ map, and its operator outfits, weapons, and zombie models, bundled from the game's source and posed by hand. The emergency lighting, red haze, muzzle flashes, and embers were added for the shot, with real-time lights in place of the baked lightmaps. The title follows the game's wordmark (Bahnschrift, with its amber colon). The card keeps its title, two operators, and the horde in the middle of the frame so the narrow deck card and tile crops hold all three. The staging pages (`aci.html` for the card, `aci-wide.html` for the main image) and renderer are in .cache/keyart/ (local, ignored by Git); the game's repository was only read, never changed. WebP quality 88.
