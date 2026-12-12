import type { GameState } from "./types";
import { isGameState } from "./validate";

export type PlayerNames = [string, string];

export type SavedGame = {
  state: GameState;
  names: PlayerNames;
};

export const DEFAULT_NAMES: PlayerNames = ["بازیکن ۱", "بازیکن ۲"];
export const MAX_NAME_LENGTH = 16;

const STORAGE_KEY = "risk-game-v1";

function cleanName(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim().slice(0, MAX_NAME_LENGTH);
  return trimmed === "" ? fallback : trimmed;
}

function cleanNames(value: unknown): PlayerNames {
  if (!Array.isArray(value) || value.length !== 2) return DEFAULT_NAMES;
  return [
    cleanName(value[0], DEFAULT_NAMES[0]),
    cleanName(value[1], DEFAULT_NAMES[1]),
  ];
}

export function loadGame(): SavedGame | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return null;

    const { state, names } = data as { state?: unknown; names?: unknown };
    if (!isGameState(state)) return null;

    return { state, names: cleanNames(names) };
  } catch {
    return null;
  }
}

export function saveGame(game: SavedGame): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
  } catch {
    // ذخیره‌سازی در دسترس نیست؛ بازی بدون ذخیره ادامه پیدا می‌کند
  }
}
