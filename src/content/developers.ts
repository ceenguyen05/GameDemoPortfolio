import type { Developer } from "../types/developer";

/**
 * Shared identities for game credits and /makers. Extended backgrounds live
 * in makerProfiles.ts; games reference these objects rather than copying them.
 */
export const developers = {
  casey: {
    slug: "casey-nguyen",
    name: "Casey Nguyen",
    bio: "Software engineer at Applied Concepts pursuing an M.S. in AI at UT Austin. Creator of Playroom, Prism Dash, Clean The Moon!, and ACI: Series 1, building full-stack web applications and real-time multiplayer games.",
    githubUrl: "https://github.com/ceenguyen05",
    linkedinUrl: "https://www.linkedin.com/in/caseynguyen2327",
    email: "ceen2327@gmail.com",
  },
  trea: {
    slug: "trea-edwards",
    name: "Trea Edwards",
    bio: "Sustaining and electrical engineer at Applied Concepts, working across electrical engineering, AI, and web applications. Creator of Devil 2, a dark isometric action RPG for the browser.",
    // Supplied by Casey, December 2, 2026. Devil 2's repository is private, so
    // the game lists no source link.
    githubUrl: "https://github.com/64trea",
    linkedinUrl: "https://www.linkedin.com/in/trea-edwards/",
    email: "64trea@gmail.com",
  },
} satisfies Record<string, Developer>;

/** Display order on /makers: as declared above, independent of the featured game. */
export const makerOrder = Object.values(developers).map(({ slug }) => slug);
