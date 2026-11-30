import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HotelTransferHubView, type HotelTransferHubFactCard } from "@/components/city-hub/HotelTransferHubView";
import { VehicleOptions } from "@/components/sections/VehicleOptions";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { LatestGuides } from "@/components/sections/LatestGuides";
import { RouteGrid } from "@/components/sections/RouteGrid";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { getCity } from "@/data/cities";
import { getAirport } from "@/data/airports";
import { routes } from "@/data/routes";
import { hotelsForCity } from "@/data/hotels";
import type { Faq } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import {
  breadcrumbSchema,
  serviceSchema,
  taxiServiceSchema,
  faqSchema,
} from "@/lib/schema";
import { citiesWithHotels, airportTransferName } from "@/lib/hotel-transfers";
import { cityAirportFacts } from "@/lib/city-hub-facts";
import { JED_TERMINALS } from "@/data/jeddah-airport-page";
import { MadinahCityHubView, type MedGuide } from "@/components/city-hub/MadinahCityHubView";
import { MED_HUB, MED_HUB_FAQS, MED_HUB_PATH, MED_HUB_REVIEWED, MED_PHOTOS, type MedPhoto } from "@/data/madinah-city-hub";
import { listPublishedBlogs } from "@/lib/blogs";
import { MakkahCityHubView, type MkkReading } from "@/components/city-hub/MakkahCityHubView";
import { MKK_HUB, MKK_HUB_FAQS, MKK_HUB_PATH, MKK_HUB_REVIEWED, MKK_PHOTOS, type MkkPhoto } from "@/data/makkah-city-hub";
import { RiyadhCityHubView } from "@/components/city-hub/RiyadhCityHubView";
import { RYH, RYH_FAQS, RYH_PATH, RYH_PHOTOS, RYH_REVIEWED } from "@/data/riyadh-city-hub";
import { absoluteUrl, siteConfig } from "@/lib/site";

type Params = { city: string };

// dynamicParams intentionally left at its default (true). This page used to
// set it to false, but that was the one route-segment-config difference
// between this page (plus [city]/[route]/page.tsx) and every other dynamic
// route on the site (routes/[slug], blog/[slug], airport-transfer/[airport],
// taxi-service/[city], border-transfers/[border], distance/[slug] — none of
// which set dynamicParams and all of which serve reliably in production).
// With it false, a request for one of the 5 valid cities had no fallback if
// the Cloudflare/OpenNext edge ever failed to resolve the prebuilt static
// asset for that exact path — it would hard-404/503 with no recovery path,
// which matches the intermittent failures observed on these exact URLs
// against this exact config in production. The `if (!city) notFound()` guard
// below already rejects invalid slugs, so dropping this flag only adds an
// on-demand-render fallback for valid cities if a static asset is ever
// momentarily missing at the edge — it does not change behavior for invalid
// slugs, which still 404.
export function generateStaticParams() {
  return citiesWithHotels().map((city) => ({ city }));
}

