"use client";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function CartButton() {
  const { count, ready } = useCart();
  return (
    <Link
      href="/shop/cart"
      aria-label={`Cart${ready ? `, ${count} items` : ""}`}
      className="relative grid h-9 w-9 place-items-center rounded-full border border-cream/30 hover:bg-white/10"
    >
      <span aria-hidden="true">🛒</span>
      {ready && count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-pink px-1 text-[11px] font-bold text-plum">
          {count}
        </span>
      )}
    </Link>
  );
}