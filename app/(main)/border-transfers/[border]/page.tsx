import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BorderHubView, type BorderHubLinkItem, type BorderHubRouteCard } from "@/components/border-hub/BorderHubView";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { borders, getBorder } from "@/data/borders";
import { getRoute } from "@/data/routes";
import { getCity } from "@/data/cities";
import { borderHero } from "@/lib/hero";
import type { Faq } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
// Lightweight path-only lookup, not the full ~26,700-line content dataset
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { UaeBorderView } from "@/components/border-hub/UaeBorderView";
import { UAE, UAE_FAQS, UAE_PHOTO, UAE_REVIEWED } from "@/data/uae-border-page";
import { QatarBorderView } from "@/components/border-hub/QatarBorderView";
import { QATAR, QATAR_FAQS, QATAR_PHOTOS, QATAR_REVIEWED } from "@/data/qatar-border-page";
import { JordanBorderView } from "@/components/border-hub/JordanBorderView";
import { JORDAN, JORDAN_FAQS, JORDAN_PHOTOS, JORDAN_REVIEWED } from "@/data/jordan-border-page";
import { BahrainCausewayView } from "@/components/border-hub/BahrainCausewayView";
import { KFC, KFC_FAQS, KFC_PHOTOS, KFC_REVIEWED } from "@/data/bahrain-causeway-page";

// Border Hub redesign — "crossing logistics" editorial identity (see
// components/border-hub/BorderHubView.tsx), the most specialized of the
// three hub types: a journey visual (origin -> road -> crossing -> onward
// destination) plus an explicit "what we handle vs what border authorities
// control" split, so it never reads as a city page with a border name
// swapped in. Same URL (/border-transfers/{border}), same canonical/
// hreflang. Content is drawn from the existing, already-unique per-crossing
// data in data/borders.ts (+ data/border-guides.ts) and data/routes.ts.
// No Arabic border pages exist in the current architecture, so none are
// created here.
type Params = { border: string };

