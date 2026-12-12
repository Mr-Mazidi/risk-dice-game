"use client";

import { useSyncExternalStore } from "react";
import { getMuted, setMuted, subscribe } from "@/lib/sound";

export function SoundToggle() {
  const muted = useSyncExternalStore(subscribe, getMuted, () => false);

  return (
    <button
      type="button"
      onClick={() => setMuted(!muted)}
      aria-pressed={!muted}
      aria-label={muted ? "روشن کردن صدا" : "قطع صدا"}
      className="grid size-10 place-items-center rounded-full border border-line bg-surface text-lg transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
    </button>
  );
}
