import { site } from "@/data/site";
import Button from "@/components/ui/Button";
import OpenNowBadge from "@/components/features/OpenNowBadge";

const bubbles = [
  { cx: 110, cy: 190, r: 5, delay: 0 },
  { cx: 150, cy: 200, r: 4, delay: 1.2 },
  { cx: 185, cy: 185, r: 6, delay: 2.4 },
  { cx: 130, cy: 205, r: 3, delay: 3.4 },
  { cx: 165, cy: 195, r: 4, delay: 0.6 },
];

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-16 text-cream"
      style={{
        background:
          "radial-gradient(60% 70% at 85% 60%, #ff5c8a55, transparent 70%), radial-gradient(50% 60% at 10% 100%, #3a49e066, transparent 70%), #170a2c",
      }}
    >
      <div className="mx-auto grid max-w-6xl items-end gap-8 px-6 md:grid-cols-[1.25fr_1fr]">
        <div>
          <OpenNowBadge />
          <h1 className="font-display text-[clamp(3.2rem,9vw,7.6rem)] font-extrabold leading-[0.92] tracking-tight">
            {site.hero.line1}
            <br />
            <em className="font-normal text-lime">{site.hero.line2}</em>
          </h1>
          <p className="mb-8 mt-7 max-w-[44ch] text-lg opacity-85">{site.description}</p>
          <div className="flex flex-wrap gap-3 pb-16">
            <Button href="/#book">Book a table</Button>
            <Button href="/#taps" variant="ghost">See what’s on tap</Button>
          </div>
        </div>

        <svg
          viewBox="0 0 300 380"
          role="img"
          aria-label="A coupe glass of amber cocktail with rising bubbles"
          className="w-full max-w-[380px] justify-self-end max-md:-mt-6 max-md:max-w-[220px] max-md:justify-self-start"
        >
          <path d="M40 90h220c0 80-50 130-110 130S40 170 40 90z" fill="#ffb300" opacity=".92" />
          <path d="M40 90h220" stroke="#fff1e0" strokeWidth="5" />
          <path d="M62 100h176c-6 52-42 92-88 92s-82-40-88-92z" fill="#ffd166" opacity=".5" />
          <rect x="144" y="218" width="12" height="108" rx="6" fill="#fff1e0" opacity=".85" />
          <ellipse cx="150" cy="340" rx="78" ry="12" fill="#fff1e0" opacity=".85" />
          <circle cx="224" cy="62" r="26" fill="#2fd48c" />
          <path d="M224 36v52" stroke="#170a2c" strokeWidth="3" />
          <g fill="#fff">
            {bubbles.map((b, i) => (
              <circle key={i} className="bubble" cx={b.cx} cy={b.cy} r={b.r} style={{ animationDelay: `${b.delay}s` }} />
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}