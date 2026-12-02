import { test } from "node:test";
import assert from "node:assert/strict";
import {
  contentSecurityPolicy,
  securityHeaders,
} from "../src/lib/securityHeaders";

const directives = (policy: string) =>
  new Map(
    policy.split("; ").map((part) => {
      const [name, ...values] = part.split(" ");
      return [name, values] as const;
    }),
  );

test("the production CSP keeps everything on this origin and blocks framing and plugins", () => {
  const csp = directives(contentSecurityPolicy());
  assert.deepEqual(csp.get("default-src"), ["'self'"]);
  assert.deepEqual(csp.get("object-src"), ["'none'"]);
  assert.deepEqual(csp.get("frame-ancestors"), ["'none'"]);
  for (const name of [
    "base-uri",
    "form-action",
    "frame-src",
    "script-src-attr",
  ])
    assert.deepEqual(csp.get(name), ["'none'"], name);
  assert.deepEqual(csp.get("connect-src"), ["'self'"]);
  assert.ok(!csp.get("script-src")?.includes("'unsafe-eval'"));
  // No directive may allow arbitrary hosts or schemes.
  for (const [name, values] of csp)
    for (const value of values)
      assert.ok(
        !["*", "http:", "https:"].includes(value),
        `${name} allows ${value}`,
      );
});

test("development adds only what Next's dev server needs", () => {
  const csp = directives(contentSecurityPolicy({ dev: true }));
  assert.ok(csp.get("script-src")?.includes("'unsafe-eval'"));
  assert.ok(csp.get("connect-src")?.includes("ws:"));
  assert.ok(!contentSecurityPolicy({ dev: true }).includes("vercel"));
});

test("only Vercel preview builds allow Vercel's feedback toolbar", () => {
  assert.ok(!contentSecurityPolicy().includes("vercel"));
  const preview = directives(contentSecurityPolicy({ preview: true }));
  for (const name of ["script-src", "connect-src", "frame-src"])
    assert.ok(preview.get(name)?.includes("https://vercel.live"), name);
  assert.ok(!preview.get("script-src")?.includes("'unsafe-eval'"));
  assert.deepEqual(preview.get("frame-ancestors"), ["'none'"]);
});

test("every route gets the standard hardening headers", () => {
  const headers = new Map(
    securityHeaders().map(({ key, value }) => [key, value]),
  );
  assert.equal(headers.get("X-Frame-Options"), "DENY");
  assert.equal(headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(
    headers.get("Referrer-Policy"),
    "strict-origin-when-cross-origin",
  );
  assert.equal(headers.get("Cross-Origin-Opener-Policy"), "same-origin");
  assert.equal(headers.get("Cross-Origin-Embedder-Policy"), "require-corp");
  assert.ok(
    !securityHeaders({ preview: true }).some(
      ({ key }) => key === "Cross-Origin-Embedder-Policy",
    ),
  );
  assert.match(headers.get("Permissions-Policy") ?? "", /camera=\(\)/);
  assert.equal(headers.get("Content-Security-Policy"), contentSecurityPolicy());
});
