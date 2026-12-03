import Image from "next/image";
import Link from "next/link";
import {
  Accessibility, ArrowRight, Baby, BellRing, Briefcase, Car, CarTaxiFront, Check, Compass, Luggage, MessageCircle,
  PlaneLanding, RotateCcw, Send, Smartphone, TrainFront, Users,
} from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { RAR as c, RAR_PHOTOS as P } from "@/data/riyadh-airport-to-riyadh-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { LIGHT_HERO_PAD, lightHeroBg } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";
import { RUH_STATUS_NOTICE } from "@/data/airport-status";

/**
 * /routes/riyadh-airport-to-riyadh (report 103). "Arrivals board" editorial layout in the brand palette:
 * a serif headline beside a flight-information-style board of drive times, the shared dated airport-status notice, a four-way
 * comparison of ways into the city, a distance ruler of Riyadh districts, a boarding-pass checklist of what
 * to send, a late-flight notice, traveller profiles, fleet, an arrival tick-list, a booking timeline with the
 * quote form, return and onward links, and a two-column FAQ built from <details> (answers in the HTML).
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'm arriving at Riyadh Airport (RUH) and I'd like a quotation for a private transfer into Riyadh.";
const OPTION_ICONS = [CarTaxiFront, Smartphone, TrainFront, Car];
const TRAVELLER_ICONS = [Users, Briefcase, Luggage, Users, Compass, Accessibility];
const RULER_MAX = 50;

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? "text-brass" : "text-brass"}`}>{children}</p>;
}

function SectionTitle({ id, label, title, intro, light = false }: { id: string; label: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="max-w-3xl">
      <Label light={light}>{label}</Label>
      <h2 id={id} className={`mt-3 font-serif text-[28px] font-normal leading-tight sm:text-[34px] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro ? <p className={`mt-3 text-[16px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

function ArrivalsBoard() {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/5" style={{ background: MID }}>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brass">
          <PlaneLanding className="size-4" aria-hidden="true" /> {c.board.title}
        </span>
        <span className="font-mono text-[11px] text-white/45">RUH</span>
      </div>
      <table className="w-full text-left font-mono">
        <caption className="sr-only">Road distance and light-traffic driving time from King Khalid International Airport</caption>
        <thead>
          <tr className="text-[10px] uppercase tracking-[0.18em] text-white/40">
            <th scope="col" className="px-5 pb-1 pt-3 font-medium">Destination</th>
            <th scope="col" className="px-2 pb-1 pt-3 text-right font-medium">Road</th>
            <th scope="col" className="px-5 pb-1 pt-3 text-right font-medium">Drive</th>
          </tr>
        </thead>
        <tbody>
          {c.board.rows.map((r) => (
            <tr key={r.to} className="border-t border-white/5">
              <th scope="row" className="px-5 py-2.5 text-[13px] font-medium text-white sm:text-sm">{r.to}</th>
              <td className="whitespace-nowrap px-2 py-2.5 text-right text-[13px] text-brass sm:text-sm">{r.km}</td>
              <td className="whitespace-nowrap px-5 py-2.5 text-right text-[13px] text-white/80 sm:text-sm">{r.min}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-white/10 px-5 py-3 text-[11px] text-white/50">{c.board.note}</p>
    </div>
  );
}

export function RiyadhAirportCityView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const half = Math.ceil(faqs.length / 2);
  return (
    <>
      {/* Hero */}
      <section className={`pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--offwhite)")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div className="min-w-0">
              <Label>{c.kicker}</Label>
              <h1 className="mt-4 font-serif text-[40px] font-normal leading-[1.08] text-ink sm:text-[52px]">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{c.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90" style={{ background: MID }}>
                  <Send className="size-4" aria-hidden="true" /> Request a quotation
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-md border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:border-brass">
                  <MessageCircle className="size-4 text-brass" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-hairline">
                {c.heroFacts.map((f) => (
                  <div key={f.k} className="sm:px-4 sm:first:pl-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">{f.k}</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ArrivalsBoard />
          </div>
        </div>
      </section>

      {/* Arrival at RUH */}
      <section aria-labelledby="arr-h" className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <SectionTitle id="arr-h" label="01 · Arrival" title={c.arrival.heading} />
            {c.arrival.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-8 rounded-lg border-l-4 bg-sand p-5 sm:p-6" style={{ borderColor: BRASS }}>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">{RUH_STATUS_NOTICE.heading}</h3>
              {RUH_STATUS_NOTICE.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className="mt-3 text-sm leading-relaxed text-ink-soft">{p}</p>
              ))}
              <ul className="mt-3 space-y-1.5 text-sm">
                {RUH_STATUS_NOTICE.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="font-semibold text-ink underline decoration-brass underline-offset-4">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <figure className="m-0 min-w-0 self-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image src={P.hall.src} alt={P.hall.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 border-l-2 border-brass pl-3 text-xs text-ink-muted">{P.hall.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Ways into the city */}
      <section aria-labelledby="opt-h" className="bg-sand py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="opt-h" label="02 · Getting into the city" title={c.options.heading} intro={c.options.intro} />

          {/* Desktop / tablet comparison table */}
          <div className="mt-10 hidden overflow-hidden rounded-xl bg-white ring-1 ring-hairline md:block">
            <table className="w-full table-fixed text-left text-sm">
              <caption className="sr-only">Comparison of ways from King Khalid International Airport into Riyadh</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[19%] px-4 py-4" />
                  {c.options.cols.map((col, i) => {
                    const Icon = OPTION_ICONS[i];
                    const ours = i === 3;
                    return (
                      <th key={col} scope="col" className={`px-4 py-4 align-bottom ${ours ? "text-white" : "text-ink"}`} style={ours ? { background: MID } : undefined}>
                        <Icon className={`size-5 ${ours ? "text-brass" : "text-ink-muted"}`} aria-hidden="true" />
                        <span className="mt-2 block font-semibold">{col}</span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {c.options.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3.5 align-top font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">{r.k}</th>
                    {r.v.map((v, i) => (
                      <td key={i} className={`px-4 py-3.5 align-top ${i === 3 ? "bg-midnight/[0.04] font-medium text-ink" : "text-ink-soft"}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: one card per option */}
          <div className="mt-8 grid gap-4 md:hidden">
            {c.options.cols.map((col, i) => {
              const Icon = OPTION_ICONS[i];
              const ours = i === 3;
              return (
                <div key={col} className={`rounded-xl p-5 ${ours ? "text-white" : "bg-white text-ink ring-1 ring-hairline"}`} style={ours ? { background: MID } : undefined}>
                  <p className="flex items-center gap-2 font-semibold"><Icon className="size-5 text-brass" aria-hidden="true" /> {col}</p>
                  <dl className="mt-3 space-y-2 text-sm">
                    {c.options.rows.map((r) => (
                      <div key={r.k}>
                        <dt className={`font-mono text-[10px] uppercase tracking-wider ${ours ? "text-white/55" : "text-ink-muted"}`}>{r.k}</dt>
                        <dd className={ours ? "text-white/90" : "text-ink-soft"}>{r.v[i]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0">
              <h3 className="font-serif text-xl text-ink">When each one makes sense</h3>
              <ul className="mt-5 space-y-5">
                {c.options.when.map((w) => (
                  <li key={w.title} className="border-l-2 border-brass pl-4">
                    <p className="font-semibold text-ink">{w.title}</p>
                    <p className="mt-1 text-ink-soft">{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="m-0 min-w-0 rounded-xl bg-white p-4 ring-1 ring-hairline">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src={P.kafdMetro.src} alt={P.kafdMetro.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-4">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink"><TrainFront className="size-4 text-brass" aria-hidden="true" /> The metro from the airport</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{c.options.metroNote}</span>
                <span className="mt-2 block text-xs text-ink-muted">{P.kafdMetro.caption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Distances */}
      <section aria-labelledby="dist-h" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="dist-h" label="03 · Distance and time" title={c.districts.heading} intro={c.districts.intro} />

          <div className="mt-12 hidden md:block" aria-hidden="true">
            <div className="relative h-24">
              <div className="absolute left-0 right-0 top-12 h-px bg-ink/20" />
              {[0, 10, 20, 30, 40, 50].map((k) => (
                <div key={k} className="absolute top-10 -translate-x-1/2 text-center" style={{ left: `${(k / RULER_MAX) * 100}%` }}>
                  <div className="mx-auto h-4 w-px bg-ink/30" />
                  <span className="mt-1 block font-mono text-[10px] text-ink-muted">{k} km</span>
                </div>
              ))}
              <div className="absolute top-[42px] -translate-x-1/2" style={{ left: "0%" }}>
                <span className="flex size-5 items-center justify-center rounded-full" style={{ background: MID }}><PlaneLanding className="size-3 text-brass" /></span>
              </div>
              {[22, 32, 37, 45].map((n, i) => (
                <div key={n} className="absolute -translate-x-1/2" style={{ left: `${(n / RULER_MAX) * 100}%`, top: i % 2 ? "0px" : "4px" }}>
                  <span className="block whitespace-nowrap rounded px-2 py-0.5 font-mono text-[10px] text-white" style={{ background: MID }}>
                    {["Roshn Front", "KAFD", "Olaya", "Historic centre · DQ"][i]}
                  </span>
                  <span className="mx-auto mt-0.5 block h-5 w-px bg-brass" />
                  <span className="mx-auto block size-2.5 rounded-full" style={{ background: BRASS }} />
                </div>
              ))}
            </div>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {c.districts.items.map((d) => (
              <li key={d.name} className="flex min-w-0 gap-4 border-t border-hairline py-5">
                <div className="w-24 shrink-0">
                  <p className="font-mono text-sm font-bold text-midnight">{d.km}</p>
                  <p className="font-mono text-xs text-ink-muted">{d.min}</p>
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-ink">{d.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-lg bg-offwhite p-5 text-sm leading-relaxed text-ink">{c.districts.traffic}</p>
        </div>
      </section>

      {/* Pickup: boarding pass + steps */}
      <section aria-labelledby="pick-h" className="py-20 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="pick-h" label="04 · Your pickup" title={c.pickup.heading} light />
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="min-w-0 rounded-xl bg-offwhite text-ink">
              <div className="flex items-center justify-between rounded-t-xl px-6 py-4" style={{ background: BRASS }}>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-midnight">Send us</span>
                <span className="font-mono text-xs font-bold text-midnight">RUH → RIYADH</span>
              </div>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 px-6 py-6 sm:grid-cols-2">
                {c.pickup.send.map((s) => (
                  <li key={s} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {s}</li>
                ))}
              </ul>
              <div className="border-t-2 border-dashed border-hairline px-6 py-4">
                <a href="#quote" className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-brass">Send these in the form <ArrowRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
            <ol className="min-w-0 space-y-0">
              {c.pickup.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/10 py-4 last:border-0">
                  <span className="font-mono text-2xl font-light text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-0.5 text-sm text-white/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 flex gap-4 rounded-xl border border-brass/40 p-6">
            <BellRing className="mt-1 size-5 shrink-0 text-brass" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-white">{c.delay.heading}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/80">{c.delay.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="who-h" className="bg-offwhite py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="who-h" label="05 · Your group" title={c.travellers.heading} />
          <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {c.travellers.items.map((t, i) => {
              const Icon = TRAVELLER_ICONS[i];
              return (
                <li key={t.title} className="bg-white p-6">
                  <Icon className="size-5 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex gap-3 text-ink"><Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.travellers.childSeats}</p>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="veh-h" label="06 · Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-lg border border-hairline p-5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-ink">{v.name}</span>
                  <span className="font-mono text-xs text-brass">{v.passengers}</span>
                </p>
                <p className="mt-1 text-sm text-ink-soft">{v.luggage}</p>
                <p className="mt-2 text-xs text-ink-muted">{v.examples}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="bg-sand py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="min-w-0">
            <SectionTitle id="chk-h" label="07 · Before you leave the terminal" title={c.checklist.heading} />
            <div className="relative mt-8 hidden aspect-[3/2] overflow-hidden rounded-sm lg:block">
              <Image src={RIYADH_PHOTOS.skyline.src} alt={RIYADH_PHOTOS.skyline.alt} fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ul className="min-w-0 rounded-xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            {c.checklist.items.map((it) => (
              <li key={it} className="flex items-start gap-4 border-b border-hairline py-3.5 last:border-0">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border-2 border-brass" aria-hidden="true">
                  <Check className="size-3 text-brass" />
                </span>
                <span className="text-ink">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking + form */}
      <section aria-labelledby="book-h" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="book-h" label="08 · Booking" title={c.booking.heading} />
          <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {c.booking.steps.map((s, i) => (
              <li key={s} className="border-t-2 pt-3" style={{ borderColor: i === c.booking.steps.length - 1 ? MID : BRASS }}>
                <span className="font-mono text-xs text-ink-muted">Step {i + 1}</span>
                <p className="mt-1 text-sm font-medium text-ink">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-muted">{c.booking.note}</p>

          <div id="quote" className="mt-14 grid scroll-mt-28 grid-cols-1 overflow-hidden rounded-2xl ring-1 ring-hairline lg:grid-cols-[1fr_1.6fr]">
            <div className="p-8 text-white sm:p-10" style={{ background: MID }}>
              <Label light>Request a quotation</Label>
              <h2 className="mt-4 font-serif text-3xl font-normal leading-tight">{c.cta.heading}</h2>
              <p className="mt-4 leading-relaxed text-white/80">{c.cta.text}</p>
              <a href={whatsappLink(WA)} className="mt-8 inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="bg-offwhite p-5 sm:p-8">
              <QuoteForm
                serviceType="Airport Transfer"
                route="Riyadh Airport to Riyadh"
                defaultPickup="Riyadh Airport (RUH)"
                defaultDropoff="Riyadh"
                dropoffPlaceholder="Your hotel, building or address in Riyadh"
                messagePlaceholder="Airline and flight number, terminal if known, child seats, extra luggage or special requirements"
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Return + onward */}
      <section aria-labelledby="next-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div className="min-w-0 rounded-xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <RotateCcw className="size-5 text-brass" aria-hidden="true" />
            <h2 id="next-h" className="mt-3 font-serif text-2xl">{c.ret.heading}</h2>
            <p className="mt-2 text-white/80">{c.ret.text}</p>
            <Link href={c.ret.href} className="mt-5 inline-flex items-center gap-2 font-semibold text-brass hover:text-white">
              {c.ret.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="min-w-0">
            <h3 className="font-serif text-xl text-ink">{c.onward.heading}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {c.onward.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center justify-between gap-2 rounded-lg border border-hairline bg-white px-4 py-3 text-sm font-medium text-ink hover:border-brass">
                    {l.label} <ArrowRight className="size-4 shrink-0 text-brass" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">
              Staying a while?{" "}
              {c.onward.city.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " · " : ""}
                  <Link href={l.href} className="font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">{l.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle id="faq-h" label="Questions" title="Riyadh Airport to Riyadh: your questions" />
          <div className="mt-10 grid grid-cols-1 gap-x-10 lg:grid-cols-2">
            {[faqs.slice(0, half), faqs.slice(half)].map((col, ci) => (
              <div key={ci} className="min-w-0">
                {col.map((f) => (
                  <details key={f.question} className="group border-t border-hairline py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
                      <h3 className="text-[15px] font-semibold">{f.question}</h3>
                      <span className="mt-0.5 font-mono text-brass transition group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.answer}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
