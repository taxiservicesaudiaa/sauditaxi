import Image from "next/image";
import Link from "next/link";
import { Anchor, ArrowRight, Baby, CheckCircle2, ChevronDown, Info, MapPin, MessageCircle, Send, Ship, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { JAP as c, JAP_PHOTOS as P, JAP_POINTS as PT } from "@/data/jeddah-airport-to-port";
import { whatsappLink } from "@/lib/site";

/**
 * /jeddah/jeddah-airport-to-jeddah-islamic-port — "flight to ship" layout, the
 * companion of JeddahPortAirportView: Terminal 1 hero with a facts strip, a
 * six-step flight-to-ship journey, an embarkation timing panel, the port
 * drop-off, the drive with an indicative map, passenger and crew cards,
 * vehicles from data/vehicles.ts, related transfers, the shared QuoteForm,
 * FAQs and a closing CTA. Copy: data/jeddah-airport-to-port.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Jeddah Airport to Jeddah Islamic Port.";
const SEA = "#0b2f4a";
const TEAL = "#1f6f7a";
const FOAM = "#eef5f6";

function Head({ id, kicker, title, intro, light = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="max-w-3xl">
      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-amber-200" : "text-brass"}`}>{kicker}</p>
      <h2 id={id} className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-3 text-[17px] leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

const MAP_SRC = `https://maps.google.com/maps?saddr=${PT.t1.lat},${PT.t1.lon}&daddr=${PT.port.lat},${PT.port.lon}&output=embed`;

export function JeddahAirportPortView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: SEA }}>
        <Image src={P.t1.src} alt={P.t1.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b2f4a]/95 via-[#0b2f4a]/85 to-[#0b2f4a]/45" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <Link href="/jeddah/jeddah-islamic-port-to-jeddah-airport" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Port to airport instead <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#0b2f4a]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.t1.caption}</p>
        </div>
      </section>

      {/* ── Journey ── */}
      <section aria-labelledby="journey-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="journey-h" kicker="Flight to ship" title={c.journey.heading} intro={c.answer} />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {c.journey.steps.map((s, i) => (
              <li key={s.title} className={`rounded-2xl p-4 ${i === 5 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 5 ? { background: TEAL } : undefined}>
                <span className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${i === 5 ? "bg-white/15 text-amber-200" : "text-white"}`} style={i === 5 ? undefined : { background: SEA }}>
                  {i + 1}
                </span>
                <h3 className={`mt-3 font-bold ${i === 5 ? "" : "text-ink"}`}>{s.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${i === 5 ? "text-white/85" : "text-ink-soft"}`}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Timing ── */}
      <section aria-labelledby="timing-h" className="py-16 text-white" style={{ background: SEA }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="timing-h" kicker="Embarkation" title={c.timing.heading} light />
            {c.timing.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-white/85">
                {p}
              </p>
            ))}
          </div>
          <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-8">
            <h3 className="text-lg font-bold">Include in your request</h3>
            <ul className="mt-4 space-y-3">
              {c.timing.checklist.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0" style={{ color: TEAL }} aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Arrival at port ── */}
      <section aria-labelledby="arrive-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <Head id="arrive-h" kicker="Drop-off" title={c.arrival.heading} />
            {c.arrival.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-ink-soft">
              <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.arrival.airport}
            </p>
            <Link href={c.arrival.link.href} className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-offwhite px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
              {c.arrival.link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <figure className="m-0">
            <div className="relative aspect-[3/1] w-full overflow-hidden rounded-3xl">
              <Image src={P.port.src} alt={P.port.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.port.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Road + map ── */}
      <section aria-labelledby="road-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Head id="road-h" kicker="Across the city" title={c.road.heading} intro={c.road.text} />
            <figure className="m-0 mt-6">
              <div className="relative aspect-[3/1] w-full overflow-hidden rounded-2xl">
                <Image src={P.road.src} alt={P.road.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.road.caption}</figcaption>
            </figure>
          </div>
          <div>
            <div className="overflow-hidden rounded-3xl ring-1 ring-hairline">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  title="Indicative route map from King Abdulaziz International Airport Terminal 1 to Jeddah Islamic Port"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{c.road.mapNote}</p>
          </div>
        </div>
      </section>

      {/* ── Who + vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {c.who.map((w, i) => (
              <div key={w.title} className={`rounded-3xl p-6 ${i === 0 ? "text-white" : "ring-1 ring-hairline"}`} style={{ background: i === 0 ? TEAL : FOAM }}>
                {i === 0 ? <Ship className="size-7 text-amber-200" aria-hidden="true" /> : <Anchor className="size-7" style={{ color: TEAL }} aria-hidden="true" />}
                <h3 className={`mt-3 text-xl font-bold ${i === 0 ? "" : "text-ink"}`}>{w.title}</h3>
                <p className={`mt-2 leading-relaxed ${i === 0 ? "text-white/90" : "text-ink-soft"}`}>{w.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((v) => (
                <li key={v.id} className="flex items-start gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                  <Users className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-ink">{v.name}</p>
                    <p className="text-sm text-ink-soft">{v.passengers} · {v.luggage}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex gap-2.5 text-sm text-ink-soft">
              <Baby className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.vehicles.childSeats}
            </p>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section aria-labelledby="rel-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker="More transfers" title="Related port and airport transfers" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex h-full flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                  <span>
                    <span className="block font-bold text-ink">{r.name}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                  </span>
                  <ArrowRight className="mt-3 size-4 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Form ── */}
      <section aria-labelledby="quote-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div id="quote" className="grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: SEA }}>
            <div>
              <h2 id="quote-h" className="text-2xl font-bold tracking-tight">Request your airport-to-port quotation</h2>
              <p className="mt-3 leading-relaxed text-white/80">Add your ship, port check-in time and terminal in the message, together with your flight.</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-amber-200" aria-hidden="true" /> Jeddah Airport → Jeddah Islamic Port
              </p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Jeddah port transfer"
                route="Jeddah Airport to Jeddah Islamic Port"
                defaultPickup="Jeddah Airport"
                defaultDropoff="Jeddah Islamic Port"
                dropoffPlaceholder={c.form.dropoffPlaceholder}
                messagePlaceholder={c.form.messagePlaceholder}
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Airport to port questions" />
          <div className="mt-8 max-w-4xl divide-y divide-hairline rounded-2xl bg-white px-5 ring-1 ring-hairline sm:px-8">
            {faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 marker:hidden">
                  <h3 className="text-base font-semibold text-ink">{f.question}</h3>
                  <ChevronDown className="mt-0.5 size-5 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 text-white" style={{ background: SEA }}>
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.final.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{c.final.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
