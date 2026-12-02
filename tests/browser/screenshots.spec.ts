import { test, expect, type Page } from "@playwright/test";

/** Capture the settled page and fail the check if a visible asset is broken. */
async function openForCapture(page: Page, path: string) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = [...document.images];
    for (const img of images) img.loading = "eager";
    await Promise.all(images.map((img) => img.decode()));
  });
}

for (const [label, width] of [
  ["desktop", 1440],
  ["mobile", 390],
] as const) {
  test(`docs/images/screenshot-makers-${label}.png: makers page`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await openForCapture(page, "/makers");
    await page.screenshot({
      path: `docs/images/screenshot-makers-${label}.png`,
      fullPage: true,
    });
  });
}

test("docs/images/screenshot.png: top of the home page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await openForCapture(page, "/");
  await page.screenshot({ path: "docs/images/screenshot.png" });
});

test("docs/images/screenshot-full.png: full home page, desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openForCapture(page, "/");
  await page.screenshot({
    path: "docs/images/screenshot-full.png",
    fullPage: true,
  });
});

test("docs/images/screenshot-mobile.png: full home page, phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openForCapture(page, "/");
  await page.screenshot({
    path: "docs/images/screenshot-mobile.png",
    fullPage: true,
  });
});

test("docs/images/screenshot-quicklook.png: quick look from the library", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await openForCapture(page, "/");
  await page
    .getByRole("button", { name: "Quick look: Clean The Moon!", exact: true })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Clean The Moon!",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await dialog.locator("img").evaluate(async (img: HTMLImageElement) => {
    await img.decode();
  });
  await page.screenshot({ path: "docs/images/screenshot-quicklook.png" });
});
