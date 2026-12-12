"use client";

import { useSyncExternalStore } from "react";
import { GameBoard } from "./GameBoard";

const subscribe = () => () => {};

export function GameLoader() {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isClient) {
    return (
      <main
        aria-busy="true"
        className="grid min-h-dvh place-items-center text-muted"
      >
        در حال بارگذاری…
      </main>
    );
  }

  return <GameBoard />;
}
