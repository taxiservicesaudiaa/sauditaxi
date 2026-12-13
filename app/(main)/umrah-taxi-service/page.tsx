import type { Metadata } from "next";
import { UmrahServiceRouteView } from "@/components/routes/UmrahServiceRouteView";
import { UTS, UTS_FAQS, UTS_PATH, UTS_PHOTOS, UTS_REVIEWED } from "@/data/umrah-taxi-service-page";
import { fareOffers } from "@/data/route-vehicle-fares";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt 13 Dec 2026: content in data/umrah-taxi-service-page.ts,
// layout in components/routes/UmrahServiceRouteView.tsx (trip builder in UmrahTripBuilder.tsx).
const path = UTS_PATH;
const TITLE = "Umrah Taxi Service in Makkah & Madinah | Plan and Book Every Ride";
const DESCRIPTION =
  "Private Umrah transport, priced ride by ride: Jeddah Airport to Makkah from SAR 300 (+ SAR 90 parking), Makkah to Madinah from SAR 350, Ziyarat from SAR 250. Build your trip, see the total and send it on WhatsApp. 24/7.";
// Starting fares of the main Umrah rides, emitted as Service.offers.
const OFFERS = [
  ...fareOffers("jeddah-airport-to-makkah"),
  ...fareOffers("makkah-to-madinah").slice(0, 2),
  ...fareOffers("madinah-to-jeddah-airport").slice(0, 2),
  { price: "250", priceCurrency: "SAR", description: "Starting price: Ziyarat in Makkah or Madinah, up to 3 hours, sedan, whole car" },
  { price: "400", priceCurrency: "SAR", description: "Starting price: Ziyarat in Makkah or Madinah, up to 3 hours, full-size SUV, whole car" },
];
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Umrah Taxi Service", path },
];

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  image: UTS_PHOTOS.hero.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function UmrahTaxiPage() {
  const pageUrl = absoluteUrl(path);
  const img = UTS_PHOTOS.hero;
  const credit = img.credit as { author: string; licenceUrl?: string; source: string };
  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" }, { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" }, { "@type": "Place", name: "Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Masjid_al-Haram" }, { "@type": "Place", name: "Prophet's Mosque", sameAs: "https://en.wikipedia.org/wiki/Prophet%27s_Mosque" }, { "@type": "Place", name: "Miqat Dhu al-Hulayfah", sameAs: "https://en.wikipedia.org/wiki/Miqat_Dhu_al-Hulayfah" }, { "@type": "Thing", name: "Miqat", sameAs: "https://en.wikipedia.org/wiki/Miqat" }, { "@type": "Thing", name: "Ihram", sameAs: "https://en.wikipedia.org/wiki/Ihram" }, { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" }, { "@type": "Airport", name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED", sameAs: "https://en.wikipedia.org/wiki/Prince_Mohammad_bin_Abdulaziz_International_Airport" }],
            dateModified: UTS_REVIEWED,
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: absoluteUrl(img.src),
              caption: img.alt,
              creditText: credit.author,
              ...(credit.licenceUrl ? { license: credit.licenceUrl } : {}),
              acquireLicensePage: credit.source,
            },
          },
          {
            ...serviceSchema({
              name: "Umrah Taxi Service",
              description: UTS.summary,
              path,
              serviceType: "Umrah transfer",
              areaServed: "Makkah and Madinah, Saudi Arabia",
              dateModified: UTS_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
            offers: OFFERS.map((o) => ({
              "@type": "Offer",
              price: o.price,
              priceCurrency: o.priceCurrency,
              // Owner fares are starting prices ("from"), not fixed prices.
              priceSpecification: { "@type": "PriceSpecification", minPrice: o.price, priceCurrency: o.priceCurrency },
              description: o.description,
              url: pageUrl,
              seller: { "@id": `${siteConfig.url}/#organization` },
            })),
          },
          faqSchema(UTS_FAQS),
        ]}
      />
      <UmrahServiceRouteView faqs={UTS_FAQS} crumbs={crumbs} />
    </>
  );
}
