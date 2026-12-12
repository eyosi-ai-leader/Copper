"use client";
import clsx from "clsx";

export default function Chip({ active, children, ...props }) {
  return (
    <button
      aria-pressed={active}
      className={clsx(
        "rounded-full border px-4 py-2 text-[15px] font-medium transition",
        active ? "border-ink bg-ink text-bg" : "border-line hover:border-ink"
      )}
      {...props}
    >
      {children}
    </button>
  );
}