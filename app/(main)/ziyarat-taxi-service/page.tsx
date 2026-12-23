import type { Metadata } from "next";
import { ZiyaratServiceView } from "@/components/makkah/ServicePageViews";
import { ZIYARAT, ZIYARAT_FAQS } from "@/data/makkah-pages/service-pages";
import { ZIYARAT_PRICES_REVIEWED } from "@/data/ziyarat-prices";
import { MP } from "@/data/makkah-photos";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt in report 86: content in data/makkah-pages/service-pages.ts,
// layout in components/makkah/ServicePageViews.tsx.
const path = ZIYARAT.path;
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Ziyarat Taxi Service", path },
];

export const metadata: Metadata = buildMetadata({
  title: ZIYARAT.meta.title,
  description: ZIYARAT.meta.description,
  path,
  image: MP.nour2024.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function ZiyaratTaxiPage() {
  const pageUrl = absoluteUrl(path);
  const img = MP.nour2024;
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
            name: ZIYARAT.meta.title,
            description: ZIYARAT.meta.description,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: [{ "@type": "Mountain", name: "Jabal al-Nour", sameAs: "https://en.wikipedia.org/wiki/Jabal_al-Nour" }, { "@type": "Mountain", name: "Jabal Thawr", sameAs: "https://en.wikipedia.org/wiki/Jabal_Thawr" }, { "@type": "Mosque", name: "Quba Mosque", sameAs: "https://en.wikipedia.org/wiki/Quba_Mosque" }, { "@type": "Mountain", name: "Mount Uhud", sameAs: "https://en.wikipedia.org/wiki/Mount_Uhud" }, { "@type": "Mosque", name: "Masjid al-Qiblatayn", sameAs: "https://en.wikipedia.org/wiki/Masjid_al-Qiblatayn" }],
            dateModified: ZIYARAT_PRICES_REVIEWED,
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
              name: "Ziyarat by Private Car",
              description: ZIYARAT.summary,
              path,
              serviceType: "Ziyarat transfer",
              dateModified: ZIYARAT_PRICES_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
            hasOfferCatalog: { "@id": `${pageUrl}#ziyarat-fares` },
          },
          faqSchema(ZIYARAT_FAQS),
        ]}
      />
      <ZiyaratServiceView faqs={ZIYARAT_FAQS} crumbs={crumbs} />
    </>
  );
}
