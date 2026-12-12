import type { GameAction, GameState, PlayerIndex } from "./types";

export const DEFAULT_TARGET = 100;

export function createInitialState(target: number = DEFAULT_TARGET): GameState {
  return {
    scores: [0, 0],
    current: 0,
    active: 0,
    dice: null,
    winner: null,
    target,
  };
}

function otherPlayer(player: PlayerIndex): PlayerIndex {
  return player === 0 ? 1 : 0;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  if (action.type === "NEW_GAME") {
    return createInitialState(state.target);
  }

  if (state.winner !== null) {
    return state;
  }

  switch (action.type) {
    case "ROLL": {
      const { value } = action;

      if (!Number.isInteger(value) || value < 1 || value > 6) {
        return state;
      }

      if (value === 1) {
        return {
          ...state,
          dice: 1,
          current: 0,
          active: otherPlayer(state.active),
        };
      }

      return { ...state, dice: value, current: state.current + value };
    }

    case "HOLD": {
      if (state.current === 0) {
        return state;
      }

      const total = state.scores[state.active] + state.current;
      const scores: [number, number] = [...state.scores];
      scores[state.active] = total;

      if (total >= state.target) {
        return { ...state, scores, current: 0, winner: state.active };
      }

      return {
        ...state,
        scores,
        current: 0,
        active: otherPlayer(state.active),
      };
    }
  }
}
