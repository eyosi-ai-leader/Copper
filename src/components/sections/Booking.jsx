import SectionHeading from "@/components/ui/SectionHeading";
import BookingForm from "@/components/forms/BookingForm";
import HoursList from "@/components/features/HoursList";

export default function Booking() {
  return (
    <section id="book" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2">
        <div>
          <SectionHeading
            title="Book a table"
            lede="Tables are held for 15 minutes. Walk-ins are always welcome at the bar."
          />
          <HoursList />
        </div>
        <BookingForm />
      </div>
    </section>
  );
}