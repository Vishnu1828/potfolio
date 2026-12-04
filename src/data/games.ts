import type { LiveGame } from "@/types";

/** Playable builds, embedded in the Arcade section and linkable directly. */
export const liveGames: LiveGame[] = [
  {
    id: "fortune-teller",
    name: "Fortune Teller",
    genre: "Slot game",
    url: "https://slot-game.darkranger-v7.workers.dev/games/fortune-teller",
    poster: "/images/games/fortune-teller.jpg",
  },
  {
    id: "fruity",
    name: "Fruity Spins",
    genre: "Fruit wheel",
    url: "https://fruity.darkranger-v7.workers.dev/games/fruity",
    poster: "/images/games/fruity.jpg",
  },
];
