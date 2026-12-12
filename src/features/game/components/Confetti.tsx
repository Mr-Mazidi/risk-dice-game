"use client";

import { motion, useReducedMotion } from "motion/react";

const PIECES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i % 7) * 0.12,
  duration: 2.4 + (i % 5) * 0.35,
  size: 8 + (i % 4) * 3,
  rotate: 180 + ((i * 53) % 360),
  tone: i % 3 === 0 ? "bg-strong" : "bg-accent",
}));

export function Confetti() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PIECES.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute top-0 rounded-sm ${p.tone}`}
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.6 }}
          initial={{ y: -40, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeIn",
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        />
      ))}
    </div>
  );
}
