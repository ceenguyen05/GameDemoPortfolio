import type { NextConfig } from "next";
import { games } from "./src/content/games";
import { createGameRedirects } from "./src/lib/gameRedirects";
import { imagePatterns } from "./src/lib/imageVersions";
import { securityHeaders } from "./src/lib/securityHeaders";

const config: NextConfig = {
  poweredByHeader: false,
  // Don't let `next dev` write an AGENTS.md into the repo.
  agentRules: false,
  images: {
    // `next dev` serves images straight from public/: replacing an image file
    // doesn't re-evaluate the catalog, so its ?v= hash (the optimizer's cache
    // key) would stay the same until the next source change. Builds hash afresh.
    unoptimized: process.env.NODE_ENV !== "production",
    // Exactly the catalog's content-hashed image URLs; any other query is refused.
    localPatterns: imagePatterns(games),
    // 60 for the above-the-fold hero (it's the LCP image), 75 everywhere else.
    qualities: [60, 75],
  },
  // /play/<slug> → each live game's playUrl (307), and a renamed game's former
  // /games/<slug> pages → its current page (308), generated from the catalog.
  async redirects() {
    return createGameRedirects(games);
  },
  // CSP and the standard hardening headers on every route. See src/lib/securityHeaders.ts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({
          dev: process.env.NODE_ENV !== "production",
          preview: process.env.VERCEL_ENV === "preview",
        }),
      },
    ];
  },
};

export default config;
