import { siteConfig } from "@/lib/siteConfig";
import { breakAtSlashes, displayUrl } from "@/lib/format";

/**
 * The fact sheet's /play/<slug> link: always the deployed site's address
 * (siteConfig.url), never the host serving this page, so the link people copy
 * from here works for anyone, even when read on a local or preview server.
 */
export function ShareLink({ slug }: { slug: string }) {
  const url = `${siteConfig.url}/play/${slug}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-xs underline decoration-line-strong underline-offset-4 hover:decoration-ink"
    >
      {breakAtSlashes(displayUrl(url))}
      <span className="sr-only"> (opens the game in a new tab)</span>
    </a>
  );
}
