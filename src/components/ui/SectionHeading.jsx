export default function SectionHeading({ title, lede, className = "" }) {
  return (
    <div className={className}>
      <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-tight">
        {title}
      </h2>
      {lede && <p className="mt-4 max-w-[56ch] text-mute">{lede}</p>}
    </div>
  );
}