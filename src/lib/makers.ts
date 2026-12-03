import type { Game } from "../types/game";
import type { Developer } from "../types/developer";

/**
 * Derive credits from the catalog so new games cannot drift from maker pages.
 * Makers follow `order` (developer slugs in display order) so changing the
 * featured game never reshuffles /makers; anyone not listed follows in catalog
 * order.
 */
export function getMakers(games: Game[], order: readonly string[] = []) {
  const makers = new Map<string, { developer: Developer; games: Game[] }>();
  for (const game of games) {
    const slug = game.developer.slug;
    const maker = makers.get(slug);
    if (maker) maker.games.push(game);
    else makers.set(slug, { developer: game.developer, games: [game] });
  }
  const rank = (slug: string) => {
    const index = order.indexOf(slug);
    return index === -1 ? order.length : index;
  };
  return [...makers.values()].sort(
    (a, b) => rank(a.developer.slug) - rank(b.developer.slug),
  );
}
