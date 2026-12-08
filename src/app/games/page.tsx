import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { LibraryView } from "@/components/views/LibraryView";
import { baseOpenGraph } from "@/lib/siteConfig";
import { upcomingCount } from "@/content/games";

const description =
  upcomingCount > 0
    ? "Every game in the collection: browser games ready to play now and the ones on the way."
    : "Every game in the collection: browser games ready to play now, no download needed.";
export const metadata: Metadata = {
  title: "Game library",
  description,
  alternates: { canonical: "/games" },
  openGraph: {
    ...baseOpenGraph,
    title: "Game library",
    description,
    url: "/games",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Game library",
    description,
    images: ["/opengraph-image"],
  },
};
export default function GameLibraryPage() {
  return (
    <PageShell>
      <LibraryView />
    </PageShell>
  );
}
