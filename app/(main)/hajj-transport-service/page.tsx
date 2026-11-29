import type { Metadata } from "next";
import { HajjServiceView } from "@/components/makkah/ServicePageViews";
import { HAJJ, HAJJ_FAQS, SVC_REVIEWED } from "@/data/makkah-pages/service-pages";
import { MP } from "@/data/makkah-photos";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt in report 86: content in data/makkah-pages/service-pages.ts,
// layout in components/makkah/ServicePageViews.tsx.
const path = HAJJ.path;
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Hajj Transport Service", path },
];

export const metadata: Metadata = buildMetadata({
  title: HAJJ.meta.title,
  description: HAJJ.meta.description,
  path,
  image: MP.minaTents.src,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function HajjTransportPage() {
  const pageUrl = absoluteUrl(path);
  const img = MP.minaTents;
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
            name: HAJJ.meta.title,
            description: HAJJ.meta.description,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: [{ "@type": "Thing", name: "Hajj", sameAs: "https://en.wikipedia.org/wiki/Hajj" }, { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" }, { "@type": "Place", name: "Mina", sameAs: "https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia" }, { "@type": "Place", name: "Muzdalifah", sameAs: "https://en.wikipedia.org/wiki/Muzdalifah" }, { "@type": "Place", name: "Mount Arafat", sameAs: "https://en.wikipedia.org/wiki/Mount_Arafat" }],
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
              name: "Private Transport Around Hajj",
              description: HAJJ.summary,
              path,
              serviceType: "Hajj season transfer",
              dateModified: SVC_REVIEWED,
            }),
            "@id": `${pageUrl}#service`,
          },
          faqSchema(HAJJ_FAQS),
        ]}
      />
      <HajjServiceView faqs={HAJJ_FAQS} crumbs={crumbs} />
    </>
  );
}
