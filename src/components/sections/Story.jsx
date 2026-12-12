import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Story() {
  const { story } = site;
  return (
    <section id="story" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <SectionHeading title={story.title} lede={story.text} />
          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {story.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-3xl font-semibold text-accent">{f.value}</dt>
                <dd className="text-sm text-mute">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <blockquote className="border-l-[3px] border-accent pl-6 font-display text-2xl italic leading-snug">
          “{story.quote}”
          <footer className="mt-4 font-sans text-[15px] not-italic text-mute">{story.quoteBy}</footer>
        </blockquote>
      </div>
    </section>
  );
}