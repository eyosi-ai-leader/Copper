"use client";
import { useState } from "react";
import Chip from "@/components/ui/Chip";
import BeerCard from "@/components/cards/BeerCard";

export default function TapFilter({ beers, filters }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? beers : beers.filter((b) => b.kind === active);

  return (
    <>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter beers">
        {filters.map((f) => (
          <Chip key={f.value} active={active === f.value} onClick={() => setActive(f.value)}>
            {f.label}
          </Chip>
        ))}
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((beer) => (
          <BeerCard key={beer.id} beer={beer} />
        ))}
      </div>

      {shown.length === 0 && (
        <p className="mt-12 text-mute">Nothing on tap in that style right now. Try another filter.</p>
      )}
    </>
  );
}