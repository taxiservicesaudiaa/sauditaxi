import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Briefcase, Check, Luggage, MessageCircle, Plane, Send, Users, Accessibility, Droplets } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { JED as c, JED_PHOTOS as P } from "@/data/jeddah-airport-page";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { HomeBookingPanel } from "@/components/home/HomeBookingPanel";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";
import { FlightCancelledBox } from "@/components/airport-transfer/FlightCancelledBox";

/**
 * /airport-transfer/jeddah-airport (report 83). "Gateway" layout in the brand palette:
 * midnight hero with the airport from the air and a four-fact rail, a six-card
 * "who arrives" grid, a terminal callout with a send-this list, a destination
 * ledger with links, Makkah and Madinah feature rows, city hotels with photos,
 * an Umrah / Hajj split, a family icon grid, the fleet table and four booking steps.
 * 13 Dec 2026: the homepage booking panel in the hero (pickup prefilled), a WhatsApp button, and vehicle price
 * bands for Jeddah Airport to Makkah and to Madinah before the fleet table. Everything else unchanged.
 */

const MID = "#0b1726";
const WA = whatsappLink("Hello! I'd like a price for a private transfer from Jeddah Airport. My flight, terminal and destination:");
const FAMILY_ICONS = [Users, Luggage, Briefcase, Droplets, Baby, Accessibility];

