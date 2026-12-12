"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label="Switch light or dark theme"
      className="h-9 w-9 rounded-full border border-cream/30 text-base hover:bg-white/10"
    >
      ◐
    </button>
  );
}