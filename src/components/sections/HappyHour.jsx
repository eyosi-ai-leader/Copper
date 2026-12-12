import Countdown from "@/components/features/Countdown";

export default function HappyHour() {
  return (
    <div className="bg-lime py-11 text-plum">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6">
        <div>
          <h2 className="font-display text-[clamp(1.7rem,3.5vw,2.6rem)] font-semibold leading-tight">Happy hour</h2>
          <p className="mt-1.5">Tuesday to Friday, 4 pm – 6 pm. Half-price pints and $9 classics.</p>
        </div>
        <Countdown />
      </div>
    </div>
  );
}