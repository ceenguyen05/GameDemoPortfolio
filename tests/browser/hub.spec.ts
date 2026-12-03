import { test, expect } from "@playwright/test";
import { open, previewTotal, trackConsole, twoDigits } from "./helpers";
import { siteConfig } from "../../src/lib/siteConfig";

const ACI = "https://aci-series1.vercel.app/";
const MOON = "https://cleanthemoon.vercel.app/";
const DEVIL = "https://devil2.vercel.app/";

test("Play links are real anchors to the live game in a new tab", async ({
  page,
}) => {
  await open(page, "/");
  for (const [title, href, count] of [
    ["Devil 2", DEVIL, 2], // featured hero + library row
    ["Clean The Moon!", MOON, 1], // library row
    ["ACI: Series 1", ACI, 1],
  ] as const) {
    const play = page.getByRole("link", { name: `Play now: ${title}` });
    await expect(play).toHaveCount(count);
    for (const link of await play.all()) {
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAccessibleName(
        `Play now: ${title} (opens in a new tab)`,
      );
    }
  }
  await expect(page.getByText("devil2.vercel.app").first()).toBeVisible();
  // Upcoming games are locked, never links, and use the confirmed display names.
  for (const title of ["Multi Player Obby"]) {
    const row = page.locator("li[data-status]", { hasText: title });
    await expect(
      row.getByRole("button", { name: "Coming soon" }),
    ).toBeDisabled();
    await expect(row.getByRole("link", { name: /^Play/ })).toHaveCount(0);
  }
});

test("library filters show only matching rows", async ({ page }) => {
  await open(page, "/");
  const rows = page.locator("li[data-status]");
  await page.getByRole("button", { name: "Coming soon 1" }).click();
  await expect(rows.filter({ visible: true })).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("Showing 1 game");
  await page.getByRole("button", { name: "Live 3" }).click();
  await expect(rows.filter({ visible: true })).toHaveCount(3);
  await expect(page.getByRole("status")).toHaveText("Showing 3 games");
  await page.getByRole("button", { name: "All 4" }).click();
  await expect(rows.filter({ visible: true })).toHaveCount(4);
  await expect(
    page.getByRole("button", { name: /^In development/ }),
  ).toHaveCount(0);
});

test("keyboard: skip link, palette open/search/navigate/close", async ({
  page,
}) => {
  const problems = trackConsole(page);
  await open(page, "/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Jump to a game or page" });
  await expect(dialog).toBeVisible();
  const search = page.getByRole("textbox", { name: "Search games and pages" });
  await expect(search).toBeFocused();
  await search.fill("play aci");
  const launch = dialog.getByRole("link", { name: /Play ACI: Series 1/ });
  await expect(launch).toHaveAttribute("href", ACI);
  await expect(launch).toHaveAttribute("target", "_blank");
  await search.fill("zzz");
  await expect(dialog.getByText("No matches.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.keyboard.press("Control+k");
  await search.fill("about");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "A place for games.",
  );
  expect(problems).toEqual([]);
});

test("keyboard: gallery lightbox steps, closes, returns focus", async ({
  page,
}) => {
  const problems = trackConsole(page);
  await open(page, "/games/aci-series-1");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ACI");
  const total = previewTotal("aci-series-1");
  await expect(page.getByRole("button", { name: /^Enlarge: / })).toHaveCount(
    total,
  );
  await expect(page.locator(".hero-preview button[aria-pressed]")).toHaveCount(
    total,
  );
  const first = page.getByRole("button", { name: /^Enlarge: / }).first();
  await first.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: /^Close/ })).toBeFocused();
  const title = dialog.getByRole("heading");
  // The key art leads the gallery, then the title screen.
  await expect(title).toHaveText("01 — Key art / Hold the line");
  await page.keyboard.press("ArrowRight");
  await expect(title).toHaveText("02 — Startup / ACI HQ");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(title).toHaveText(`${twoDigits(total)} — Zombies / First wave`);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
  await expect(page.locator("kbd", { hasText: /^C$/ })).toBeVisible();
  expect(problems).toEqual([]);
});

