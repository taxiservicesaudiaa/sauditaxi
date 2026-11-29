import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, BookOpen, Car, ChevronDown, Hotel, Info, Landmark, MapPin, MessageCircle, Plane, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { MED_HUB as c, MED_PHOTOS as P, type MedPhoto } from "@/data/madinah-city-hub";
import { whatsappLink } from "@/lib/site";

/**
 * /cities/madinah — Madinah city hub: story, the Prophet's Mosque and Central
 * Area, important places (with respectful text-only cards where no photo is
 * appropriate), Ziyarat, arrival, hotel areas with the existing hotel
 * directory, getting around, Umrah and Hajj visitors, intercity routes,
 * vehicles, booking with the shared QuoteForm, guides, FAQs and a closing CTA.
 * Copy: data/madinah-city-hub.ts. Photo credits are listed on /image-credits.
 */

export type MedHotelRow = { slug: string; name: string; area: string; stars: number; distanceKm: number | null; durationMin: number | null; quoteHref: string };
export type MedGuide = { slug: string; title: string; excerpt?: string | null };

const WA = "Hello! I'd like a quotation for a private transfer in Madinah.";
const NIGHT = "#0e2a26";
const GREEN = "#1d5b4f";
const IVORY = "#f6f2ea";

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

function Pic({ p, ratio, sizes, priority = false }: { p: MedPhoto; ratio: string; sizes: string; priority?: boolean }) {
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

export function MadinahCityHubView({ faqs, crumbs, hotels, guides }: { faqs: Faq[]; crumbs: Crumb[]; hotels: MedHotelRow[]; guides: MedGuide[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: NIGHT }}>
        <Image src={P.plaza.src} alt={P.plaza.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0e2a26]/95 via-[#0e2a26]/80 to-[#0e2a26]/30" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Madinah Quote
            </a>
            <a href="#places" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Explore Madinah <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#0e2a26]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.plaza.caption}</p>
        </div>
      </section>

      {/* ── On this page ── */}
      <nav aria-label="On this page" className="border-b border-hairline bg-white">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:px-8">
          {[
            ["#central", "Central Area"],
            ["#places", "Places to visit"],
            ["#ziyarat", "Ziyarat"],
            ["#arrival", "Arriving"],
            ["#hotels", "Hotels"],
            ["#pilgrims", "Umrah & Hajj"],
            ["#intercity", "Other cities"],
            ["#quote", "Quote"],
          ].map(([href, label]) => (
            <li key={href} className="shrink-0">
              <a href={href} className="inline-flex rounded-full bg-offwhite px-3 py-1.5 font-semibold text-ink ring-1 ring-hairline hover:ring-brass">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Story ── */}
      <section aria-labelledby="story-h" className="py-16" style={{ background: IVORY }}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Head id="story-h" kicker="Al-Madinah al-Munawwarah" title={c.story.heading} />
          {c.story.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* ── Central Area ── */}
      <section id="central" aria-labelledby="central-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <figure className="m-0">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.aerial} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{P.aerial.caption}</figcaption>
          </figure>
          <div>
            <Head id="central-h" kicker="The Haram" title={c.central.heading} />
            {c.central.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Places ── */}
      <section id="places" aria-labelledby="places-h" className="scroll-mt-28 py-16 text-white" style={{ background: NIGHT }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="places-h" kicker="Places to visit" title={c.places.heading} intro={c.places.intro} light />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.places.items.map((pl) => (
              <li key={pl.name} className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <Pic p={P[pl.photo]} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <Landmark className="size-4 text-amber-200" aria-hidden="true" /> {pl.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-200">{pl.where}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">{pl.text}</p>
                  {"link" in pl && pl.link ? (
                    <Link href={pl.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-200 hover:text-white">
                      {pl.link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {c.places.more.map((m) => (
              <li key={m.name} className="rounded-2xl border border-white/10 p-5">
                <h3 className="font-bold">{m.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{m.text}</p>
                {"link" in m && m.link ? (
                  <Link href={m.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-200 hover:text-white">
                    {m.link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Ziyarat ── */}
      <section id="ziyarat" aria-labelledby="ziyarat-h" className="scroll-mt-28 py-16" style={{ background: IVORY }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-10">
            <Head id="ziyarat-h" kicker="Ziyarat" title={c.ziyarat.heading} />
            {c.ziyarat.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <Link href={c.ziyarat.link.href} className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: GREEN }}>
              {c.ziyarat.link.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Arrival ── */}
      <section id="arrival" aria-labelledby="arrival-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[auto_1fr] lg:items-start lg:px-8">
          <div className="flex size-16 items-center justify-center rounded-2xl" style={{ background: IVORY }}>
            <Plane className="size-8 text-brass" aria-hidden="true" />
          </div>
          <div>
            <Head id="arrival-h" kicker="By air or rail" title={c.arrival.heading} intro={c.arrival.text} />
            <div className="mt-5 flex flex-wrap gap-2">
              {c.arrival.links.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hotels ── */}
      <section id="hotels" aria-labelledby="hotels-h" className="scroll-mt-28 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="hotels-h" kicker="Where to stay" title={c.hotels.heading} intro={c.hotels.intro} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.hotels.areas.map((a) => (
              <li key={a.name} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <Hotel className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{a.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-xl font-bold text-ink">{c.hotels.directoryHeading}</h3>
          <p className="mt-2 max-w-3xl text-ink-soft">{c.hotels.directoryIntro}</p>
          <div className="mt-5 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white/80" style={{ background: NIGHT }}>
                  <th scope="col" className="px-4 py-3">Hotel</th>
                  <th scope="col" className="px-4 py-3">Area</th>
                  <th scope="col" className="px-4 py-3">Stars</th>
                  <th scope="col" className="px-4 py-3">From MED (approx.)</th>
                  <th scope="col" className="px-4 py-3">Quote</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h) => (
                  <tr key={h.slug} className="border-b border-hairline last:border-0 even:bg-offwhite">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">{h.name}</th>
                    <td className="px-4 py-3 text-ink-soft">{h.area}</td>
                    <td className="px-4 py-3 text-ink-soft">{h.stars}★</td>
                    <td className="px-4 py-3 text-ink-soft">
                      {h.distanceKm == null ? "Confirmed in quotation" : `${h.distanceKm} km${h.durationMin == null ? "" : ` · ${h.durationMin} min`}`}
                    </td>
                    <td className="px-4 py-3">
                      <Link href={h.quoteHref} className="font-semibold text-midnight underline decoration-brass/50 decoration-dotted underline-offset-2 hover:text-brass">
                        Get a quote
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Getting around ── */}
      <section aria-labelledby="around-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="around-h" kicker="In the city" title={c.around.heading} intro={c.around.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.around.items.map((it) => (
              <li key={it.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <Car className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{it.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{it.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chip href={c.around.link.href} label={c.around.link.label} />
          </div>
        </div>
      </section>

      {/* ── Pilgrims ── */}
      <section id="pilgrims" aria-labelledby="pilgrims-h" className="scroll-mt-28 py-16 text-white" style={{ background: GREEN }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pilgrims-h" kicker="Umrah and Hajj" title={c.pilgrims.heading} intro={c.pilgrims.intro} light />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.pilgrims.items.map((it) => (
              <li key={it.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <MapPin className="size-5 text-amber-200" aria-hidden="true" />
                <h3 className="mt-2 font-bold">{it.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{it.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.pilgrims.links.map((l) => (
              <Chip key={l.href} href={l.href} label={l.label} light />
            ))}
          </div>
        </div>
      </section>

      {/* ── Intercity ── */}
      <section id="intercity" aria-labelledby="intercity-h" className="scroll-mt-28 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="intercity-h" kicker="Beyond Madinah" title={c.intercity.heading} intro={c.intercity.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.intercity.routes.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                  <span>
                    <span className="block text-lg font-bold text-ink">Madinah to {r.name}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2 text-sm text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
            <Link href={c.intercity.arriving.href} className="font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
              {c.intercity.arriving.label}
            </Link>
          </p>
        </div>
      </section>

      {/* ── Vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <p className="flex items-center gap-2 font-bold text-ink">
                  <Users className="size-5 text-brass" aria-hidden="true" /> {v.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{v.passengers} · {v.luggage}</p>
                {c.vehicles.fit[v.id] ? <p className="mt-2 text-sm text-ink-soft">{c.vehicles.fit[v.id]}</p> : null}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex gap-2.5 text-sm text-ink-soft">
            <Baby className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.vehicles.childSeats}
          </p>
        </div>
      </section>

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full font-bold text-white" style={{ background: GREEN }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: NIGHT }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Madinah quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Pickup, destination, date and passengers are enough to start.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Madinah transfer"
                city="Madinah"
                defaultPickup="Madinah"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="airport"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Guides ── */}
      {guides.length > 0 ? (
        <section aria-labelledby="guides-h" className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 id="guides-h" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-ink">
              <BookOpen className="size-6 text-brass" aria-hidden="true" /> {c.guides.heading}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className="group block h-full rounded-2xl bg-offwhite p-5 ring-1 ring-hairline transition hover:ring-brass">
                    <span className="block font-bold text-ink">{g.title}</span>
                    {g.excerpt ? <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{g.excerpt}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Madinah questions" />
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
      <section className="py-20 text-white" style={{ background: NIGHT }}>
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.final.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{c.final.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Madinah Quote
            </a>
            <Link href="/airport-transfer/madinah-airport" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Madinah Airport Transfers
            </Link>
            <Link href="/ziyarat-taxi-service" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Ziyarat Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
