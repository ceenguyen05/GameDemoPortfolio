import type { Page } from "@playwright/test";
import { games } from "../../src/content/games";

/**
 * Opens a hub page and waits until React has hydrated it. Hydration finishes a
 * few milliseconds after the load event, so a key press or click sent straight
 * after `goto` can arrive before its handler exists.
 */
export async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForFunction(() => {
    const search = document.querySelector("button[aria-keyshortcuts]");
    return (
      search !== null &&
      Object.keys(search).some((key) => key.startsWith("__reactProps"))
    );
  });
  // Effects (such as the Ctrl+K listener) attach just after the commit.
  await page.evaluate(
    () =>
      new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0))),
  );
}

export function trackConsole(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      problems.push(message.text());
  });
  return problems;
}

/** How many previews a game's carousel offers: its cover plus each distinct screenshot. */
export function previewTotal(slug: string): number {
  const game = games.find((entry) => entry.slug === slug);
  if (!game) throw new Error(`no game ${slug}`);
  return new Set([
    game.coverImage.src,
    ...game.screenshots.map(({ src }) => src),
  ]).size;
}

/** Two-digit carousel numbering: 1 → "01". */
export const twoDigits = (n: number) => String(n).padStart(2, "0");