test("sound toggle persists, and still works with storage blocked", async ({
  page,
  browser,
}) => {
  await open(page, "/");
  const sound = page.getByRole("button", { name: "UI sounds" });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(sound).toHaveAttribute("aria-pressed", "true");

  const blocked = await browser.newPage();
  await blocked.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  const problems = trackConsole(blocked);
  await open(blocked, "/");
  const toggle = blocked.getByRole("button", { name: "UI sounds" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  expect(problems).toEqual([]);
  await blocked.close();
});

test("redirects, 404s, metadata and static resources", async ({
  request,
  page,
}) => {
  // Security headers reach pages and static files alike.
  for (const path of ["/", "/games/clean-the-moon", "/icons/favicon.svg"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"], path).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["content-security-policy"], path).not.toContain(
      "unsafe-eval",
    );
    expect(headers["x-frame-options"], path).toBe("DENY");
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["referrer-policy"], path).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(headers["x-powered-by"], path).toBeUndefined();
  }

  const redirect = await request.get("/play/aci-series-1", { maxRedirects: 0 });
  expect(redirect.status()).toBe(307);
  expect(redirect.headers().location).toBe(ACI);
  for (const [path, destination] of [
    ["/play/clean-the-moon", MOON],
    ["/play/devil-2", DEVIL],
    ["/play/devil-game", DEVIL],
  ]) {
    const play = await request.get(path, { maxRedirects: 0 });
    expect(play.status(), path).toBe(307);
    expect(play.headers().location, path).toBe(destination);
  }
  // A renamed game's old addresses move permanently to its new pages.
  for (const [from, to] of [
    ["/games/devil-game", "/games/devil-2"],
    ["/games/devil-game/opengraph-image", "/games/devil-2/opengraph-image"],
  ]) {
    const moved = await request.get(from, { maxRedirects: 0 });
    expect(moved.status(), from).toBe(308);
    expect(moved.headers().location, from).toBe(to);
  }
  for (const path of [
    "/play/unknown-slug",
    "/play/untitled-obby",
    "/games/nope",
  ])
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(
      404,
    );
  await open(page, "/play/unknown-slug");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Nothing at this address.",
  );
  await expect(
    page.getByRole("link", { name: /Back to the library/ }),
  ).toHaveAttribute("href", "/#library");

  for (const path of [
    "/opengraph-image",
    "/games/aci-series-1/opengraph-image",
    "/games/clean-the-moon/opengraph-image",
    "/games/devil-2/opengraph-image",
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    "/icons/favicon.svg",
    "/icons/apple-touch-icon.png",
  ])
    expect((await request.get(path)).ok(), path).toBe(true);

  const html = await (await request.get("/games/aci-series-1")).text();
  expect(html).toContain(
    '<link rel="canonical" href="https://playroom-inc.vercel.app/games/aci-series-1"',
  );
  expect(html).toContain('property="og:title" content="ACI: Series 1"');
  expect(html).toContain("/games/aci-series-1/opengraph-image");
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain('rel="manifest"');
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const slug of ["devil-2", "clean-the-moon", "aci-series-1"])
    expect(sitemap).toContain(`https://playroom-inc.vercel.app/games/${slug}`);
  expect(sitemap).not.toContain("devil-game");
});

