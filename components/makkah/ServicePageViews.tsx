import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CircleCheck, CircleSlash, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { UMRAH, HAJJ, ZIYARAT } from "@/data/makkah-pages/service-pages";
import { ZiyaratPrices } from "@/components/makkah/ZiyaratPrices";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/**
 * Umrah, Hajj and Ziyarat service pages (report 86), each with its own layout:
 *  - UmrahServiceView: gate photo hero, itinerary ledger of linked legs, airport code cards, checklist.
 *  - HajjServiceView: light hero with the Mina photo, three-phase yes / no timeline, notes.
 *  - ZiyaratServiceView: two-city split (Makkah / Madinah) with photos and distances, three steps.
 */

type P = { faqs: Faq[]; crumbs: Crumb[] };

/* ── Umrah ──────────────────────────────────────────────────────────────── */
export function UmrahServiceView({ faqs, crumbs }: P) {
  const GREEN = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: GREEN }}>
        <Image src={MP.courtyard.src} alt={MP.courtyard.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{UMRAH.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{UMRAH.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{UMRAH.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Quote My Whole Umrah Trip
          </a>
          <p className="mt-6 text-xs text-white/55">{MP.courtyard.caption}</p>
        </div>
      </section>

      <section aria-labelledby="legs-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="legs-h" kicker="Your itinerary" title={UMRAH.legs.heading} />
          <ol className="mt-8 divide-y divide-hairline overflow-hidden rounded-2xl ring-1 ring-hairline">
            {UMRAH.legs.rows.map((r, i) => (
              <li key={r.leg}>
                <Link href={r.href} className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 px-4 py-4 transition hover:bg-offwhite sm:px-6">
                  <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: GREEN }}>{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-brass">{r.leg}</span>
                    <span className="text-sm text-ink-muted">{r.km} · {r.time}</span>
                  </span>
                  <ArrowRight className="size-5 text-brass transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-muted">{UMRAH.legs.note}</p>
        </div>
      </section>

      <section aria-labelledby="air-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="air-h" kicker="Arrivals" title={UMRAH.arrivals.heading} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {UMRAH.arrivals.items.map((a) => (
              <li key={a.code}>
                <Link href={a.href} className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="text-5xl font-bold tracking-tight" style={{ color: GREEN }}>{a.code}</span>
                  <span className="mt-1 font-bold text-ink">{a.name}</span>
                  <span className="mt-2 flex-1 text-ink-soft">{a.text}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass">Details <ArrowRight className="size-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="send-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={MP.nabawi} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <Head id="send-h" kicker="Quotation" title={UMRAH.send.heading} />
            <ul className="mt-6 space-y-3">
              {UMRAH.send.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0" style={{ color: GREEN }} aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/taxi-service/makkah" label="Rides around Makkah" />
              <Chip href="/cities/makkah" label="Transfers in Makkah" />
              <Chip href="/hajj-transport-service" label="Coming for Hajj?" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title="Request your Umrah transport quotation" text="Your flights, hotels and dates, and the journeys you need. One journey or the whole trip." bg={GREEN} wa="Hello! I'd like a quotation for transport for my Umrah trip." form={{ serviceType: "Umrah transport", pickup: "Jeddah Airport", dropoff: "Makkah hotel", dropoffPlaceholder: "Your hotel in Makkah", messagePlaceholder: "Other legs: Makkah to Madinah, Ziyarat, departure flight", flight: "always" }} />
        </div>
      </section>
      <FaqList faqs={faqs} title="Umrah transport questions" />
    </>
  );
}

/* ── Hajj ───────────────────────────────────────────────────────────────── */
export function HajjServiceView({ faqs, crumbs }: P) {
  const STONE = "#f3ede3";
  const INK = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(STONE)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{HAJJ.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{HAJJ.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{HAJJ.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: INK }}>
              <Send className="size-4" aria-hidden="true" /> Get a Quote for Before or After Hajj
            </a>
          </div>
          <Pic p={MP.minaTents} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
        </div>
      </section>

      <section aria-labelledby="ph-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ph-h" kicker="The season in three parts" title={HAJJ.phases.heading} />
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {HAJJ.phases.items.map((p) => (
              <li key={p.when} className={`rounded-3xl p-6 ${p.status === "yes" ? "bg-sand" : "bg-white ring-1 ring-hairline"}`}>
                <p className="flex items-center gap-2 text-sm font-bold" style={{ color: p.status === "yes" ? "#0b1726" : "#8a929c" }}>
                  {p.status === "yes" ? <CircleCheck className="size-5" aria-hidden="true" /> : <CircleSlash className="size-5" aria-hidden="true" />}
                  {p.when}
                </p>
                <h3 className="mt-3 text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="notes-h" className="py-16" style={{ background: STONE }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="notes-h" kicker="Before you book" title={HAJJ.notes.heading} />
            <ul className="mt-6 space-y-3">
              {HAJJ.notes.items.map((it) => (
                <li key={it} className="flex gap-3 rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Jeddah Airport to Makkah" />
              <Chip href="/routes/makkah-to-madinah" label="Makkah to Madinah" />
              <Chip href="/routes/makkah-to-jeddah-airport" label="Makkah to Jeddah Airport" />
              <Chip href="/umrah-taxi-service" label="Umrah transport" />
            </div>
          </div>
          <Pic p={MP.jamarat} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title="Request a quotation for before or after Hajj" text="Your flights, accommodation, dates, passengers and bags. We will tell you which journeys we can make." bg={INK} wa="Hello! I'd like a quotation for transfers before or after Hajj." form={{ serviceType: "Hajj season transfer", pickup: "Jeddah Airport", dropoff: "Makkah", dropoffPlaceholder: "Your accommodation", messagePlaceholder: "Dates, which journeys (arrival, Madinah, departure), group size", flight: "always" }} />
        </div>
      </section>
      <FaqList faqs={faqs} title="Hajj transport questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Ziyarat ────────────────────────────────────────────────────────────── */
export function ZiyaratServiceView({ faqs, crumbs }: P) {
  const MAROON = "#0b1726";
  const OLIVE = "#0b1726";
  return (
    <>
      <section className="text-white" style={{ background: "#0b1726" }}>
        <div className="mx-auto max-w-4xl px-4 pb-12 pt-28 text-center sm:px-6 sm:pt-32 lg:pt-36">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} onDark /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{ZIYARAT.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{ZIYARAT.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{ZIYARAT.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Plan My Ziyarat
          </a>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 sm:gap-3 sm:px-6 lg:px-8">
          <Pic p={MP.nour2024} ratio="aspect-[16/10]" sizes="50vw" priority rounded="sm:rounded-t-3xl" />
          <Pic p={MP.quba} ratio="aspect-[16/10]" sizes="50vw" priority rounded="sm:rounded-t-3xl" />
        </div>
      </section>

      <section aria-label="Ziyarat sites by city" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-3xl p-6 sm:p-8" style={{ background: "#f3ede3" }}>
            <h2 className="text-2xl font-bold" style={{ color: MAROON }}>{ZIYARAT.makkah.heading}</h2>
            <ul className="mt-5 divide-y divide-[#e7e2d8]">
              {ZIYARAT.makkah.items.map((s) => (
                <li key={s.name}>
                  <Link href={s.href} className="flex items-center justify-between gap-3 py-3 font-semibold text-ink hover:text-brass">
                    {s.name}
                    <span className="flex items-center gap-2 text-sm font-normal text-ink-muted">{s.km} <ArrowRight className="size-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={ZIYARAT.makkah.tour.href} className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: MAROON }}>
              {ZIYARAT.makkah.tour.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-sm text-ink-muted">{ZIYARAT.makkah.note}</p>
          </div>
          <div className="rounded-3xl p-6 sm:p-8" style={{ background: "#f3ede3" }}>
            <h2 className="text-2xl font-bold" style={{ color: OLIVE }}>{ZIYARAT.madinah.heading}</h2>
            <ul className="mt-5 divide-y divide-[#e7e2d8]">
              {ZIYARAT.madinah.items.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-3 py-3 font-semibold text-ink">
                  {s.name}
                  <span className="text-sm font-normal text-ink-muted">{s.km}</span>
                </li>
              ))}
            </ul>
            <Link href={ZIYARAT.madinah.link.href} className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: OLIVE }}>
              {ZIYARAT.madinah.link.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-sm text-ink-muted">{ZIYARAT.madinah.note}</p>
          </div>
        </div>
      </section>

      <ZiyaratPrices path={ZIYARAT.path} city="both" />

      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker="Booking" title={ZIYARAT.how.heading} />
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {ZIYARAT.how.items.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <span className="text-4xl font-bold text-brass">{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Pic p={MP.arafat} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" rounded="rounded-2xl" caption />
            <Pic p={MP.nabawiGate} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" rounded="rounded-2xl" caption />
            <Pic p={MP.thawr} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" rounded="rounded-2xl" caption />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title="Request your Ziyarat quotation" text="Your hotel, the city, the date and time, how many of you and the places you want to see." bg={MAROON} wa="Hello! I'd like a quotation for a Ziyarat trip by private car." form={{ serviceType: "Ziyarat transfer", pickup: "Your hotel", dropoff: "Ziyarat sites", dropoffPlaceholder: "Places you want to visit", messagePlaceholder: "City, places, start time, a wheelchair" }} />
        </div>
      </section>
      <FaqList faqs={faqs} title="Ziyarat questions" bg="bg-offwhite" />
    </>
  );
}
