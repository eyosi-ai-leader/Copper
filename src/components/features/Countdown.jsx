"use client";
import { useCountdown } from "@/hooks/useCountdown";
import { getHappyHour } from "@/lib/happyHour";
import { formatDuration } from "@/lib/format";

export default function Countdown() {
  const state = useCountdown(getHappyHour);

  return (
    <div className="text-right max-sm:text-left">
      <p className="text-sm font-semibold">
        {state ? (state.active ? "Happy hour ends in" : "Next happy hour in") : "\u00a0"}
      </p>
      <p className="font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold tabular-nums leading-none">
        {state ? formatDuration(state.ms) : "--:--:--"}
      </p>
    </div>
  );
}