test("live: Play opens the game in a new tab; /play redirect lands there", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await open(page, "/");
  const [tab] = await Promise.all([
    context.waitForEvent("page"),
    page
      .getByRole("link", { name: /^Play now: ACI: Series 1/ })
      .first()
      .click(),
  ]);
  await tab.waitForURL(`${ACI}**`, { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/); // the hub stays open
  await tab.close();
  await page.goto("/play/aci-series-1", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(`${ACI}`);
});

test("creator information belongs to the correct game, never the shared hub", async ({
  page,
}) => {
  for (const path of ["/", "/about"]) {
    await open(page, path);
    await expect(page.locator("body")).not.toContainText("Casey Nguyen");
    await expect(page.locator("body")).not.toContainText("Trea Edwards");
    await expect(
      page.locator('a[href^="mailto:"], a[href*="github.com"]'),
    ).toHaveCount(0);
    await expect(page.locator('meta[name="author"]')).toHaveCount(0);
  }
  for (const slug of ["clean-the-moon", "aci-series-1", "untitled-obby"]) {
    await open(page, "/games/" + slug);
    await expect(
      page.getByRole("heading", { name: "Casey Nguyen", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "ceen2327@gmail.com" }),
    ).toHaveAttribute("href", "mailto:ceen2327@gmail.com");
    await expect(page.locator('meta[name="author"]')).toHaveAttribute(
      "content",
      "Casey Nguyen",
    );
  }
  await open(page, "/games/devil-2");
  await expect(
    page.getByRole("heading", { name: "Trea Edwards", exact: true }),
  ).toBeVisible();
  await expect(page.locator('meta[name="author"]')).toHaveAttribute(
    "content",
    "Trea Edwards",
  );
  // Trea's own links, and no Source link: Devil 2's repository is private.
  for (const [name, href] of [
    ["GitHub (opens in a new tab)", "https://github.com/64trea"],
    [
      "LinkedIn (opens in a new tab)",
      "https://www.linkedin.com/in/trea-edwards/",
    ],
    ["64trea@gmail.com", "mailto:64trea@gmail.com"],
  ])
    await expect(page.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      href,
    );
  await expect(page.locator("dt", { hasText: /^Source$/ })).toHaveCount(0);
  await expect(page.locator('a[href*="ceenguyen05"]')).toHaveCount(0);
});

test("featured preview changes with the keyboard and exposes its selection", async ({
  page,
}) => {
  await open(page, "/");
  const preview = page.getByRole("button", {
    name: "03: preview Ashen Common / Lantern Refuge",
  });
  await preview.focus();
  await page.keyboard.press("Enter");
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("button", { name: "04: preview Ashen Common / Combat" }),
  ).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".hero-preview figcaption")).toHaveText(
    "Ashen Common / Lantern Refuge",
  );
  await expect(
    page.locator(".hero-preview img.preview-current"),
  ).toHaveAttribute("alt", /Lantern Refuge: tents/);
  await page
    .getByRole("button", { name: "01: preview Key art / Beyond the lanterns" })
    .click();
  await expect(preview).toHaveAttribute("aria-pressed", "false");
});

test("sharing copies the game page and offers a fallback when clipboard access fails", async ({
  page,
  context,
  baseURL,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  // The copied link is the address being browsed (here the local test server),
  // so it opens this exact page even before it is deployed to production.
  for (const slug of ["devil-2", "clean-the-moon", "aci-series-1"]) {
    await open(page, `/games/${slug}`);
    await page.getByRole("button", { name: "Copy game link" }).click();
    await expect(
      page.getByRole("button", { name: "Link copied" }),
    ).toBeVisible();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe(`${baseURL}/games/${slug}`);
    expect((await request.get(copied)).status(), copied).toBe(200);
  }
  await open(page, "/games/untitled-obby");
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw new Error("Blocked");
        },
      },
      configurable: true,
    }),
  );
  await page.getByRole("button", { name: "Copy game link" }).click();
  const fallback = page.getByRole("textbox", { name: "Game page link" });
  await expect(fallback).toHaveValue(`${baseURL}/games/untitled-obby`);
  await fallback.focus();
  expect(
    await fallback.evaluate(
      (element: HTMLInputElement) => element.selectionEnd,
    ),
  ).toBe((await fallback.inputValue()).length);
});

test("every cover in the deck can be reached by moving across it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "/");
  const deck = page.locator(".cover-deck");
  await expect(deck.getByRole("link")).toHaveCount(4);
  // Let the entrance animation finish so the cards sit in their fan positions.
  await page.waitForTimeout(1200);
  const box = (await deck.boundingBox())!;
  const y = box.y + box.height * 0.55;

  // Sweep the pointer across the fan and record each card as it is raised.
  const sweep = async (from: number, to: number) => {
    const raised: string[] = [];
    for (let step = 0; step <= 60; step++) {
      await page.mouse.move(from + ((to - from) * step) / 60, y);
      await page.waitForTimeout(30);
      const label = await page.evaluate(
        () =>
          document
            .querySelector(".deck-card:hover")
            ?.getAttribute("aria-label") ?? null,
      );
      if (label && raised.at(-1) !== label) raised.push(label);
    }
    return raised;
  };
  const order = [
    "Explore Devil 2",
    "Explore Clean The Moon!",
    "Explore ACI: Series 1",
    "Explore Multi Player Obby",
  ];
  expect(await sweep(box.x + 20, box.x + box.width - 20)).toEqual(order);
  expect(await sweep(box.x + box.width - 20, box.x + 20)).toEqual(
    [...order].reverse(),
  );
});

