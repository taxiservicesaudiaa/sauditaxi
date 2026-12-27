import type { Metadata } from "next";
import { ZiyaratServiceHub } from "@/components/services/ZiyaratServiceHub";
import { ZS, ZS_FAQS, ZS_MENTIONS, ZS_PATH, ZS_PHOTOS, ZS_REVIEWED } from "@/data/ziyarat-service-page";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt 26 Dec 2026: content in data/ziyarat-service-page.ts, layout in components/services/ZiyaratServiceHub.tsx.
// The previous view (ZiyaratServiceView in components/makkah/ServicePageViews.tsx) is kept but no longer routed.
const path = ZS_PATH;
const arPath = getArPathForEnPathLight(path);
const TITLE = "Ziyarat Taxi in Makkah and Madinah | Private Car and Driver | Get Your Price";
const DESCRIPTION =
  "Private car and driver for Ziyarat in Makkah and Madinah: Jabal al-Nour, Mina and Arafat, or Quba, Qiblatain and Uhud. From SAR 250 for up to 3 hours, SAR 600 for a full day.";
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Ziyarat Taxi Service", path },
];

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  image: ZS_PHOTOS.nour.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function ZiyaratTaxiPage() {
  const pageUrl = absoluteUrl(path);
  const img = ZS_PHOTOS.nour;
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
            mentions: ZS_MENTIONS,
            dateModified: ZS_REVIEWED,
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
              name: "Ziyarat Taxi in Makkah and Madinah",
              description: ZS.intro,
              path,
              serviceType: "Ziyarat transfer",
              dateModified: ZS_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
            areaServed: [
              { "@type": "City", name: "Makkah" },
              { "@type": "City", name: "Madinah" },
            ],
            hasOfferCatalog: { "@id": `${pageUrl}#fares` },
          },
          faqSchema(ZS_FAQS),
        ]}
      />
      <ZiyaratServiceHub faqs={ZS_FAQS} crumbs={crumbs} />
    </>
  );
}
