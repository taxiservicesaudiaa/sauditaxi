import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, BookOpen, Building2, Car, ChevronDown, Compass, Globe2, Hotel, Landmark, MapPin, MessageCircle, Plane, Route as RouteIcon, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { RYH as c, RYH_PHOTOS as P, type RyhPhoto } from "@/data/riyadh-city-hub";
import { whatsappLink } from "@/lib/site";

/**
 * /cities/riyadh — Riyadh city hub: an editorial guide and navigation page
 * (districts, landmarks, airport, hotel areas with the existing hotel
 * directory, journeys within the city, intercity and border connections,
 * vehicles, booking, guides, FAQs). Copy: data/riyadh-city-hub.ts. Photo
 * credits are listed on /image-credits.
 */

export type RyhHotelRow = {
  slug: string;
  name: string;
  area: string;
  stars: number;
  distanceKm: number | null;
  durationMin: number | null;
  quoteHref: string;
};

const WA = "Hello! I'd like a quotation for a private transfer in Riyadh.";
const NAVY = "#0f1e33";
const SAND = "#f5efe4";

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

function Pic({ p, ratio, sizes, priority = false }: { p: RyhPhoto; ratio: string; sizes: string; priority?: boolean }) {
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

export function RiyadhCityHubView({ faqs, crumbs, hotels }: { faqs: Faq[]; crumbs: Crumb[]; hotels: RyhHotelRow[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: NAVY }}>
        <Image src={P.skyline.src} alt={P.skyline.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f1e33]/95 via-[#0f1e33]/75 to-[#0f1e33]/25" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh Quote
            </a>
            <a href="#explore" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Explore Riyadh transfers <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#0f1e33]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.skyline.caption}</p>
        </div>
      </section>

      {/* ── On this page ── */}
      <nav aria-label="On this page" className="border-b border-hairline bg-white">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:px-8">
          {[
            ["#districts", "Districts"],
            ["#landmarks", "Landmarks"],
            ["#airport", "Airport"],
            ["#hotels", "Hotels"],
            ["#explore", "Transfers"],
            ["#intercity", "Intercity"],
            ["#border", "Borders"],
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
      <section aria-labelledby="story-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:px-8">
          <div>
            <Head id="story-h" kicker="The capital" title={c.story.heading} />
            {c.story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
          <figure className="m-0">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.turaif} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{P.turaif.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Districts ── */}
      <section id="districts" aria-labelledby="districts-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="districts-h" kicker="Where things are" title={c.districts.heading} intro={c.districts.intro} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.districts.items.map((d) => (
              <li key={d.name} className="flex flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                <Pic p={P[d.photo]} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                    <MapPin className="size-4 text-brass" aria-hidden="true" /> {d.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-brass">{d.why}</p>
                  {"link" in d && d.link ? (
                    <Link href={d.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
                      {d.link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Landmarks ── */}
      <section id="landmarks" aria-labelledby="landmarks-h" className="scroll-mt-28 py-16 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="landmarks-h" kicker="What to see" title={c.landmarks.heading} intro={c.landmarks.intro} light />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.landmarks.items.map((l) => (
              <li key={l.name} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <Pic p={P[l.photo]} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" />
                <div className="p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <Landmark className="size-4 text-amber-200" aria-hidden="true" /> {l.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-200">{l.area}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{l.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Airport ── */}
      <section id="airport" aria-labelledby="airport-h" className="scroll-mt-28 bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <figure className="m-0">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.airport} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{P.airport.caption}</figcaption>
          </figure>
          <div>
            <Head id="airport-h" kicker="King Khalid International (RUH)" title={c.airport.heading} intro={c.airport.text} />
            <div className="mt-5 flex flex-wrap gap-2">
              {c.airport.links.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hotels ── */}
      <section id="hotels" aria-labelledby="hotels-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="hotels-h" kicker="Where to stay" title={c.hotels.heading} intro={c.hotels.intro} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.hotels.areas.map((a) => (
              <li key={a.name} className="rounded-2xl p-5" style={{ background: SAND }}>
                <Hotel className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{a.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-xl font-bold text-ink">{c.hotels.directoryHeading}</h3>
          <p className="mt-2 max-w-3xl text-ink-soft">{c.hotels.directoryIntro}</p>
          <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white/80" style={{ background: NAVY }}>
                  <th scope="col" className="px-4 py-3">Hotel</th>
                  <th scope="col" className="px-4 py-3">Area</th>
                  <th scope="col" className="px-4 py-3">Stars</th>
                  <th scope="col" className="px-4 py-3">From RUH (approx.)</th>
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

      {/* ── Within Riyadh ── */}
      <section id="explore" aria-labelledby="within-h" className="scroll-mt-28 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="within-h" kicker="Around the city" title={c.within.heading} intro={c.within.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.within.items.map((it) => (
              <li key={it.title} className="flex gap-3 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <Car className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                <span>
                  <span className="block font-bold text-ink">{it.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{it.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chip href={c.within.link.href} label={c.within.link.label} />
          </div>
        </div>
      </section>

      {/* ── Intercity ── */}
      <section id="intercity" aria-labelledby="intercity-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="intercity-h" kicker="Beyond Riyadh" title={c.intercity.heading} intro={c.intercity.intro} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.intercity.groups.map((g) => (
              <div key={g.dir} className="rounded-3xl bg-offwhite p-5 ring-1 ring-hairline">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass">
                  <Compass className="size-4" aria-hidden="true" /> {g.dir}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                        <span>Riyadh to {l.label}</span>
                        <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Border ── */}
      <section id="border" aria-labelledby="border-h" className="scroll-mt-28 py-16 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="border-h" kicker="International" title={c.border.heading} intro={c.border.intro} light />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[c.border.saudiSide, c.border.across].map((grp, i) => (
              <div key={grp.title} className="rounded-3xl border border-white/15 bg-white/5 p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  {i === 0 ? <RouteIcon className="size-5 text-amber-200" aria-hidden="true" /> : <Globe2 className="size-5 text-amber-200" aria-hidden="true" />} {grp.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {grp.links.map((l) => (
                    <Chip key={l.href} href={l.href} label={`Riyadh to ${l.label}`} light />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Chip href={c.border.hub.href} label={c.border.hub.label} light />
          </div>
        </div>
      </section>

      {/* ── Vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <p className="flex items-center gap-2 font-bold text-ink">
                  <Car className="size-5 text-brass" aria-hidden="true" /> {v.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{v.passengers} · {v.luggage}</p>
                <p className="text-xs text-ink-muted">e.g. {v.examples}</p>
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
      <section aria-labelledby="book-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full font-bold text-white" style={{ background: NAVY }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: NAVY }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Riyadh quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Pickup, destination, date and passengers are enough to start.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
              <div className="mt-8 flex flex-col gap-2 text-sm">
                <Link href="/taxi-service/riyadh" className="inline-flex items-center gap-2 text-white/80 hover:text-amber-200">
                  <Building2 className="size-4" aria-hidden="true" /> Riyadh private transfer service
                </Link>
                <Link href="/airport-transfer/riyadh-airport" className="inline-flex items-center gap-2 text-white/80 hover:text-amber-200">
                  <Plane className="size-4" aria-hidden="true" /> Riyadh Airport transfers
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Riyadh transfer"
                city="Riyadh"
                defaultPickup="Riyadh"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="airport"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Guides ── */}
      <section aria-labelledby="guides-h" className="bg-offwhite py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="guides-h" className="flex items-center gap-2 text-xl font-bold text-ink">
            <BookOpen className="size-5 text-brass" aria-hidden="true" /> Riyadh travel guides
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.guides.map((g) => (
              <Chip key={g.href} href={g.href} label={g.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Riyadh questions" />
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
      <section className="relative isolate overflow-hidden py-20 text-white" style={{ background: NAVY }}>
        <Image src={P.kafd.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.final.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{c.final.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh Quote
            </a>
            <Link href="/taxi-service/riyadh" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Riyadh transfer service <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