test("source and share links on a game page open in a new tab", async ({
  page,
}) => {
  await open(page, "/games/aci-series-1");
  const source = page.getByRole("link", {
    name: /github\.com\/ceenguyen05\/ACI-Series1/,
  });
  await expect(source).toHaveAttribute(
    "href",
    "https://github.com/ceenguyen05/ACI-Series1",
  );
  await expect(source).toHaveAttribute("target", "_blank");
  await expect(source).toHaveAttribute("rel", /noopener/);
  const maker = page.getByRole("link", {
    name: "GitHub (opens in a new tab)",
    exact: true,
  });
  await expect(maker).toHaveAttribute("target", "_blank");
});

test("sections below the fold reveal on scroll and are never left hidden", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await open(page, "/");
  const banner = page.locator(".share-banner");
  await expect(banner).toHaveAttribute("data-reveal", "pending");
  await banner.scrollIntoViewIfNeeded();
  await expect(banner).toHaveAttribute("data-reveal", "");
  await expect(banner).toHaveCSS("opacity", "1");

  // With reduced motion nothing is hidden in the first place.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
});

test("saved picks persist and follow the visitor between the library and game pages", async ({
  page,
}) => {
  await open(page, "/");
  const tile = page.locator("li[data-slug='clean-the-moon']");
  await tile
    .getByRole("button", {
      name: "Save for later: Clean The Moon!",
      exact: true,
    })
    .click();
  await expect(
    tile.getByRole("button", { name: "Saved: Clean The Moon!", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /^Saved 1$/ }).click();
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toHaveCount(1);
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toContainText("Clean The Moon!");
  await page.reload();
  await expect(
    tile.getByRole("button", { name: "Saved: Clean The Moon!", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await tile
    .getByRole("link", { name: "Clean The Moon!", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Saved: Clean The Moon!", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("button", { name: "Saved: Clean The Moon!", exact: true })
    .click();
  await open(page, "/");
  await page.getByRole("button", { name: /^Saved 0$/ }).click();
  await expect(
    page.getByRole("heading", { name: "Your next favorites belong here." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Explore all games" }).click();
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toHaveCount(4);
});

test("removing the last saved tile returns focus to the saved filter", async ({
  page,
}) => {
  await open(page, "/");
  await page
    .getByRole("button", { name: "Save for later: Devil 2", exact: true })
    .click();
  await page.getByRole("button", { name: /^Saved 1$/ }).click();
  await page
    .getByRole("button", { name: "Saved: Devil 2", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /^Saved 0$/ })).toBeFocused();
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toHaveCount(0);
});

test("saved games work for the visit when browser storage is blocked", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    }),
  );
  const problems = trackConsole(page);
  await open(page, "/");
  await page
    .getByRole("button", {
      name: "Save for later: Multi Player Obby",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: /^Saved 1$/ }).click();
  await expect(page.getByText("Saved for this visit.")).toBeVisible();
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toHaveCount(1);
  expect(problems).toEqual([]);
});

test("saved filters ignore stale or malformed storage entries", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "playroom-saved-games",
      '["unknown-game",null,123,"devil-game","clean-the-moon","clean-the-moon","devil-2"]',
    ),
  );
  await open(page, "/");
  // A former slug counts as its renamed game (devil-game is Devil 2), and duplicates once.
  await expect(page.getByRole("button", { name: /^Saved 2$/ })).toBeVisible();
  await page.evaluate(() => {
    localStorage.setItem("playroom-saved-games", "broken json");
    window.dispatchEvent(
      new StorageEvent("storage", { key: "playroom-saved-games" }),
    );
  });
  await expect(page.getByRole("button", { name: /^Saved 0$/ })).toBeVisible();
});

test("a saved game survives a slug change and can be removed", async ({
  page,
}) => {
  await open(page, "/");
  await page.evaluate(() =>
    localStorage.setItem("playroom-saved-games", '["devil-game"]'),
  );
  await page.reload();
  await page.getByRole("button", { name: "Saved 1", exact: true }).click();
  const saved = page.getByRole("button", {
    name: "Saved: Devil 2",
    exact: true,
  });
  await expect(saved).toHaveAttribute("aria-pressed", "true");
  await saved.click();
  await expect(
    page.getByRole("button", { name: "Saved 0", exact: true }),
  ).toBeFocused();
  expect(
    await page.evaluate(() => localStorage.getItem("playroom-saved-games")),
  ).toBe("[]");
});

test("sound can be muted when an existing preference becomes read-only", async ({
  page,
}) => {
  await open(page, "/");
  await page.evaluate(() => {
    localStorage.setItem("casey-games-sound", "on");
    window.dispatchEvent(
      new StorageEvent("storage", { key: "casey-games-sound" }),
    );
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage full", "QuotaExceededError");
    };
  });
  const sound = page.getByRole("button", { name: "UI sounds" });
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
});

