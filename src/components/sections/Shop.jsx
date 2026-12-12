import Link from "next/link";
import { products } from "@/data/products";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/cards/ProductCard";

export default function Shop() {
  return (
    <section id="shop" className="bg-bg2 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Take it home"
          lede="Order online and collect from the taproom, or buy a gift card for someone who deserves a round."
        />
        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <Link href="/shop/cart" className="mt-8 inline-block font-semibold underline underline-offset-4">
          View your cart
        </Link>
      </div>
    </section>
  );
}