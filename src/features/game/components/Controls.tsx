type ControlsProps = {
  onRoll: () => void;
  onHold: () => void;
  onNewGame: () => void;
  canHold: boolean;
  disabled: boolean;
};

const base =
  "min-h-12 rounded-2xl px-3 py-3 text-base font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40 sm:px-6 sm:text-lg";

export function Controls({
  onRoll,
  onHold,
  onNewGame,
  canHold,
  disabled,
}: ControlsProps) {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-3 md:max-w-xs md:grid-cols-1">
      <button
        type="button"
        onClick={onRoll}
        disabled={disabled}
        className={`${base} bg-accent text-accent-fg hover:bg-accent-hover active:scale-95`}
      >
        🎲 انداختن تاس
      </button>
      <button
        type="button"
        onClick={onHold}
        disabled={disabled || !canHold}
        className={`${base} bg-strong text-strong-fg hover:opacity-90 active:scale-95`}
      >
        نگه داشتن امتیاز
      </button>
      <button
        type="button"
        onClick={onNewGame}
        className={`${base} col-span-2 border border-line bg-transparent text-sm font-medium hover:bg-fg/10 sm:text-base md:col-span-1`}
      >
        بازی جدید
      </button>
    </div>
  );
}
