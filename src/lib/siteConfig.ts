/** Shared collection identity; personal contact details belong to game developers. */
export const siteConfig = {
  name: "Playroom",
  description:
    "Small games. Good company. A shared collection of browser games to explore, pass around, and play.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://playroom-inc.vercel.app"
  ).replace(/\/+$/, ""),
  /** The site's release, shown in the footer. A unit test keeps it equal to package.json. */
  version: "3.0.0",
};

/**
 * Site-wide Open Graph fields. Next.js replaces, rather than merges, a page's
 * `openGraph` block, so every page that sets its own spreads these in.
 */
export const baseOpenGraph = {
  type: "website",
  siteName: siteConfig.name,
  locale: "en_US",
} as const;
