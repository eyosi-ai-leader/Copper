"use client";
import { useOpenNow } from "@/hooks/useOpenNow";

export default function OpenNowBadge() {
  const status = useOpenNow();

  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-1.5 text-sm">
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          status ? (status.isOpen ? "bg-emerald-400" : "bg-orange-500") : "bg-cream/40"
        }`}
      />
      <span>{status ? status.label : "Checking hours…"}</span>
    </div>
  );
}