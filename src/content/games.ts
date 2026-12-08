import { developers } from "./developers";
import type { Game, LiveGame } from "../types/game";
import { validateGames } from "../lib/validateGames";
import { withImageVersions } from "../lib/imageVersions";

/**
 * The catalog. Every route, card, redirect, command, sitemap entry and OG image
 * is generated from this list; adding a game never needs new page code.
 * Order is display order. The home page features FEATURED_SLUG (see below).
 * Image URLs gain a content hash at build (see lib/imageVersions.ts), so a
 * replaced image is never served stale. See docs/ADDING_A_GAME.md.
 */
export const games: Game[] = withImageVersions(
  validateGames([
    // Verified against github.com/ceenguyen05/PrismDash at f2d86f2 ("Version 1.0.0"):
    // README (worlds, controls, credits), RELEASE.md, prism-dash-web/index.html
    // (title, settings, credits), src/game/progression.js, and the live build.
    // Featured on the home page, listed as v1.0.0, released 2026-12-07,
    // confirmed by Casey. Replaces the Multi Player Obby placeholder.
    {
      slug: "prism-dash",
      developer: developers.casey,
      title: "Prism Dash",
      tagline: "Run, jump, fly, and flip through five worlds.",
      description: {
        short:
          "A browser platformer with 20 courses across five worlds. Run as a Cube, fly as a Ship, flip gravity as a Ball, and collect prisms to style your own.",
        long: "Run and jump as a Cube, fly as a Ship, and flip gravity as a Ball across 20 courses in five worlds, from the meadows of Prism Plains to the low-gravity horizon of Neon Nebula. Clear courses to advance across the world map, collect the prisms hidden in each one to unlock new faces and trails, and use Practice checkpoints to rehearse the tricky sections. It plays on desktop and mobile, and works offline after the first visit.",
      },
      status: "live",
      genre: ["Platformer", "Single player"],
      platforms: [
        "Desktop browser",
        "Mobile browser",
        "Keyboard + mouse",
        "Touch",
      ],
      controlsNote:
        "Phones and tablets play in landscape with on-screen ← → and ↑ buttons and a pause button; Practice adds checkpoint buttons, and Settings offers left-handed touch controls.",
      controls: [
        { keys: ["A", "D"], action: "Move or steer" },
        { keys: ["←", "→"], action: "Move with the arrow keys" },
        { keys: ["Space", "W", "↑"], action: "Jump, thrust, or flip gravity" },
        { keys: ["LMB"], action: "Jump by clicking the play area" },
        {
          keys: ["Space"],
          action: "Hold to rise as the Ship, release to descend",
        },
        { keys: ["Esc"], action: "Pause or resume" },
        { keys: ["R"], action: "Restart the course" },
        { keys: ["Z"], action: "Add a Practice checkpoint" },
        { keys: ["X"], action: "Remove a Practice checkpoint" },
      ],
      // No build step: plain JavaScript modules, Phaser 4 (vendored), and Web
      // Audio, with a service worker for offline play. Authored, playtested,
      // and trailered with OpenGame (README credits).
      techStack: [
        "JavaScript",
        "Phaser 4",
        "WebGL",
        "Web Audio",
        "Service Worker",
        "OpenGame",
      ],
      playUrl: "https://playprismdash.vercel.app/",
      repoUrl: "https://github.com/ceenguyen05/PrismDash",
      releaseDate: "2026-12-07",
      accentColor: "#b6ffe3", // The game's own --mint: the hero cube and its Play button.
      // The cover is the game's thumbnail (media/prism-dash-thumbnail.png). The
      // deck card restacks its title above the hero cube for that narrow crop;
      // the title screen and screenshots are live v1.0.0 captures from
      // December 7. See docs/PRISM_DASH_CAPTURES.md.
      coverImage: {
        src: "/games/prism-dash/cover.webp",
        alt: "Prism Dash key art: the PRISM DASH title over three cube heroes, a pink cube, a big mint cube, and a blue cube, floating above a glowing track that runs from lava-lit peaks and meadow crystals past floating islands to ice spires and a ringed pink planet",
        caption: "Key art / Five worlds, one dash",
        width: 1280,
        height: 720,
      },
      // The thumbnail set lower, so its title clears the library tile's corner controls.
      cardImage: {
        src: "/games/prism-dash/card.webp",
        alt: "Prism Dash key art: the PRISM DASH title over three cube heroes, a pink cube, a big mint cube, and a blue cube, floating above a glowing track",
        caption: "Key art / Five worlds, one dash",
        width: 1280,
        height: 720,
      },
      deckImage: {
        src: "/games/prism-dash/deck.webp",
        alt: "Prism Dash key art: the PRISM DASH title stacked above the big mint cube hero, with the pink and blue cubes peeking in at either side",
        caption: "Key art / Cube hero",
        width: 960,
        height: 1152,
      },
      // The key art leads the gallery (and plays the trailer), then the title screen.
      screenshots: [
        {
          src: "/games/prism-dash/cover.webp",
          alt: "Prism Dash key art: the PRISM DASH title over three cube heroes, a pink cube, a big mint cube, and a blue cube, floating above a glowing track that runs from lava-lit peaks and meadow crystals past floating islands to ice spires and a ringed pink planet",
          caption: "Key art / Five worlds, one dash",
          width: 1280,
          height: 720,
        },
        {
          src: "/games/prism-dash/title.webp",
          alt: "Prism Dash title screen over Prism Plains: the stacked PRISM DASH logo with Play, Skins, Settings, and Credits, and the mint cube beside two spikes under a pale moon",
          caption: "Title / Prism Plains",
          width: 1920,
          height: 1080,
          // The logo and menu sit on the left; keep them when the carousel crops.
          focus: "0% 50%",
        },
        {
          src: "/games/prism-dash/screenshot-01.webp",
          alt: "The cube in Ship form flying over a lava channel in Magma Flight, between a ship gate and an erupting geyser in the Molten Core caverns",
          caption: "Molten Core / Magma Flight",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/prism-dash/screenshot-02.webp",
          alt: "The cube running along the underside of a floating bridge after a gravity flip in Upside Isle, beside a gravity gate, with floating islands and a pale moon below",
          caption: "Skyward Isles / Upside Isle",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/prism-dash/screenshot-03.webp",
          alt: "Two cracked icicles falling toward the cube on the ice shelf in Whiteout, with aurora-lit mountains behind",
          caption: "Glacier Drift / Whiteout",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/prism-dash/screenshot-04.webp",
          alt: "A low-gravity jump toward a floating phase bridge in Night Orbit, under a ringed pink planet",
          caption: "Neon Nebula / Night Orbit",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/prism-dash/screenshot-05.webp",
          alt: "The skin editor with 60 prisms: a blue cube with star eyes in the live preview, color swatches with a custom hue slider, twelve faces, and four trails",
          caption: "Skins / Make it yours",
          width: 1920,
          height: 1080,
        },
      ],
      // The official trailer (media/prism-dash-trailer.mp4), re-encoded for
      // the web (1080p60 H.264, 7 MB). Its music needs the DJVI credit.
      trailer: {
        src: "/games/prism-dash/trailer.mp4",
        duration: 27.5,
        caption: "Trailer / Five worlds in 28 seconds",
        credit: {
          text: "Music: “Back on Track” by DJVI, CC BY-NC-SA 3.0",
          url: "https://creativecommons.org/licenses/by-nc-sa/3.0/",
        },
      },
      // One entry for the first release, listing the game's features (from
      // the PrismDash README and the live build).
      changelog: [
        {
          version: "1.0.0",
          date: "2026-12-07",
          notes: [
            "20 courses across five worlds: Prism Plains, Molten Core, Skyward Isles, Glacier Drift, and Neon Nebula.",
            "Three forms: run and jump as a Cube, fly as a Ship, and flip gravity as a Ball.",
            "Every world brings its own hazards: launch pads and jump orbs, rising lava and geysers, wind currents and gravity gates, slick ice, falling icicles and mirror lanes, low gravity and phasing bridges.",
            "A world map that tracks each course's clears, best time, and three hidden prisms.",
            "A skin editor: mix your own colors, and spend prisms to unlock new faces and trails.",
            "Practice mode: place and remove checkpoints to rehearse tricky sections.",
            "A procedural soundtrack that changes by world and adds layers as you progress, plus DJVI's “Back on Track” on the title screen.",
            "Plays on desktop and mobile, with keyboard and mouse or landscape touch controls, including a left-handed layout.",
            "Installs as a web app and works offline after the first visit.",
          ],
        },
      ],
    },

    // Verified against github.com/ceenguyen05/mooncleanup at b2880bf ("Release 1.0.0"):
    // README, docs/player/README.md (controls), docs/player/FAQ.md, and the live build.
    // Listed as v1.2.2 (bumped in place from 1.0.0 on 2026-12-07, keeping the
    // 2026-12-01 date and notes), confirmed by Casey.
    {
      slug: "clean-the-moon",
      developer: developers.casey,
      title: "Clean The Moon!",
      tagline: "Sweep the Moon. Build an outpost. Automate everything.",
      description: {
        short:
          "A 3D lunar-cleaning game in your browser. Sweep up regolith in low gravity, earn Lumens, and grow a small outpost into an automated operation, solo or in co-op.",
        long: "Bound across real lunar terrain in low gravity as a CleanUp Crew custodian. Sweep up regolith and debris, sell what you collect for Lumens, and reinvest it in better tools, suits, vehicles, and robots. Every sweep leaves a mark on a persistent dust field, and Outpost Boreal grows into an automated operation that keeps working while you head out to new worksites. Play solo with no server needed, or invite up to five friends into a co-op room.",
      },
      status: "live",
      genre: ["Cleaning sim", "Automation", "Co-op"],
      platforms: ["Desktop browser", "Keyboard + mouse", "Gamepad"],
      controlsNote:
        "Click inside the game to capture the mouse; Esc releases it and closes panels. Keyboard, mouse, and gamepad controls can all be rebound in Settings → Controls.",
      controls: [
        { keys: ["W", "A", "S", "D"], action: "Move" },
        { keys: ["LMB"], action: "Sweep / Use selected tool" },
        { keys: ["RMB"], action: "Tool secondary action" },
        { keys: ["Space"], action: "Jump" },
        { keys: ["L Shift"], action: "Lope, a faster bounding gait" },
        { keys: ["L Ctrl"], action: "Descend / Touchdown" },
        { keys: ["E"], action: "Interact / Get in or out of vehicles" },
        { keys: ["X"], action: "Pick up / Drop" },
        { keys: ["1–6"], action: "Select a tool slot" },
        { keys: ["Q", "`"], action: "Previous / next tool" },
        { keys: ["V"], action: "First / third person camera" },
        { keys: ["C"], action: "Plot Card" },
        { keys: ["M"], action: "Survey Globe" },
        { keys: ["P"], action: "Motor Pool" },
        { keys: ["T"], action: "Switch seats in a vehicle" },
        { keys: ["F"], action: "Lane lock" },
        { keys: ["G"], action: "Puck form" },
        { keys: ["B"], action: "Ballast" },
        { keys: ["L"], action: "Cycle lamp" },
        { keys: ["F4"], action: "Travel from a Relay Pad" },
        { keys: ["U"], action: "Outpost Recall" },
        { keys: ["R"], action: "Shift Roster" },
        { keys: ["H"], action: "DOT Handbook" },
        { keys: ["F2"], action: "Photo mode" },
        { keys: ["Enter"], action: "Quick chat" },
        { keys: ["Esc"], action: "Close a panel" },
      ],
      techStack: [
        "TypeScript",
        "Three.js",
        "WebGPU",
        "React",
        "Vite",
        "Web Workers",
        "Colyseus",
        "PostgreSQL",
      ],
      playUrl: "https://cleanthemoon.vercel.app/",
      repoUrl: "https://github.com/ceenguyen05/mooncleanup",
      releaseDate: "2026-12-01",
      accentColor: "#35e0d2", // The game's own HUD teal (--mc-teal-hi).
      // The cover and card are key art staged with the game's own models. The
      // title screen (December 2) and screenshots (December 1) are live v1.0.0
      // captures. See docs/MOON_CAPTURES.md.
      coverImage: {
        src: "/games/clean-the-moon/cover.webp",
        alt: "Clean The Moon! key art: the title over Outpost Boreal at work, with a custodian in a white and teal suit sweeping a clean lane in front while crewmates drive a Skiff, walk with a lane broom, and push a Trundle among sweeper robots, a habitat module, a conveyor, and solar panels, with Earth in a starry sky",
        caption: "Key art / The sweep crew",
        width: 1920,
        height: 1080,
      },
      // A tighter key art for the narrow deck card and library tile.
      cardImage: {
        src: "/games/clean-the-moon/card.webp",
        alt: "Clean The Moon! key art: the title above a custodian in a white and teal suit sweeping a clean lane through the moon dust, with a crewmate pushing a Trundle cart, a habitat module, and Earth in a starry sky",
        caption: "Key art / Sweep shift",
        width: 1920,
        height: 1080,
      },
      // The key art leads the gallery, then the title screen.
      screenshots: [
        {
          src: "/games/clean-the-moon/cover.webp",
          alt: "Clean The Moon! key art: the title over Outpost Boreal at work, with a custodian in a white and teal suit sweeping a clean lane in front while crewmates drive a Skiff, walk with a lane broom, and push a Trundle among sweeper robots, a habitat module, a conveyor, and solar panels, with Earth in a starry sky",
          caption: "Key art / The sweep crew",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/clean-the-moon/title.webp",
          alt: "Clean The Moon! title screen with Play, How to Play, Settings, and Credits over CleanUp Crew HQ at Outpost Boreal",
          caption: "Title / The Moon is dusty",
          width: 1920,
          height: 1080,
          // The title and menu hug the left edge; keep them when the carousel crops.
          focus: "0% 50%",
        },
        {
          src: "/games/clean-the-moon/screenshot-01.webp",
          alt: "Photo-mode shot of the custodian on the Landing Apron facing CleanUp Crew HQ, with Outpost Boreal under a starry sky",
          caption: "Photo mode / Outpost Boreal",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/clean-the-moon/screenshot-02.webp",
          alt: "The custodian at the end of a freshly swept lane on the Landing Apron, with CleanUp Crew HQ and the Vehicle Yard behind",
          caption: "Landing Apron / Fresh-swept lane",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/clean-the-moon/screenshot-03.webp",
          alt: "First-person view holding the Desk Duster at the start of a shift, looking across Outpost Boreal",
          caption: "Outpost Boreal / First shift",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/clean-the-moon/screenshot-04.webp",
          alt: "The Survey Globe panel listing Outpost Boreal, Outpost Austral, Outpost Dawnside, and their Relay Pads beside a rotating Moon",
          caption: "Survey Globe / Worksites",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/clean-the-moon/screenshot-05.webp",
          alt: "The Motor Pool panel offering the Trundle, Skiff, Carryall, and Bulldust vehicles with prices in Lumens",
          caption: "Motor Pool / Vehicles",
          width: 1920,
          height: 1080,
        },
      ],
      // One entry for the first release, listing the game's features (from the
      // mooncleanup README and player guide).
      changelog: [
        {
          version: "1.2.2",
          date: "2026-12-01",
          notes: [
            "Sweep regolith and debris across Outpost Boreal's plots. Every stroke leaves a mark on a persistent dust field that stays put between sessions and is shared in co-op.",
            "Low-gravity movement: lope, jump, and drift across real lunar terrain in first or third person.",
            "Sell what you collect for Lumens at CleanUp Crew HQ and reinvest in better tools, suit gear, vehicles, and robots.",
            "A Motor Pool of vehicles, from the walk-behind Trundle to the heavy Bulldust, called out and upgraded at the Vehicle Yard.",
            "Robots, production lines, and a shift docket that keep the outpost working while you explore new worksites.",
            "The Survey Globe traces routes between worksites, with Relay Pads, Beacon Runs, and Outpost Recall for getting around.",
            "An Induction checklist, the DOT Handbook, and Shine milestones guide your first shift; nothing on the checklist is mandatory.",
            "Solo runs entirely in the browser with no server needed. Co-op rooms hold up to six players.",
            "No account required: progress saves on your device first and syncs to the cloud under a guest identity when online.",
            "Photo mode with filters and lens presets, plus Brightside FM, an in-world radio of original synthesized tracks.",
            "WebGPU rendering with a WebGL2 fallback, stylized PBR lighting, quality presets, and dynamic resolution.",
            "Color-blind palettes, text up to 200%, a high-contrast HUD, captions, reduced motion, and rebindable keyboard, mouse, and gamepad controls.",
          ],
        },
      ],
    },

    // Verified against github.com/ceenguyen05/ACI-Series1 at 3ec4a9e ("Version 1.7.6"):
    // README, src/config/controls.ts (DEFAULT_BINDINGS), src/config/gadgets.ts.
    {
      slug: "aci-series-1",
      developer: developers.casey,
      title: "ACI: Series 1",
      tagline: "Plant the bomb. Hold the site. Survive the horde.",
      description: {
        short:
          "A tactical first-person shooter. Two hand-built maps, Search & Destroy and Zombies, all in your browser.",
        long: "Fight through the offices and factory floor of ACI HQ, or the engineering spaces of ACI Building 2. Search & Destroy runs competitive bomb-defusal rounds with a full economy, learnable recoil, and tactical utility. Zombies turns ACI HQ into a round-based survival run with perks, weapon upgrades, revives, and an exfil to work toward. Play bots offline, or go online for casual, ranked, and private matches.",
      },
      status: "live",
      genre: ["Tactical FPS", "Search & Destroy", "Zombies"],
      platforms: ["Desktop browser", "Keyboard + mouse"],
      controlsNote:
        "Click inside the game to capture the mouse; Esc pauses and releases it. Every key can be rebound in Settings → Controls.",
      controls: [
        { keys: ["W", "A", "S", "D"], action: "Move" },
        { keys: ["LMB", "RMB"], action: "Fire / Aim" },
        { keys: ["Space"], action: "Jump / Mantle" },
        { keys: ["R"], action: "Reload" },
        { keys: ["C"], action: "Crouch, hold to go prone" },
        { keys: ["Q", "E"], action: "Lean left / right" },
        { keys: ["L Alt"], action: "Slide while running forward" },
        { keys: ["L Shift"], action: "Walk quietly" },
        { keys: ["F"], action: "Use / Defuse / Buy in Zombies" },
        { keys: ["B"], action: "Buy menu" },
        { keys: ["1", "2", "3"], action: "Weapons / Knife" },
        { keys: ["4", "5", "6"], action: "Grenades / Bomb / Gadgets" },
        { keys: ["Tab"], action: "Scoreboard (hold)" },
        { keys: ["Esc"], action: "Pause / Release mouse" },
        { keys: ["V"], action: "Quick melee" },
        { keys: ["H"], action: "Stim yourself" },
        { keys: ["7"], action: "Use killstreak" },
        { keys: ["Z"], action: "Detonate C4" },
        { keys: ["T"], action: "Camera / Drone feeds" },
        { keys: ["MMB"], action: "Ping enemy / Location" },
        { keys: ["G"], action: "Drop weapon" },
        { keys: ["X"], action: "Last weapon" },
        { keys: ["Y"], action: "Inspect weapon" },
        { keys: ["L"], action: "Weapon light" },
      ],
      techStack: [
        "TypeScript",
        "Three.js",
        "Vite",
        "Web Audio",
        "Node.js",
        "WebSockets",
        "PostgreSQL",
      ],
      playUrl: "https://aci-series1.vercel.app/",
      repoUrl: "https://github.com/ceenguyen05/ACI-Series1",
      releaseDate: "2026-11-09", // Confirmed by Casey: the first hub release.
      accentColor: "#ff743d",
      // The cover and card are key art staged in the game's own renderer. The
      // title screen and screenshots are live v1.7.6 captures from November 10,
      // 2026. See docs/ACI_CAPTURES.md.
      coverImage: {
        src: "/games/aci-series-1/cover.webp",
        alt: "ACI: Series 1 key art: four operators make a last stand in a red-lit ACI HQ hallway, two firing down the hall while a Night Shift operator in an orange vest faces the camera, as glowing-eyed zombies led by a brute and a tank push toward them, below the ACI: Series 1 title and its two modes, Search & Destroy and Zombies",
        caption: "Key art / Hold the line",
        width: 1920,
        height: 1080,
      },
      // A tighter key art for the narrow deck card and library tile.
      cardImage: {
        src: "/games/aci-series-1/card.webp",
        alt: "ACI: Series 1 key art: in a red-lit ACI HQ hallway, a Night Shift operator in an orange vest holds a rifle while an ACI Security officer crouches and fires at a horde of glowing-eyed zombies, below the ACI: Series 1 title and its two modes, Search & Destroy and Zombies",
        caption: "Key art / Last stand",
        width: 1920,
        height: 1080,
      },
      // The key art leads the gallery, then the title screen.
      screenshots: [
        {
          src: "/games/aci-series-1/cover.webp",
          alt: "ACI: Series 1 key art: four operators make a last stand in a red-lit ACI HQ hallway, two firing down the hall while a Night Shift operator in an orange vest faces the camera, as glowing-eyed zombies led by a brute and a tank push toward them, below the ACI: Series 1 title and its two modes, Search & Destroy and Zombies",
          caption: "Key art / Hold the line",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/title.webp",
          alt: "ACI: Series 1 title screen over the ACI HQ factory, with Click or press any key",
          caption: "Startup / ACI HQ",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/screenshot-01.webp",
          alt: "First-person view along ACI HQ's brick loading yard with a normal 100-health HUD",
          caption: "ACI HQ / Loading yard",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/screenshot-02.webp",
          alt: "The assembly line and industrial equipment at ACI HQ's A site",
          caption: "ACI HQ / Assembly line",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/screenshot-03.webp",
          alt: "ACI Building 2's brick exterior and main entrance from the parking lot",
          caption: "ACI Building 2 / Main entrance",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/screenshot-04.webp",
          alt: "Engineering workbenches and testing equipment inside ACI Building 2's prototype lab",
          caption: "ACI Building 2 / Prototype lab",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/aci-series-1/screenshot-05.webp",
          alt: "Facing an approaching zombie in the ACI HQ lobby during the first survival wave",
          caption: "Zombies / First wave",
          width: 1920,
          height: 1080,
        },
      ],
      // Confirmed by Casey: one entry for the current version, dated the hub
      // release, listing the game's features (from the ACI-Series1 README).
      changelog: [
        {
          version: "1.8.2",
          date: "2026-11-09",
          notes: [
            "Search & Destroy: competitive bomb defusal with buy phases, a round economy, halftime side swaps, and offline bot matches from 1v1 to 5v5.",
            "Two hand-built maps, ACI HQ and ACI Building 2, with map selection, Randomize, and spawns that change every round.",
            "Zombies: ACI HQ: Outbreak. Round-based survival solo or in squads of up to five, with friends or bots, Endless mode, revives, and a helicopter exfil.",
            "22 original guns plus a knife across eight classes, with learnable spray patterns, hit groups, range falloff, and wallbangs through wood, glass, and thin metal.",
            "Gunsmith: up to five attachments per gun, including optics, muzzles, grips, lasers, magazines, and ammo types.",
            "Skill-based movement: counter-strafing, air-strafing, crouch-jumps, slides, prone, mantling, and leaning.",
            "Frags, flashbangs, smokes, Molotovs, and Recon Pulse; drones, sticky cams, trip mines, barbed wire, shields, EMP, and building CCTV.",
            "Fortify and breach doorways with barricades, a crowbar, and C4. Killstreaks: UAV, Counter-UAV, Hunter Drone, and a steerable Cruise Missile.",
            "Zombies arsenal: ten zombie types, 14 wall weapons, the Mystery Box, the Disruptor wonder weapon, Prototype Forge upgrades, eight perks, seven power-ups, and the Armory.",
            "Team-aware bots that buy, throw utility, plant, defuse, rotate, and retake, with four difficulty levels in both modes.",
            "Online casual and ranked Search & Destroy, private rooms with five-digit invite codes, bot-filled slots, placements, and Iron-to-Champion ranks.",
            "Career XP and levels in both modes, daily-play rewards, and operator and weapon-finish customization with live 3D previews.",
            "Pings, a final killcam, clutch and ACE callouts, and an optional live character paper doll.",
            "Every model, animation, and sound generated in code; baked global illumination; Low, Medium, and High graphics presets; rebindable controls and configurable aim assist.",
          ],
        },
      ],
    },

    // Merged from Trea Edwards' trea-vercely branch ("Version 2.0.0"): description,
    // genre, and screenshots 01-02.
    // Controls (the game's Field notes), features, and tech verified against the
    // live build at devil2.vercel.app on 2026-12-02. Listed as v1.0.0, released
    // 2026-12-02, confirmed by Casey.
    {
      slug: "devil-2",
      // Shipped as the "devil-game" placeholder; /games/devil-game redirects here.
      formerSlugs: ["devil-game"],
      developer: developers.trea,
      title: "Devil 2",
      tagline: "Beyond the lanterns, something stirs.",
      description: {
        short:
          "A dark isometric action RPG. Pick a Paladin or Sorcerer, leave the refuge, and clear the Hollow Den.",
        long: "Choose a Paladin or a Sorcerer and set out from Lantern Refuge into the wilds of Ashen Common. Take Warden Mara's quest, fight through the Hollow Den, level up, and collect loot. Every level brings attribute and skill points to shape your build, and progress saves in your browser, with export and import for backups.",
      },
      status: "live",
      genre: ["Action RPG", "Isometric", "Single player"],
      platforms: ["Desktop browser", "Keyboard + mouse"],
      controlsNote:
        "Mouse-driven: click to walk, fight, talk, and collect loot, and right-click to cast. The title screen's Controls button opens the full field notes.",
      controls: [
        { keys: ["LMB"], action: "Walk, attack, talk, loot, enter caves" },
        { keys: ["RMB"], action: "Cast the selected skill" },
        { keys: ["Q", "W", "E", "R"], action: "Select a bound skill" },
        { keys: ["S"], action: "Skill selector: bind skills to Q/W/E/R" },
        { keys: ["1–4"], action: "Healing and mana potions" },
        { keys: ["Shift"], action: "Stand still while attacking or casting" },
        { keys: ["V"], action: "Run or walk (running uses stamina)" },
        { keys: ["X"], action: "Swap weapon sets" },
        { keys: ["P"], action: "Open or enter a town portal" },
        { keys: ["F"], action: "Collect the nearest item" },
        { keys: ["Tab"], action: "Automap" },
        { keys: ["I"], action: "Pack" },
        { keys: ["C"], action: "Character and attributes" },
        { keys: ["T"], action: "Skills" },
        { keys: ["L"], action: "Quest" },
        { keys: ["Esc"], action: "Close a panel or pause" },
      ],
      // As shipped in the live build's bundle; Trea can refine this list.
      techStack: ["Phaser", "Vite", "Web Workers", "IndexedDB", "Web Audio"],
      playUrl: "https://devil2.vercel.app/",
      releaseDate: "2026-12-02",
      accentColor: "#e5484d",
      // The cover and card are key art made from the game's own painted art.
      // Screenshots 01-02 are Trea's (December 1, 2026); the title screen and
      // screenshots 03-05 are live captures from December 2. See
      // docs/DEVIL2_CAPTURES.md.
      coverImage: {
        src: "/games/devil-2/cover.webp",
        alt: "Devil 2 key art: the Paladin, the Sorcerer, and Warden Mara face a towering horned Ash Imp in a torchlit dungeon as zombies, an acolyte, and a Thorn Fiend close in from a blazing gateway, under the DEVIL 2 title and the tagline Beyond the lanterns, something stirs",
        caption: "Key art / Beyond the lanterns",
        width: 1920,
        height: 1080,
        // The title sits left of center; keep its first letter when the carousel crops.
        focus: "40% 50%",
      },
      // The same scene recomposed for the narrow deck card and library tile.
      cardImage: {
        src: "/games/devil-2/card.webp",
        alt: "Devil 2 key art: the DEVIL 2 title above the Paladin standing his ground before a towering horned Ash Imp in a blazing dungeon gateway, with the Sorcerer, Warden Mara, and shambling zombies at either side",
        caption: "Key art / Hold the gate",
        width: 1920,
        height: 1080,
      },
      // The key art leads the gallery, then the title screen.
      screenshots: [
        {
          src: "/games/devil-2/cover.webp",
          alt: "Devil 2 key art: the Paladin, the Sorcerer, and Warden Mara face a towering horned Ash Imp in a torchlit dungeon as zombies, an acolyte, and a Thorn Fiend close in from a blazing gateway, under the DEVIL 2 title and the tagline Beyond the lanterns, something stirs",
          caption: "Key art / Beyond the lanterns",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/devil-2/title.webp",
          alt: "Devil 2 title screen with class selection and an armored Paladin holding a sword and shield",
          caption: "Title / Choose your oath",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/devil-2/screenshot-01.webp",
          alt: "Isometric view of Lantern Refuge: tents, campfires, and a timber palisade",
          caption: "Ashen Common / Lantern Refuge",
          width: 1280,
          height: 720,
        },
        {
          src: "/games/devil-2/screenshot-02.webp",
          alt: "A Paladin fighting a pack of hollow creatures on the muddy grass outside the refuge",
          caption: "Ashen Common / Combat",
          width: 1280,
          height: 720,
        },
        {
          src: "/games/devil-2/screenshot-03.webp",
          alt: "A Sorcerer casting Ember Lance at hollow creatures outside the refuge, with the Hollow Den arch ahead",
          caption: "Ashen Common / Road to Hollow Den",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/devil-2/screenshot-04.webp",
          alt: "Warden Mara's dialog in Lantern Refuge offering the quest Silence the Hollow",
          caption: "Lantern Refuge / Warden Mara",
          width: 1920,
          height: 1080,
        },
        {
          src: "/games/devil-2/screenshot-05.webp",
          alt: "The Sorcerer's skills screen, The forbidden arts, with Ember Lance, Rime Ring, Storm Thread, and Glass Step",
          caption: "Sorcerer / The forbidden arts",
          width: 1920,
          height: 1080,
        },
      ],
      changelog: [
        {
          version: "1.0.0",
          date: "2026-12-02",
          notes: [
            "Two classes: the Paladin (steel, shield, and sacred fire) and the Sorcerer (ember, frost, and storm).",
            "Set out from Lantern Refuge, a protected sanctuary, into the hostile wilds of Ashen Common.",
            "Warden Mara's quest, Silence the Hollow: clear all 24 creatures in Hollow Den, including their keeper, the Rotwarden, for a skill point, 180 gold, and a free respec.",
            "Mouse-driven isometric combat. Class skills have five ranks each, bind to Q, W, E, and R, and cast with right-click.",
            "Each level earns attribute points (Strength, Dexterity, Vitality, Energy) and skill points.",
            "Loot to identify, equip, and sell, with a 10×4 pack, equipment slots, two weapon sets, and a shared stash.",
            "Smith Orin sells supplies, including Scrolls of Homecoming, and town portals lead back to the refuge.",
            "Healing and mana potions on a four-slot belt, stamina-based running, and a toggleable automap.",
            "Death returns you to the refuge and costs 10% of your gold; equipment is kept.",
            "Progress saves locally in the browser, with export and import for backups.",
          ],
        },
      ],
    },
  ]),
);

export function getGame(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export const liveGames = games.filter(
  (game): game is LiveGame => game.status === "live",
);

/** Games announced but not yet playable. Copy about them hides at zero. */
export const upcomingCount = games.length - liveGames.length;

/**
 * The four games Casey picks for the home page (cover deck and game tiles) and
 * the About page's "Find your way in". Listed left to right; change them only
 * when Casey names new picks. The full catalog lives on /games.
 */
const HOME_SLUGS = [
  "prism-dash",
  "clean-the-moon",
  "aci-series-1",
  "devil-2",
] as const;

export const homeGames: Game[] = HOME_SLUGS.map((slug) => {
  const game = getGame(slug);
  if (!game) throw new Error(`HOME_SLUGS: no game with slug "${slug}"`);
  return game;
});

/** The home page spotlight, pinned independently of display order (Prism Dash, confirmed by Casey, 2026-12-07). */
const FEATURED_SLUG = "prism-dash";

/** The pinned game while it is live; otherwise the first live game, or the first entry. */
export const featuredGame: Game | undefined =
  liveGames.find((game) => game.slug === FEATURED_SLUG) ??
  liveGames[0] ??
  games[0];
