"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "motion/react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl border border-line bg-surface p-0 text-fg shadow-2xl shadow-accent/20 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="p-6 text-center sm:p-8"
        >
          <p className="text-4xl" aria-hidden="true">
            🎲
          </p>
          <h2 id={titleId} className="mt-3 text-2xl font-extrabold">
            {title}
          </h2>
          <p className="mt-2 text-muted">{description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              autoFocus
              onClick={onCancel}
              className="rounded-2xl border border-line px-4 py-3 font-medium transition hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-2xl bg-accent px-4 py-3 font-bold text-accent-fg transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {confirmLabel}
            </button>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
