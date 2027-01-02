import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Building2, Car, ChevronDown, Info, Luggage, MapPin, MessageCircle, Mountain, Plane, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { TUU_PAGE as c, TUU_PHOTOS as P, type TabukPhoto } from "@/data/tabuk-airport-page";
import { whatsappLink } from "@/lib/site";
import { FlightCancelledBox } from "@/components/airport-transfer/FlightCancelledBox";

/**
 * /airport-transfer/tabuk-airport — "north-west gateway" layout: a Tabuk
 * Castle hero with an airport facts strip, the arrival overview, photo route
 * cards from TUU, a NEOM section (destination-dependent figures, access note),
 * the AlUla onward journey, local and family notes, vehicle classes from
 * data/vehicles.ts, booking steps with the shared QuoteForm, FAQs and a
 * closing CTA. Photo credits are listed on /image-credits.
 * Copy: data/tabuk-airport-page.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Tabuk Airport (TUU).";
const BASALT = "#22262b";
const CLAY = "#a4552e";
const PLATEAU = "#f3ece2";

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

function Pic({ p, ratio, sizes, priority = false }: { p: TabukPhoto; ratio: string; sizes: string; priority?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden ${ratio}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

function Chip({ href, label, light = false }: { href: string; label: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={
        light
          ? "inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-sm font-semibold text-white transition hover:border-amber-200 hover:text-amber-200"
          : "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass"
      }
    >
      {label} <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export function TabukAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: BASALT }}>
        <Image src={P.castle.src} alt={P.castle.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#22262b]/95 via-[#22262b]/80 to-[#22262b]/35" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Tabuk Airport Quote
            </a>
            <Link href="/taxi-service/tabuk" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Tabuk City Transfers <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#22262b]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.castle.caption}</p>
        </div>
      </section>

      <FlightCancelledBox airport="tabuk-airport" />

      {/* ── Arriving ── */}
      <section aria-labelledby="arrive-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div>
            <Head id="arrive-h" kicker="Gateway to the north-west" title={c.arriving.heading} />
            {c.arriving.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <div className="mt-6">
              <Chip href={c.arriving.cityLink.href} label={c.arriving.cityLink.label} />
            </div>
          </div>
          <aside className="self-start rounded-3xl bg-white p-6 ring-1 ring-hairline">
            <p className="flex items-center gap-2 font-bold text-ink">
              <Plane className="size-5 text-brass" aria-hidden="true" /> Common journeys from TUU
            </p>
            <ul className="mt-4 space-y-2">
              {c.arriving.needs.map((n) => (
                <li key={n} className="flex items-center gap-2.5 text-ink-soft">
                  <span className="size-1.5 shrink-0 rounded-full" style={{ background: CLAY }} aria-hidden="true" /> {n}
                </li>
              ))}
            </ul>
            <p className="mt-5 flex gap-2.5 border-t border-hairline pt-4 text-sm leading-relaxed text-ink-soft">
              <Mountain className="mt-0.5 size-4 shrink-0" style={{ color: CLAY }} aria-hidden="true" />
              {c.arriving.climate}
            </p>
          </aside>
        </div>
      </section>

      {/* ── Popular routes ── */}
      <section aria-labelledby="routes-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="routes-h" kicker="From the airport" title={c.routes.heading} intro={c.routes.intro} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.routes.cards.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                  <Pic p={P[r.photo]} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brass">Tabuk Airport to</p>
                    <h3 className="mt-1 text-xl font-bold text-ink">{r.name}</h3>
                    <p className="mt-2 text-sm font-semibold" style={{ color: CLAY }}>{r.fig}</p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{r.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-brass">
                      Details <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.routes.more.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="flex items-center justify-between gap-4 rounded-2xl bg-offwhite px-5 py-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span>
                    <span className="block font-bold text-ink">{m.label}</span>
                    <span className="text-sm text-ink-soft">{m.fig}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-brass" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── NEOM ── */}
      <section aria-labelledby="neom-h" className="py-16 text-white" style={{ background: BASALT }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8">
          <figure className="m-0 lg:order-2">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.lawz} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-white/60">{P.lawz.caption}</figcaption>
          </figure>
          <div>
            <Head id="neom-h" kicker="NEOM" title={c.neom.heading} light />
            {c.neom.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-white/85">
                {p}
              </p>
            ))}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.neom.examples.map((e) => (
                <li key={e.name} className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <p className="flex items-center gap-2 font-bold">
                    <MapPin className="size-4 text-amber-200" aria-hidden="true" /> {e.name}
                  </p>
                  <p className="mt-1 text-sm text-white/75">From TUU: {e.fig}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-white/75">
              <Info className="mt-0.5 size-4 shrink-0 text-amber-200" aria-hidden="true" />
              {c.neom.access}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {c.neom.links.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} light />
              ))}
            </div>
            <p className="mt-3 text-xs text-white/60">{c.neom.bayNote}</p>
          </div>
        </div>
      </section>

      {/* ── AlUla ── */}
      <section aria-labelledby="alula-h" className="py-16" style={{ background: PLATEAU }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8">
          <figure className="m-0">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.hegra} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{P.hegra.caption}</figcaption>
          </figure>
          <div>
            <Head id="alula-h" kicker="Onward to AlUla" title={c.alula.heading} />
            {c.alula.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              {c.alula.links.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Local + families ── */}
      <section aria-labelledby="local-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-offwhite p-6 sm:p-8">
            <Building2 className="size-7 text-brass" aria-hidden="true" />
            <h2 id="local-h" className="mt-3 text-2xl font-bold tracking-tight text-ink">{c.local.heading}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{c.local.text}</p>
            <div className="mt-5">
              <Chip href={c.local.link.href} label={c.local.link.label} />
            </div>
          </div>
          <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: CLAY }}>
            <Users className="size-7 text-amber-100" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold tracking-tight">{c.families.heading}</h2>
            <p className="mt-3 leading-relaxed text-white/90">{c.families.text}</p>
            <p className="mt-4 flex gap-2.5 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed">
              <Baby className="mt-0.5 size-4 shrink-0 text-amber-100" aria-hidden="true" />
              {c.families.childSeats}
            </p>
          </div>
        </div>
      </section>

      {/* ── Vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <div className="flex items-center gap-2">
                  <Car className="size-5 text-brass" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-ink">{v.name}</h3>
                </div>
                <p className="mt-1 text-xs text-ink-muted">e.g. {v.examples}</p>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink">
                  <span className="inline-flex items-center gap-1.5"><Users className="size-4 text-brass" aria-hidden="true" /> {v.passengers}</span>
                  <span className="inline-flex items-center gap-1.5"><Luggage className="size-4 text-brass" aria-hidden="true" /> {v.luggage}</span>
                </p>
                {c.vehicles.fit[v.id] ? <p className="mt-2 text-sm text-ink-soft">{c.vehicles.fit[v.id]}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full font-bold text-white" style={{ background: CLAY }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: BASALT }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Tabuk Airport quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Your flight, destination, date and passengers are enough to start. For NEOM, add the exact site or a map pin.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Tabuk Airport transfer"
                city="Tabuk"
                defaultPickup="Tabuk Regional Airport (TUU)"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Tabuk Airport transfer questions" />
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
      <section className="relative isolate overflow-hidden py-20 text-white" style={{ background: BASALT }}>
        <Image src={P.lawz.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.final.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{c.final.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Tabuk Airport Quote
            </a>
            <Link href="/taxi-service/tabuk" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Tabuk City Transfers <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
