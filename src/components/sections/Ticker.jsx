import { site } from "@/data/site";

export default function Ticker() {
  const line = site.ticker.join("  ✦  ") + "  ✦  ";
  return (
    <div className="overflow-hidden whitespace-nowrap bg-lime py-3.5 font-display text-lg font-semibold text-plum" aria-hidden="true">
      <div className="ticker-track inline-block">
        {line}
        {line}
      </div>
    </div>
  );
}