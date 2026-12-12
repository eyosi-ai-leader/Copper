import PageHeader from "@/components/layout/PageHeader";
import { events } from "@/data/events";
import EventRow from "@/components/cards/EventRow";
import JsonLd from "@/components/seo/JsonLd";
import { eventJsonLd } from "@/lib/seo";

export const metadata = { title: "Events", description: "Dinners, masterclasses and live music." };

export default function Page() {
  return (
    <>
      <PageHeader title="Upcoming nights" lede="Book early. Dinners and masterclasses fill up." />
      <section className="py-16">
        <div className="mx-auto max-w-6xl border-t border-line px-6">
          {events.map((e) => (
            <EventRow key={e.slug} event={e} />
          ))}
        </div>
      </section>
      <JsonLd data={events.map((e) => eventJsonLd(e))} />
    </>
  );
}