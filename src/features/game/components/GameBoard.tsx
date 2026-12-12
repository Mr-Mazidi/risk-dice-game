"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { SoundToggle } from "@/components/SoundToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { formatNumber } from "@/lib/format";
import { useGame } from "../hooks/useGame";
import { DEFAULT_NAMES } from "../logic/storage";
import { Confetti } from "./Confetti";
import { Controls } from "./Controls";
import { DiceView } from "./DiceView";
import { PlayerPanel } from "./PlayerPanel";
import { RulesDialog } from "./RulesDialog";

export function GameBoard() {
  const { state, names, isRolling, roll, hold, newGame, setName } = useGame();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isOver = state.winner !== null;
  const hasProgress = state.dice !== null;
  const justBusted = !isRolling && !isOver && state.dice === 1;

  const displayNames = [
    names[0].trim() || DEFAULT_NAMES[0],
    names[1].trim() || DEFAULT_NAMES[1],
  ];

  function requestNewGame() {
    if (isOver || !hasProgress) {
      newGame();
      return;
    }
    setConfirmOpen(true);
  }

  function confirmNewGame() {
    setConfirmOpen(false);
    newGame();
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-3 px-3 py-4 sm:gap-4 sm:px-6 sm:py-6">
      <header className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <Link href="/" className="rounded-lg px-2 py-1 hover:bg-fg/10">
          → بازگشت
        </Link>
        <p className="order-last w-full text-center text-xs sm:order-none sm:w-auto sm:text-sm">
          هدف: {formatNumber(state.target)} امتیاز
        </p>
        <div className="flex items-center gap-2">
          <RulesDialog target={state.target} />
          <SoundToggle />
          <ThemeToggle />
        </div>
      </header>

      <div className="min-h-9 text-center sm:min-h-10" aria-live="polite">
        {justBusted && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full bg-fg/10 px-3 py-1.5 text-xs font-medium sm:px-4 sm:py-2 sm:text-sm"
          >
            تاس ۱ آمد! امتیاز موقت سوخت و نوبت عوض شد 💥
          </motion.p>
        )}
      </div>

      <section className="grid flex-1 grid-cols-2 content-start items-start gap-3 sm:gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:content-center md:items-center">
        <PlayerPanel
          name={names[0]}
          defaultName={DEFAULT_NAMES[0]}
          onNameChange={(value) => setName(0, value)}
          total={state.scores[0]}
          current={state.active === 0 ? state.current : 0}
          target={state.target}
          isActive={!isOver && state.active === 0}
          isWinner={state.winner === 0}
        />

        <PlayerPanel
          name={names[1]}
          defaultName={DEFAULT_NAMES[1]}
          onNameChange={(value) => setName(1, value)}
          total={state.scores[1]}
          current={state.active === 1 ? state.current : 0}
          target={state.target}
          isActive={!isOver && state.active === 1}
          isWinner={state.winner === 1}
        />

        <div className="order-3 col-span-2 flex flex-col items-center gap-6 py-2 sm:gap-8 sm:py-4 md:order-none md:col-span-1 md:col-start-2 md:row-start-1">
          <DiceView value={state.dice} isRolling={isRolling} />
          <Controls
            onRoll={roll}
            onHold={hold}
            onNewGame={requestNewGame}
            canHold={state.current > 0}
            disabled={isOver || isRolling}
          />
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title="شروع بازی جدید؟"
        description="بازی فعلی و همه‌ی امتیازها پاک می‌شود. مطمئنی؟"
        confirmLabel="بله، بازی جدید"
        cancelLabel="ادامه‌ی بازی"
        onConfirm={confirmNewGame}
        onCancel={() => setConfirmOpen(false)}
      />

      {state.winner !== null && (
        <>
          <Confetti />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="winner-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-10 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="w-full max-w-sm rounded-3xl border border-accent/50 bg-surface p-6 text-center shadow-2xl shadow-accent/30 sm:p-8"
            >
              <p className="text-5xl">🏆</p>
              <h2 id="winner-title" className="mt-4 text-2xl font-extrabold sm:text-3xl">
                {displayNames[state.winner]} برنده شد!
              </h2>
              <p className="mt-2 text-muted">
                با {formatNumber(state.scores[state.winner])} امتیاز
              </p>
              <button
                type="button"
                onClick={newGame}
                className="mt-6 min-h-12 w-full rounded-2xl bg-accent px-6 py-3 text-lg font-bold text-accent-fg transition hover:bg-accent-hover"
              >
                بازی جدید
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </main>
  );
}
