"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";

const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

type DiceViewProps = {
  value: number | null;
  isRolling: boolean;
};

export function DiceView({ value, isRolling }: DiceViewProps) {
  const reduceMotion = useReducedMotion();
  const [flicker, setFlicker] = useState(1);

  useEffect(() => {
    if (!isRolling) return;
    const id = setInterval(() => {
      setFlicker(Math.floor(Math.random() * 6) + 1);
    }, 90);
    return () => clearInterval(id);
  }, [isRolling]);

  const shown = isRolling ? flicker : value;
  const pips = shown === null ? [] : PIPS[shown];

  const shaking = isRolling && !reduceMotion;

  const animate = shaking
    ? {
        rotate: [0, -18, 16, -12, 10, 0],
        y: [0, -22, 0, -12, 0, 0],
        scale: [1, 1.06, 1, 1.03, 1, 1],
      }
    : { rotate: 0, y: 0, scale: 1 };

  const transition: Transition = shaking
    ? { duration: 0.8, ease: "easeInOut" }
    : { type: "spring", stiffness: 420, damping: 11 };

  const label = isRolling
    ? "تاس در حال چرخیدن است"
    : value === null
      ? "هنوز تاسی انداخته نشده"
      : `تاس: ${value.toLocaleString("fa-IR")}`;

  return (
    <motion.div
      role="img"
      aria-label={label}
      animate={animate}
      transition={transition}
      className="grid size-32 grid-cols-3 grid-rows-3 gap-2 rounded-3xl border border-line bg-dice p-4 shadow-xl shadow-accent/30"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          className={`rounded-full transition-transform duration-150 ${
            pips.includes(i) ? "scale-100 bg-pip" : "scale-0"
          }`}
        />
      ))}
    </motion.div>
  );
}
