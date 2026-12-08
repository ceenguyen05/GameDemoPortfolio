import type { MetadataRoute } from "next";
import { games } from "@/content/games";
import { siteConfig } from "@/lib/siteConfig";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, priority: 1 },
    { url: `${siteConfig.url}/games`, priority: 0.8 },
    { url: `${siteConfig.url}/about`, priority: 0.5 },
    { url: `${siteConfig.url}/makers`, priority: 0.7 },
    ...games.map((game) => ({
      url: `${siteConfig.url}/games/${game.slug}`,
      priority: game.status === "live" ? 0.9 : 0.4,
    })),
  ];
}
