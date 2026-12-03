// Loading the catalog validates every entry and reads every image to compute its
// content hash (src/lib/imageVersions.ts), so a bad entry or a missing asset
// fails here, before `next build`, with a message naming the game.
import { games } from "../src/content/games";
import { gameImages } from "../src/lib/imageVersions";

const images = games.reduce(
  (count, game) => count + gameImages(game).length,
  0,
);
console.log(
  `Validated ${games.length} games and their ${images} image assets.`,
);
