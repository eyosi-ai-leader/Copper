import Link from "next/link";
import { notFound } from "next/navigation";
import { events } from "@/data/events";
import { eventDate } from "@/lib/format";
import { eventJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import PageHeader from "@/components/layout/PageHeader";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.description } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  if (!e) notFound();
  const { day, month } = eventDate(e.date);

  return (
    <>
      <PageHeader title={e.title} lede={`${month} ${day}, ${e.date.slice(0, 4)}`} />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-xl">{e.description}</p>
        <div className="mt-8 flex gap-3">
          <Link href="/book" className="rounded-full bg-lime px-6 py-3 font-semibold text-plum">
            Reserve a table
          </Link>
          <Link href="/events" className="rounded-full border border-line px-6 py-3 font-semibold">
            All events
          </Link>
        </div>
      </section>
      <JsonLd data={eventJsonLd(e)} />
    </>
  );
}