export function JeddahAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.aerial.src} alt={P.aerial.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="min-w-0">
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
            <Plane className="size-4" aria-hidden="true" /> {c.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {c.h1}
            <span className="sr-only"> | </span>
            <span className="mt-2 block text-2xl font-semibold text-brass sm:text-3xl">{c.h1Sub}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Jeddah Airport Quote
            </a>
            <a href={WA} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95">
              <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
            <Link href="/taxi-service/jeddah" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              Jeddah taxi service <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          </div>
          <div className="min-w-0 lg:mt-6">
            <HomeBookingPanel defaultPickup="King Abdulaziz International Airport (JED)" eyebrow="Jeddah Airport transfer" title="Request your airport car" />
          </div>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.85)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{P.aerial.caption}</p>
        </div>
      </section>

      <FlightCancelledBox airport="jeddah-airport" />

      <section aria-labelledby="arr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="arr-h" kicker="Arrivals" title={c.arrival.heading} intro={c.arrival.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.arrival.who.map((w) => (
              <li key={w.title} className="rounded-2xl border-t-4 border-brass bg-offwhite p-5">
                <h3 className="font-bold text-ink">{w.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="term-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div>
            <Head id="term-h" kicker="Terminals" title={c.terminals.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.terminals.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.terminals.send.map((s) => (
                <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline">
                  <Check className="size-4 text-brass" aria-hidden="true" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Pic p={MP.t1} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 20vw, 50vw" rounded="rounded-2xl" caption />
            <Pic p={P.aquarium} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 20vw, 50vw" rounded="rounded-2xl" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="dest-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker="Where people go" title={c.destinations.heading} intro={c.destinations.intro} />
          <ul className="mt-8 divide-y divide-hairline overflow-hidden rounded-3xl ring-1 ring-hairline">
            {c.destinations.rows.map((r) => (
              <li key={r.to}>
                <Link href={r.href} className="group grid grid-cols-1 gap-2 p-5 transition hover:bg-offwhite sm:grid-cols-[11rem_10rem_1fr_auto] sm:items-center sm:gap-6 sm:px-6">
                  <span className="text-lg font-bold text-ink">{r.to}</span>
                  <span className="text-sm"><strong className="text-ink">{r.km}</strong><span className="block text-ink-soft">{r.time}</span></span>
                  <span className="text-sm text-ink-soft">{r.who}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-midnight group-hover:text-brass">{r.label} <ArrowRight className="size-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mk-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={MP.plaza} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div>
            <Head id="mk-h" kicker="Umrah arrivals" title={c.makkah.heading} light />
            <p className="mt-4 leading-relaxed text-white/85">{c.makkah.text}</p>
            <p className="mt-5 text-sm font-semibold text-brass">Tell us when you book</p>
            <ul className="mt-2 space-y-2">
              {c.makkah.items.map((it) => (
                <li key={it} className="flex gap-3 text-white/85"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Jeddah Airport to Makkah" light />
              <Chip href="/cities/makkah" label="Transfers in Makkah" light />
              <Chip href="/umrah-taxi-service" label="Umrah transport" light />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="md-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="md-h" kicker="The long drive north" title={c.madinah.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.madinah.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/routes/jeddah-airport-to-madinah" label="Jeddah Airport to Madinah" />
              <Chip href="/cities/madinah" label="Transfers in Madinah" />
              <Chip href="/routes/jeddah-to-madinah" label="Jeddah city to Madinah" />
            </div>
          </div>
          <Pic p={MP.nabawi} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="city-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Head id="city-h" kicker="Staying in Jeddah" title={c.city.heading} />
              <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.city.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {c.city.links.map((l) => <Chip key={l.href} href={l.href} label={l.label} />)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Pic p={MP.jeddahWaterfront} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 26vw, 50vw" rounded="rounded-2xl" caption />
              <Pic p={MP.alBalad} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 26vw, 50vw" rounded="rounded-2xl" caption />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="season-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="season-h" kicker="Pilgrimage seasons" title={c.season.heading} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-sand p-6">
              <h3 className="text-lg font-bold text-ink">Umrah, all year</h3>
              <p className="mt-2 text-ink-soft">{c.season.umrah}</p>
            </div>
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="text-lg font-bold">The Hajj season</h3>
              <p className="mt-2 text-white/80">{c.season.hajj}</p>
              <Link href="/hajj-transport-service" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass hover:text-white">Transport around Hajj <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {c.season.points.map((p) => (
                <li key={p} className="flex gap-3 rounded-xl p-4 text-sm text-ink-soft ring-1 ring-hairline"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {p}</li>
              ))}
            </ul>
            <Pic p={{ ...JEDDAH_PHOTOS.airport, w: 1600, h: 1195 }} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="fam-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fam-h" kicker="Travelling together" title={c.families.heading} intro="Six things that decide the right vehicle." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.families.items.map((f, i) => {
              const Icon = FAMILY_ICONS[i];
              return (
                <li key={f.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full" style={{ background: MID }}>
                    <Icon className="size-5 text-brass" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{f.title}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{f.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-airport-to-makkah" path="/airport-transfer/jeddah-airport" />
      <RouteVehicleFares slug="jeddah-airport-to-madinah" path="/airport-transfer/jeddah-airport" schema={false} />

      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choosing the right vehicle" intro="Choose by people and bags. Models are examples." />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3">Passengers</th>
                  <th scope="col" className="px-4 py-3">Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline even:bg-offwhite">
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

      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_1.2fr]">
            <p className="text-ink-soft">Taking the train instead? Jeddah Airport has its own Haramain station. See <Link href="/airport-transfers" className="font-semibold text-midnight underline decoration-brass underline-offset-4">all airport transfers</Link> or our <Link href="/routes/jeddah-airport-to-riyadh" className="font-semibold text-midnight underline decoration-brass underline-offset-4">Jeddah Airport to Riyadh</Link> route.</p>
            <Pic p={P.station} ratio="aspect-[16/9]" sizes="(min-width: 768px) 55vw, 100vw" caption />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Jeddah Airport transfer questions" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa="Hello! I'd like a quotation for a private transfer from Jeddah Airport."
            form={{
              serviceType: "Jeddah Airport transfer",
              pickup: "King Abdulaziz International Airport (JED)",
              dropoffPlaceholder: "Your hotel in Jeddah, Makkah, Madinah or another city",
              messagePlaceholder: "Airline and terminal, suitcases and hand luggage, child seats, wheelchair",
              flight: "always",
            }}
          />
        </div>
      </section>
    </>
  );
}

