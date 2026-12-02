import { developers } from "./developers";
import type { Game, LiveGame } from "../types/game";
import { validateGames } from "../lib/validateGames";

/**
 * The catalog. Every route, card, redirect, command, sitemap entry and OG image
 * is generated from this list; adding a game never needs new page code.
 * Order is display order. The first live game is featured on the home page.
 * See docs/ADDING_A_GAME.md.
 */
export const games: Game[] = validateGames([
  // Verified against github.com/ceenguyen05/mooncleanup at b2880bf ("Release 1.0.0"):
  // README, docs/player/README.md (controls), docs/player/FAQ.md, and the live build.
  // Featured first and listed as v1.0.0 released 2026-12-01, confirmed by Casey.
  {
    slug: "clean-the-moon",
    // Shipped as the "Moon Sweeper" placeholder; /games/moon-sweeper redirects here.
    formerSlugs: ["moon-sweeper"],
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
    // Live v1.0.0 captures, December 1, 2026. See docs/MOON_CAPTURES.md.
    coverImage: {
      src: "/games/clean-the-moon/cover.webp",
      alt: "Photo-mode shot of the custodian on the Landing Apron facing CleanUp Crew HQ, with Outpost Boreal under a starry sky",
      caption: "Photo mode / Outpost Boreal",
      width: 1920,
      height: 1080,
    },
    screenshots: [
      {
        src: "/games/clean-the-moon/screenshot-01.webp",
        alt: "Third-person view of the custodian sweeping the Landing Apron toward CleanUp Crew HQ, with the normal HUD",
        caption: "Landing Apron / Third person",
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
        src: "/games/clean-the-moon/cover.webp",
        alt: "Photo-mode shot of the custodian on the Landing Apron facing CleanUp Crew HQ, with Outpost Boreal under a starry sky",
        caption: "Photo mode / Outpost Boreal",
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
        version: "1.0.0",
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
      "MySQL",
    ],
    playUrl: "https://aci-series1.vercel.app/",
    repoUrl: "https://github.com/ceenguyen05/ACI-Series1",
    releaseDate: "2026-11-09", // Confirmed by Casey: first hub release is today.
    accentColor: "#ff743d",
    // Live v1.7.6 captures, November 10, 2026. See docs/ACI_CAPTURES.md.
    coverImage: {
      src: "/games/aci-series-1/cover.webp",
      alt: "ACI: Series 1 title screen over the ACI HQ factory, with Click or press any key",
      caption: "Startup / ACI HQ",
      width: 1920,
      height: 1080,
    },
    screenshots: [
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
        src: "/games/aci-series-1/cover.webp",
        alt: "ACI: Series 1 title screen over the ACI HQ factory, with Click or press any key",
        caption: "Startup / ACI HQ",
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
        version: "1.8.0",
        date: "2026-11-09",
        notes: [
          "Search & Destroy: competitive bomb defusal with buy phases, a round economy, halftime side swaps, and offline bot matches from 1v1 to 5v5.",
          "Two hand-built maps, ACI HQ and ACI Building 2, with map selection, Randomize, and spawns that change every round.",
          "Zombies: ACI HQ: Outbreak. Round-based survival solo or in squads of up to five, with friends or bots, Endless mode, revives, and a helicopter exfil.",
          "22 original guns plus a knife across eight classes, with learnable spray patterns, hit groups, range falloff, and wallbangs through wood, glass, and thin metal.",
          "Gunsmith: up to five attachments per gun, including optics, muzzles, grips, lasers, magazines, and ammo types.",
          "Source-style movement: counter-strafing, air-strafing, crouch-jumps, slides, prone, mantling, and leaning.",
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

  // Names, browser platform, creators and coming-soon status confirmed 2026-11-10.
  // TODO(casey): each cover.webp below is concept art rendered from
  // art/covers/<slug>.svg (npm run render:covers). Replace it with a real
  // 1280×720 capture when the game has one, and delete the SVG source.
  {
    slug: "devil-game",
    developer: developers.trea,
    title: "Devil 2",
    tagline: "A new take. A new tab.",
    description: {
      short:
        "A browser-first remake in the works. A familiar idea, a fresh build, and a first playable demo still to come.",
      long: "Devil 2 is a browser-first remake project by Trea Edwards. Work is underway; the first playable build will bring controls, screenshots, and more details.",
    },
    status: "coming-soon",
    genre: [], // TODO(casey): add the genre once it's settled.
    platforms: ["Web browser"],
    controls: [],
    techStack: [],
    releaseDate: null,
    accentColor: "#e5484d",
    coverImage: {
      src: "/games/devil-game/cover.webp",
      alt: "Concept illustration for Devil 2: a glowing red portal between angular dark cliffs",
      caption: "Concept artwork / Gameplay not yet revealed",
      width: 1280,
      height: 720,
    },
    screenshots: [],
  },
  {
    slug: "untitled-obby",
    developer: developers.casey,
    title: "Multi Player Obby",
    tagline: "Good jumps. Better teamwork.",
    description: {
      short:
        "A co-op obstacle course for 2–6 players. Time your jumps, tackle challenges together, and get the whole crew to the finish.",
      long: "A browser-first take on the teamwork obby: an obstacle course for 2–6 friends, built around helping each other through tricky jumps and shared challenges. Work in progress; controls and gameplay previews will arrive with a playable build.",
    },
    status: "coming-soon",
    genre: ["Obby", "Multiplayer"],
    platforms: ["Web browser"],
    controls: [],
    techStack: [],
    releaseDate: null,
    accentColor: "#f5b82e",
    coverImage: {
      src: "/games/untitled-obby/cover.webp",
      alt: "Concept illustration for Multi Player Obby: colorful floating obstacle platforms and a checkered finish flag",
      caption: "Concept artwork / Gameplay not yet revealed",
      width: 1280,
      height: 720,
    },
    screenshots: [],
  },
]);

export function getGame(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export const liveGames = games.filter(
  (game): game is LiveGame => game.status === "live",
);

/** The first live game, or the first entry if nothing is live yet. */
export const featuredGame: Game | undefined = liveGames[0] ?? games[0];
