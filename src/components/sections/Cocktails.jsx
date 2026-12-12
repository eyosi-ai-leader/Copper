import { cocktails } from "@/data/cocktails";
import SectionHeading from "@/components/ui/SectionHeading";
import DrinkCard from "@/components/cards/DrinkCard";

export default function Cocktails() {
  return (
    <section id="cocktails" className="bg-bg2 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Signature cocktails"
          lede="Each drink has a story on the menu card. Ask us and we’ll tell it at your table."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cocktails.map((drink, i) => (
            <DrinkCard key={drink.id} drink={drink} className={i === 1 ? "md:translate-y-6" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}