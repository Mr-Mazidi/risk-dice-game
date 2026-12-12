import { formatNumber } from "@/lib/format";
import { MAX_NAME_LENGTH } from "../logic/storage";

type PlayerPanelProps = {
  name: string;
  defaultName: string;
  onNameChange: (value: string) => void;
  total: number;
  current: number;
  target: number;
  isActive: boolean;
  isWinner: boolean;
};

export function PlayerPanel({
  name,
  defaultName,
  onNameChange,
  total,
  current,
  target,
  isActive,
  isWinner,
}: PlayerPanelProps) {
  const progress = Math.min(100, (total / target) * 100);
  const shownName = name.trim() || defaultName;

  function handleBlur() {
    const trimmed = name.trim();
    if (trimmed === "") onNameChange(defaultName);
    else if (trimmed !== name) onNameChange(trimmed);
  }

  return (
    <article
      aria-current={isActive ? "true" : undefined}
      className={`rounded-3xl border p-3 transition-all duration-300 sm:p-6 ${
        isActive
          ? "scale-[1.02] border-accent bg-accent/10 shadow-[0_0_40px_-10px] shadow-accent/50"
          : "border-line bg-surface opacity-80"
      }`}
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <input
          type="text"
          dir="auto"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => onNameChange(event.target.value)}
          onBlur={handleBlur}
          aria-label={`نام ${defaultName}`}
          className="-mx-1 min-w-0 flex-1 basis-20 rounded-lg bg-transparent px-1 text-base font-bold hover:bg-fg/5 focus:bg-fg/10 focus-visible:outline-2 focus-visible:outline-accent sm:text-xl"
        />
        {isWinner ? (
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-accent-fg sm:px-3 sm:py-1 sm:text-sm">
            برنده 🏆
          </span>
        ) : isActive ? (
          <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent-text sm:px-3 sm:py-1 sm:text-sm">
            نوبت شماست
          </span>
        ) : null}
      </header>

      <p className="mt-3 text-xs text-muted sm:mt-6 sm:text-sm">امتیاز کل</p>
      <p className="text-4xl font-extrabold tabular-nums sm:text-6xl">
        {formatNumber(total)}
      </p>

      <div
        role="progressbar"
        aria-label={`پیشرفت ${shownName}`}
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={Math.min(total, target)}
        className="mt-3 h-2 overflow-hidden rounded-full bg-fg/10 sm:mt-4"
      >
        <div
          className="h-full rounded-full bg-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-fg/5 px-3 py-2 sm:mt-6 sm:px-4 sm:py-3">
        <span className="text-xs text-muted sm:text-sm">امتیاز موقت</span>
        <span
          aria-live="polite"
          className="text-xl font-bold tabular-nums text-accent-text sm:text-2xl"
        >
          {formatNumber(current)}
        </span>
      </div>
    </article>
  );
}
