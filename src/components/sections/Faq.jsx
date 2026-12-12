import { faq } from "@/data/faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function Faq() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading title="Good to know" />
          <div className="mt-8">
            <Accordion items={faq} />
          </div>
        </div>

        <div className="self-start rounded-2xl bg-plum p-8 text-cream">
          <h3 className="mb-2 font-display text-3xl font-semibold">Join the Hop Club</h3>
          <p className="mb-5 opacity-80">
            Get new releases, event invitations and a free taster paddle on your birthday.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}