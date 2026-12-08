import { test, expect, type Page } from "@playwright/test";
import { open, trackConsole } from "./helpers";

/** The GameLibrary page (/games), with its heading on screen. */
async function atLibrary(page: Page) {
  await expect(page).toHaveURL(/\/games$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Every game.One shelf.",
  );
}

for (const motion of ["no-preference", "reduce"] as const) {
  test(`library links lead to the library page with ${motion} motion`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: motion });
    const problems = trackConsole(page);
    for (const name of ["Explore the games", "The games", "Find a game"]) {
      await open(page, "/");
      await page.getByRole("link", { name, exact: true }).click();
      await atLibrary(page);
    }
    // Already on the page, the header link returns to the top without new history.
    const historyLength = await page.evaluate(() => history.length);
    for (let attempt = 0; attempt < 2; attempt++) {
      await page.evaluate(() =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "instant",
        }),
      );
      await page.getByRole("link", { name: "The games", exact: true }).click();
      await atLibrary(page);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator("main")).toBeFocused();
      expect(await page.evaluate(() => history.length)).toBe(historyLength);
    }
    if (motion === "reduce") {
      expect(
        await page
          .locator("[data-section-cue]")
          .evaluate((el) => el.getAnimations().length),
      ).toBe(0);
    }
    expect(problems).toEqual([]);
  });
}

for (const path of [
  "/",
  "/about",
  "/makers",
  "/games/clean-the-moon",
  "/games/aci-series-1",
  "/games/devil-2",
  "/games/prism-dash",
  "/missing-page",
]) {
  test(`every library link leads to the library page from ${path}`, async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, path);
    // Nothing links to a section of the home page any more.
    await expect(
      page.locator('a[href="/#library"], a[href="#library"]'),
    ).toHaveCount(0);
    const count = await page.locator('a[href="/games"]').count();
    expect(count).toBeGreaterThan(1);
    for (let index = 0; index < count; index++) {
      if (index > 0) await open(page, path);
      await page.locator('a[href="/games"]').nth(index).click();
      await atLibrary(page);
    }
  });
}

test("search opens the library page, including from the library page", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  for (let attempt = 0; attempt < 2; attempt++) {
    await page.keyboard.press("Control+k");
    await page
      .getByRole("dialog")
      .getByRole("textbox", { name: "Search games and pages" })
      .fill("Game library");
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /Game library/ })
      .click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await atLibrary(page);
  }
});

test("repeat page links, Back/Forward and the native skip link remain usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  await page.getByRole("link", { name: "Explore the games" }).click();
  await atLibrary(page);
  await page.getByRole("link", { name: "The idea", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await page.goBack();
  await atLibrary(page);
  await page.getByRole("link", { name: "The games", exact: true }).click();
  await atLibrary(page);
  await page.goForward();
  await expect(page).toHaveURL(/\/about$/);
  const historyLength = await page.evaluate(() => history.length);
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await page
    .getByRole("link", { name: "About the collection", exact: true })
    .click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  expect(await page.evaluate(() => history.length)).toBe(historyLength);
  for (let attempt = 0; attempt < 2; attempt++) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const skip = page.getByRole("link", { name: "Skip to content" });
    await skip.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  }
});

test("modified library clicks keep native new-tab behavior", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  const opened = context.waitForEvent("page");
  await page
    .getByRole("link", { name: "The games", exact: true })
    .click({ modifiers: ["ControlOrMeta"] });
  const tab = await opened;
  await tab.waitForLoadState();
  await expect(tab).toHaveURL(/\/games$/);
  await expect(page).toHaveURL(/\/$/);
  await tab.close();
});
