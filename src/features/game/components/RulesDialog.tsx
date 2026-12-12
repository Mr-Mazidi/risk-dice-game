"use client";

import { useId, useRef } from "react";
import { formatNumber } from "@/lib/format";

type RulesDialogProps = {
  target: number;
};

export function RulesDialog({ target }: RulesDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        aria-label="راهنمای بازی"
        className="grid size-10 place-items-center rounded-full border border-line bg-surface text-lg font-bold transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span aria-hidden="true">؟</span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-line bg-surface p-0 text-fg shadow-2xl shadow-accent/20 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <h2 id={titleId} className="text-2xl font-extrabold text-accent-text">
            راهنمای بازی ریسک
          </h2>

          <ol className="mt-4 list-decimal space-y-3 ps-5 leading-7">
            <li>بازیکن‌ها نوبتی تاس می‌اندازند.</li>
            <li>
              عدد ۲ تا ۶ به <strong>امتیاز موقت</strong> تو اضافه می‌شود و
              می‌توانی دوباره تاس بیندازی.
            </li>
            <li>
              هر وقت خواستی «نگه داشتن امتیاز» را بزن: امتیاز موقت به{" "}
              <strong>امتیاز کل</strong> اضافه می‌شود و نوبت به نفر بعد می‌رسد.
            </li>
            <li>
              اگر عدد <strong>۱</strong> بیاید، تمام امتیاز موقتت می‌سوزد و
              نوبت عوض می‌شود. امتیاز کل سالم می‌ماند.
            </li>
            <li>
              اولین نفری که امتیاز کلش به {formatNumber(target)} برسد برنده است.
            </li>
          </ol>

          <button
            type="button"
            autoFocus
            onClick={() => ref.current?.close()}
            className="mt-6 min-h-12 w-full rounded-2xl bg-accent px-6 py-3 text-lg font-bold text-accent-fg transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            فهمیدم
          </button>
        </div>
      </dialog>
    </>
  );
}