test("quick look is keyboard accessible and keeps live launches separate from upcoming games", async ({
  page,
}) => {
  const problems = trackConsole(page);
  await open(page, "/");
  const trigger = page.getByRole("button", {
    name: "Quick look: ACI: Series 1",
    exact: true,
  });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", {
    name: "ACI: Series 1",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: /Close/ })).toBeFocused();
  const play = dialog.getByRole("link", { name: /^Play now/ });
  await expect(play).toHaveAttribute("href", ACI);
  await expect(play).toHaveAttribute("target", "_blank");
  await dialog
    .getByRole("button", { name: "Save for later: ACI: Series 1", exact: true })
    .click();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("button", { name: /^Saved 1$/ })).toBeVisible();
  await page
    .getByRole("button", { name: "Quick look: Multi Player Obby", exact: true })
    .click();
  const upcoming = page.getByRole("dialog", {
    name: "Multi Player Obby",
    exact: true,
  });
  await expect(
    upcoming.getByRole("button", { name: "Coming soon", exact: true }),
  ).toBeDisabled();
  await expect(upcoming.getByRole("link", { name: /^Play now/ })).toHaveCount(
    0,
  );
  await upcoming.getByRole("link", { name: "Explore the game" }).click();
  await expect(page).toHaveURL(/games\/untitled-obby$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(problems).toEqual([]);
});

test("touch gestures change previews horizontally without intercepting vertical scroll", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await open(page, "/games/aci-series-1");
  const preview = page.locator(".preview-image");
  await preview.scrollIntoViewIfNeeded();
  const box = (await preview.boundingBox())!;
  const cdp = await context.newCDPSession(page);
  const x = box.x + box.width * 0.7,
    y = box.y + box.height * 0.5;
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: x - 90, y: y + 2 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(page.locator(".hero-preview figcaption")).toHaveText(
    "Startup / ACI HQ",
  );
  await expect(preview).toHaveCSS("touch-action", "pan-y pinch-zoom");
  await context.close();
});

test("motion preference changes reveal pending sections and turn off pointer lighting", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await open(page, "/");
  const tile = page.locator("li[data-slug='aci-series-1']");
  await tile.scrollIntoViewIfNeeded();
  await tile.hover();
  await expect(tile).toHaveAttribute("data-lit", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(tile).not.toHaveAttribute("data-lit", "");
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
});

