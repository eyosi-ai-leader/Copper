import { beers, beerFilters } from "@/data/beers";
import SectionHeading from "@/components/ui/SectionHeading";
import TapFilter from "@/components/features/TapFilter";

export default function TapList() {
  return (
    <section id="taps" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="On tap this week" lede="Brewed on site. Ask for a taster paddle of any four." />
        <TapFilter beers={beers} filters={beerFilters} />
      </div>
    </section>
  );
}