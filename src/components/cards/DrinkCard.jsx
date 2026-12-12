import { money } from "@/lib/format";

export default function DrinkCard({ drink, className = "" }) {
  return (
    <article
      className={`relative min-h-[290px] rounded-[4px_4px_120px_120px] border border-line bg-card px-6 pb-14 pt-7 ${className}`}
    >
      <span className="absolute right-6 top-7 font-display text-xl font-semibold text-accent">
        {money(drink.price)}
      </span>
      <div className={`mb-5 h-14 w-14 rounded-full ${drink.dot}`} />
      <h3 className="mb-1.5 font-display text-2xl font-semibold leading-tight">{drink.name}</h3>
      <p>{drink.description}</p>
      <small className="mt-3 block text-mute">{drink.tags}</small>
    </article>
  );
}