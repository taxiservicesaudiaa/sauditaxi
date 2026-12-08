import Image from "next/image";
import { Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { FARE_VEHICLES, getRouteFares, seatsText } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/**
 * "Vehicles and starting fares" band for route pages listed in
 * data/route-vehicle-fares.ts. Renders nothing for any other slug, so shared
 * route shells can include it unconditionally.
 *
 * Fares are starting prices for the whole vehicle, one way (owner rule):
 * always "From X SAR", minPrice in schema, never "fixed".
 */
export function RouteVehicleFares({ slug, path, schema = true }: { slug: string; path?: string; schema?: boolean }) {
  const set = getRouteFares(slug);
  if (!set) return null;
  const pageUrl = absoluteUrl(path ?? `/routes/${slug}`);
  const route = `${set.from} to ${set.to}`;
  const many = set.fares.length > 1;

  return (
    <section id="fares" aria-labelledby="fares-h" className="scroll-mt-24 bg-sand/40 py-14 sm:py-16">
      {schema ? (
        <SchemaScript
          schema={{
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            "@id": `${pageUrl}#fares`,
            name: `${route} private transfer: starting fares`,
            url: pageUrl,
            itemListElement: set.fares.map((x) => {
              const v = FARE_VEHICLES[x.vehicle];
              return {
                "@type": "Offer",
                price: String(x.from),
                priceCurrency: x.currency,
                priceSpecification: { "@type": "PriceSpecification", minPrice: String(x.from), priceCurrency: x.currency },
                description: `Starting price: ${v.name}, ${route}, one way, for the whole vehicle (${seatsText(x).toLowerCase()})`,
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
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Vehicles and fares</p>
          <h2 id="fares-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {many ? `Choose your car for ${route}` : `${route}: the car and the fare`}
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
            Each fare is a starting price for the whole car, one way, not per seat. Send us your pickup point, date and number of
            passengers on WhatsApp and we confirm your price.
          </p>
        </header>

        <ul className={`mt-8 grid gap-5 sm:grid-cols-2 ${set.fares.length >= 3 ? "lg:grid-cols-3" : ""} ${set.fares.length === 4 ? "xl:grid-cols-4" : ""}`}>
          {set.fares.map((x) => {
            const v = FARE_VEHICLES[x.vehicle];
            const msg = `Hello, I'd like to book a ${route} transfer in the ${v.name} (from ${x.from.toLocaleString("en-US")} ${x.currency}).\nPickup:\nDate and time:\nPassengers:`;
            return (
              <li key={x.vehicle} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="relative aspect-[16/10] bg-offwhite">
                  <Image src={v.photo.src} alt={v.photo.alt} fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{v.kind}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{v.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                    <Users className="size-4 text-brass" aria-hidden="true" /> {seatsText(x)}
                  </p>
                  <p className="mt-4 text-ink">
                    <span className="text-sm font-semibold text-ink-soft">From </span>
                    <span className="text-2xl font-bold tracking-tight">{x.from.toLocaleString("en-US")}</span>
                    <span className="text-sm font-semibold"> {x.currency}</span>
                  </p>
                  <a
                    href={whatsappLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
                  >
                    <WhatsAppIcon className="size-4" aria-hidden="true" /> Book on WhatsApp
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-sm text-ink-muted">
          Photos show the model. The car that comes for you may be a similar model or a different colour.
        </p>
      </div>
    </section>
  );
}
