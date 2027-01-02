import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AirportTransferHub, type AirportTransferHubContent, type AirportTransferStep } from "@/components/airport-transfer/AirportTransferHub";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { FlightCancelledBox } from "@/components/airport-transfer/FlightCancelledBox";
import { airports, getAirport, type Airport } from "@/data/airports";
import { getRoute, type Route } from "@/data/routes";
import type { HomeSectionCard } from "@/components/home/HomeSectionCards";
import { vehicles } from "@/data/vehicles";
import { buildMetadata } from "@/lib/seo";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { breadcrumbSchema, serviceSchema, taxiServiceSchema, faqSchema, howToSchema } from "@/lib/schema";
import { RiyadhAirportView } from "@/components/airport-transfer/RiyadhAirportView";
import { RUH_PAGE, RUH_PAGE_FAQS, RUH_PAGE_REVIEWED } from "@/data/riyadh-airport-page";
import { DammamAirportView } from "@/components/airport-transfer/DammamAirportView";
import { DMM_PAGE, DMM_PAGE_FAQS, DMM_PAGE_REVIEWED } from "@/data/dammam-airport-page";
import { JED, JED_FAQS, JED_PHOTOS, JED_REVIEWED } from "@/data/jeddah-airport-page";
import { JeddahAirportView } from "@/components/airport-transfer/JeddahAirportView";
import { TIF, TIF_FAQS, TIF_PHOTOS, TIF_REVIEWED } from "@/data/taif-airport-page";
import { TaifAirportView } from "@/components/airport-transfer/TaifAirportView";
import { MED, MED_FAQS, MED_AIRPORT_PHOTOS, MED_REVIEWED } from "@/data/madinah-airport-page";
import { MadinahAirportView } from "@/components/airport-transfer/MadinahAirportView";
import { TabukAirportView } from "@/components/airport-transfer/TabukAirportView";
import { TUU_PAGE, TUU_PAGE_FAQS, TUU_PHOTOS, TUU_REVIEWED } from "@/data/tabuk-airport-page";
import { absoluteUrl, siteConfig } from "@/lib/site";

// 2026 restructuring — new page-specific AirportTransferHub component (see
// components/airport-transfer/AirportTransferHub.tsx), distinct from the
// shared AirportHubView (kept untouched; still used by the Arabic border/
// airport pages). Universal sections shared across all 13 airports (meet &
// greet flow, vehicle options, booking steps, family/group note) are built
// once below and interpolated with each airport's name/code, mirroring the
// site's existing pattern of building `pickupSteps` once per page render.
// Airport-specific content (core-service paragraph, popular routes from the
// real route inventory, arrival context, and the "major destinations"
// customization section) comes from data/airports.ts + data/airport-guides.ts.
type Params = { airport: string };

