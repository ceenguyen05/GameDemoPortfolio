import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AboutView } from "@/components/views/AboutView";
import { baseOpenGraph } from "@/lib/siteConfig";

const description =
  "A shared home for browser games, their creators, and the people who play them.";
export const metadata: Metadata = {
  title: "About the collection",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    ...baseOpenGraph,
    title: "About the collection",
    description,
    url: "/about",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About the collection",
    description,
    images: ["/opengraph-image"],
  },
};
export default function AboutPage() {
  return (
    <PageShell>
      <AboutView />
    </PageShell>
  );
}
