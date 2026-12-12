export type PlayerIndex = 0 | 1;

export type GameState = {
  scores: [number, number];
  current: number;
  active: PlayerIndex;
  dice: number | null;
  winner: PlayerIndex | null;
  target: number;
};

export type GameAction =
  | { type: "ROLL"; value: number }
  | { type: "HOLD" }
  | { type: "NEW_GAME" };
