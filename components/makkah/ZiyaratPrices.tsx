import { MessageCircle } from "lucide-react";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { FARE_VEHICLES } from "@/data/route-vehicle-fares";
import { ZIYARAT_PRICE_CARS, ZIYARAT_PRICE_TIERS } from "@/data/ziyarat-prices";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/**
 * Ziyarat starting prices (22 Dec 2026), English pages: /makkah/makkah-ziyarat-tour (city="makkah") and
 * /ziyarat-taxi-service (city="both"). Emits an OfferCatalog (#ziyarat-fares) that each page's Service schema
 * references. Prices: data/ziyarat-prices.ts (owner price list).
 */

const COPY = {
  makkah: {
    heading: "Makkah Ziyarat prices",
    intro: "Starting prices for a private car and driver for the time shown, for the whole car, not per person. Madinah Ziyarat costs the same.",
    wa: "Hello! I'd like a private Ziyarat tour in Makkah. Date, start time, hotel and the places we want to visit:",
  },
  both: {
    heading: "Ziyarat prices in Makkah and Madinah",
    intro: "Starting prices for a private car and driver for the time shown, for the whole car, not per person. Makkah and Madinah Ziyarat cost the same.",
    wa: "Hello! I'd like a private Ziyarat. City, date, start time, hotel and the places we want to visit:",
  },
};

const sar = (n: number) => `SAR ${n.toLocaleString("en-US")}`;

export function ZiyaratPrices({ path, city }: { path: string; city: "makkah" | "both" }) {
  const t = COPY[city];
  const pageUrl = absoluteUrl(path);
  const cityName = city === "makkah" ? "Makkah" : "Makkah or Madinah";
  const offers = ZIYARAT_PRICE_TIERS.flatMap((tier) =>
    (["sedan", "suv"] as const).map((k) => {
      const v = FARE_VEHICLES[ZIYARAT_PRICE_CARS[k].vehicle];
      const price = tier[k];
      return {
        "@type": "Offer",
        price: String(price),
        priceCurrency: "SAR",
        priceSpecification: { "@type": "PriceSpecification", minPrice: String(price), priceCurrency: "SAR" },
        description: `Starting price: Ziyarat in ${cityName}, ${ZIYARAT_PRICE_CARS[k].en.toLowerCase()} (${v.name}) with driver, ${tier.en.toLowerCase()}, for the whole vehicle`,
        url: pageUrl,
        image: absoluteUrl(v.photo.src),
        seller: { "@id": `${siteConfig.url}/#organization` },
      };
    }),
  );

  return (
    <section id="prices" aria-labelledby="zp-h" className="scroll-mt-28 bg-midnight py-14 text-white sm:py-16">
      <SchemaScript schema={{ "@context": "https://schema.org", "@type": "OfferCatalog", "@id": `${pageUrl}#ziyarat-fares`, name: t.heading, url: pageUrl, itemListElement: offers }} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Prices</p>
        <h2 id="zp-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{t.heading}</h2>
        <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-white/80">{t.intro}</p>
        <div className="mt-8 overflow-x-auto rounded-3xl bg-white text-ink">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-b border-hairline text-start">
                <th scope="col" className="px-5 py-4 text-start text-xs font-bold uppercase tracking-wider text-ink-muted sm:px-7">Time with the car</th>
                {(["sedan", "suv"] as const).map((k) => (
                  <th key={k} scope="col" className="px-5 py-4 text-end sm:px-7">
                    <span className="block text-base font-bold text-ink">{ZIYARAT_PRICE_CARS[k].en}</span>
                    <span className="block text-xs font-normal text-ink-muted">{ZIYARAT_PRICE_CARS[k].detail}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ZIYARAT_PRICE_TIERS.map((tier) => (
                <tr key={tier.id} className="border-b border-hairline last:border-0">
                  <th scope="row" className="px-5 py-5 text-start text-base font-bold sm:px-7">{tier.en}</th>
                  {(["sedan", "suv"] as const).map((k) => (
                    <td key={k} className="px-5 py-5 text-end sm:px-7">
                      <span className="block text-xs text-ink-muted">from</span>
                      <span className="text-2xl font-black tabular-nums text-ink">{sar(tier[k])}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm leading-relaxed text-white/70">
            A mid-size SUV or a van for Ziyarat? Ask us and we will arrange it if possible. Your quotation confirms the car, the stops and the price before you travel.
          </p>
          <a href={whatsappLink(t.wa)} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95">
            <MessageCircle className="size-4" aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
