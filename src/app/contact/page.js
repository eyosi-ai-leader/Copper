import PageHeader from "@/components/layout/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import HoursList from "@/components/features/HoursList";
import { site } from "@/data/site";

export const metadata = { title: "Contact", description: "Find us, call us or send a message." };

export default function Page() {
  return (
    <>
      <PageHeader title="Find us" />
      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="text-lg">{site.address}</p>
          <p className="mt-2"><a href={`tel:${site.phone}`} className="underline">{site.phone}</a></p>
          <p><a href={`mailto:${site.email}`} className="underline">{site.email}</a></p>
          <HoursList />
        </div>
        <ContactForm />
      </section>
    </>
  );
}