export function generateStaticParams() {
  return airports.map((a) => ({ airport: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { airport: slug } = await params;
  const airport = getAirport(slug);
  if (!airport) return {};
  const path = `/airport-transfer/${airport.slug}`;
  const arPath = getArPathForEnPathLight(path);
  return buildMetadata({
    title: airport.metaTitle ?? `Private ${airport.city} Airport Transfer (${airport.code}) | Saudi Private Transfers`,
    description:
      airport.metaDescription ??
      `Private ${airport.city} airport transfer from ${airport.name} (${airport.code}). Meet-and-greet pickup, quoted before you travel.`,
    path,
    ...(airport.slug === "tabuk-airport" ? { image: TUU_PHOTOS.castle.src } : {}),
    ...(airport.slug === "jeddah-airport" ? { image: JED_PHOTOS.aerial.src } : {}),
    ...(airport.slug === "taif-airport" ? { image: TIF_PHOTOS.city.src } : {}),
    ...(airport.slug === "madinah-airport" ? { image: MED_AIRPORT_PHOTOS.terminal.src } : {}),
    ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
  });
}

/** Normalizes a route's endpoint against the airport's own city so a
 * route stored in either direction (e.g. "tabuk-to-neom" for the NEOM
 * airport page) still resolves to the *other* city as the destination. */
function routeDestinationName(r: Route, airport: Airport): string {
  const norm = (s: string) => s.toLowerCase().replace(/\s*(international\s+)?airport\b/g, "").trim();
  const city = norm(airport.city);
  if (norm(r.from).includes(city)) return r.to;
  if (norm(r.to).includes(city)) return r.from;
  return r.to;
}

function buildPopularCards(airport: Airport): HomeSectionCard[] {
  const seen = new Set<string>();
  const cards: HomeSectionCard[] = [];
  const o = airport.hubOverrides;
  for (const slug of airport.popularRoutes ?? []) {
    const r = getRoute(slug);
    if (!r) continue;
    const destination = routeDestinationName(r, airport);
    const key = destination.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push({
      title: `${o?.popularTitlePrefix ?? `${airport.city} Airport to`} ${destination}`,
      body:
        o?.popularCardBody ??
        `${r.distance} · about ${r.duration}. A private, direct transfer, quoted before you travel.`,
      href: `/routes/${slug}`,
      linkLabel: `${destination} transfer details`,
    });
    if (cards.length >= 5) break;
  }
  return cards;
}

function meetGreetSteps(airport: Airport): AirportTransferStep[] {
  return [
    {
      title: "Before Your Flight",
      detail:
        "Share your flight number, arrival date, and destination when you book. If your flight changes, message us on WhatsApp and we'll rearrange the pickup with you.",
    },
    {
      title: "After Landing",
      detail: `Clear immigration and collect your luggage as normal at ${airport.name}. There's no separate desk or rental counter to find — just head to the meeting point we confirmed with you before you travel.`,
    },
    {
      title: "Meeting Your Driver",
      detail: `We send you the driver's name, phone number and car before the trip, so you can reach them as soon as you land at ${airport.code}. You get 60 minutes of free waiting time at the airport.`,
    },
  ];
}

function vehicleCards(): HomeSectionCard[] {
  const byId = (id: string) => vehicles.find((v) => v.id === id);
  const economy = byId("economy");
  const comfort = byId("comfort");
  const business = byId("business");
  const suv = byId("suv");
  const van = byId("van");
  const minibus = byId("minibus");
  return [
    {
      title: "Standard Sedan",
      body: `${economy?.name} and ${comfort?.name} sedans (${economy?.examples}) for ${economy?.passengers} with ${economy?.luggage} — a practical, comfortable choice for solo travellers, couples, and business trips.`,
    },
    {
      title: "Premium Vehicle",
      body: `A ${business?.name}-class sedan (${business?.examples}) for executive arrivals and corporate travel, seating ${business?.passengers} with ${business?.luggage} in a premium, air-conditioned cabin.`,
    },
    {
      title: "Family or Group Vehicle",
      body: `An ${suv?.name} (${suv?.examples}) for ${suv?.passengers} and ${suv?.luggage}, with room for a family or small group travelling together, plus space for extra luggage.`,
    },
    {
      title: "Minivan",
      body: `A ${van?.name} (${van?.examples}) for ${van?.passengers} with ${van?.luggage}, or a ${minibus?.name} for larger pilgrim, family, and corporate groups travelling as one party.`,
    },
  ];
}

function bookingSteps(airport: Airport): AirportTransferStep[] {
  return [
    { title: "1. Send Your Journey Details", detail: "Your flight number, arrival date, and destination — hotel, city, or onward route — sent by WhatsApp or our quote form." },
    { title: "2. Receive Your Quote", detail: "A quotation and a vehicle recommendation, which you review and confirm before you travel." },
    { title: "3. Confirm Your Transfer", detail: "Approve the quote and you get confirmation straight away, with the driver's details sent before your trip." },
    { title: "4. Meet Your Driver", detail: `Meet your driver at the meeting point confirmed with you at ${airport.name}. You get 60 minutes of free waiting time at the airport.` },
  ];
}

function familyParagraph(airport: Airport): string {
  return `Travelling with children, an elderly relative, or a larger group? Tell us your passenger and luggage numbers when you book so an SUV, van, or minibus is ready rather than assumed on the day. Child seats can be requested for your ${airport.city} Airport transfer. Tell us how many you need and the children's ages so availability can be confirmed.`;
}

export default async function AirportPage({ params }: { params: Promise<Params> }) {
  const { airport: slug } = await params;
  const airport = getAirport(slug);
  if (!airport) notFound();

  const faqs = (airport.faqs ?? []).slice(0, 8);
  const path = `/airport-transfer/${airport.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Airport Transfers", path: "/airport-transfers" },
    { name: `${airport.city} Airport`, path },
  ];

  // King Khalid International Airport has its own layout (data/riyadh-airport-page.ts);
  // the other airports keep the shared AirportTransferHub below.
  if (airport.slug === "riyadh-airport") {
    const pageUrl = absoluteUrl(path);
    const routeLabels = Object.fromEntries(
      [...RUH_PAGE.routes.cards.map((r) => r.slug), RUH_PAGE.routes.dropoff.slug].map((slug) => [slug, !!getRoute(slug)])
    );
    const airportNode = {
      "@type": "Airport",
      "@id": `${pageUrl}#airport`,
      name: airport.name,
      iataCode: airport.code,
      address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
    };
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              dateModified: RUH_PAGE_REVIEWED,
            },
            {
              ...serviceSchema({
                name: "Riyadh Airport Transfers (RUH)",
                description: RUH_PAGE.hero.intro.join(" "),
                path,
                serviceType: "Airport Transfer",
                areaServed: "Riyadh, Saudi Arabia",
                dateModified: RUH_PAGE_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: airportNode,
            },
            faqSchema(RUH_PAGE_FAQS),
          ]}
        />
        <RiyadhAirportView faqs={RUH_PAGE_FAQS} crumbs={crumbs} routeLabels={routeLabels} />
      </>
    );
  }

  // Prince Mohammad bin Abdulaziz International Airport has its own "distance ladder" layout (data/madinah-airport-page.ts, report 98).
  if (airport.slug === "madinah-airport") {
    const pageUrl = absoluteUrl(path);
    const img = MED_AIRPORT_PHOTOS.terminal;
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              mentions: [
                { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" },
                { "@type": "PlaceOfWorship", name: "Al-Masjid an-Nabawi (the Prophet's Mosque)", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" },
                { "@type": "PlaceOfWorship", name: "Quba Mosque", sameAs: "https://en.wikipedia.org/wiki/Quba_Mosque" },
                { "@type": "Place", name: "Dhul Hulaifah (Abyar Ali) miqat" },
                { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
                { "@type": "City", name: "AlUla", sameAs: "https://en.wikipedia.org/wiki/AlUla" },
                { "@type": "City", name: "Yanbu", sameAs: "https://en.wikipedia.org/wiki/Yanbu" },
              ],
              dateModified: MED_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(img.src),
                caption: img.alt,
                creditText: img.credit.author,
                license: img.credit.licenceUrl,
                acquireLicensePage: img.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Madinah Airport Transfers (MED)",
                description: MED.intro,
                path,
                serviceType: "Airport Transfer",
                areaServed: "Madinah, Makkah, Jeddah, Yanbu and AlUla",
                dateModified: MED_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: {
                "@type": "Airport",
                "@id": `${pageUrl}#airport`,
                name: "Prince Mohammad bin Abdulaziz International Airport",
                alternateName: "Madinah Airport",
                iataCode: "MED",
                icaoCode: "OEMA",
                sameAs: "https://en.wikipedia.org/wiki/Prince_Mohammad_bin_Abdulaziz_International_Airport",
                geo: { "@type": "GeoCoordinates", latitude: 24.5534, longitude: 39.705 },
                address: { "@type": "PostalAddress", addressLocality: "Madinah", addressRegion: "Madinah Province", addressCountry: "SA" },
              },
            },
            faqSchema(MED_FAQS),
          ]}
        />
        <MadinahAirportView faqs={MED_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // Taif International Airport has its own "highland gateway" layout (data/taif-airport-page.ts, report 86).
  if (airport.slug === "taif-airport") {
    const pageUrl = absoluteUrl(path);
    const img = TIF_PHOTOS.city;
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              mentions: [
                { "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" },
                { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
                { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
                { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
                { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" },
                { "@type": "Place", name: "Qarn al-Manazil (As-Sail al-Kabir)" },
              ],
              dateModified: TIF_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(img.src),
                caption: img.alt,
                creditText: img.credit.author,
                license: img.credit.licenceUrl,
                acquireLicensePage: img.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Taif Airport Transfers (TIF)",
                description: TIF.intro,
                path,
                serviceType: "Airport Transfer",
                areaServed: "Taif, Makkah, Jeddah and western Saudi Arabia",
                dateModified: TIF_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: {
                "@type": "Airport",
                "@id": `${pageUrl}#airport`,
                name: "Taif International Airport",
                alternateName: "Taif Regional Airport",
                iataCode: "TIF",
                icaoCode: "OETF",
                sameAs: "https://en.wikipedia.org/wiki/Taif_International_Airport",
                address: { "@type": "PostalAddress", addressLocality: "Taif", addressRegion: "Makkah Province", addressCountry: "SA" },
              },
            },
            faqSchema(TIF_FAQS),
          ]}
        />
        <TaifAirportView faqs={TIF_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // King Abdulaziz International Airport has its own "gateway" layout (data/jeddah-airport-page.ts, report 83).
  if (airport.slug === "jeddah-airport") {
    const pageUrl = absoluteUrl(path);
    const img = JED_PHOTOS.aerial;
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              mentions: [
                { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" },
                { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" },
                { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" },
                { "@type": "City", name: "Taif", sameAs: "https://en.wikipedia.org/wiki/Taif" },
                { "@type": "City", name: "Yanbu", sameAs: "https://en.wikipedia.org/wiki/Yanbu" },
                { "@type": "Thing", name: "Umrah", sameAs: "https://en.wikipedia.org/wiki/Umrah" },
                { "@type": "Thing", name: "Hajj", sameAs: "https://en.wikipedia.org/wiki/Hajj" },
              ],
              dateModified: JED_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(img.src),
                caption: img.alt,
                creditText: img.credit.author,
                license: img.credit.licenceUrl,
                acquireLicensePage: img.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Jeddah Airport Transfers (JED)",
                description: JED.intro,
                path,
                serviceType: "Airport Transfer",
                areaServed: "Jeddah, Makkah, Madinah and western Saudi Arabia",
                dateModified: JED_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: {
                "@type": "Airport",
                "@id": `${pageUrl}#airport`,
                name: airport.name,
                iataCode: airport.code,
                icaoCode: "OEJN",
                sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport",
                address: { "@type": "PostalAddress", addressLocality: "Jeddah", addressRegion: "Makkah Province", addressCountry: "SA" },
              },
            },
            faqSchema(JED_FAQS),
          ]}
        />
        <JeddahAirportView faqs={JED_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // King Fahd International Airport has its own arrivals-guide layout
  // (data/dammam-airport-page.ts); owner-confirmed DMM rules apply there.
  if (airport.slug === "dammam-airport") {
    const pageUrl = absoluteUrl(path);
    const routeSlugs = [
      ...DMM_PAGE.destinations.map((d) => d.link.href),
      ...DMM_PAGE.routes.featured.map((r) => r.href),
      ...DMM_PAGE.routes.more.map((r) => r.href),
    ]
      .filter((h) => h.startsWith("/routes/"))
      .map((h) => h.replace("/routes/", ""));
    const liveRoutes = Object.fromEntries(routeSlugs.map((slug) => [slug, !!getRoute(slug)]));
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              dateModified: DMM_PAGE_REVIEWED,
            },
            {
              ...serviceSchema({
                name: "Dammam Airport Transfers (DMM)",
                description: DMM_PAGE.hero.intro,
                path,
                serviceType: "Airport Transfer",
                areaServed: "Eastern Province, Saudi Arabia",
                dateModified: DMM_PAGE_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: {
                "@type": "Airport",
                "@id": `${pageUrl}#airport`,
                name: airport.name,
                iataCode: airport.code,
                address: { "@type": "PostalAddress", addressLocality: "Dammam", addressRegion: "Eastern Province", addressCountry: "SA" },
              },
            },
            faqSchema(DMM_PAGE_FAQS),
          ]}
        />
        <DammamAirportView faqs={DMM_PAGE_FAQS} crumbs={crumbs} liveRoutes={liveRoutes} />
      </>
    );
  }

  // Tabuk Regional Airport has its own "north-west gateway" layout
  // (data/tabuk-airport-page.ts).
  if (airport.slug === "tabuk-airport") {
    const pageUrl = absoluteUrl(path);
    const img = TUU_PHOTOS.castle;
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
              name: airport.metaTitle,
              description: airport.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: [{ "@id": `${pageUrl}#service` }, { "@id": `${pageUrl}#airport` }],
              dateModified: TUU_REVIEWED,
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
                name: "Tabuk Airport Transfers (TUU)",
                description: TUU_PAGE.hero.intro,
                path,
                serviceType: "Airport Transfer",
                areaServed: "Tabuk Province, Saudi Arabia",
                dateModified: TUU_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
              availableAtOrFrom: {
                "@type": "Airport",
                "@id": `${pageUrl}#airport`,
                name: airport.name,
                alternateName: "Prince Sultan bin Abdulaziz Airport",
                iataCode: airport.code,
                icaoCode: "OETB",
                address: { "@type": "PostalAddress", addressLocality: "Tabuk", addressRegion: "Tabuk Province", addressCountry: "SA" },
              },
            },
            faqSchema(TUU_PAGE_FAQS),
          ]}
        />
        <TabukAirportView faqs={TUU_PAGE_FAQS} crumbs={crumbs} />
      </>
    );
  }

  const h1 = `Private ${airport.city} Airport Transfers (${airport.code})`;
  const o = airport.hubOverrides;
  const popularCards = buildPopularCards(airport);
  const meetGreet = o?.meetGreetSteps ?? meetGreetSteps(airport);
  const booking = o?.bookingSteps ?? bookingSteps(airport);

  const content: AirportTransferHubContent = {
    eyebrow: "Airport Transfer",
    h1,
    dek: airport.intro,
    heroImage: airport.heroImage ?? "/images/heroes/airport.webp",
    heroAlt: airport.heroAlt ?? `${airport.name} arrivals`,
    facts: [
      { label: "IATA Code", value: airport.code },
      { label: "City", value: airport.city },
      { label: "Region", value: airport.region },
    ],
    notice: o?.notice,
    primaryCtaLabel: o?.primaryCtaLabel ?? `Get a ${airport.city} Airport Quote`,
    primaryCtaHref: o?.primaryCtaHref ?? `/get-quote?pickup=${encodeURIComponent(`${airport.name} (${airport.code})`)}`,
    secondaryCtaLabel: airport.citySlug ? `${airport.city} Taxi Service` : undefined,
    secondaryCtaHref: airport.citySlug ? `/taxi-service/${airport.citySlug}` : undefined,

    coreServiceHeading: `Private Transfers from ${airport.city} Airport`,
    coreServiceParagraph:
      airport.coreServiceParagraph ??
      `We provide private, pre-booked transportation from ${airport.name} to your hotel or destination. We confirm the meeting point with you, send your driver's details before the trip, and drive you directly to your destination, as set out in the quotation you confirm before you travel.`,

    popularHeading: o?.popularHeading ?? `Popular Transfers from ${airport.city} Airport`,
    popularIntro:
      o?.popularIntro ??
      (popularCards.length > 0
        ? `Private transfers directly from ${airport.name} to these destinations, quoted and booked before you land.`
        : `Explore ${airport.city}'s local taxi service for transportation around the city and to nearby destinations, booked before you land.`),
    popularCards,

    arrivingHeading: o?.arrivingHeading ?? `Arriving at ${airport.name}`,
    arrivingParagraphs: airport.arrivingParagraphs ?? [
      `After landing at ${airport.name}, clear immigration and collect your luggage, then head to the meeting point we confirmed with you. Your driver's name, phone number and car reach you before the trip.`,
    ],

    meetGreetHeading: o?.meetGreetHeading ?? "Airport Pickup and Driver Meet & Greet",
    meetGreetIntro:
      o?.meetGreetIntro ?? `Here's exactly what happens between booking and getting in the car at ${airport.code}, so there are no surprises on arrival.`,
    meetGreetSteps: meetGreet,

    destinationsHeading: `Transfers from ${airport.city} Airport to Major Destinations`,
    destinationsIntro: airport.destinationClusters?.length
      ? `The most common journeys travellers arrange from ${airport.name}, each priced and confirmed before you travel.`
      : undefined,
    destinationClusters: airport.destinationClusters ?? [],

    familyHeading: "Private Airport Transfers for Families and Groups",
    familyParagraph: o?.familyParagraph ?? familyParagraph(airport),

    vehiclesHeading: `Choosing the Right Vehicle for Your ${airport.city} Transfer`,
    vehiclesIntro:
      "Vehicle choice comes down to passengers and luggage more than personal preference — tell us your numbers honestly when you book so the right vehicle is waiting.",
    vehicleCards: vehicleCards(),

    bookingHeading: `How to Book a ${airport.city} Airport Transfer`,
    bookingIntro: o?.bookingIntro ?? "A simple four-step process from first message to confirmed pickup, usually completed in a few minutes.",
    bookingSteps: booking,

    faqHeading: `${airport.city} Airport Transfer Questions`,
    faqs,

    finalCtaHeading: o?.finalCtaHeading ?? `Book Your Private ${airport.city} Airport Transfer`,
    finalCtaText:
      o?.finalCtaText ?? `Add your flight number and destination — we reply with a quotation and confirm your pickup at ${airport.code}.`,
  };

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          taxiServiceSchema(),
          serviceSchema({
            name: `${airport.city} Airport Transfer`,
            description: airport.intro,
            path,
            serviceType: "Airport Transfer",
            areaServed: `${airport.city}, Saudi Arabia`,
            dateModified: airport.lastUpdated,
          }),
          howToSchema({
            name: `How pickup works at ${airport.name}`,
            description: `Step-by-step process for a private airport transfer from ${airport.name} (${airport.code}).`,
            steps: meetGreet.map((s) => ({ name: s.title, text: s.detail })),
          }),
          faqSchema(faqs),
        ]}
      />
      <AirportTransferHub content={content} crumbs={crumbs} flightBox={<FlightCancelledBox airport={airport.slug} />} />
    </>
  );
}
