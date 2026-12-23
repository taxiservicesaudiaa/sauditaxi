import type { Metadata } from "next";
import { AirportHubView } from "@/components/services/AirportHubView";
import { AT, AT_FAQS, AT_MENTIONS, AT_PATH, AT_PHOTOS, AT_REVIEWED } from "@/data/airport-transfers-hub";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { absoluteUrl, siteConfig } from "@/lib/site";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt 22 Dec 2026: components/services/AirportHubView.tsx, data in data/airport-transfers-hub.ts.
// The old AirportTransfersHub + data/service-pages-v2/airport-transfers.ts are kept but no longer routed.
const path = AT_PATH;
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Airport Transfers", path },
];
const title = "Airport Transfers in Saudi Arabia | Private Car & Driver | Get Your Price";
const description =
  "Private car and driver from Jeddah, Madinah, Riyadh, Dammam and other Saudi airports. Jeddah Airport to Makkah from SAR 300, Madinah Airport to Makkah from SAR 350. 24/7.";

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path,
  image: AT_PHOTOS.hero.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function AirportTransfersPage() {
  const pageUrl = absoluteUrl(path);
  const img = AT_PHOTOS.hero;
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
            name: title,
            description,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: AT_MENTIONS,
            dateModified: AT_REVIEWED,
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: absoluteUrl(img.src),
              caption: img.alt,
              creditText: img.credit.author,
              ...(img.credit.licenceUrl ? { license: img.credit.licenceUrl } : {}),
              acquireLicensePage: img.credit.source,
            },
          },
          {
            ...serviceSchema({
              name: "Airport Transfers in Saudi Arabia",
              description: AT.summary,
              path,
              serviceType: "Airport Transfer",
              areaServed: "Saudi Arabia",
              dateModified: AT_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
            hasOfferCatalog: { "@id": `${pageUrl}#fares` },
          },
          faqSchema(AT_FAQS),
        ]}
      />
      <AirportHubView crumbs={crumbs} faqs={AT_FAQS} />
    </>
  );
}
