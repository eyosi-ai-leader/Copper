import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <h1 className="font-display text-6xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-mute">That page isn’t on the menu.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-lime px-6 py-3 font-semibold text-plum">
        Back to home
      </Link>
    </section>
  );
}