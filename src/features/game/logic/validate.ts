import type { GameState } from "./types";

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isPlayerIndex(value: unknown): value is 0 | 1 {
  return value === 0 || value === 1;
}

export function isGameState(value: unknown): value is GameState {
  if (typeof value !== "object" || value === null) return false;

  const { scores, current, active, dice, winner, target } = value as Record<
    string,
    unknown
  >;

  return (
    Array.isArray(scores) &&
    scores.length === 2 &&
    isCount(scores[0]) &&
    isCount(scores[1]) &&
    isCount(current) &&
    isPlayerIndex(active) &&
    (dice === null || (isCount(dice) && dice >= 1 && dice <= 6)) &&
    (winner === null || isPlayerIndex(winner)) &&
    isCount(target) &&
    target > 0
  );
}
