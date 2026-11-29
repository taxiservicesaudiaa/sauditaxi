import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ChevronDown, Clock, Info, Luggage, MapPin, MessageCircle, Plane, Send, ShoppingBag, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { RSM as c, RSM_PHOTOS as P, RSM_POINTS as PT } from "@/data/jeddah-airport-to-red-sea-mall";
import { whatsappLink } from "@/lib/site";

/**
 * /jeddah/jeddah-airport-to-red-sea-mall — "land, shop, move on" layout: mall
 * hero with a facts strip, why travellers go straight to the mall (with the
 * layover caution), what happens after landing, the drive with an indicative
 * map, what is at the mall, onward / waiting arrangements by quotation,
 * families and luggage with vehicles from data/vehicles.ts, related Jeddah
 * transfers, booking steps with the shared QuoteForm, FAQs and a closing CTA.
 * Copy: data/jeddah-airport-to-red-sea-mall.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Jeddah Airport to Red Sea Mall.";
const NIGHT = "#13243a";
const CORAL = "#c0573e";
const SHELL = "#fbf1ec";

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

const MAP_SRC = `https://maps.google.com/maps?saddr=${PT.t1.lat},${PT.t1.lon}&daddr=${PT.mall.lat},${PT.mall.lon}&output=embed`;

export function JeddahAirportRedSeaMallView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: NIGHT }}>
        <Image src={P.entrance.src} alt={P.entrance.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#13243a]/95 via-[#13243a]/80 to-[#13243a]/30" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <Link href="/airport-transfer/jeddah-airport" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              All Jeddah Airport transfers <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#13243a]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.entrance.caption}</p>
        </div>
      </section>

      {/* ── Why ── */}
      <section aria-labelledby="why-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="why-h" kicker="Airport to mall" title={c.why.heading} intro={c.answer} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.items.map((it) => (
              <li key={it.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <ShoppingBag className="size-5" style={{ color: CORAL }} aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{it.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{it.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex max-w-4xl gap-2.5 rounded-2xl p-4 text-sm leading-relaxed text-ink-soft" style={{ background: SHELL }}>
            <Clock className="mt-0.5 size-4 shrink-0" style={{ color: CORAL }} aria-hidden="true" /> {c.why.layover}
          </p>
        </div>
      </section>

      {/* ── After landing ── */}
      <section aria-labelledby="land-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="land-h" kicker="At Jeddah Airport" title={c.landing.heading} />
            <ol className="mt-6 space-y-3">
              {c.landing.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full font-bold text-white" style={{ background: NIGHT }}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{s.title}</span>
                    <span className="block text-sm text-ink-soft">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-ink-soft">
              <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.landing.note}
            </p>
          </div>
          <figure className="m-0">
            <div className="relative aspect-[7/3] w-full overflow-hidden rounded-3xl">
              <Image src={P.t1.src} alt={P.t1.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 flex items-center gap-1.5 text-xs text-ink-muted">
              <Plane className="size-3.5" aria-hidden="true" /> {P.t1.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Road + map ── */}
      <section aria-labelledby="road-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
          <Head id="road-h" kicker="The drive" title={c.road.heading} intro={c.road.text} />
          <div>
            <div className="overflow-hidden rounded-3xl ring-1 ring-hairline">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  title="Indicative route map from King Abdulaziz International Airport Terminal 1 to Red Sea Mall"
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

      {/* ── Mall + onward ── */}
      <section aria-labelledby="mall-h" className="py-16 text-white" style={{ background: NIGHT }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <figure className="m-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
                <Image src={P.interior.src} alt={P.interior.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-white/60">{P.interior.caption}</figcaption>
            </figure>
            <div>
              <Head id="mall-h" kicker="Red Sea Mall" title={c.mall.heading} intro={c.mall.text} light />
              <div className="mt-8 rounded-3xl p-6" style={{ background: CORAL }}>
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <MapPin className="size-5 text-amber-100" aria-hidden="true" /> {c.onward.heading}
                </h3>
                {c.onward.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-3 leading-relaxed text-white/90">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Families + vehicles ── */}
      <section aria-labelledby="fam-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fam-h" kicker="Vehicles" title={c.families.heading} intro={c.families.text} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="flex items-start gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                <Users className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">{v.name}</p>
                  <p className="flex items-center gap-1.5 text-sm text-ink-soft">
                    {v.passengers} · <Luggage className="size-3.5" aria-hidden="true" /> {v.luggage}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex gap-2.5 text-sm text-ink-soft">
            <Baby className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.families.childSeats}
          </p>
        </div>
      </section>

      {/* ── Related ── */}
      <section aria-labelledby="rel-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker="More in Jeddah" title="Related Jeddah transfers" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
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

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: CORAL }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: NIGHT }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Red Sea Mall quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Your flight, passengers and luggage are enough to start. Add any onward plans in the message.</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-amber-200" aria-hidden="true" /> Jeddah Airport → Red Sea Mall
              </p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Jeddah attraction transfer"
                route="Jeddah Airport to Red Sea Mall"
                defaultPickup="Jeddah Airport"
                defaultDropoff="Red Sea Mall"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Airport to Red Sea Mall questions" />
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
      <section className="relative isolate overflow-hidden py-20 text-white" style={{ background: NIGHT }}>
        <Image src={P.entrance.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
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
