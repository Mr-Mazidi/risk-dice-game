"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { playSound } from "@/lib/sound";
import { rollDie } from "../logic/dice";
import { createInitialState, gameReducer } from "../logic/reducer";
import {
  DEFAULT_NAMES,
  loadGame,
  saveGame,
  type PlayerNames,
} from "../logic/storage";
import type { PlayerIndex } from "../logic/types";

const ROLL_DURATION_MS = 800;

export function useGame(target?: number) {
  const [saved] = useState(loadGame);
  const [state, dispatch] = useReducer(gameReducer, undefined, () =>
    saved ? saved.state : createInitialState(target),
  );
  const [names, setNames] = useState<PlayerNames>(
    saved ? saved.names : DEFAULT_NAMES,
  );
  const [isRolling, setIsRolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    saveGame({ state, names });
  }, [state, names]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function roll() {
    if (isRolling || state.winner !== null) return;

    const value = rollDie();
    setIsRolling(true);
    playSound("roll");

    timer.current = setTimeout(() => {
      dispatch({ type: "ROLL", value });
      setIsRolling(false);
      playSound(value === 1 ? "bust" : "tick");
      timer.current = null;
    }, ROLL_DURATION_MS);
  }

  function hold() {
    if (isRolling || state.winner !== null || state.current === 0) return;

    const total = state.scores[state.active] + state.current;
    dispatch({ type: "HOLD" });
    playSound(total >= state.target ? "win" : "hold");
  }

  function newGame() {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    setIsRolling(false);
    dispatch({ type: "NEW_GAME" });
  }

  function setName(player: PlayerIndex, value: string) {
    setNames((prev) => (player === 0 ? [value, prev[1]] : [prev[0], value]));
  }

  return { state, names, isRolling, roll, hold, newGame, setName };
}
