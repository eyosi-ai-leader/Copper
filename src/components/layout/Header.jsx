import Link from "next/link";
import { nav } from "@/data/nav";
import Button from "@/components/ui/Button";
import ThemeToggle from "./ThemeToggle";
import CartButton from "@/components/features/CartButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-plum text-cream">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-extrabold">
          Copper <i className="font-normal text-pink">&amp;</i> Hop
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden text-[15px] opacity-85 hover:text-pink hover:opacity-100 lg:block"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <CartButton />
          <Button href="/#book" className="!px-5 !py-2 text-[15px]">
            Book a table
          </Button>
        </nav>
      </div>
    </header>
  );
}