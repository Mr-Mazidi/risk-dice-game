"use client";

export function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // اگر ذخیره‌سازی در دسترس نبود، تم فقط تا بستن صفحه می‌ماند
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تغییر تم روز و شب"
      className="grid size-10 place-items-center rounded-full border border-line bg-surface text-lg transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="dark:hidden" aria-hidden="true">🌙</span>
      <span className="hidden dark:inline" aria-hidden="true">☀️</span>
    </button>
  );
}
