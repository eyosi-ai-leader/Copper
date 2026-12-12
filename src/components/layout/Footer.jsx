import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-plum pb-28 pt-14 text-cream md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-8 px-6">
        <div>
          <Link href="/" className="font-display text-2xl font-extrabold">
            Copper <i className="font-normal text-pink">&amp;</i> Hop
          </Link>
          <p className="mt-2 opacity-75">{site.address}</p>
          <p className="opacity-75">
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>{" "}
            · {site.phone}
          </p>
        </div>
        <div className="opacity-75">
          <p className="flex gap-4">
            <a href={site.social.instagram} className="hover:underline">Instagram</a>
            <a href={site.social.facebook} className="hover:underline">Facebook</a>
            <a href={site.social.untappd} className="hover:underline">Untappd</a>
          </p>
          <p className="mt-2">Please drink responsibly. 21+ after 9 pm.</p>
          <p className="mt-2">
            © {site.year} {site.name} ·{" "}
            <Link href="/privacy" className="hover:underline">Privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}