export function generateStaticParams() {
  return borders.map((b) => ({ border: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { border: slug } = await params;
  const border = getBorder(slug);
  if (!border) return {};
  const path = `/border-transfers/${border.slug}`;
  const arPath = getArPathForEnPathLight(path);
  return buildMetadata({
    title: border.metaTitle ?? `${border.country} Border Taxi | Saudi Cross-Border Transfer`,
    description:
      border.metaDescription ??
      `Private taxi transfer from Saudi Arabia to the ${border.country} border via ${border.crossing}. Door-to-door cross-border rides with WhatsApp booking.`,
    path,
    ...(border.slug === "bahrain-causeway" ? { image: KFC_PHOTOS.satellite.src } : {}),
    ...(arPath ? { alternateLanguages: { en: path, ar: arPath } } : {}),
  });
}

function borderFaqs(b: { country: string; crossing: string }): Faq[] {
  return [
    {
      question: `Can I book a border transfer from Saudi Arabia to ${b.country}?`,
      answer: `Yes. We provide private cross-border transfers from Saudi Arabia to ${b.country} via the ${b.crossing}, with door-to-door pickup and drop-off.`,
    },
    {
      question: `What documents do I need to cross to ${b.country}?`,
      answer: `You will need a valid passport and the appropriate visa for ${b.country}. We advise on the specific requirements when you book, and you should always verify current entry rules with official sources before you travel.`,
    },
    {
      question: `How long does the border crossing take?`,
      answer: `Crossing times vary with traffic and immigration queues and are controlled by the border authorities, not by us. We build in extra time at the ${b.crossing} so your transfer stays comfortable and unhurried.`,
    },
    {
      question: `Is the transfer to the ${b.country} border private?`,
      answer: `Yes, the transfer is fully private for your booking, with a quotation you confirm before you travel.`,
    },
  ];
}

export default async function BorderPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { border: slug } = await params;
  const border = getBorder(slug);
  if (!border) notFound();

  const faqs = (border.faqs ?? borderFaqs(border)).slice(0, 15);
  const path = `/border-transfers/${border.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Border Transfers", path: "/border-transfers" },
    { name: border.country, path },
  ];

  // The King Fahd Causeway has its own "from above" layout (data/bahrain-causeway-page.ts, report 99).
  if (border.slug === "bahrain-causeway") {
    const pageUrl = absoluteUrl(path);
    const hero = KFC_PHOTOS.satellite;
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
              name: border.metaTitle,
              description: border.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${pageUrl}#service` },
              mentions: [
                { "@type": "Place", name: "King Fahd Causeway", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_Causeway" },
                { "@type": "Place", name: "Passport Island (Middle Island)" },
                { "@type": "Country", name: "Bahrain", sameAs: "https://en.wikipedia.org/wiki/Bahrain" },
                { "@type": "City", name: "Manama", sameAs: "https://en.wikipedia.org/wiki/Manama" },
                { "@type": "City", name: "Al Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
                { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
                { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
                { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: "https://en.wikipedia.org/wiki/Bahrain_International_Airport" },
              ],
              dateModified: KFC_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(hero.src),
                caption: hero.alt,
                creditText: hero.credit.author,
                license: "https://creativecommons.org/publicdomain/mark/1.0/",
                acquireLicensePage: hero.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "King Fahd Causeway Transfer (Saudi Arabia and Bahrain)",
                description: KFC.intro,
                path,
                serviceType: "Cross-border Transfer",
                areaServed: "Saudi Arabia and Bahrain",
                dateModified: KFC_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
            },
            faqSchema(KFC_FAQS),
          ]}
        />
        <BahrainCausewayView faqs={KFC_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // The Jordan border has its own "two crossings" layout (data/jordan-border-page.ts, report 89).
  if (border.slug === "jordan-border") {
    const pageUrl = absoluteUrl(path);
    const hero = JORDAN_PHOTOS.hero;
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
              name: border.metaTitle,
              description: border.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${pageUrl}#service` },
              mentions: [
                { "@type": "Place", name: "Al Haditha border crossing", geo: { "@type": "GeoCoordinates", latitude: 31.5145, longitude: 37.1192 } },
                { "@type": "Place", name: "Al Durra border crossing", geo: { "@type": "GeoCoordinates", latitude: 29.3476, longitude: 34.9569 } },
                { "@type": "Country", name: "Jordan", sameAs: "https://en.wikipedia.org/wiki/Jordan" },
                { "@type": "City", name: "Haql", sameAs: "https://en.wikipedia.org/wiki/Haql" },
                { "@type": "City", name: "Aqaba", sameAs: "https://en.wikipedia.org/wiki/Aqaba" },
                { "@type": "City", name: "Amman", sameAs: "https://en.wikipedia.org/wiki/Amman" },
                { "@type": "City", name: "Tabuk", sameAs: "https://en.wikipedia.org/wiki/Tabuk,_Saudi_Arabia" },
                { "@type": "City", name: "Hail", sameAs: "https://en.wikipedia.org/wiki/Ha%27il" },
                { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
                { "@type": "City", name: "AlUla", sameAs: "https://en.wikipedia.org/wiki/AlUla" },
              ],
              dateModified: JORDAN_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(hero.src),
                caption: hero.alt,
                creditText: hero.credit.author,
                license: hero.credit.licenceUrl,
                acquireLicensePage: hero.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Saudi Arabia to Jordan Border Transfer (Saudi side)",
                description: JORDAN.intro,
                path,
                serviceType: "Border Transfer",
                areaServed: "Tabuk, Hail, Riyadh and AlUla, Saudi Arabia",
                dateModified: JORDAN_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
            },
            faqSchema(JORDAN_FAQS),
          ]}
        />
        <JordanBorderView faqs={JORDAN_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // The Qatar border has its own "route line" layout (data/qatar-border-page.ts, report 88).
  if (border.slug === "qatar-border") {
    const pageUrl = absoluteUrl(path);
    const hero = QATAR_PHOTOS.hero;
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
              name: border.metaTitle,
              description: border.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${pageUrl}#service` },
              mentions: [
                { "@type": "Place", name: "Salwa Border Crossing", geo: { "@type": "GeoCoordinates", latitude: 24.7197, longitude: 50.8039 } },
                { "@type": "Place", name: "Abu Samra", sameAs: "https://en.wikipedia.org/wiki/Abu_Samra" },
                { "@type": "Country", name: "Qatar", sameAs: "https://en.wikipedia.org/wiki/Qatar" },
                { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
                { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
                { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
                { "@type": "City", name: "Hofuf", sameAs: "https://en.wikipedia.org/wiki/Hofuf" },
              ],
              dateModified: QATAR_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(hero.src),
                caption: hero.alt,
                creditText: hero.credit.author,
                license: hero.credit.licenceUrl,
                acquireLicensePage: hero.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Saudi Arabia to Qatar Border Transfer (to Salwa, Saudi side)",
                description: QATAR.intro,
                path,
                serviceType: "Border Transfer",
                areaServed: "Eastern Province and Riyadh, Saudi Arabia",
                dateModified: QATAR_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
            },
            faqSchema(QATAR_FAQS),
          ]}
        />
        <QatarBorderView faqs={QATAR_FAQS} crumbs={crumbs} />
      </>
    );
  }

  // The UAE border has its own "where the transfer ends" layout (data/uae-border-page.ts, report 87).
  if (border.slug === "uae-border") {
    const pageUrl = absoluteUrl(path);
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
              name: border.metaTitle,
              description: border.metaDescription,
              inLanguage: "en",
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${pageUrl}#service` },
              mentions: [
                { "@type": "Place", name: "Al Batha Border Crossing", geo: { "@type": "GeoCoordinates", latitude: 24.1269, longitude: 51.5784 } },
                { "@type": "Place", name: "Al Ghuwaifat", sameAs: "https://en.wikipedia.org/wiki/Ghuwaifat" },
                { "@type": "Country", name: "United Arab Emirates", sameAs: "https://en.wikipedia.org/wiki/United_Arab_Emirates" },
                { "@type": "City", name: "Dammam", sameAs: "https://en.wikipedia.org/wiki/Dammam" },
                { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
                { "@type": "City", name: "Hofuf", sameAs: "https://en.wikipedia.org/wiki/Hofuf" },
                { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
              ],
              dateModified: UAE_REVIEWED,
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(UAE_PHOTO.src),
                caption: UAE_PHOTO.alt,
                creditText: UAE_PHOTO.credit.author,
                license: UAE_PHOTO.credit.licenceUrl,
                acquireLicensePage: UAE_PHOTO.credit.source,
              },
            },
            {
              ...serviceSchema({
                name: "Saudi Arabia to UAE Border Transfer (to Al Batha, Saudi side)",
                description: UAE.intro,
                path,
                serviceType: "Border Transfer",
                areaServed: "Eastern Province and Riyadh, Saudi Arabia",
                dateModified: UAE_REVIEWED,
              }),
              "@id": `${pageUrl}#service`,
            },
            faqSchema(UAE_FAQS),
          ]}
        />
        <UaeBorderView faqs={UAE_FAQS} crumbs={crumbs} />
      </>
    );
  }

  const routes: BorderHubRouteCard[] = (border.popularRoutes ?? [])
    .map((routeSlug): BorderHubRouteCard | null => {
      const r = getRoute(routeSlug);
      if (!r) return null;
      return { label: `${r.from} to ${r.to}`, distance: r.distance, duration: r.duration, href: `/routes/${routeSlug}` };
    })
    .filter((r): r is BorderHubRouteCard => r !== null);

  const pickupCities: BorderHubLinkItem[] = border.relatedCitySlugs
    .map((s) => {
      const c = getCity(s);
      return c ? { label: `${c.name} to ${border.country}`, href: `/taxi-service/${c.slug}` } : null;
    })
    .filter((c): c is BorderHubLinkItem => c !== null);

  const otherBorders: BorderHubLinkItem[] = borders
    .filter((b) => b.slug !== border.slug)
    .map((b) => ({ label: `${b.country} Border`, href: `/border-transfers/${b.slug}` }));

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `Saudi Arabia to ${border.country} Border Transfer`,
            description: border.intro,
            path,
            serviceType: "Border Transfer",
            dateModified: border.lastUpdated,
          }),
          faqSchema(faqs),
        ]}
      />

      <BorderHubView
        eyebrow="Border Transfer"
        h1={`Saudi Arabia to ${border.country} Border Transfer`}
        dek={border.intro}
        heroImage={border.heroImage ?? borderHero(border.country).src}
        heroAlt={border.heroAlt ?? borderHero(border.country).alt}
        facts={[
          { label: "Country", value: border.country },
          { label: "Crossing", value: border.crossing },
          { label: "Pickup Cities", value: border.pickupCities.join(", ") },
        ]}
        journeyHeading="How the Journey Works"
        journeySteps={[
          { label: "Pickup in Saudi Arabia", detail: `Collected from ${border.pickupCities.join(", ")}.` },
          { label: "Road Journey", detail: `A comfortable private vehicle for the drive to ${border.crossing}.` },
          { label: `${border.crossing}`, detail: "Drop-off at the crossing, or a coordinated handover where arranged." },
          { label: `Onward into ${border.country}`, detail: "Onward transport is arranged separately from this transfer." },
        ]}
        responsibilityHeading="What We Handle vs. What Border Authorities Control"
        weHandleHeading="This transfer covers"
        weHandleItems={[
          "Pickup at your starting location in Saudi Arabia",
          `The private road journey to ${border.crossing}`,
          "Drop-off at the crossing, with a coordinated handover where arranged",
        ]}
        authorityHeading="Border & immigration authorities control"
        authorityItems={[
          "Passport and visa checks at the crossing",
          `Entry approval into ${border.country}`,
          "Any customs or vehicle inspection procedures",
          "Crossing wait times, which vary by day and time",
        ]}
        responsibilityNote={`Border and immigration procedures are controlled entirely by Saudi and ${border.country} authorities, not by the transfer provider. Always verify current entry requirements with official sources before you travel.`}
        notesHeading="What to Know Before You Travel"
        notes={border.notes}
        pickupCitiesHeading="Pickup Cities for This Border"
        pickupCities={pickupCities}
        routesHeading={routes.length > 0 ? `Private Transfers to ${border.country}` : undefined}
        routesIntro={routes.length > 0 ? `Private cross-border transfers via ${border.crossing}, quoted before you travel.` : undefined}
        routes={routes}
        guideSections={border.sections}
        otherBordersHeading="Other Border Crossings"
        otherBorders={otherBorders}
        faqsHeading={`Frequently Asked Questions About the ${border.country} Border Transfer`}
        faqs={faqs}
        ctaHeading={`Ready to Book Your ${border.country} Border Transfer?`}
        ctaText="Share your pickup city and travel date — we reply with a quotation for the Saudi-side journey."
        ctaLabel={`Get a ${border.country} Border Quote`}
        ctaHref={`/get-quote?dropoff=${encodeURIComponent(`${border.country} (${border.crossing})`)}`}
        crumbs={crumbs}
      />
    </>
  );
}