test("quick look fits narrow phones", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  const problems = trackConsole(page);
  await open(page, "/");
  await expect(
    page.getByRole("dialog", { name: "Clean The Moon!", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Quick look: Clean The Moon!", exact: true })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Clean The Moon!",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  expect(
    await dialog.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(0);
  await page.keyboard.press("Escape");
  expect(problems).toEqual([]);
});

// Every live game's deck card and library tile show its key-art card (cardImage);
// everywhere else shows its cover, the wide key art.
for (const [slug, title, featured] of [
  ["devil-2", "Devil 2", true],
  ["clean-the-moon", "Clean The Moon!", false],
  ["aci-series-1", "ACI: Series 1", false],
] as const) {
  test(`${title} captures appear across the collection and every gallery image loads`, async ({
    page,
  }) => {
    await open(page, "/");
    const cover = new RegExp(`url=%2Fgames%2F${slug}%2Fcover.webp`);
    const card = new RegExp(`url=%2Fgames%2F${slug}%2Fcard.webp`);
    await expect(
      page.locator(`.deck-card[href="/games/${slug}"] img`),
    ).toHaveAttribute("src", card);
    if (featured)
      await expect(
        page.locator(".hero-preview img.preview-current"),
      ).toHaveAttribute("src", cover);
    const tile = page.locator(`[data-slug="${slug}"]`);
    await expect(tile.locator("img.tile-cover")).toHaveAttribute("src", card);
    // Hover and focus keep the key art: the tile has no second image to swap in.
    await expect(tile.locator("img")).toHaveCount(1);
    await tile.hover();
    await expect(tile.locator("img.tile-cover")).toBeVisible();
    await page
      .getByRole("button", { name: `Quick look: ${title}`, exact: true })
      .click();
    await expect(page.getByRole("dialog").locator("img")).toHaveAttribute(
      "src",
      cover,
    );
    await page.keyboard.press("Escape");
    await page.locator(`.deck-card[href="/games/${slug}"]`).click();
    await expect(page).toHaveURL(new RegExp(`games/${slug}$`));
    await expect(
      page.locator(".hero-preview img.preview-current"),
    ).toHaveAttribute("src", cover);
    await expect(page.getByRole("button", { name: /^Enlarge: / })).toHaveCount(
      previewTotal(slug),
    );
    const images = page
      .getByRole("button", { name: /^Enlarge: / })
      .locator("img");
    // The card art stays on the deck and tile; the gallery opens with the main key art.
    for (const src of await images.evaluateAll((els) =>
      els.map((el) => el.getAttribute("src") ?? ""),
    ))
      expect(src).not.toMatch(/card\.webp/);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      expect(
        await img.evaluate(async (el: HTMLImageElement) => {
          await el.decode();
          return el.naturalWidth > 0;
        }),
      ).toBe(true);
    }
  });
}

test("un-saving from quick look under the Saved filter keeps the dialog usable and the page live", async ({
  page,
}) => {
  const problems = trackConsole(page);
  await open(page, "/");
  await page
    .locator("li[data-slug='clean-the-moon']")
    .getByRole("button", { name: "Save for later: Clean The Moon!" })
    .click();
  const savedFilter = page.getByRole("button", { name: /^Saved 1$/ });
  await savedFilter.click();
  await page
    .getByRole("button", { name: "Quick look: Clean The Moon!", exact: true })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Clean The Moon!",
    exact: true,
  });
  await dialog
    .getByRole("button", { name: "Saved: Clean The Moon!", exact: true })
    .click();
  // The tile is now hidden by the filter, but its dialog must stay on screen.
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: /Close/ }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^Saved 0$/ })).toBeFocused();
  // Nothing is left inert: the empty state's button works by pointer.
  await page.getByRole("button", { name: "Explore all games" }).click();
  await expect(
    page.locator("li[data-status]").filter({ visible: true }),
  ).toHaveCount(4);
  expect(problems).toEqual([]);
});

test("Explore all games keeps keyboard focus in the library", async ({
  page,
}) => {
  await open(page, "/");
  await page.getByRole("button", { name: /^Saved 0$/ }).click();
  await page.getByRole("button", { name: "Explore all games" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /^All 4$/ })).toBeFocused();
});

test("lightbox arrows still work after clicking the image", async ({
  page,
}) => {
  await open(page, "/games/devil-2");
  await page
    .getByRole("button", { name: /^Enlarge: / })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  const title = dialog.getByRole("heading");
  await expect(title).toHaveText("01 — Key art / Beyond the lanterns");
  await dialog.locator("img").click();
  await page.keyboard.press("ArrowRight");
  await expect(title).toHaveText("02 — Title / Choose your oath");
  await expect(dialog).toBeVisible();
});

