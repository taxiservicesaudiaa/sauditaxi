import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Check, ExternalLink, Luggage, MessageCircle, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { RB as c, RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/riyadh-to-bahrain (report 97). "To scale" layout in the brand palette: Manama hero with a large-number
 * fact strip, a proportional journey bar (Highway 40 → Eastern Province → causeway → Bahrain) under one
 * "same driver, same vehicle" ribbon, a two-part story (the long drive east, the causeway crossing), border
 * tiles, a price panel (SUV 2,000 SAR one way, owner 3 Dec 2026), arrival in Bahrain, a documents grid with official sources, a checklist, vehicles, booking steps,
 * related links, the quote panel and FAQs. No map or heavy media: one hero image plus three in-content photos.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh to Bahrain.";
const TONE = { road: MID, causeway: BRASS, bahrain: "#d9c092" } as const;

function JourneyBar() {
  const total = c.bar.segments.reduce((a, s) => a + s.km, 0);
  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 rounded-t-2xl px-4 py-3 text-sm font-bold text-midnight" style={{ background: BRASS }}>
        <Car className="size-5 shrink-0" aria-hidden="true" />
        <span>{c.bar.ribbon}</span>
        <ArrowRight className="ml-auto hidden size-5 sm:block" aria-hidden="true" />
      </div>
      {/* Proportional bar (desktop) */}
      <div className="hidden rounded-b-2xl bg-white p-5 ring-1 ring-hairline md:block">
        <div className="flex h-4 overflow-hidden rounded-full" role="img" aria-label={`Journey to scale: ${c.bar.segments.map((s) => `${s.label} about ${s.km} km`).join(", ")}`}>
          {c.bar.segments.map((s) => <span key={s.label} style={{ width: `${(s.km / total) * 100}%`, background: TONE[s.tone] }} />)}
        </div>
        <div className="relative mt-2 h-6 text-xs font-bold text-ink">
          {c.bar.stops.map((p, i) => (
            <span key={p.name} className="absolute whitespace-nowrap" style={i === c.bar.stops.length - 1 ? { right: 0 } : i === 0 ? { left: 0 } : { left: `${(p.at / total) * 100}%`, transform: "translateX(-100%)" }}>
              {p.name}
            </span>
          ))}
        </div>
        <ul className="mt-5 grid grid-cols-4 gap-4">
          {c.bar.segments.map((s) => (
            <li key={s.label} className="border-t-4 pt-3" style={{ borderColor: TONE[s.tone] }}>
              <p className="font-bold text-ink">{s.label}</p>
              <p className="text-sm text-ink-soft">{s.note}</p>
              <p className="mt-1 text-sm font-semibold text-midnight">≈{s.km} km</p>
            </li>
          ))}
        </ul>
      </div>
      {/* Stacked (mobile) */}
      <ol className="rounded-b-2xl bg-white p-4 ring-1 ring-hairline md:hidden">
        {c.bar.segments.map((s, i) => (
          <li key={s.label} className="flex gap-3 pb-4 last:pb-0">
            <span className="flex flex-col items-center">
              <span className="size-3 rounded-full" style={{ background: TONE[s.tone] }} />
              {i < c.bar.segments.length - 1 ? <span className="mt-1 w-1 flex-1 rounded-full" style={{ background: TONE[s.tone] }} /> : null}
            </span>
            <span>
              <span className="block font-bold text-ink">{s.label} <span className="font-semibold text-midnight">· ≈{s.km} km</span></span>
              <span className="block text-sm text-ink-soft">{s.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RiyadhBahrainRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={RB_PHOTOS.hero.src} alt={RB_PHOTOS.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to top, rgba(11,23,38,0.95) 0%, rgba(11,23,38,0.55) 55%, rgba(11,23,38,0.35) 100%)" }} />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh to Bahrain Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k}>
                <dt className="text-xs uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-xl font-bold sm:text-2xl">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/60">{c.factsNote} · {RB_PHOTOS.hero.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-bahrain" path="/routes/riyadh-to-bahrain" schema={false} />

      {/* Journey bar */}
      <section aria-labelledby="jb-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="jb-h" kicker="Riyadh → Bahrain" title={c.bar.heading} intro={c.bar.intro} />
          <JourneyBar />
        </div>
      </section>

      {/* Price */}
      <section aria-labelledby="pr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker="Price" title={c.price.heading} intro={c.price.intro} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col justify-between rounded-3xl p-7 text-white sm:p-8" style={{ background: MID }}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.price.vehicle}</p>
                <p className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">{c.price.amount}</p>
                <p className="mt-2 text-white/80">{c.price.per}</p>
                <p className="mt-4 text-sm text-white/60">{c.price.examples}</p>
              </div>
              <a href="#quote" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> Book the SUV, from 2,000 SAR
              </a>
            </div>
            <div className="rounded-3xl bg-offwhite p-7 ring-1 ring-hairline sm:p-8">
              <h3 className="font-bold text-ink">What the price covers</h3>
              <ul className="mt-4 space-y-3">
                {c.price.covers.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
              <p className="mt-5 border-t border-hairline pt-4 text-sm text-ink-soft"><span className="font-semibold text-ink">Not included: </span>{c.price.notCovered}</p>
              <p className="mt-3 text-sm text-ink-soft">{c.price.others}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Part one */}
      <section aria-labelledby="p1-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="p1-h" kicker={c.partOne.kicker} title={c.partOne.heading} />
            {c.partOne.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-ink-soft">{p}</p>)}
          </div>
          <Pic p={RB_PHOTOS.highway} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      {/* Part two */}
      <section aria-labelledby="p2-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={KHOBAR_PHOTOS.causeway} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div>
            <Head id="p2-h" kicker={c.partTwo.kicker} title={c.partTwo.heading} light />
            {c.partTwo.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>)}
          </div>
        </div>
      </section>

      {/* Border tiles */}
      <section aria-labelledby="bd-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker="At the causeway" title={c.border.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.border.points.map((p, i) => (
              <li key={p.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-xs font-bold uppercase tracking-wider text-brass">0{i + 1}</span>
                <h3 className="mt-2 font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {c.border.links.map((l) =>
              l.external ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-hairline hover:ring-brass">
                  {l.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Chip key={l.href} href={l.href} label={l.label} />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Arrival */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={RB_PHOTOS.bab} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <Head id="ar-h" kicker="The destination" title={c.arrival.heading} />
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{c.arrival.text}</p>
            <dl className="mt-6 divide-y divide-hairline rounded-2xl bg-offwhite px-5 ring-1 ring-hairline">
              {c.arrival.places.map((p) => (
                <div key={p.k} className="flex flex-wrap justify-between gap-2 py-3">
                  <dt className="font-bold text-ink">{p.k}</dt>
                  <dd className="text-ink-soft">{p.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Documents + checklist */}
      <section aria-labelledby="dc-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <Head id="dc-h" kicker="Before you travel" title={c.documents.heading} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.documents.items.map((d) => (
                <li key={d.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{d.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink">{c.documents.privacy}</p>
          </div>
          <div className="self-start rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <h2 className="text-xl font-bold">{c.checklist.heading}</h2>
            <ul className="mt-5 space-y-3">
              {c.checklist.items.map((it) => <li key={it} className="flex gap-3 text-white/85"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="bg-sand text-xs font-semibold uppercase tracking-wide text-ink">
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3"><Users className="inline size-4" aria-hidden="true" /> Passengers</th>
                  <th scope="col" className="px-4 py-3"><Luggage className="inline size-4" aria-hidden="true" /> Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                  <th scope="col" className="px-4 py-3">One way</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                    <td className={v.id === "suv" ? "px-4 py-3 font-bold text-ink" : "px-4 py-3 text-ink-soft"}>{v.id === "suv" ? c.price.amount : "On request"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline lg:flex-col">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block font-bold text-ink">{s.title}</span>
                  <span className="block text-sm text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/routes/bahrain-to-riyadh" label="Bahrain to Riyadh (return trip)" />
            <Chip href="/routes/bahrain-airport-to-dammam" label="Bahrain Airport to Dammam" />
            <Chip href="/distance/riyadh-to-bahrain-distance" label="Riyadh to Bahrain distance" />
            <Chip href="/taxi-service/riyadh" label="Transfers in Riyadh" />
            <Chip href="/taxi-service/khobar" label="Transfers in Khobar" />
            <Chip href="/taxi-service/dammam" label="Transfers in Dammam" />
            <Chip href="/border-transfers" label="Border transfers" />
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            Flying into Riyadh first? See <Link href="/airport-transfer/riyadh-airport" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Riyadh Airport transfers</Link>.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Riyadh to Bahrain transfer (cross-border)",
              route: "riyadh-to-bahrain",
              pickup: "Riyadh",
              dropoff: "Bahrain",
              dropoffPlaceholder: "Your hotel, address or the airport in Bahrain",
              messagePlaceholder: "Exact Riyadh pickup address, Bahrain destination, suitcases and cabin bags, child seats (with ages), stops you'd like (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Bahrain questions" bg="bg-offwhite" />
    </>
  );
}
