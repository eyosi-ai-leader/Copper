import Link from "next/link";
import { eventDate } from "@/lib/format";

export default function EventRow({ event }) {
  const { day, month } = eventDate(event.date);
  return (
    <div className="grid grid-cols-[64px_1fr] items-center gap-x-6 gap-y-2 border-b border-line py-6 sm:grid-cols-[90px_1fr_auto]">
      <time dateTime={event.date} className="text-center font-display text-4xl font-extrabold leading-none text-accent sm:text-5xl">
        {day}
        <small className="block font-sans text-[13px] font-medium text-mute">{month}</small>
      </time>
      <div>
        <h3 className="font-display text-2xl font-semibold leading-tight">{event.title}</h3>
        <p className="mt-1 text-[15px] text-mute">{event.description}</p>
      </div>
      <Link href="/#book" className="col-start-2 font-semibold underline-offset-4 hover:underline sm:col-start-auto">
        Reserve
      </Link>
    </div>
  );
}