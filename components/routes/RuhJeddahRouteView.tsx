import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { getRoute } from "@/data/routes";
import { vehicles } from "@/data/vehicles";
import { MP } from "@/data/makkah-photos";
import { RUH_JED as c } from "@/data/riyadh-airport-to-jeddah-route";
import { whatsappLink } from "@/lib/site";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/riyadh-airport-to-jeddah (report 85). "Across the country" layout in the brand palette:
 * full-bleed Tuwaiq hero with a facts rail, a short story beside the RUH terminal, a vertical
 * kilometre column for the Highway 40 corridor, five pickup steps, four traveller cards, a road
 * vs flight table, the fleet table, a send-this checklist and live related-route cards.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh Airport to Jeddah.";

export function RuhJeddahRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const related = c.related
    .map((slug) => getRoute(slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={MP.tuwaiq.src} alt={MP.tuwaiq.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh Airport to Jeddah Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp enquiry
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.85)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{MP.tuwaiq.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-airport-to-jeddah" path="/routes/riyadh-airport-to-jeddah" />

      <section aria-labelledby="why-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="why-h" kicker="Understanding this journey" title={c.why.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.why.text}</p>
          </div>
          <Pic p={MP.ruh} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="road-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="road-h" kicker="Highway 40" title={c.journey.heading} intro={c.journey.intro} />
            <ol className="relative mt-8 border-l-2 border-brass/60 pl-8">
              {c.journey.legs.map((l, i) => (
                <li key={l.place} className="relative pb-6 last:pb-0">
                  <span
                    className="absolute -left-[41px] top-0.5 flex size-5 items-center justify-center rounded-full ring-4 ring-sand"
                    style={{ background: i === 0 || i === c.journey.legs.length - 1 ? MID : "#c8a96b" }}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-bold text-brass">{l.km}</p>
                  <h3 className="text-lg font-bold text-ink">{l.place}</h3>
                  <p className="mt-0.5 text-ink-soft">{l.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-ink-muted">{c.journey.note}</p>
            <p className="mt-4 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">{c.journey.arrival}</p>
          </div>
          <div className="grid content-start gap-4">
            <Pic p={MP.fuelStop} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <Pic p={MP.jeddahWaterfront} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pick-h" kicker="Booking" title={c.pickup.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.pickup.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-2xl border-l-4 border-brass bg-sand p-4 text-ink">{c.pickup.note}</p>
        </div>
      </section>

      <section aria-labelledby="suit-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="suit-h" kicker="Who books it" title={c.suits.heading} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.suits.items.map((s) => (
              <li key={s.title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-white/80">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cmp-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cmp-h" kicker="Weighing it up" title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide">
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink-muted"><span className="sr-only">Compare</span></th>
                  <th scope="col" className="px-4 py-3 text-white" style={{ background: MID }}>Private road transfer</th>
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink">Domestic flight</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.item} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.item}</th>
                    <td className="bg-sand/60 px-4 py-3 text-ink">{r.road}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.flight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choosing the right vehicle" intro="Choose by passengers and luggage. On a drive this long, extra space makes a difference. Models are examples." />
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3">Passengers</th>
                  <th scope="col" className="px-4 py-3">Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="plan-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="plan-h" kicker="Planning" title={c.plan.heading} />
            <ul className="mt-6 space-y-3">
              {c.plan.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/airport-transfer/riyadh-airport" label="Riyadh Airport transfers" />
              <Chip href="/taxi-service/jeddah" label="Jeddah taxi service" />
            </div>
          </div>
          <Pic p={MP.alBalad} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="rel-h" className="bg-sand py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Head id="rel-h" kicker="Related routes" title="Other journeys you might need" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/routes/${r.slug}`} className="group flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                    <span className="font-bold text-ink">{r.from} to {r.to}</span>
                    <span className="mt-1 text-sm text-ink-soft">{r.distance} · {r.duration}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-midnight group-hover:text-brass">View route <ArrowRight className="size-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqList faqs={faqs} title="Riyadh Airport to Jeddah questions" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Riyadh Airport to Jeddah transfer",
              route: "Riyadh Airport to Jeddah",
              pickup: "Riyadh Airport",
              dropoff: "Jeddah",
              dropoffPlaceholder: "Your hotel or address in Jeddah",
              messagePlaceholder: "Terminal, suitcases and equipment, preferred departure and pacing, child seats",
              flight: "always",
            }}
          />
        </div>
      </section>
    </>
  );
}
