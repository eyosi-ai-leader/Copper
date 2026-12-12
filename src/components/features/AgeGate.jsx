"use client";
import { useAgeGate } from "@/hooks/useAgeGate";

export default function AgeGate() {
  const { open, denied, confirm, deny } = useAgeGate();
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
      className="fixed inset-0 z-[100] grid place-items-center bg-plum p-6 text-center text-cream"
    >
      <div>
        <h2 id="age-title" className="mx-auto mb-3 max-w-[12ch] font-display text-[clamp(2.2rem,7vw,4rem)] font-semibold leading-none">
          Are you 21 or older?
        </h2>
        <p className="opacity-80">You must be of legal drinking age to enter this site.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button autoFocus onClick={confirm} className="rounded-full bg-lime px-6 py-3 font-semibold text-plum">
            Yes, I am 21+
          </button>
          <button onClick={deny} className="rounded-full border border-cream/60 px-6 py-3 font-semibold">
            No
          </button>
        </div>
        {denied && <p role="alert" className="mt-5 text-pink">Sorry, you need to be 21 or older to view this site.</p>}
      </div>
    </div>
  );
}