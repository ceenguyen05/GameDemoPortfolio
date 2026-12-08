import { CardLighting } from "./CardLighting";
import { homeGames } from "@/content/games";
import type { Game } from "@/types/game";
import { GameCard } from "@/components/games/GameCard";
import { SiteLink as Link } from "@/components/ui/SiteLink";
import { Arrow } from "@/components/ui/Arrow";

/** Numbered tiles, rendered on the server. Shared by the home page and /games. */
export function GameTiles({ games }: { games: Game[] }) {
  return (
    <ol className="game-tiles" data-reveal="">
      {games.map((game, index) => (
        <GameCard key={game.slug} game={game} position={index + 1} />
      ))}
    </ol>
  );
}

/**
 * The home page's four picked games (homeGames), shown flat with no filters.
 * Filters, saved picks, and the full catalog live on /games.
 */
export function GameGrid() {
  return (
    <section
      id="home-games"
      aria-labelledby="home-games-title"
      className="library-section pt-section"
    >
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="library-eyebrow label text-muted">
            <span className="library-marker" aria-hidden="true" />
            The library
          </p>
          <h2 id="home-games-title" className="mt-3 text-h2">
            Find your next rabbit hole.
          </h2>
        </div>
        <p className="text-muted lg:col-span-4 lg:text-right">
          {homeGames.every((game) => game.status === "live")
            ? "Every game here launches straight from your browser."
            : "Live games launch straight from here. The rest are on the way."}
        </p>
      </div>
      <CardLighting rootId="home-games" />
      <div className="mt-8">
        <GameTiles games={homeGames} />
      </div>
      <div className="library-more">
        <Link prefetch={false} href="/games" className="library-more-link">
          View Game Library{" "}
          <span aria-hidden="true">
            <Arrow />
          </span>
        </Link>
      </div>
    </section>
  );
}
