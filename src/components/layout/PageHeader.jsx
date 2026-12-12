export default function PageHeader({ title, lede }) {
  return (
    <div className="bg-plum px-6 pb-14 pt-20 text-cream">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-extrabold leading-none tracking-tight">{title}</h1>
        {lede && <p className="mt-4 max-w-[56ch] text-lg opacity-80">{lede}</p>}
      </div>
    </div>
  );
}