import { developers } from "./developers";
import type { MakerProfile } from "../types/developer";

// Casey's supplied resume and maker descriptions, confirmed November 11, 2026.
// The Prism Dash entry comes from the PrismDash README and RELEASE.md (Version 1.0.0), December 7, 2026.
// The Clean The Moon! entry comes from the mooncleanup README (Release 1.0.0), December 1, 2026.
// Trea's role, employer, interests, and links were supplied by Casey on December 2, 2026;
// his Devil 2 entry reflects the live v1.0.0 build (devil2.vercel.app).
// Do not infer employers, credentials, links, or shipped features for a maker.
export const makerProfiles: Record<string, MakerProfile> = {
  [developers.casey.slug]: {
    role: "Software engineer / AI graduate student",
    introduction:
      "From production web applications to a browser platformer, a co-op lunar-cleaning game, and a multiplayer FPS, Casey builds the systems behind the experience and the interface people use. He created Playroom as a shared home for games made by friends, alongside his work at Applied Concepts and graduate studies in artificial intelligence.",
    specialties: [
      "Full-Stack Development",
      "Game Development",
      "Agentic Software",
      "Web Applications",
      "Machine Learning",
      "Deep Learning",
    ],
    sections: [
      {
        title: "Selected engineering work",
        entries: [
          {
            title: "Prism Dash",
            detail:
              "JavaScript / Phaser 4 (WebGL) / Web Audio / Service Worker / OpenGame",
            description:
              "Built a 20-course platformer across five worlds on deterministic 120 Hz physics. Every course ships with a reference route, and in-game self-tests plus a CI check audit each level, the offline cache, and the version strings. Plain JavaScript modules with no build step, a procedural soundtrack in Web Audio, and a service worker for offline play; authored, playtested, and trailered with OpenGame.",
          },
          {
            title: "Clean The Moon!",
            detail:
              "TypeScript / Three.js (WebGPU) / React / Colyseus / PostgreSQL",
            description:
              "Built a 3D lunar-cleaning game on Three.js's WebGPU renderer with a WebGL2 fallback. One deterministic simulation runs in a Web Worker for solo play and on an authoritative server for co-op rooms of up to six, so both modes share the same rules. A persistent dust field remembers every sweep, and progress saves in the browser first, then syncs to Postgres when online.",
          },
          {
            title: "ACI: Series 1",
            detail: "TypeScript / Three.js / Node.js / WebSockets / PostgreSQL",
            description:
              "Built a deterministic 64-tick simulation shared by browser gameplay, headless tests, and an authoritative multiplayer server. Client prediction, matchmaking, bot backfill, and ranked progression support online play. Serializing snapshots once per room reduced server snapshot cost by up to 4.7×, with 320+ tests in the deployment checks.",
          },
          {
            title: "Playroom",
            detail: "Next.js / React / TypeScript / Tailwind CSS",
            description:
              "Designed and built this collection with a validated game catalog, static pages, persistent saved picks, and on-demand previews. Keyboard navigation, reduced-motion support, Playwright checks, and Lighthouse audits are part of the experience from the start.",
          },
          {
            title: "Alzheimer's disease classification from EEG",
            detail: "Python / scikit-learn / FastAPI",
            description:
              "Built a three-class classifier using OpenNeuro data and a web app for EEG upload, preprocessing, predictions, and feature visualization. After correcting data leakage, a tuned Random Forest reached 81.06% held-out accuracy and a 0.86 F1 score for Alzheimer's detection.",
          },
        ],
      },
      {
        title: "Experience",
        entries: [
          {
            title: "Software Engineer · Applied Concepts, Inc.",
            detail: "October 2025–present / Richardson, TX",
            description:
              "Joined as an intern and moved into a full-time engineering role in May 2026. Builds traffic-device monitoring applications with React, ASP.NET, and SQL, including Azure-hosted REST APIs, real-time dashboards, and customer and device registration.",
          },
          {
            title: "Software Development Instructor · iCode School",
            detail: "September–November 2025 / Murphy, TX",
            description:
              "Taught programming, Unreal Engine 5, and AI tools to students ages 5–15. Mentored small teams building robotics, web applications, and cybersecurity projects.",
          },
        ],
      },
      {
        title: "Education",
        entries: [
          {
            title: "M.S. in Artificial Intelligence · UT Austin",
            detail: "August 2026–December 2027 (expected) / GPA 4.00",
            description:
              "Graduate study in machine learning, reinforcement learning, and agentic software engineering.",
          },
          {
            title: "B.S. in Computer Science · UT Dallas",
            detail: "August 2023–May 2026 / GPA 3.80",
            description:
              "Named to the Dean's List for five consecutive semesters.",
          },
        ],
      },
    ],
  },
  [developers.trea.slug]: {
    role: "Sustaining & electrical engineer / Game creator",
    introduction:
      "Trea is a sustaining and electrical engineer at Applied Concepts, where he has worked full time since May 2026. His work spans electrical engineering, AI, and web applications, and he brought that range into the browser with Devil 2, a dark isometric action RPG with two classes, a quest-driven dungeon, and loot to chase.",
    specialties: [
      "Electrical Engineering",
      "Sustaining Engineering",
      "Artificial Intelligence",
      "Web Applications",
      "Game Development",
      "Phaser",
    ],
    sections: [
      {
        title: "Selected work",
        entries: [
          {
            title: "Devil 2",
            detail: "Phaser / Vite / Web Workers / IndexedDB",
            description:
              "Built a browser action RPG with a Paladin and a Sorcerer, mouse-driven isometric combat, ranked class skills, attributes, and loot, all leading to a quest to clear the Hollow Den. Progress stays in the browser, with export and import for backups.",
          },
        ],
      },
      {
        title: "Experience",
        entries: [
          {
            title: "Sustaining / Electrical Engineer · Applied Concepts, Inc.",
            detail: "May 2026–present / Full time",
            description:
              "Sustaining and electrical engineering for Applied Concepts' products, alongside AI and web application work.",
          },
        ],
      },
    ],
  },
};
