import type { Game } from "../types/game";
import { validateGames } from "./validateGames";

type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * /play/<slug> → each live game's playUrl. Temporary (307), because a game can
 * move hosts. A renamed game's former /games/<slug> pages (and their social
 * images) redirect permanently (308) to the current slug.
 */
export function createGameRedirects(entries: Game[]): Redirect[] {
  return validateGames(entries).flatMap((game) => {
    const play = (slug: string): Redirect[] =>
      game.status === "live"
        ? [
            {
              source: `/play/${slug}`,
              destination: game.playUrl,
              permanent: false,
            },
          ]
        : [];
    return [
      ...play(game.slug),
      ...(game.formerSlugs ?? []).flatMap((old) => [
        {
          source: `/games/${old}`,
          destination: `/games/${game.slug}`,
          permanent: true,
        },
        {
          source: `/games/${old}/:path+`,
          destination: `/games/${game.slug}/:path+`,
          permanent: true,
        },
        ...play(old),
      ]),
    ];
  });
}
