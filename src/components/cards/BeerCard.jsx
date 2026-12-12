export default function BeerCard({ beer }) {
  return (
    <article
      className={`relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[18px] p-5 text-white ${beer.color}`}
    >
      <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[26px] border-white/15" />
      <div className="text-[13px] opacity-85">{beer.style}</div>
      <div>
        <h3 className="font-display text-[1.65rem] font-semibold leading-tight">{beer.name}</h3>
        <p className="mt-1.5 text-sm opacity-90">{beer.notes}</p>
      </div>
      <div className="font-display text-4xl font-semibold">{beer.abv.toFixed(1)}%</div>
    </article>
  );
}