// Hand-written per-city metadata for the 5 hotel-transfer hub pages. Distinct
// from both /taxi-service/{city} (general city taxi intent) and
// /airport-transfer/{airport} (general airport intent) — these pages are
// specifically about the hotel<->airport leg, so the metadata leads with that.
const HUB_META: Record<string, { title: string; description: string }> = {
  jeddah: {
    title: "Jeddah Hotel Transfers – Private Airport Pickup (JED)",
    description:
      "Book a private transfer between Jeddah's King Abdulaziz Airport and your hotel. Share your flight and hotel to receive a quotation before you travel.",
  },
  riyadh: {
    title: "Riyadh Hotel Transfers – Private Airport Pickup (RUH)",
    description:
      "Book a private transfer between King Khalid International Airport and your Riyadh hotel. Request a quotation for your arrival or departure.",
  },
  makkah: {
    title: "Makkah Hotel Transfers – Private Pickup from Jeddah Airport",
    description:
      "Book a private transfer from Jeddah Airport to your Makkah hotel near the Haram. Quotation before you travel, meet-and-greet, pilgrim-friendly vehicles.",
  },
  madinah: {
    title: "Madinah Hotel Transfers – Private Airport Pickup (MED)",
    description:
      "Book a private transfer between Prince Mohammad bin Abdulaziz Airport and your Madinah hotel near the Prophet's Mosque. Quotation before you travel.",
  },
  dammam: {
    title: "Dammam Hotel Transfers – Private Airport Pickup (DMM)",
    description:
      "Book a private transfer between King Fahd International Airport and your Dammam hotel, with flight tracking and a quotation you confirm before you travel.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  const airport = city.nearestAirportSlug ? getAirport(city.nearestAirportSlug) : undefined;
  const aName = airport ? airportTransferName(airport) : `${city.name} Airport`;
  const path = `/cities/${city.slug}`;
  const arPath = getArPathForEnPathLight(path);
  if (city.slug === "makkah") {
    return buildMetadata({
      title: MKK_HUB.meta.title,
      description: MKK_HUB.meta.description,
      path,
      image: MKK_PHOTOS.aerial.src,
      ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
    });
  }
  if (city.slug === "riyadh") {
    return buildMetadata({
      title: RYH.meta.title,
      description: RYH.meta.description,
      path,
      image: RYH_PHOTOS.skyline.src,
      ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
    });
  }
  if (city.slug === "madinah") {
    return buildMetadata({
      title: MED_HUB.meta.title,
      description: MED_HUB.meta.description,
      path,
      image: MED_PHOTOS.plaza.src,
      ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
    });
  }
  const hub = HUB_META[city.slug];
  return buildMetadata({
    title: hub?.title ?? `${city.name} Airport Transfers | Hotel Taxi from ${aName}`,
    description:
      hub?.description ??
      `Private ${city.name} airport transfers between ${aName} and every major 3, 4 & 5-star hotel. Request a quotation, with flight tracking on arrival transfers.`,
    path,
    ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
  });
}

function fallbackHubFaqs(cityName: string, aName: string): Faq[] {
  return [
    {
      question: `How do I book an airport transfer in ${cityName}?`,
      answer: `Choose your hotel route below, or send your flight number, arrival date, and hotel on WhatsApp or the quote form. We reply with a quotation for your private ${aName} transfer, which you confirm before you travel.`,
    },
    {
      question: `Do you cover every hotel in ${cityName}?`,
      answer: `We operate transfers to all major 3, 4, and 5-star hotels in ${cityName}. If your hotel isn't listed, send us the address and we'll arrange a private transfer to the door.`,
    },
    {
      question: `Is the transfer from ${aName} private?`,
      answer: `Yes. Every ${cityName} airport transfer is a private, direct ride for your booking only — no shared vehicles and no waiting for other passengers.`,
    },
    {
      question: `What if my flight is delayed?`,
      answer: `We track your flight and adjust the pickup time automatically, with free waiting time included, so a delay never costs you the ride.`,
    },
    {
      question: `Can I book a return transfer back to ${aName}?`,
      answer: `Yes. Every hotel has a matching return route back to ${aName}. Open any route page and follow the link to its reverse transfer.`,
    },
  ];
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const airport = city.nearestAirportSlug ? getAirport(city.nearestAirportSlug) : undefined;
  if (!airport) notFound();

  const aName = airportTransferName(airport);
  const hotels = hotelsForCity(city.slug);

  // Madinah has its own city-guide hub (data/madinah-city-hub.ts); the hotel
  // directory from data/hotels.ts is kept inside it. (The previous airport layout,
  // data/madinah-airport-hub.ts + MadinahAirportHubView, is no longer rendered.)
  if (city.slug === "madinah") {
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "City Transfers", path: "/city-transfers" },
      { name: MED_HUB.breadcrumbName, path: MED_HUB_PATH },
    ];
    const published = await listPublishedBlogs();
    const guides: MedGuide[] = MED_HUB.guides.slugs
      .map((sl) => published.find((b) => b.slug === sl))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .map((b) => ({ slug: b.slug, title: b.title, excerpt: b.excerpt }));
    const pageUrl = absoluteUrl(MED_HUB_PATH);
    const img: MedPhoto = MED_PHOTOS.plaza;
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
              name: MED_HUB.meta.title,
              description: MED_HUB.meta.description,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              publisher: { "@id": `${siteConfig.url}/#organization` },
              dateModified: MED_HUB_REVIEWED,
              about: {
                "@type": "City",
                name: "Madinah",
                alternateName: "Medina",
                sameAs: "https://en.wikipedia.org/wiki/Medina",
                containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
              },
              mentions: [
                { "@type": "Mosque", name: "Al-Masjid an-Nabawi", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" },
                { "@type": "Mosque", name: "Quba Mosque", sameAs: "https://en.wikipedia.org/wiki/Quba_Mosque" },
                { "@type": "Mosque", name: "Masjid al-Qiblatain", sameAs: "https://en.wikipedia.org/wiki/Masjid_al-Qiblatayn" },
                { "@type": "Mountain", name: "Mount Uhud", sameAs: "https://en.wikipedia.org/wiki/Mount_Uhud" },
                { "@type": "Place", name: "The Seven Mosques", sameAs: "https://en.wikipedia.org/wiki/The_Seven_Mosques" },
                { "@type": "Place", name: "Dhul Hulaifah (Abyar Ali)" },
                { "@type": "Airport", name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED", icaoCode: "OEMA", sameAs: "https://en.wikipedia.org/wiki/Prince_Mohammad_bin_Abdulaziz_International_Airport" },
              ],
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
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Journeys from Madinah to other Saudi cities",
              itemListElement: MED_HUB.intercity.routes.map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Madinah to ${r.name}`,
                url: absoluteUrl(r.href),
              })),
            },
            faqSchema(MED_HUB_FAQS),
          ]}
        />
        <MadinahCityHubView
          faqs={MED_HUB_FAQS}
          crumbs={crumbs}
          guides={guides}
          hotels={hotels.map((h) => ({
            slug: h.slug,
            name: h.name,
            area: h.area,
            stars: h.stars,
            distanceKm: h.distanceKm,
            durationMin: h.durationMin,
            quoteHref: `/get-quote?pickup=${encodeURIComponent(airport.name)}&dropoff=${encodeURIComponent(h.name)}`,
          }))}
        />
      </>
    );
  }
  // Makkah has its own city hub (data/makkah-city-hub.ts); the hotel directory
  // from data/hotels.ts is kept inside it.
  if (city.slug === "makkah") {
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "City Transfers", path: "/city-transfers" },
      { name: MKK_HUB.breadcrumbName, path: MKK_HUB_PATH },
    ];
    const published = await listPublishedBlogs();
    const reading: MkkReading[] = MKK_HUB.reading.slugs
      .map((sl) => published.find((b) => b.slug === sl))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .map((b) => ({ slug: b.slug, title: b.title, excerpt: b.excerpt }));
    const pageUrl = absoluteUrl(MKK_HUB_PATH);
    const img: MkkPhoto = MKK_PHOTOS.aerial;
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
              name: MKK_HUB.meta.title,
              description: MKK_HUB.meta.description,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              publisher: { "@id": `${siteConfig.url}/#organization` },
              dateModified: MKK_HUB_REVIEWED,
              about: {
                "@type": "City",
                name: "Makkah",
                alternateName: "Mecca",
                sameAs: "https://en.wikipedia.org/wiki/Mecca",
                containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
              },
              mentions: [
                { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" },
                { "@type": "LandmarksOrHistoricalBuildings", name: "Kaaba", sameAs: "https://en.wikipedia.org/wiki/Kaaba" },
                { "@type": "Place", name: "Abraj Al-Bait", sameAs: "https://en.wikipedia.org/wiki/Abraj_Al_Bait" },
                { "@type": "Mountain", name: "Jabal al-Nour", sameAs: "https://en.wikipedia.org/wiki/Jabal_al-Nour" },
                { "@type": "Mountain", name: "Jabal Thawr", sameAs: "https://en.wikipedia.org/wiki/Jabal_Thawr" },
                { "@type": "Place", name: "Mina", sameAs: "https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia" },
                { "@type": "Place", name: "Muzdalifah", sameAs: "https://en.wikipedia.org/wiki/Muzdalifah" },
                { "@type": "Place", name: "Arafat", sameAs: "https://en.wikipedia.org/wiki/Mount_Arafat" },
                { "@type": "Mosque", name: "Masjid Aisha (Tan'im)" },
                { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", icaoCode: "OEJN", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" },
              ],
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
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Journeys from Makkah to other Saudi destinations",
              itemListElement: MKK_HUB.intercity.routes.map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Makkah to ${r.name}`,
                url: absoluteUrl(r.href),
              })),
            },
            faqSchema(MKK_HUB_FAQS),
          ]}
        />
        <MakkahCityHubView
          faqs={MKK_HUB_FAQS}
          crumbs={crumbs}
          reading={reading}
          hotels={hotels.map((h) => ({
            slug: h.slug,
            name: h.name,
            area: h.area,
            stars: h.stars,
            distanceKm: h.distanceKm,
            durationMin: h.durationMin,
            quoteHref: `/get-quote?pickup=${encodeURIComponent(airport.name)}&dropoff=${encodeURIComponent(h.name)}`,
          }))}
        />
      </>
    );
  }
  // Riyadh has its own city-guide hub (data/riyadh-city-hub.ts); the hotel
  // directory from data/hotels.ts is kept inside it.
  if (city.slug === "riyadh") {
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "City Transfers", path: "/city-transfers" },
      { name: RYH.breadcrumbName, path: RYH_PATH },
    ];
    const pageUrl = absoluteUrl(RYH_PATH);
    const img = RYH_PHOTOS.skyline;
    const routeLinks = RYH.intercity.groups.flatMap((g) => g.links);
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
              name: RYH.meta.title,
              description: RYH.meta.description,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              publisher: { "@id": `${siteConfig.url}/#organization` },
              dateModified: RYH_REVIEWED,
              about: {
                "@type": "City",
                name: "Riyadh",
                sameAs: "https://en.wikipedia.org/wiki/Riyadh",
                containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
              },
              mentions: [
                { "@type": "LandmarksOrHistoricalBuildings", name: "At-Turaif District, Diriyah", sameAs: "https://en.wikipedia.org/wiki/At-Turaif_District" },
                { "@type": "LandmarksOrHistoricalBuildings", name: "Masmak Fort", sameAs: "https://en.wikipedia.org/wiki/Masmak_fort" },
                { "@type": "Museum", name: "National Museum of Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/National_Museum_of_Saudi_Arabia" },
                { "@type": "Place", name: "Kingdom Centre", sameAs: "https://en.wikipedia.org/wiki/Kingdom_Centre" },
                { "@type": "Place", name: "King Abdullah Financial District", sameAs: "https://en.wikipedia.org/wiki/King_Abdullah_Financial_District" },
                { "@type": "Place", name: "Diplomatic Quarter", sameAs: "https://en.wikipedia.org/wiki/Diplomatic_Quarter_(Riyadh)" },
                { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", icaoCode: "OERK", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
              ],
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
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Intercity journeys from Riyadh",
              itemListElement: routeLinks.map((l, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Riyadh to ${l.label}`,
                url: absoluteUrl(l.href),
              })),
            },
            faqSchema(RYH_FAQS),
          ]}
        />
        <RiyadhCityHubView
          faqs={RYH_FAQS}
          crumbs={crumbs}
          hotels={hotels.map((h) => ({
            slug: h.slug,
            name: h.name,
            area: h.area,
            stars: h.stars,
            distanceKm: h.distanceKm,
            durationMin: h.durationMin,
            quoteHref: `/get-quote?pickup=${encodeURIComponent(airport.name)}&dropoff=${encodeURIComponent(h.name)}`,
          }))}
        />
      </>
    );
  }
  const facts = cityAirportFacts[city.slug];

  // Real distance/duration range, computed from data/hotels.ts (never invented).
  // Only verified figures (null = not yet verified, not shown).
  const distances = hotels.map((h) => h.distanceKm).filter((v): v is number => v != null);
  const durations = hotels.map((h) => h.durationMin).filter((v): v is number => v != null);
  const unverifiedCount = hotels.filter((h) => h.distanceKm == null || h.durationMin == null).length;
  const distanceRange =
    distances.length > 0 ? { min: Math.min(...distances), max: Math.max(...distances) } : null;
  const durationRange =
    durations.length > 0 ? { min: Math.min(...durations), max: Math.max(...durations) } : null;

  const path = `/cities/${city.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Airport Transfers", path: "/airport-transfers" },
    { name: `${city.name} Hotel Transfers`, path },
  ];

  // Popular tourist / intercity routes touching this city.
  const cityRoutes = routes
    .filter((r) => r.relatedCitySlugs.includes(city.slug))
    .map((r) => r.slug);

  const faqs = (city.hubFaqs ?? fallbackHubFaqs(city.name, aName)).slice(0, 12);

  const hotelCount = hotels.length;

  const factCards: HotelTransferHubFactCard[] = [
    ...(distanceRange && durationRange
      ? [
          {
            heading: `Distance from ${airport.name}`,
            icon: "distance" as const,
            text: `${unverifiedCount > 0 ? `The ${hotelCount - unverifiedCount} hotels we have measured sit` : `Our ${hotelCount} ${city.name} hotels sit`} between ${distanceRange.min}${
              distanceRange.min === distanceRange.max ? "" : `–${distanceRange.max}`
            } km from ${airport.name} (${airport.code}) — roughly ${durationRange.min}${
              durationRange.min === durationRange.max ? "" : `–${durationRange.max}`
            } minutes by car, depending on traffic.${unverifiedCount > 0 ? ` For the other ${unverifiedCount}, the distance is confirmed in your quotation.` : ""}`,
          },
        ]
      : []),
    {
      heading: `Terminals at ${airport.name}`,
      icon: "terminals" as const,
      lines: airport.slug === "jeddah-airport" ? JED_TERMINALS : airport.terminals,
    },
    ...(facts?.dropoffConstraint ? [{ heading: "Drop-off", text: facts.dropoffConstraint }] : []),
    ...(facts?.miqat ? [{ heading: "Miqat", text: facts.miqat }] : []),
    ...(facts?.seasonal ? [{ heading: "Seasonal timing", text: facts.seasonal, wide: true }] : []),
  ];

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          taxiServiceSchema(),
          serviceSchema({
            name: `${city.name} Airport Hotel Transfers`,
            description: `Private airport transfers between ${airport.name} (${airport.code}) and hotels across ${city.name}.`,
            path,
            serviceType: "Airport Transfer",
            areaServed: `${city.name}, Saudi Arabia`,
            dateModified: city.lastUpdated,
          }),
          faqSchema(faqs),
        ]}
      />

      <HotelTransferHubView
        eyebrow="Airport ⇄ Hotel Directory"
        h1={`${city.name} Airport Transfers`}
        dek={`Private transfers between ${airport.name} (${airport.code}) and ${hotelCount} of the most-requested hotels in ${city.name}, in both directions. Every ride is private and door-to-door, with a professional driver and a quotation you confirm before you travel.`}
        crumbs={crumbs}
        stats={[
          { label: "Hotels covered", value: `${hotelCount}`, emphasis: true },
          ...(distanceRange
            ? [{ label: unverifiedCount > 0 ? "Distance (measured)" : "Distance", value: `${distanceRange.min}${distanceRange.min === distanceRange.max ? "" : `–${distanceRange.max}`} km` }]
            : []),
          ...(durationRange
            ? [{ label: unverifiedCount > 0 ? "Drive time (measured)" : "Drive time", value: `${durationRange.min}${durationRange.min === durationRange.max ? "" : `–${durationRange.max}`} min` }]
            : []),
        ]}
        linkCards={[
          { label: `${city.name} airport transfer overview`, href: `/airport-transfer/${airport.slug}`, icon: "airport" },
          { label: `${city.name} city taxi service`, href: `/taxi-service/${city.slug}`, icon: "city" },
        ]}
        factsHeading={`${city.name} airport transfer essentials`}
        factCards={factCards}
        hotelsHeading={`Every ${city.name} hotel we transfer to`}
        hotelsIntro={`${hotelCount} hotels, both directions, each quoted before you travel.`}
        hotels={hotels.map((h) => ({
          slug: h.slug,
          name: h.name,
          area: h.area,
          stars: h.stars,
          distanceKm: h.distanceKm,
          durationMin: h.durationMin,
          quoteHref: `/get-quote?pickup=${encodeURIComponent(airport.name)}&dropoff=${encodeURIComponent(h.name)}`,
        }))}
        tableLabels={{
          hotel: "Hotel",
          district: "District",
          stars: "Stars",
          distance: "Distance",
          duration: "Duration",
          quote: "Quote",
          quoteLabel: "Get a quote",
        }}
      />

      <VehicleOptions background="muted" />
      <HowItWorks background="white" />

      {/* Popular tourist / intercity destinations from this city */}
      {cityRoutes.length > 0 && (
        <RouteGrid
          background="muted"
          heading={`Popular Destinations from ${city.name}`}
          subheading="Private intercity and tourist transfers beyond the airport run."
          only={cityRoutes}
        />
      )}

      <FAQSection faqs={faqs} background="white" />
      <LatestGuides background="muted" pageKey={city.slug} />
      <CTASection
        title={`Book Your ${city.name} Airport Transfer`}
        whatsappMessage={`Hello! I'd like to book an airport transfer in ${city.name}.`}
      />
    </>
  );
}
