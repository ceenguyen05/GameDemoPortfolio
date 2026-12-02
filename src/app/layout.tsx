import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { SavedGamesProvider } from "@/components/games/SavedGamesProvider";
import { games } from "@/content/games";
import { baseOpenGraph, siteConfig } from "@/lib/siteConfig";
import { theme } from "@/lib/theme";
import "@/styles/globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Mono is small metadata text, so one weight is enough. It stays preloaded:
// without the preload its late swap caused a measurable layout shift.
const mono = IBM_Plex_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    ...baseOpenGraph,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  icons: {
    icon: [
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: theme.paper,
  colorScheme: "dark",
};

// Send only bookmark identifiers to the client, including those used before renames.
const savedSlugs = new Map<string, string>();
for (const { slug, formerSlugs } of games) {
  savedSlugs.set(slug, slug);
  for (const old of formerSlugs ?? []) savedSlugs.set(old, slug);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-ink px-4 py-3 text-sm font-semibold text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <SavedGamesProvider slugs={savedSlugs}>{children}</SavedGamesProvider>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
