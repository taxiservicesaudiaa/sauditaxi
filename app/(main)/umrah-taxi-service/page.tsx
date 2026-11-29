import type { Metadata } from "next";
import { UmrahServiceView } from "@/components/makkah/ServicePageViews";
import { UMRAH, UMRAH_FAQS, SVC_REVIEWED } from "@/data/makkah-pages/service-pages";
import { MP } from "@/data/makkah-photos";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt in report 86: content in data/makkah-pages/service-pages.ts,
// layout in components/makkah/ServicePageViews.tsx.
const path = UMRAH.path;
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Umrah Taxi Service", path },
];

export const metadata: Metadata = buildMetadata({
  title: UMRAH.meta.title,
  description: UMRAH.meta.description,
  path,
  image: MP.courtyard.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function UmrahTaxiPage() {
  const pageUrl = absoluteUrl(path);
  const img = MP.courtyard;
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
            name: UMRAH.meta.title,
            description: UMRAH.meta.description,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: [{ "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" }, { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" }, { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" }, { "@type": "Airport", name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED", sameAs: "https://en.wikipedia.org/wiki/Prince_Mohammad_bin_Abdulaziz_International_Airport" }],
            dateModified: SVC_REVIEWED,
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
              name: "Umrah Transport",
              description: UMRAH.summary,
              path,
              serviceType: "Umrah transfer",
              dateModified: SVC_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
          },
          faqSchema(UMRAH_FAQS),
        ]}
      />
      <UmrahServiceView faqs={UMRAH_FAQS} crumbs={crumbs} />
    </>
  );
}
