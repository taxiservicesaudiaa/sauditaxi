import type { Metadata } from "next";
import { IntercityHubView } from "@/components/services/IntercityHubView";
import { IC, IC_PATH, IC_REVIEWED } from "@/data/intercity-hub";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { SchemaScript } from "@/components/seo/SchemaScript";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

// Rebuilt 21 Dec 2026: components/services/IntercityHubView.tsx, data in data/intercity-hub.ts.
// The old IntercityTransfersHub + data/service-pages-v2/intercity-transfers.ts are kept but no longer routed.
const path = IC_PATH;
const arPath = getArPathForEnPathLight(path);
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Intercity Transfers", path },
];

export const metadata: Metadata = buildMetadata({
  title: "Intercity Transfers in Saudi Arabia | Private Car | Get Your Price",
  description:
    "Private car and driver between Saudi cities: Jeddah to Makkah, Makkah to Madinah, Riyadh to Dammam, Riyadh to Jeddah and more. Starting prices for the whole car on every route. 24/7.",
  path,
  ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
});

export default function IntercityTransfersPage() {
  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: "Intercity Transfers in Saudi Arabia",
            description: IC.intro,
            path,
            serviceType: "Intercity Transfer",
            areaServed: "Saudi Arabia",
            dateModified: IC_REVIEWED,
          }),
          faqSchema(IC.faqs),
        ]}
      />
      <IntercityHubView crumbs={crumbs} />
    </>
  );
}
