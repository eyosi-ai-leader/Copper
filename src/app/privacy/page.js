import PageHeader from "@/components/layout/PageHeader";

export const metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <>
      <PageHeader title="Privacy policy" />
      <section className="mx-auto max-w-3xl space-y-4 px-6 py-16 text-mute">
        <p>Replace this text with your own policy. Cover what you collect (booking details, newsletter emails, cart data stored in the browser), why, how long you keep it, and how people can ask for it to be deleted.</p>
        <p>Have a lawyer or a trusted template provider review the final text for your country.</p>
      </section>
    </>
  );
}