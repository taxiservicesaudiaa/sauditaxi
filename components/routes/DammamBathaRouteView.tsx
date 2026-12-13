import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Briefcase, Car, Check, ChevronDown, Clock, ExternalLink, FileText, Flag, Info, MapPin, MessageCircle, Minus, Plane, Send, ShieldAlert, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { BATHA as c, BATHA_PHOTOS as P, BATHA_POINTS as PT } from "@/data/dammam-to-al-batha-route";
import { whatsappLink } from "@/lib/site";
import { HeroWhatsAppCta } from "@/components/routes/HeroWhatsAppCta";

/**
 * /routes/dammam-to-al-batha-border — "service boundary" layout: a Dammam hero
 * with a facts strip, a journey strip that visibly ends at the Saudi-side
 * facility (UAE side greyed out), covers / arranged-separately panels, the
 * Dammam vs Riyadh comparison, the road story with an indicative map, what
 * happens at Al Batha, documents with official links, who it suits, vehicles
 * from data/vehicles.ts, the complete-journey alternatives, booking steps with
 * the shared QuoteForm, FAQs and a closing CTA. Photo credits are listed on
 * /image-credits. Copy: data/dammam-to-al-batha-route.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Dammam to the Al Batha border (Saudi side).";
const GULF = "#0f2c3d";
const DESERT = "#b7792f";
const SAND = "#f6efe4";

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

const MAP_SRC = `https://maps.google.com/maps?saddr=${PT.dammam.lat},${PT.dammam.lon}&daddr=${PT.batha.lat},${PT.batha.lon}&output=embed`;

export function DammamBathaRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: GULF }}>
        <Image src={P.dammam.src} alt={P.dammam.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f2c3d]/95 via-[#0f2c3d]/85 to-[#0f2c3d]/45" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <a href="#complete" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Complete UAE journey options <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
              <HeroWhatsAppCta title={c.hero.h1} />
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#0f2c3d]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.dammam.caption}</p>
        </div>
      </section>

      {/* ── At a glance: service-boundary strip ── */}
      <section aria-labelledby="glance-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="glance-h" kicker="Dammam to Al Batha" title={c.glance.heading} intro={c.glance.answer} />
          <div className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1fr_1fr_auto_0.9fr] lg:items-stretch">
            {c.glance.stages.map((s, i) => (
              <div key={s.title} className={`relative rounded-2xl p-5 ${i === 2 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 2 ? { background: GULF } : undefined}>
                <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: i === 2 ? DESERT : GULF }}>
                  {i + 1}
                </span>
                <h3 className={`mt-3 font-bold ${i === 2 ? "" : "text-ink"}`}>{s.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${i === 2 ? "text-white/85" : "text-ink-soft"}`}>{s.text}</p>
                {i === 2 ? (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-midnight">
                    <Flag className="size-3.5" aria-hidden="true" /> Our transfer ends here
                  </p>
                ) : null}
              </div>
            ))}
            <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
              <div className="h-1 w-full border-t-2 border-dashed lg:h-full lg:w-1 lg:border-l-2 lg:border-t-0" style={{ borderColor: DESERT }} />
            </div>
            <div className="rounded-2xl border-2 border-dashed border-hairline p-5 text-ink-muted">
              <span className="flex size-8 items-center justify-center rounded-full bg-hairline text-ink-muted">
                <Minus className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-bold">{c.glance.uaeSide.title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{c.glance.uaeSide.text}</p>
            </div>
          </div>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            {c.glance.figures.map((f) => (
              <div key={f.k} className="rounded-xl bg-white px-4 py-3 ring-1 ring-hairline">
                <dt className="text-[11px] uppercase tracking-wider text-ink-muted">{f.k}</dt>
                <dd className="mt-1 font-semibold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.glance.note}
          </p>
        </div>
      </section>

      {/* ── Covers / separate ── */}
      <section aria-labelledby="covers-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="covers-h" kicker="Service scope" title={c.covers.heading} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: GULF }}>
              <h3 className="text-xl font-bold">{c.covers.ours.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.covers.ours.items.map((it) => (
                  <li key={it} className="flex gap-3 text-white/90">
                    <Check className="mt-0.5 size-5 shrink-0 text-amber-200" aria-hidden="true" /> {it}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-6 ring-1 ring-hairline sm:p-8" style={{ background: SAND }}>
              <h3 className="text-xl font-bold text-ink">{c.covers.separate.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.covers.separate.items.map((it) => (
                  <li key={it} className="flex gap-3 text-ink-soft">
                    <Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Compare ── */}
      <section aria-labelledby="compare-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
          <Head id="compare-h" kicker="Starting point" title={c.compare.heading} intro={c.compare.text} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.compare.cards.map((k, i) => {
              const inner = (
                <>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: i === 0 ? DESERT : undefined }}>{k.from}</p>
                  <p className="mt-2 text-lg font-bold text-ink">{k.fig}</p>
                  <p className="mt-1 text-sm text-ink-soft">{k.road}</p>
                  {k.href ? <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">See the Riyadh route <ArrowRight className="size-3.5" aria-hidden="true" /></span> : null}
                </>
              );
              return (
                <li key={k.from}>
                  {k.href ? (
                    <Link href={k.href} className="block h-full rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">{inner}</Link>
                  ) : (
                    <div className="h-full rounded-2xl border-2 bg-white p-5" style={{ borderColor: DESERT }}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Road story + map ── */}
      <section aria-labelledby="road-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Head id="road-h" kicker="On the road" title={c.road.heading} />
            {c.road.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-bold text-ink">
              <MapPin className="size-5 text-brass" aria-hidden="true" /> {c.road.map.heading}
            </h3>
            <div className="mt-3 overflow-hidden rounded-3xl ring-1 ring-hairline">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  title="Indicative route map from Dammam to the Al Batha border (Saudi side)"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{c.road.map.note}</p>
          </div>
        </div>
      </section>

      {/* ── At Al Batha ── */}
      <section aria-labelledby="border-h" className="py-16 text-white" style={{ background: GULF }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="border-h" kicker="The handover point" title={c.border.heading} light />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.border.steps.map((s, i) => (
              <li key={s.title} className={`rounded-2xl p-5 ${i === 0 ? "bg-white text-ink" : "border border-white/15 bg-white/5"}`}>
                <span className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${i === 0 ? "text-white" : "bg-white/10 text-amber-200"}`} style={i === 0 ? { background: DESERT } : undefined}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${i === 0 ? "text-ink-soft" : "text-white/75"}`}>{s.text}</p>
                {i === 0 ? <p className="mt-3 text-xs font-bold uppercase tracking-wider" style={{ color: DESERT }}>Our service</p> : <p className="mt-3 text-xs font-bold uppercase tracking-wider text-white/50">Authorities / your arrangements</p>}
              </li>
            ))}
          </ol>
          <p className="mt-6 flex max-w-4xl gap-2.5 text-[15px] leading-relaxed text-white/85">
            <Info className="mt-1 size-4 shrink-0 text-amber-200" aria-hidden="true" /> {c.border.note}
          </p>
          <p className="mt-3 flex max-w-4xl gap-2.5 text-sm text-white/70">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-200" aria-hidden="true" /> {c.border.status}
          </p>
        </div>
      </section>

      {/* ── Documents ── */}
      <section aria-labelledby="docs-h" className="py-16" style={{ background: SAND }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="docs-h" kicker="Before you travel" title={c.documents.heading} intro={c.documents.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.documents.items.map((d) => (
              <li key={d.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <FileText className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{d.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink">Official sources:</span>
            {c.documents.sources.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-muted">{c.documents.privacy}</p>
        </div>
      </section>

      {/* ── Who it suits ── */}
      <section aria-labelledby="suits-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="suits-h" kicker="Travellers" title={c.suits.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.suits.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                {i === 3 ? <Briefcase className="size-5 text-brass" aria-hidden="true" /> : <Users className="size-5 text-brass" aria-hidden="true" />}
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline sm:grid-cols-[0.8fr_1.2fr]">
            <div className="relative aspect-[4/3] w-full sm:h-full">
              <Image src={P.airport.src} alt={P.airport.alt} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h3 className="flex items-center gap-2 font-bold text-ink">
                <Plane className="size-5 text-brass" aria-hidden="true" /> Arriving at Dammam Airport first?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                King Fahd International Airport is about 365 km by road from Al Batha. You can give the airport as your pickup point in your request.
              </p>
              <div className="mt-4">
                <Chip href="/airport-transfer/dammam-airport" label="Dammam Airport transfers" />
              </div>
              <p className="mt-3 text-xs text-ink-muted">{P.airport.caption}</p>
            </div>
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
                <Car className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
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

      {/* ── Complete journey + related ── */}
      <section id="complete" aria-labelledby="complete-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="rounded-3xl p-6 ring-1 ring-hairline sm:p-8" style={{ background: SAND }}>
            <Head id="complete-h" kicker="Beyond the border" title={c.complete.heading} intro={c.complete.text} />
            <ul className="mt-6 space-y-3">
              {c.complete.options.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                    <span>
                      <span className="block text-lg font-bold text-ink">{o.name}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{o.text}</span>
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.complete.abuDhabi}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.complete.more.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">{c.related.heading}</h2>
            <ul className="mt-5 space-y-2">
              {c.related.items.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group flex items-center justify-between gap-3 rounded-xl bg-offwhite px-4 py-3 font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                    {r.label} <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full font-bold text-white" style={{ background: DESERT }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: GULF }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Al Batha quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Your Dammam pickup, date, time and passengers are enough to start. Mention your onward UAE plans in the message.</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-amber-200" aria-hidden="true" /> Dammam → Al Batha (Saudi side)
              </p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Dammam to Al Batha Border transfer"
                route="dammam-to-al-batha-border"
                defaultPickup="Dammam"
                defaultDropoff="Al Batha Border"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="airport"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Dammam to Al Batha questions" />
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
      <section className="py-20 text-white" style={{ background: GULF }}>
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