test("a drag that starts inside a dialog and ends on the backdrop keeps it open", async ({
  page,
}) => {
  await open(page, "/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Jump to a game or page" });
  const search = page.getByRole("textbox", { name: "Search games and pages" });
  await search.fill("clean the moon");
  const box = (await search.boundingBox())!;
  await page.mouse.move(box.x + box.width - 10, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(5, 5, { steps: 5 });
  await page.mouse.up();
  await expect(dialog).toBeVisible();
  await expect(search).toHaveValue("clean the moon");
  // A real backdrop click still closes it.
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("search finds pages by their header names and counts results correctly", async ({
  page,
}) => {
  await open(page, "/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Jump to a game or page" });
  const search = page.getByRole("textbox", { name: "Search games and pages" });
  for (const [query, label] of [
    ["the idea", "About the collection"],
    ["the games", "Game library"],
  ] as const) {
    await search.fill(query);
    await expect(dialog.getByRole("link", { name: label })).toBeVisible();
  }
  await search.fill("the idea");
  await expect(dialog.locator("[aria-live]")).toHaveText(
    "1 result. Highlighted: About the collection.",
  );
});

test("search lists its pages as Game library, About the collection, The makers", async ({
  page,
}) => {
  await open(page, "/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Jump to a game or page" });
  await expect(
    dialog
      .locator("a[href='/#library'], a[href='/about'], a[href='/makers']")
      .locator(".font-semibold"),
  ).toHaveText(["Game library", "About the collection", "The makers"]);
});

test("the footer is one row on desktop, its links centered over the sound toggle", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "/");
  const footer = page.locator("footer .footer-main");
  await footer.scrollIntoViewIfNeeded();
  const [row, nav, mark, toggle] = [
    (await footer.boundingBox())!,
    (await footer.locator(".footer-nav").boundingBox())!,
    (await footer.locator(".footer-flower").boundingBox())!,
    (await page
      .locator("footer .footer-baseline > :nth-child(2)")
      .boundingBox())!,
  ];
  const links = await footer
    .locator(".footer-nav a")
    .evaluateAll((items) =>
      items.map((item) => Math.round(item.getBoundingClientRect().top)),
    );
  expect(new Set(links).size).toBe(1); // all three links on one line
  // The wordmark and tagline fill a whole grid column, so measure their text.
  const brandRight = await footer.locator(".footer-brand").evaluate((brand) => {
    const walker = document.createTreeWalker(brand, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let right = 0;
    while (walker.nextNode()) {
      range.selectNodeContents(walker.currentNode);
      right = Math.max(right, range.getBoundingClientRect().right);
    }
    return right;
  });
  const center = (box: { x: number; width: number }) => box.x + box.width / 2;
  expect(Math.abs(center(nav) - center(row))).toBeLessThan(2); // the page's center line
  expect(Math.abs(center(nav) - center(toggle))).toBeLessThan(2); // over the sound toggle
  expect(nav.x).toBeGreaterThan(brandRight + 24);
  expect(mark.x).toBeGreaterThan(nav.x + nav.width + 24);
  expect(Math.abs(mark.x + mark.width - (row.x + row.width))).toBeLessThan(2);
});

test("the footer shows the site version without crowding the sound toggle", async ({
  page,
}) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, "/about");
    const baseline = page.locator("footer .footer-baseline");
    await baseline.scrollIntoViewIfNeeded();
    await expect(baseline.locator(".footer-legal")).toHaveText(
      `© ${new Date().getFullYear()} Playroom v${siteConfig.version}`,
    );
    const [toggle, legal, row] = [
      (await baseline.locator(":scope > :nth-child(2)").boundingBox())!,
      (await baseline.locator(".footer-legal").boundingBox())!,
      (await baseline.boundingBox())!,
    ];
    expect(toggle.height, `${width}px: toggle on one line`).toBeLessThan(50);
    expect(legal.x + legal.width).toBeLessThanOrEqual(row.x + row.width + 1);
    const sideBySide = legal.y < toggle.y + toggle.height - 1;
    if (sideBySide) expect(legal.x).toBeGreaterThan(toggle.x + toggle.width);
  }
});
