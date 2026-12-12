"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { money } from "@/lib/format";

export default function CartPage() {
  const { lines, total, ready, setQty, remove, clear } = useCart();
  const [note, setNote] = useState("");

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-5xl font-extrabold">Your cart</h1>

      {!ready ? null : lines.length === 0 ? (
        <div className="mt-8">
          <p className="text-mute">Your cart is empty.</p>
          <Link href="/#shop" className="mt-6 inline-block rounded-full bg-lime px-6 py-3 font-semibold text-plum">
            Browse the shop
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-4 py-5">
                <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg text-2xl ${l.color}`} aria-hidden="true">
                  {l.icon}
                </div>
                <div className="flex-1">
                  <p className="font-display text-lg font-semibold">{l.name}</p>
                  <p className="text-sm text-mute">{money(l.price)} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button aria-label={`Remove one ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)} className="h-8 w-8 rounded-full border border-line">−</button>
                  <span className="w-6 text-center tabular-nums">{l.qty}</span>
                  <button aria-label={`Add one ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)} className="h-8 w-8 rounded-full border border-line">+</button>
                </div>
                <p className="w-16 text-right font-semibold tabular-nums">{money(l.price * l.qty)}</p>
                <button aria-label={`Remove ${l.name}`} onClick={() => remove(l.id)} className="text-mute hover:text-ink">✕</button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between font-display text-2xl font-semibold">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setNote("Checkout is not connected yet. Link this button to Stripe, Shopify or Square.")}
              className="rounded-full bg-lime px-6 py-3 font-semibold text-plum hover:brightness-110"
            >
              Check out
            </button>
            <button onClick={clear} className="rounded-full border border-line px-6 py-3 font-semibold">
              Empty cart
            </button>
          </div>
          {note && <p role="status" className="mt-4 text-mute">{note}</p>}
        </>
      )}
    </section>
  );
}