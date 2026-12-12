import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center gap-8 px-5 py-16 text-center sm:gap-10 sm:px-6">
      <div className="fixed start-4 top-4">
        <ThemeToggle />
      </div>

      <div className="space-y-3">
        <p className="text-6xl sm:text-7xl" aria-hidden="true">
          🎲
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight text-accent-text sm:text-6xl">
          ریسک
        </h1>
        <p className="mx-auto max-w-md text-sm text-muted sm:text-base">
          تاس بینداز و امتیاز جمع کن، ولی حواست باشد: با یک عدد ۱ همه‌چیز می‌سوزد. ریسک کن یا امتیازت را نگه دار. اولین نفری که به ۱۰۰ برسد برنده است.
        </p>
      </div>

      <div className="grid w-full gap-4 sm:grid-cols-2">
        <Link
          href="/local"
          className="rounded-3xl border border-accent/60 bg-accent/10 p-5 text-right transition hover:-translate-y-1 hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
        >
          <span className="block text-xl font-bold">بازی محلی</span>
          <span className="mt-1 block text-sm text-muted">
            دو نفره روی یک دستگاه
          </span>
        </Link>

        <div
          aria-disabled="true"
          className="cursor-not-allowed rounded-3xl border border-line bg-surface p-5 text-right opacity-50 sm:p-6"
        >
          <span className="block text-xl font-bold">بازی آنلاین</span>
          <span className="mt-1 block text-sm text-muted">به‌زودی</span>
        </div>
      </div>
    </main>
  );
}
