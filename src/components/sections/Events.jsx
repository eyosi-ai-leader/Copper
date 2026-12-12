import { events } from "@/data/events";
import SectionHeading from "@/components/ui/SectionHeading";
import EventRow from "@/components/cards/EventRow";

export default function Events() {
  return (
    <section id="events" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="What’s on" />
        <div className="mt-11 border-t border-line">
          {events.map((e) => (
            <EventRow key={e.slug} event={e} />
          ))}
        </div>
      </div>
    </section>
  );
}