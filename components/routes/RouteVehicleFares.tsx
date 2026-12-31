import Image from "next/image";
import { Briefcase, Users } from "lucide-react";
import { FareGrid } from "@/components/routes/FareGrid";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { FARE_VEHICLES, bagsText, currencyAr, getRouteFares, maxSeats, placeAr, seatsText, seatsTextAr } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/**
 * "Vehicles and starting fares" band for route pages listed in
 * data/route-vehicle-fares.ts. Renders nothing for any other slug, so shared
 * route shells can include it unconditionally. `locale="ar"` renders the
 * Arabic version for /ar route pages (pass the English route slug).
 *
 * Fares are starting prices for the whole vehicle, one way (owner rule):
 * always "From X SAR" / "يبدأ من", minPrice in schema, never "fixed".
 */
export function RouteVehicleFares({
  slug,
  path,
  schema = true,
  locale = "en",
}: {
  slug: string;
  path?: string;
  schema?: boolean;
  locale?: "en" | "ar";
}) {
  const set = getRouteFares(slug);
  if (!set) return null;
  const ar = locale === "ar";
  const pageUrl = absoluteUrl(path ?? `/routes/${slug}`);
  const route = ar ? `من ${placeAr(set.from)} إلى ${placeAr(set.to)}` : `${set.from} to ${set.to}`;
  const many = set.fares.length > 1;
  const num = (n: number) => n.toLocaleString("en-US");

  const t = ar
    ? {
        kicker: "السيارات والأسعار",
        title: many ? `اختر سيارتك ${route}` : `${route}: السيارة والسعر`,
        intro:
          "كل سعر هنا سعر يبدأ منه للسيارة كاملة في اتجاه واحد، وليس لكل مقعد. أرسل لنا عبر واتساب مكان الانطلاق والتاريخ وعدد الركاب، ونؤكد لك السعر.",
        from: "يبدأ من",
        book: "احجز عبر واتساب",
        note: "الصور توضّح طراز السيارة، وقد تصلك سيارة من طراز مماثل أو بلون مختلف.",
        catalog: `النقل الخاص ${route}: أسعار تبدأ من`,
      }
    : {
        kicker: "Vehicles and fares",
        title: many ? `Choose your car for ${route}` : `${route}: the car and the fare`,
        intro:
          "Each fare is a starting price for the whole car, one way, not per seat. Send us your pickup point, date and number of passengers on WhatsApp and we confirm your price.",
        from: "From ",
        book: "Book on WhatsApp",
        note: "Photos show the model. The car that comes for you may be a similar model or a different colour.",
        catalog: `${route} private transfer: starting fares`,
      };

  return (
    <section id="fares" aria-labelledby="fares-h" dir={ar ? "rtl" : undefined} className="scroll-mt-24 bg-sand/40 py-14 sm:py-16">
      {schema ? (
        <SchemaScript
          schema={{
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            "@id": `${pageUrl}#fares`,
            name: t.catalog,
            url: pageUrl,
            ...(ar ? { inLanguage: "ar" } : {}),
            itemListElement: set.fares.map((x) => {
              const v = FARE_VEHICLES[x.vehicle];
              return {
                "@type": "Offer",
                price: String(x.from),
                priceCurrency: x.currency,
                priceSpecification: { "@type": "PriceSpecification", minPrice: String(x.from), priceCurrency: x.currency },
                description: ar
                  ? `سعر يبدأ من: ${v.nameAr}، ${route}${x.option ? `، ${x.option.ar}` : ""}، اتجاه واحد، للسيارة كاملة (${seatsTextAr(x)})`
                  : `Starting price: ${v.name}, ${route}${x.option ? `, ${x.option.en.toLowerCase()}` : ""}, one way, for the whole vehicle (${seatsText(x).toLowerCase()})`,
                url: pageUrl,
                image: absoluteUrl(v.photo.src),
                seller: { "@id": `${siteConfig.url}/#organization` },
              };
            }),
          }}
        />
      ) : null}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-[0.18em]"}`}>{t.kicker}</p>
          <h2 id="fares-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{t.intro}</p>
        </header>

        <FareGrid seats={set.fares.map(maxSeats)} locale={locale} className={`mt-8 grid gap-5 sm:grid-cols-2 ${set.fares.length >= 3 ? "lg:grid-cols-3" : ""} ${set.fares.length === 4 ? "xl:grid-cols-4" : ""}`}>
          {set.fares.map((x) => {
            const v = FARE_VEHICLES[x.vehicle];
            const cur = ar ? currencyAr(x.currency) : x.currency;
            const msg = ar
              ? `مرحبًا، أرغب في حجز رحلة ${route} بسيارة ${v.nameAr}${x.option ? ` (${x.option.ar})` : ""} (يبدأ السعر من ${num(x.from)} ${cur}).\nمكان الانطلاق:\nالتاريخ والوقت:\nعدد الركاب:`
              : `Hello, I'd like to book a ${route} transfer in the ${v.name}${x.option ? ` (${x.option.en.toLowerCase()})` : ""} (from ${num(x.from)} ${x.currency}).\nPickup:\nDate and time:\nPassengers:`;
            return (
              <li key={`${x.vehicle}-${x.from}`} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="relative aspect-[16/10] bg-offwhite">
                  <Image
                    src={v.photo.src}
                    alt={ar ? v.altAr : v.photo.alt}
                    fill
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {x.option ? (
                    <p className="mb-3 self-start rounded-full bg-midnight px-3 py-1 text-xs font-bold text-white">{ar ? x.option.ar : x.option.en}</p>
                  ) : null}
                  <p className={`text-xs font-semibold text-ink-muted ${ar ? "" : "uppercase tracking-wide"}`}>{ar ? v.kindAr : v.kind}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{ar ? v.nameAr : v.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                    <Users className="size-4 text-brass" aria-hidden="true" /> {ar ? seatsTextAr(x) : seatsText(x)}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-ink-soft">
                    <Briefcase className="size-4 text-brass" aria-hidden="true" /> {bagsText(x.vehicle, ar)}
                  </p>
                  <p className="mt-4 text-ink">
                    <span className="text-sm font-semibold text-ink-soft">{ar ? `${t.from} ` : t.from}</span>
                    <span className="text-2xl font-bold tracking-tight">{num(x.from)}</span>
                    <span className="text-sm font-semibold"> {cur}</span>
                  </p>
                  <a
                    href={whatsappLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
                  >
                    <WhatsAppIcon className="size-4" aria-hidden="true" /> {t.book}
                  </a>
                </div>
              </li>
            );
          })}
        </FareGrid>
        {set.note ? <p className="mt-6 text-[15px] font-semibold text-ink">{ar ? set.note.ar : set.note.en}</p> : null}
        <p className={`${set.note ? "mt-2" : "mt-5"} text-sm text-ink-muted`}>{t.note}</p>
      </div>
    </section>
  );
}
