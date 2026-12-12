import { siteUrl } from "@/lib/seo";
import { events } from "@/data/events";

export default function sitemap() {
  const pages = ["", "/menu", "/on-tap", "/events", "/shop", "/book", "/about", "/contact", "/privacy"];
  return [
    ...pages.map((p) => ({ url: siteUrl + p, lastModified: new Date() })),
    ...events.map((e) => ({ url: `${siteUrl}/events/${e.slug}`, lastModified: new Date() })),
  ];
}