/**
 * Response headers for every route, applied in next.config.ts so they hold on
 * Vercel and in `next start` (which the browser tests run against).
 *
 * The site loads nothing from other origins: fonts are self-hosted by
 * next/font, images go through /_next/image, and there is no analytics. Play
 * links are plain navigations to each game's own site, so they need no CSP
 * allowance. Pages are prerendered, so per-request nonces aren't available;
 * Next's inline bootstrap scripts and inline style attributes (per-game CSS
 * variables) need 'unsafe-inline'. Everything else is limited to this origin.
 *
 * Vercel already sends Strict-Transport-Security on its domains and on custom
 * domains, so it is not repeated here.
 */
export type HeaderOptions = {
  /** `next dev`: React Refresh evaluates code, and HMR uses a websocket. */
  dev?: boolean;
  /**
   * A Vercel preview build (VERCEL_ENV=preview). Vercel injects its feedback
   * toolbar from vercel.live on previews only; these are the sources its docs
   * list for a CSP. Production never loads them.
   */
  preview?: boolean;
};

export function contentSecurityPolicy({
  dev = false,
  preview = false,
}: HeaderOptions = {}): string {
  const toolbar = (...sources: string[]) => (preview ? sources : []);
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      ...(dev ? ["'unsafe-eval'"] : []),
      ...toolbar("https://vercel.live"),
    ],
    "style-src": [
      "'self'",
      "'unsafe-inline'",
      ...toolbar("https://vercel.live"),
    ],
    "script-src-attr": ["'none'"],
    "img-src": [
      "'self'",
      "data:",
      "blob:",
      ...toolbar("https://vercel.live", "https://vercel.com"),
    ],
    "font-src": [
      "'self'",
      ...toolbar("https://vercel.live", "https://assets.vercel.com"),
    ],
    "connect-src": [
      "'self'",
      ...(dev ? ["ws:"] : []),
      ...toolbar("https://vercel.live", "wss://ws-us3.pusher.com"),
    ],
    "frame-src": preview ? ["https://vercel.live"] : ["'none'"],
    "manifest-src": ["'self'"],
    "media-src": ["'self'"],
    "worker-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'none'"],
    "form-action": ["'none'"],
    "frame-ancestors": ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}

export function securityHeaders(
  options: HeaderOptions = {},
): { key: string; value: string }[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(options) },
    // Legacy counterpart of frame-ancestors 'none' for older browsers.
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
    },
    // Play links open the games with rel="noopener"; nothing needs a handle on this window.
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    // All production subresources are local. The preview toolbar embeds external resources.
    ...(!options.dev && !options.preview
      ? [{ key: "Cross-Origin-Embedder-Policy", value: "require-corp" }]
      : []),
  ];
}
