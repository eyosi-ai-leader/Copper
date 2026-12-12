import { site } from "@/data/site";
import { hours } from "@/data/hours";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hh = (h) => `${String(h % 24).padStart(2, "0")}:00`;

export function barJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: site.name,
    description: site.description,
    url: siteUrl,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: site.address },
    sameAs: Object.values(site.social),
    servesCuisine: ["Craft beer", "Cocktails", "Pub food"],
    openingHoursSpecification: hours
      .filter((h) => h.open !== null)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAYS[h.day],
        opens: hh(h.open),
        closes: hh(h.close),
      })),
  };
}

export function eventJsonLd(e) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description,
    startDate: e.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: site.name, address: site.address },
    url: `${siteUrl}/events/${e.slug}`,
  };
}