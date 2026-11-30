import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, HardHat, Plane, Send, ShieldAlert } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { JUBAIL as c, JUBAIL_PHOTOS as P, JUBAIL_SHARED_PHOTOS as S } from "@/data/jubail-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /taxi-service/jubail (report 82). "Industrial city" layout in the brand palette:
 * midnight split hero with the Industrial City marina and a facts rail, three
 * zone cards (old town / Industrial City / ports), a site-transfer section with
 * a send-this checklist and an access callout, airport and local distance tables,
 * intercity link cards, visitor photos, the shared fleet table, four booking steps.
 */

const MID = "#0b1726";

export function JubailCityView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {c.h1}
              <span className="sr-only"> | </span>
              <span className="mt-2 block text-2xl font-semibold text-brass sm:text-3xl">{c.h1Sub}</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> Get a Jubail Quote
              </a>
              <Link href="/city-transfers" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                City transfers overview <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="m-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image src={P.marina.src} alt={P.marina.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-white/55">{P.marina.caption}</figcaption>
          </figure>
        </div>
        <dl className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
            {c.facts.map((f) => (
              <div key={f.k} className="py-5 sm:px-5 sm:first:pl-0">
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 text-lg font-bold">{f.v}</dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      <section aria-labelledby="und-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="und-h" kicker="Understanding Jubail" title={c.understand.heading} intro={c.understand.intro} />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {c.understand.zones.map((z) => (
              <li key={z.name} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                <div className="relative aspect-[4/3]">
                  <Image src={P[z.photo].src} alt={P[z.photo].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-ink">{z.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{z.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl border-l-4 border-brass bg-sand p-4 text-ink">{c.understand.note}</p>
        </div>
      </section>

      <section aria-labelledby="sites-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="sites-h" kicker="Work journeys" title={c.sites.heading} intro={c.sites.intro} />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <HardHat className="size-5 text-brass" aria-hidden="true" /> {c.sites.send.heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.sites.send.items.map((it) => (
                  <li key={it} className="flex gap-3 text-ink-soft">
                    <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-muted">{c.sites.repeat}</p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <ShieldAlert className="size-5 text-brass" aria-hidden="true" /> Site access
                </h3>
                <p className="mt-3 leading-relaxed text-white/80">{c.sites.access}</p>
              </div>
              <Pic p={P.plants} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="air-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="air-h" kicker="Arriving by air" title={c.airport.heading} intro={c.airport.intro} />
            <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[460px] text-left text-sm">
                <thead>
                  <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                    <th scope="col" className="px-4 py-3">From DMM to</th>
                    <th scope="col" className="px-4 py-3">Road</th>
                    <th scope="col" className="px-4 py-3">Drive</th>
                  </tr>
                </thead>
                <tbody>
                  {c.airport.rows.map((r) => (
                    <tr key={r.to} className="border-t border-hairline even:bg-offwhite">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.to}</th>
                      <td className="px-4 py-3 text-ink">{r.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 flex gap-2 text-sm text-ink-soft">
              <Plane className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.airport.note}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href="/airport-transfer/dammam-airport" label="Dammam Airport transfers" />
              <Chip href="/routes/dammam-airport-to-jubail" label="Dammam Airport to Jubail" />
              <Chip href="/airport-transfers" label="All airport transfers" />
            </div>
          </div>
          <Pic p={S.dmm} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="loc-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="loc-h" kicker="Within Jubail" title={c.local.heading} intro={c.local.intro} />
          <ul className="mt-8 divide-y divide-hairline rounded-2xl bg-white ring-1 ring-hairline">
            {c.local.rows.map((r) => (
              <li key={r.from + r.to} className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                <span className="font-semibold text-ink">
                  {r.from} <ArrowRight className="mx-1 inline size-4 text-brass" aria-hidden="true" /> {r.to}
                </span>
                <span className="text-sm text-ink-soft"><strong className="text-ink">{r.km}</strong> · {r.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{c.local.note}</p>
        </div>
      </section>

      <section aria-labelledby="ic-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ic-h" kicker="Intercity" title={c.intercity.heading} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.intercity.rows.map((r) => {
              const inner = (
                <>
                  <span className="text-xs uppercase tracking-wider text-white/55">Jubail to</span>
                  <span className="mt-1 block text-xl font-bold">{r.to}</span>
                  <span className="mt-2 block text-brass">{r.km}</span>
                  <span className="block text-sm text-white/70">{r.time}</span>
                  {r.label ? <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">{r.label} <ArrowRight className="size-4" aria-hidden="true" /></span> : null}
                </>
              );
              return (
                <li key={r.to}>
                  {r.href ? (
                    <Link href={r.href} className="block h-full rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:border-brass">{inner}</Link>
                  ) : (
                    <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-white/60">{c.intercity.note}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/intercity-transfers" label="Intercity transfers" light />
            <Chip href="/taxi-service/dammam" label="Transfers in Dammam" light />
            <Chip href="/taxi-service/riyadh" label="Transfers in Riyadh" light />
          </div>
        </div>
      </section>

      <section aria-labelledby="vis-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div>
            <Head id="vis-h" kicker="Visitors and families" title={c.visitors.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.visitors.text}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Pic p={S.fanateer} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 26vw, 50vw" rounded="rounded-2xl" caption />
            <div className="grid gap-3">
              <Pic p={P.evening} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 26vw, 50vw" rounded="rounded-2xl" caption />
              <Pic p={P.aerial} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 26vw, 50vw" rounded="rounded-2xl" caption />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choosing the right vehicle" intro="Pick by the number of people and bags. Laptops, tools and sample cases count as luggage. All vehicles are subject to availability, and models are examples." />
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

      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl p-5 ring-1 ring-hairline">
                <span className="flex size-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList faqs={faqs} title="Jubail transfer questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa="Hello! I'd like a quotation for a private transfer in Jubail."
            form={{
              serviceType: "Jubail transfer",
              city: "Jubail",
              pickup: "Jubail",
              dropoffPlaceholder: "Site, hotel, compound or city",
              messagePlaceholder: "Company and site name, gate or meeting point, flight number, number of colleagues, tools or equipment",
            }}
          />
        </div>
      </section>
    </>
  );
}
