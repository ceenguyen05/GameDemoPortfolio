import { expect, test } from "@playwright/test";
import { games } from "../../src/content/games";
import { open, trackConsole } from "./helpers";

const pages = [
  "/",
  "/about",
  "/makers",
  ...games.map(({ slug }) => `/games/${slug}`),
];

test("visitors can search and preview games", async ({ page }) => {
  await open(page, "/");
  await page
    .getByRole("button", { name: /Quick look: Clean The Moon!/ })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(
    dialog.getByRole("heading", { name: "Clean The Moon!" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: /Close/ }).click();
  await page.getByRole("button", { name: /Search/ }).click();
  await dialog.getByRole("textbox").fill("makers");
  await dialog.getByRole("link", { name: /makers/i }).click();
  await expect(page).toHaveURL(/\/makers$/);
});

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [667, 375],
  [768, 1024],
  [901, 700],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [3440, 1440],
  [3840, 2160],
]) {
  test(`pages and controls fit at ${width}×${height}`, async ({ page }) => {
    test.setTimeout(90_000);
    const problems = trackConsole(page);
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of pages) {
      await open(page, path);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const clipped = await page.evaluate(() => {
        const viewport = document.documentElement.clientWidth;
        const outside: string[] = [];
        if (document.documentElement.scrollWidth > viewport)
          outside.push("page");
        for (const element of document.querySelectorAll(
          "main a, main button, main h1, main summary, header a, header button, footer a, footer button",
        )) {
          const box = element.getBoundingClientRect();
          if (box.width && (box.left < -1 || box.right > viewport + 1))
            outside.push(
              element.getAttribute("aria-label") ??
                element.textContent?.trim() ??
                element.tagName,
            );
        }
        return outside;
      });
      expect(clipped, path).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}
