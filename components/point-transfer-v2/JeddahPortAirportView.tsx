import Image from "next/image";
import Link from "next/link";
import { Anchor, ArrowRight, Baby, Car, ChevronDown, Clock, Info, MapPin, MessageCircle, Plane, Send, Ship, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { JPORT as c, JPORT_PHOTOS as P, JPORT_POINTS as PT } from "@/data/jeddah-port-to-airport";
import { whatsappLink } from "@/lib/site";

/**
 * /jeddah/jeddah-islamic-port-to-jeddah-airport — "ship to flight" layout:
 * port hero with a facts strip, a four-step ship → airport sequence (drive
 * time clearly separated from disembarkation), the timing section with the
 * details checklist, meeting at the port, the road with an indicative map,
 * passenger and crew cards, vehicles from data/vehicles.ts, related port and
 * airport transfers, booking steps with the shared QuoteForm, FAQs and a
 * closing CTA. Photo credits are listed on /image-credits.
 * Copy: data/jeddah-port-to-airport.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Jeddah Islamic Port to Jeddah Airport.";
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

const MAP_SRC = `https://maps.google.com/maps?saddr=${PT.port.lat},${PT.port.lon}&daddr=${PT.t1.lat},${PT.t1.lon}&output=embed`;
const STEP_ICONS = [Ship, Anchor, Car, Plane];

export function JeddahPortAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: SEA }}>
        <Image src={P.port.src} alt={P.port.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b2f4a]/95 via-[#0b2f4a]/80 to-[#0b2f4a]/35" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <Link href="/jeddah/jeddah-airport-to-jeddah-islamic-port" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Airport to port instead <ArrowRight className="size-4" aria-hidden="true" />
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
          <p className="mt-3 text-xs text-white/60">{P.port.caption}</p>
        </div>
      </section>

      {/* ── At a glance ── */}
      <section aria-labelledby="glance-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="glance-h" kicker="Ship to flight" title={c.glance.heading} intro={c.glance.answer} />
          <ol className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.glance.steps.map((s, i) => {
              const Icon = STEP_ICONS[i];
              const drive = i >= 2;
              return (
                <li key={s.title} className={`rounded-2xl p-5 ${drive ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={drive ? { background: i === 2 ? TEAL : SEA } : undefined}>
                  <div className="flex items-center gap-3">
                    <span className={`flex size-9 items-center justify-center rounded-full ${drive ? "bg-white/15" : ""}`} style={drive ? undefined : { background: FOAM }}>
                      <Icon className={`size-5 ${drive ? "text-amber-200" : "text-brass"}`} aria-hidden="true" />
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider ${drive ? "text-white/70" : "text-ink-muted"}`}>Step {i + 1}</span>
                  </div>
                  <h3 className={`mt-3 font-bold ${drive ? "" : "text-ink"}`}>{s.title}</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${drive ? "text-white/85" : "text-ink-soft"}`}>{s.text}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-3 grid gap-4 text-xs font-semibold uppercase tracking-wider sm:grid-cols-2">
            <p className="text-ink-muted">Steps 1–2 · ship and port schedule</p>
            <p style={{ color: TEAL }}>Steps 3–4 · your private transfer</p>
          </div>
          <p className="mt-5 flex gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.glance.note}
          </p>
        </div>
      </section>

      {/* ── Timing ── */}
      <section aria-labelledby="timing-h" className="py-16 text-white" style={{ background: SEA }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="timing-h" kicker="The key to this journey" title={c.timing.heading} intro={c.timing.intro} light />
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">{c.timing.how}</p>
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-white/75">
              <Plane className="mt-0.5 size-4 shrink-0 text-amber-200" aria-hidden="true" /> {c.timing.flights}
            </p>
            <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-white/75">
              <Info className="mt-0.5 size-4 shrink-0 text-amber-200" aria-hidden="true" /> {c.timing.terminal}
            </p>
          </div>
          <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-8">
            <h3 className="text-lg font-bold">{c.timing.ask.title}</h3>
            <ol className="mt-4 space-y-3">
              {c.timing.ask.items.map((it, i) => (
                <li key={it} className="flex items-start gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: TEAL }}>
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{it}</span>
                </li>
              ))}
            </ol>
            <a href="#quote" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:bg-ink hover:text-white">
              <Send className="size-4" aria-hidden="true" /> Add them to your request
            </a>
          </div>
        </div>
      </section>

      {/* ── Meeting ── */}
      <section aria-labelledby="meet-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <Head id="meet-h" kicker="Pickup" title={c.meeting.heading} />
            {c.meeting.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <Link href={c.meeting.link.href} className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-offwhite px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
              {c.meeting.link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl p-6 sm:p-8" style={{ background: FOAM }}>
            <MapPin className="size-7" style={{ color: TEAL }} aria-hidden="true" />
            <p className="mt-3 text-lg font-bold text-ink">Your pickup point is confirmed with you</p>
            <p className="mt-2 leading-relaxed text-ink-soft">Ship → terminal or berth → pickup information from your cruise line or ship&apos;s agent → meeting point agreed before the day.</p>
          </div>
        </div>
      </section>

      {/* ── Road + map ── */}
      <section aria-labelledby="road-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Head id="road-h" kicker="Across the city" title={c.road.heading} />
            {c.road.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <figure className="m-0 mt-6">
              <div className="relative aspect-[3/1] w-full overflow-hidden rounded-2xl">
                <Image src={P.road.src} alt={P.road.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.road.caption}</figcaption>
            </figure>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-bold text-ink">
              <MapPin className="size-5 text-brass" aria-hidden="true" /> {c.road.map.heading}
            </h3>
            <div className="mt-3 overflow-hidden rounded-3xl ring-1 ring-hairline">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  title="Indicative route map from Jeddah Islamic Port to King Abdulaziz International Airport Terminal 1"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{c.road.map.note}</p>
            <figure className="m-0 mt-6">
              <div className="relative aspect-[7/3] w-full overflow-hidden rounded-2xl">
                <Image src={P.t1.src} alt={P.t1.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.t1.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Who ── */}
      <section aria-labelledby="who-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="who-h" kicker="Passengers and crew" title={c.who.heading} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.who.cards.map((card, i) => (
              <div key={card.title} className={`rounded-3xl p-6 sm:p-8 ${i === 0 ? "text-white" : "ring-1 ring-hairline"}`} style={{ background: i === 0 ? TEAL : FOAM }}>
                {i === 0 ? <Ship className="size-7 text-amber-200" aria-hidden="true" /> : <Anchor className="size-7" style={{ color: TEAL }} aria-hidden="true" />}
                <h3 className={`mt-3 text-xl font-bold ${i === 0 ? "" : "text-ink"}`}>{card.title}</h3>
                <p className={`mt-2 leading-relaxed ${i === 0 ? "text-white/90" : "text-ink-soft"}`}>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <Users className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">{v.name}</p>
                  <p className="text-sm text-ink-soft">{v.passengers} · {v.luggage}</p>
                  <p className="text-xs text-ink-muted">e.g. {v.examples}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex gap-2.5 text-sm text-ink-soft">
            <Baby className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.vehicles.childSeats}
          </p>
        </div>
      </section>

      {/* ── Related ── */}
      <section aria-labelledby="rel-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker="More transfers" title={c.related.heading} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex h-full flex-col justify-between rounded-2xl bg-offwhite p-5 ring-1 ring-hairline transition hover:ring-brass">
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

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: TEAL }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: SEA }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your port-to-airport quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Add your ship, expected clearance time and flight in the message, and we will review your pickup.</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-amber-200" aria-hidden="true" /> Jeddah Islamic Port → Jeddah Airport
              </p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Jeddah port transfer"
                route="Jeddah Islamic Port to Jeddah Airport"
                defaultPickup="Jeddah Islamic Port"
                defaultDropoff="Jeddah Airport"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Port to airport questions" />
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
      <section className="relative isolate overflow-hidden py-20 text-white" style={{ background: SEA }}>
        <Image src={P.port.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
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
