import type { ReactNode } from "react";
import { SchemaScript } from "@/components/seo/SchemaScript";
import type { Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { MP, type MPhotoKey } from "@/data/makkah-photos";
import { JAU, JAU_FAQS, JAU_PATH, JAU_PHOTOS, JAU_REVIEWED } from "@/data/jeddah-airport-to-makkah-umrah-route";
import { fareOffers } from "@/data/route-vehicle-fares";
import { H2H, H2H_FAQS, H2H_PATH, H2H_REVIEWED } from "@/data/makkah-pages/hotel-to-haram";
import { JedMakkahUmrahRouteView } from "@/components/routes/JedMakkahUmrahRouteView";
import { HotelToHaramView } from "@/components/makkah/HotelToHaramView";
import { STN, STN_FAQS, STN_PATH, STN_REVIEWED } from "@/data/makkah-pages/station-to-haram";
import { StationToHaramView } from "@/components/makkah/StationToHaramView";
import { HIRA, THAWR, MINA, MUZDALIFAH, HERITAGE, SITE_PATHS, SITES_REVIEWED } from "@/data/makkah-pages/makkah-sites";
import { HiraView, ThawrView, MinaView, MuzdalifahView, HeritageView } from "@/components/makkah/MakkahSiteViews";
import { ArafatVisitView } from "@/components/makkah/ArafatVisitView";
import { ARF, ARF_FAQS, ARF_REVIEWED } from "@/data/makkah-to-arafat-page";
import { ZIYARAT_PRICE_TIERS } from "@/data/ziyarat-prices";

/**
 * Dedicated /makkah/* point pages (reports 81+). One registry so app/(main)/[city]/[route]
 * renders each page with consistent JSON-LD (Breadcrumb, WebPage with entities, Service,
 * FAQPage) and its own view.
 */

type Entry = {
  reviewed: string;
  faqs: Faq[];
  serviceName: string;
  serviceType: string;
  description: string;
  image: MPhotoKey;
  /** Overrides `image` when the page's hero photo isn't in the Makkah photo set. */
  photo?: { src: string; alt: string; credit: { author: string; licenceUrl?: string; source: string } };
  /** Starting fares, emitted as Service.offers (Offer nodes with minPrice). */
  offers?: { price: string; priceCurrency: string; description: string }[];
  mentions: Record<string, unknown>[];
  render: (faqs: Faq[], crumbs: Crumb[]) => ReactNode;
};

const HARAM = { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" };
const MAKKAH = { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" };
const JED = { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", icaoCode: "OEJN", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" };

export const MAKKAH_POINT_PAGES: Record<string, Entry> = {
  // Rebuilt 13 Dec 2026: components/routes/JedMakkahUmrahRouteView.tsx (data/jeddah-airport-to-makkah-umrah-route.ts).
  [JAU_PATH]: {
    reviewed: JAU_REVIEWED,
    faqs: JAU_FAQS,
    serviceName: "Jeddah Airport to Makkah Umrah Transfer",
    serviceType: "Umrah Airport Transfer",
    description: JAU.summary,
    image: "gate",
    photo: JAU_PHOTOS.hero,
    offers: fareOffers("jeddah-airport-to-makkah"),
    mentions: [
      JED,
      MAKKAH,
      { "@type": "Place", name: "Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Masjid_al-Haram" },
      { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
      { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" },
      { "@type": "Thing", name: "Ihram", sameAs: "https://en.wikipedia.org/wiki/Ihram" },
      { "@type": "Thing", name: "Miqat", sameAs: "https://en.wikipedia.org/wiki/Miqat" },
      { "@type": "Place", name: "Highway 40 (Saudi Arabia)", sameAs: "https://en.wikipedia.org/wiki/Highway_40_(Saudi_Arabia)" },
      { "@type": "Place", name: "Qur'an Gate", sameAs: "https://en.wikipedia.org/wiki/Qur%27an_Gate" },
    ],
    render: (faqs, crumbs) => <JedMakkahUmrahRouteView faqs={faqs} crumbs={crumbs} />,
  },
  [H2H_PATH]: {
    reviewed: H2H_REVIEWED,
    faqs: H2H_FAQS,
    serviceName: "Makkah Hotel to Haram Transfer",
    serviceType: "Local transfer",
    description: H2H.intro,
    image: "marwa",
    mentions: [HARAM, MAKKAH],
    render: (faqs, crumbs) => <HotelToHaramView faqs={faqs} crumbs={crumbs} />,
  },
  [STN_PATH]: {
    reviewed: STN_REVIEWED,
    faqs: STN_FAQS,
    serviceName: "Makkah Train Station to Haram Hotels Transfer",
    serviceType: "Station transfer",
    description: STN.summary,
    image: "train",
    mentions: [{ "@type": "TrainStation", name: "Makkah Haramain Station (Al-Rusaifah)" }, { "@type": "Thing", name: "Haramain High-Speed Railway", sameAs: "https://en.wikipedia.org/wiki/Haramain_high-speed_railway" }, HARAM, MAKKAH],
    render: (faqs, crumbs) => <StationToHaramView faqs={faqs} crumbs={crumbs} />,
  },
  [SITE_PATHS.hira]: {
    reviewed: SITES_REVIEWED,
    faqs: HIRA.faqs,
    serviceName: "Private Car to Jabal al-Nour and the Cave of Hira",
    serviceType: "Sightseeing transfer",
    description: HIRA.summary,
    image: "nour2024",
    mentions: [{ "@type": "Mountain", name: "Jabal al-Nour", sameAs: "https://en.wikipedia.org/wiki/Jabal_al-Nour" }, { "@type": "Place", name: "Cave of Hira" }, MAKKAH],
    render: (faqs, crumbs) => <HiraView faqs={faqs} crumbs={crumbs} />,
  },
  [SITE_PATHS.thawr]: {
    reviewed: SITES_REVIEWED,
    faqs: THAWR.faqs,
    serviceName: "Private Car to Jabal Thawr",
    serviceType: "Sightseeing transfer",
    description: THAWR.summary,
    image: "thawr",
    mentions: [{ "@type": "Mountain", name: "Jabal Thawr", sameAs: "https://en.wikipedia.org/wiki/Jabal_Thawr" }, MAKKAH],
    render: (faqs, crumbs) => <ThawrView faqs={faqs} crumbs={crumbs} />,
  },
  [SITE_PATHS.mina]: {
    reviewed: SITES_REVIEWED,
    faqs: MINA.faqs,
    serviceName: "Private Car to Mina",
    serviceType: "Sightseeing transfer",
    description: MINA.summary,
    image: "minaTents",
    mentions: [{ "@type": "Place", name: "Mina", sameAs: "https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia" }, { "@type": "Place", name: "Jamaraat Bridge", sameAs: "https://en.wikipedia.org/wiki/Jamaraat_Bridge" }, { "@type": "Mosque", name: "Masjid al-Khayf" }, MAKKAH],
    render: (faqs, crumbs) => <MinaView faqs={faqs} crumbs={crumbs} />,
  },
  [SITE_PATHS.muzdalifah]: {
    reviewed: SITES_REVIEWED,
    faqs: MUZDALIFAH.faqs,
    serviceName: "Private Car to Muzdalifah",
    serviceType: "Sightseeing transfer",
    description: MUZDALIFAH.summary,
    image: "mashar",
    mentions: [{ "@type": "Place", name: "Muzdalifah", sameAs: "https://en.wikipedia.org/wiki/Muzdalifah" }, { "@type": "Mosque", name: "Masjid al-Mash'ar al-Haram" }, MAKKAH],
    render: (faqs, crumbs) => <MuzdalifahView faqs={faqs} crumbs={crumbs} />,
  },
  // Rebuilt 31 Dec 2026: components/makkah/ArafatVisitView.tsx (data/makkah-to-arafat-page.ts). Prices: Ziyarat time blocks.
  [SITE_PATHS.arafat]: {
    reviewed: ARF_REVIEWED,
    faqs: ARF_FAQS,
    serviceName: "Makkah to Arafat by Private Car",
    serviceType: "Ziyarat",
    description: ARF.summary,
    image: "arafat",
    offers: ZIYARAT_PRICE_TIERS.flatMap((t) => [
      { price: String(t.sedan), priceCurrency: "SAR", description: `Sedan, ${t.en.toLowerCase()}` },
      { price: String(t.suv), priceCurrency: "SAR", description: `GMC Yukon, ${t.en.toLowerCase()}` },
    ]),
    mentions: [{ "@type": "Mountain", name: "Jabal al-Rahmah (Mount Arafat)", sameAs: "https://en.wikipedia.org/wiki/Mount_Arafat" }, { "@type": "Mosque", name: "Masjid al-Namirah", sameAs: "https://en.wikipedia.org/wiki/Masjid_al-Namirah" }, MAKKAH],
    render: (faqs, crumbs) => <ArafatVisitView faqs={faqs} crumbs={crumbs} />,
  },
  [SITE_PATHS.heritage]: {
    reviewed: SITES_REVIEWED,
    faqs: HERITAGE.faqs,
    serviceName: "Makkah Historical Sites Tour by Private Car",
    serviceType: "Sightseeing tour",
    description: HERITAGE.summary,
    image: "mualla",
    mentions: [{ "@type": "Cemetery", name: "Jannat al-Mu'alla", sameAs: "https://en.wikipedia.org/wiki/Jannat_al-Mu%27alla" }, { "@type": "Museum", name: "Exhibition of the Two Holy Mosques Architecture" }, { "@type": "Place", name: "Al-Hudaybiyyah" }, MAKKAH],
    render: (faqs, crumbs) => <HeritageView faqs={faqs} crumbs={crumbs} />,
  },
};

export function renderMakkahPoint(path: string, crumbs: Crumb[], meta: { title: string; description: string }): ReactNode | null {
  const e = MAKKAH_POINT_PAGES[path];
  if (!e) return null;
  const pageUrl = absoluteUrl(path);
  const img = e.photo ?? MP[e.image];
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
            name: meta.title,
            description: meta.description,
            inLanguage: "en",
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": `${pageUrl}#service` },
            mentions: e.mentions,
            dateModified: e.reviewed,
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
              name: e.serviceName,
              description: e.description,
              path,
              serviceType: e.serviceType,
              areaServed: "Makkah, Saudi Arabia",
              dateModified: e.reviewed,
            }),
            "@id": `${pageUrl}#service`,
            ...(e.offers?.length
              ? {
                  offers: e.offers.map((o) => ({
                    "@type": "Offer",
                    price: o.price,
                    priceCurrency: o.priceCurrency,
                    // Owner fares are starting prices ("from"), not fixed prices.
                    priceSpecification: { "@type": "PriceSpecification", minPrice: o.price, priceCurrency: o.priceCurrency },
                    description: o.description,
                    url: pageUrl,
                    seller: { "@id": `${siteConfig.url}/#organization` },
                  })),
                }
              : {}),
          },
          faqSchema(e.faqs),
        ]}
      />
      {e.render(e.faqs, crumbs)}
    </>
  );
}
