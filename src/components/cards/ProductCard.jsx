"use client";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { money } from "@/lib/format";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function onAdd() {
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="flex flex-col gap-1.5 rounded-2xl border border-line bg-card p-4">
      <div className={`mb-2 grid h-32 place-items-center rounded-xl text-5xl ${product.color}`} aria-hidden="true">
        {product.icon}
      </div>
      <h3 className="font-display text-xl font-semibold">{product.name}</h3>
      <p className="flex-1 text-sm text-mute">{product.description}</p>
      <div className="mt-2.5 flex items-center justify-between font-display text-lg font-semibold">
        <span>{money(product.price)}</span>
        <button
          onClick={onAdd}
          className="rounded-full bg-lime px-4 py-2 font-sans text-sm font-semibold text-plum hover:brightness-110"
        >
          {added ? "Added" : "Add"}
        </button>
      </div>
    </article>
  );
}