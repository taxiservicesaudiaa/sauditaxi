import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, RotateCcw, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { KB as c, KB_PHOTOS as P } from "@/data/khobar-to-bahrain-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/khobar-to-bahrain (report 100). "Line diagram" layout in the brand palette: a dusk
 * Manama hero, a vertical stop-by-stop line from Khobar to Manama with Saudi / border / Bahrain
 * zones, the one-car points beside the causeway photo, a destinations grid, Passport Island and
 * documents, the Khobar pickup and return notes, fleet, booking, FAQs and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Khobar to Bahrain.";
const ZONE = {
  sa: { label: "Saudi Arabia", dot: "bg-white ring-midnight", text: "text-ink" },
  border: { label: "Border", dot: "bg-brass ring-midnight", text: "text-ink" },
  bh: { label: "Bahrain", dot: "bg-midnight ring-brass", text: "text-ink" },
} as const;

export function KhobarBahrainRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover object-left opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/70 to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Khobar to Bahrain Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.88)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      <section aria-labelledby="line-h" className="bg-sand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Head id="line-h" kicker="The route" title={c.line.heading} intro={c.line.intro} />
          <ol className="relative mt-10">
            <span className="absolute bottom-6 left-[5.75rem] top-3 w-1 rounded-full bg-gradient-to-b from-white via-brass to-midnight sm:left-[6.75rem]" aria-hidden="true" />
            {c.line.stations.map((s, i) => {
              const z = ZONE[s.zone];
              const newZone = i === 0 || c.line.stations[i - 1].zone !== s.zone;
              return (
                <li key={s.name} className="relative grid grid-cols-[4.5rem_1.5rem_1fr] items-start gap-x-3 pb-8 last:pb-0 sm:grid-cols-[5.5rem_1.5rem_1fr]">
                  <span className="pt-0.5 text-right text-sm font-bold text-midnight">{s.km}</span>
                  <span className={`relative z-10 mt-0.5 size-5 rounded-full ring-4 ${z.dot}`} aria-hidden="true" />
                  <div className="min-w-0">
                    {newZone ? <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brass">{z.label}</p> : null}
                    <h3 className={`font-bold ${z.text}`}>{s.name}</h3>
                    <p className="text-sm text-ink-soft">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="one-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="one-h" kicker="Same driver, same car" title={c.oneCar.heading} />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {c.oneCar.points.map((p) => (
                <li key={p.title} className="border-t-2 border-brass pt-4">
                  <h3 className="font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <Pic p={KHOBAR_PHOTOS.causeway} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="dest-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker="Drop-off" title={c.destinations.heading} intro={c.destinations.intro} light />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {c.destinations.items.map((d) => (
              <li key={d.name} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="font-semibold">{d.name}</p>
                <p className="mt-2 text-2xl font-bold text-brass">{d.km}</p>
                <p className="text-sm text-white/70">{d.time}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href={c.destinations.airport.href} label={c.destinations.airport.label} light />
            <Chip href="/distance/khobar-to-bahrain-distance" label="Khobar to Bahrain distance" light />
          </div>
        </div>
      </section>

      <section aria-labelledby="bord-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="bord-h" kicker="The border" title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href="/border-transfers/bahrain-causeway" label="King Fahd Causeway transfers" />
              <Chip href="/blog/king-fahd-causeway-guide" label="What to expect on the causeway" />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{c.documents.heading}</h2>
            <ul className="mt-4 space-y-3">
              {c.documents.items.map((d) => (
                <li key={d} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={KHOBAR_PHOTOS.skyline} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="pick-h" kicker="Pickup" title={c.pickup.heading} />
            <p className="mt-4 leading-relaxed text-ink-soft">{c.pickup.text}</p>
            <div className="mt-8 rounded-2xl bg-sand p-5">
              <p className="flex items-center gap-2 font-bold text-ink">
                <RotateCcw className="size-4 text-brass" aria-hidden="true" /> {c.ret.heading}
              </p>
              <p className="mt-2 text-ink-soft">{c.ret.text}</p>
              <Link href={c.ret.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">
                {c.ret.label} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choose your vehicle" intro="Compare by passengers and luggage. Models are examples." />
          <ul className="mt-8 grid gap-3 sm:hidden">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <p className="font-bold text-ink">{v.name}</p>
                <p className="text-sm text-ink-soft">{v.passengers} · {v.luggage}</p>
                <p className="text-xs text-ink-muted">{v.examples}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden overflow-hidden rounded-2xl bg-white ring-1 ring-hairline sm:block">
            <table className="w-full text-left text-sm">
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

      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-sand p-5">
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-ink-muted">{c.steps.note}</p>
          <p className="mt-4 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/taxi-service/khobar" label="Khobar taxi service" />
            <Chip href="/routes/dammam-to-bahrain" label="Dammam to Bahrain" />
            <Chip href="/routes/riyadh-to-bahrain" label="Riyadh to Bahrain" />
            <Chip href="/border-transfers" label="All border transfers" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Khobar to Bahrain questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Cross-border Transfer",
              route: "Khobar to Bahrain",
              pickup: "Khobar",
              dropoff: "Bahrain",
              messagePlaceholder: "Your Khobar address, Bahrain destination, bags, child seats",
            }}
          />
        </div>
      </section>
    </>
  );
}
