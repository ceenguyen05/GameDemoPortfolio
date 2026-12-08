import { games, upcomingCount } from "@/content/games";
import { CardLighting } from "@/components/games/CardLighting";
import { GameTiles } from "@/components/games/GameGrid";
import { LibraryFilter } from "@/components/games/LibraryFilter";
import { statusLabels, statusOrder } from "@/lib/gameStatus";

/**
 * GameLibrary (/games): every game in catalog order, with the status and Saved
 * filters. Tiles render on the server; the client-side filter only flips a data
 * attribute, so no tile hydrates.
 */
export function LibraryView() {
  const filters = statusOrder
    .map((status) => ({
      value: status,
      label: statusLabels[status],
      count: games.filter((game) => game.status === status).length,
    }))
    .filter((filter) => filter.count > 0);

  return (
    <section
      id="library"
      tabIndex={-1}
      aria-labelledby="library-title"
      className="library-section"
    >
      <div className="library-intro">
        <p className="library-eyebrow label text-signal">
          <span
            className="library-marker"
            data-section-cue=""
            aria-hidden="true"
          />
          The library
        </p>
        <h1 id="library-title">
          Every game.
          <br />
          <span>One shelf.</span>
        </h1>
        <p className="library-lead">
          {upcomingCount > 0
            ? "Everything ready to play, and everything on the way."
            : "Everything ready to play, all on one shelf."}{" "}
          Filter by status or keep your saved picks close.
        </p>
      </div>
      <CardLighting rootId="library" />
      <LibraryFilter total={games.length} filters={filters}>
        <GameTiles games={games} />
      </LibraryFilter>
    </section>
  );
}
