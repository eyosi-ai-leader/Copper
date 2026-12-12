"use client";
import { useEffect, useRef, useState } from "react";

export default function Lightbox({ items }) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = (n) => setIndex((i) => (i + n + items.length) % items.length);

  return (
    <>
      <div className="mt-11 grid auto-rows-[170px] grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((g, i) => (
          <button
            key={g.id}
            onClick={() => setIndex(i)}
            aria-label={`Open photo: ${g.caption}`}
            className={`flex items-end rounded-xl p-3.5 text-left font-display text-base italic text-white transition hover:brightness-110 ${g.bg} ${g.span}`}
          >
            {g.caption}
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(92vw,900px)] rounded-2xl bg-plum p-0 text-cream backdrop:bg-black/80"
      >
        {item && (
          <div>
            <div className={`grid h-[min(60vh,520px)] place-items-end rounded-t-2xl p-6 ${item.bg}`}>
              <p className="font-display text-3xl italic text-white">{item.caption}</p>
            </div>
            <div className="flex items-center justify-between p-4">
              <button onClick={() => step(-1)} className="rounded-full border border-cream/30 px-4 py-2">Previous</button>
              <button onClick={() => setIndex(null)} className="rounded-full bg-lime px-5 py-2 font-semibold text-plum">Close</button>
              <button onClick={() => step(1)} className="rounded-full border border-cream/30 px-4 py-2">Next</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}