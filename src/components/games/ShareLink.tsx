"use client";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { breakAtSlashes, displayUrl } from "@/lib/format";

const noChanges = () => () => {};

/**
 * The fact sheet's /play/<slug> link, labelled with the host this page is
 * served from, so the text matches what the link and "Copy game link" open
 * (production, a preview deploy, or a local server). The prerendered HTML
 * shows the production host; the browser swaps in its own after hydration.
 */
export function ShareLink({ slug }: { slug: string }) {
  const origin = useSyncExternalStore(
    noChanges,
    () => window.location.origin,
    () => siteConfig.url,
  );
  return (
    <a
      href={`/play/${slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-xs underline decoration-line-strong underline-offset-4 hover:decoration-ink"
    >
      {breakAtSlashes(displayUrl(`${origin}/play/${slug}`))}
      <span className="sr-only"> (opens the game in a new tab)</span>
    </a>
  );
}
