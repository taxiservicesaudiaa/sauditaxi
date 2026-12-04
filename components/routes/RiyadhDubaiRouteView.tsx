import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, Clock, ExternalLink, Luggage, Mail, MessageCircle, Phone, Send, Truck, Users, Baby, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { siteConfig, whatsappLink } from "@/lib/site";
import { R2X as c, DUBAI_PHOTOS as P, DUBAI_FARES, DUBAI_ON_REQUEST, DUBAI_INCLUDED, DUBAI_NOT_INCLUDED } from "@/data/riyadh-to-dubai-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /routes/riyadh-to-dubai (report 109). "Halfway line" layout in the brand palette: a full-bleed Downtown Dubai
 * hero with three overlapping fare tickets, a stats rail, the journey drawn to scale as a Saudi half and a UAE half,
 * a two-time-zone example timetable, fares with what's included, a dark border section with the documents
 * checklist, a photo grid of Dubai drop-offs, flights at either end, a drive-or-fly table, travellers, the 24/7
 * contact band, booking steps, onward links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private car from Riyadh to Dubai.";
const TRAVELLER_ICONS = [Baby, Truck, Users, Briefcase];

const LINKS = [
  { href: "/routes/dubai-to-riyadh", title: "Dubai to Riyadh", text: "The return trip, same car and fares" },
  { href: "/routes/riyadh-to-abu-dhabi", title: "Riyadh to Abu Dhabi", text: "Stopping in the UAE capital instead" },
  { href: "/routes/dammam-to-dubai", title: "Dammam to Dubai", text: "Starting from the Eastern Province" },
  { href: "/routes/jeddah-to-dubai", title: "Jeddah to Dubai", text: "Coast to coast across the Kingdom" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "RUH pickups and the airport's status" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Around the capital before you leave" },
  { href: "/distance/riyadh-to-dubai-distance", title: "Riyadh to Dubai distance", text: "Kilometres and driving time only" },
  { href: "/blog/best-vehicle-for-cross-border-travel", title: "Choosing a car for the border", text: "Which vehicle suits a long crossing" },
];

export function RiyadhDubaiRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const total = c.halves.saudi.km + c.halves.uae.km;
  return (
    <>
      {/* Hero: full-bleed Downtown Dubai */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.downtownAerial.src} alt={P.downtownAerial.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to right, rgba(11,23,38,0.95) 0%, rgba(11,23,38,0.75) 45%, rgba(11,23,38,0.25) 100%)" }} />
        <div className="mx-auto max-w-6xl px-4 pb-40 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-36 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Book Riyadh to Dubai
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
            </a>
          </div>
        </div>
      </section>

      {/* Fare tickets overlapping the hero */}
      <section aria-label="Riyadh to Dubai fares" className="relative bg-offwhite pb-12">
        <div className="mx-auto -mt-28 max-w-6xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-4 md:grid-cols-3">
            {DUBAI_FARES.map((f, i) => (
              <li key={f.id} className={`rounded-2xl p-5 shadow-xl ring-1 ${i === 2 ? "ring-brass" : "ring-black/5"} bg-white`}>
                <p className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-brass">
                  <span>{f.name}</span>
                  {i === 2 ? <span className="rounded-full px-2 py-0.5 text-[10px] text-midnight" style={{ background: BRASS }}>Families</span> : null}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{f.price}</p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
                  <span className="inline-flex items-center gap-1"><Users className="size-4 text-brass" aria-hidden="true" /> {f.pax}</span>
                  <span className="inline-flex items-center gap-1"><Luggage className="size-4 text-brass" aria-hidden="true" /> {f.bags}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-muted">Per car, one way, Riyadh address to Dubai address · fuel, tolls and the car&apos;s UAE insurance included · {P.downtownAerial.caption}</p>
        </div>
      </section>

      {/* Answer + stats */}
      <section aria-labelledby="an-h" className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="an-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Riyadh to Dubai in one minute</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink-soft">{c.summary}</p>
          <dl className="mt-8 grid overflow-hidden rounded-2xl ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-4">
            {c.stats.map((s, i) => (
              <div key={s.k} className={`p-5 ${i % 2 === 0 ? "bg-white" : "bg-sand"}`}>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-muted">{s.k}</dt>
                <dd className="mt-1 text-xl font-bold text-ink">{s.v}</dd>
                <dd className="text-sm text-ink-soft">{s.s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Halfway line */}
      <section aria-labelledby="hl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="hl-h" kicker="The route" title={c.halves.heading} intro={c.halves.intro} />
          <div className="mt-10">
            <div className="flex h-14 overflow-hidden rounded-full text-sm font-bold">
              <div className="flex items-center px-5 text-white" style={{ width: `${(c.halves.saudi.km / total) * 100}%`, background: MID }}>{c.halves.saudi.label}</div>
              <div className="flex items-center justify-end px-5 text-midnight" style={{ width: `${(c.halves.uae.km / total) * 100}%`, background: BRASS }}>UAE</div>
            </div>
            <div className="relative mt-2 h-6 text-xs font-semibold text-ink-muted">
              <span className="absolute left-0">Riyadh · 0 km</span>
              <span className="absolute hidden -translate-x-1/2 sm:block" style={{ left: `${(c.halves.saudi.km / total) * 100}%` }}>Al Batha | Al Ghuwaifat</span>
              <span className="absolute right-0">Dubai · ≈995 km</span>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            {[c.halves.saudi, c.halves.uae].map((h, i) => (
              <div key={h.label} className={`rounded-3xl p-6 ${i === 0 ? "text-white" : "bg-sand text-ink"}`} style={i === 0 ? { background: MID } : undefined}>
                <h3 className="text-lg font-bold">{h.label}</h3>
                <p className={`text-sm font-semibold ${i === 0 ? "text-brass" : "text-midnight/70"}`}>{h.range}</p>
                <ol className="mt-4 space-y-2">
                  {h.stops.map((st, j) => (
                    <li key={st} className="flex items-center gap-3 text-sm">
                      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? "bg-white/15" : "bg-white"}`}>{j + 1}</span>
                      {st}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Pic p={P.desert} ratio="aspect-[21/9]" sizes="(min-width: 1152px) 1152px, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Example day: two time zones */}
      <section aria-labelledby="dy-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="dy-h" kicker="Timing" title={c.day.heading} intro={c.day.intro} />
          <ol className="mt-10 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
            {c.day.steps.map((s) => {
              const uae = s.zone === "UAE time";
              return (
                <li key={s.t + s.title} className={`grid grid-cols-[5.5rem_1fr] gap-4 border-b border-hairline p-4 last:border-b-0 sm:grid-cols-[8rem_1fr] sm:p-5 ${uae ? "bg-offwhite" : ""}`}>
                  <div>
                    <p className="font-mono text-2xl font-bold text-ink">{s.t}</p>
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${uae ? "text-brass" : "text-ink-muted"}`}>{s.zone}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-ink">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-soft">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 flex gap-2 text-sm text-ink-soft"><Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.day.note}</p>
        </div>
      </section>

      {/* Fares + included */}
      <section aria-labelledby="pr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker="Prices" title="Riyadh to Dubai taxi prices" intro="Private car, one way, door to door. The fare is for the car, not for each passenger, and it's the same for the return trip." />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {DUBAI_FARES.map((f, i) => (
              <article key={f.id} className={`flex flex-col rounded-3xl p-6 ${i === 2 ? "text-white" : "bg-offwhite"}`} style={i === 2 ? { background: MID } : undefined}>
                <h3 className="text-lg font-bold">{f.name}</h3>
                <p className={`text-sm ${i === 2 ? "text-white/70" : "text-ink-muted"}`}>{f.eg}</p>
                <p className={`mt-4 text-4xl font-bold tracking-tight ${i === 2 ? "text-brass" : "text-ink"}`}>{f.price}</p>
                <p className={`mt-3 text-sm ${i === 2 ? "text-white/85" : "text-ink-soft"}`}>{f.pax} · {f.bags}</p>
                <p className={`mt-1 flex-1 text-sm ${i === 2 ? "text-white/85" : "text-ink-soft"}`}>{f.note}</p>
                <a href="#quote" className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${i === 2 ? "bg-brass text-midnight hover:bg-white" : "bg-midnight text-white hover:bg-brass hover:text-midnight"}`}>
                  Choose the {f.name.split(" /")[0]}
                </a>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-sand p-5">
            <h3 className="font-bold text-ink">Larger and premium cars, quoted on request</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DUBAI_ON_REQUEST.map((v) => (
                <li key={v.name} className="rounded-xl bg-white p-3 text-sm">
                  <span className="block font-semibold text-ink">{v.name}</span>
                  <span className="block text-ink-soft">{v.pax} · {v.bags}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-muted">Seats and bags are realistic figures for a 1,000 km day, not the most the vehicle can hold.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl p-6 ring-1 ring-hairline">
              <h3 className="text-lg font-bold text-ink">Included in the fare</h3>
              <ul className="mt-4 space-y-2.5">
                {DUBAI_INCLUDED.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-offwhite p-6">
              <h3 className="text-lg font-bold text-ink">Not included</h3>
              <ul className="mt-4 space-y-2.5">
                {DUBAI_NOT_INCLUDED.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><X className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}
              </ul>
              <p className="mt-5 text-sm text-ink-soft">The driver helps with the car&apos;s side of the border. Each passenger&apos;s passport, visa and entry permission stay with them.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Border + documents */}
      <section aria-labelledby="bd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker="At the border" title={c.border.heading} intro={c.border.intro} light />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {c.border.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-brass">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl p-6" style={{ background: BRASS }}>
              <h3 className="font-bold text-midnight">What the driver does</h3>
              <ul className="mt-3 space-y-2">{c.border.driver.map((d) => <li key={d} className="flex gap-2 text-sm text-midnight"><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {d}</li>)}</ul>
            </div>
            <div className="rounded-2xl bg-white p-6 text-ink">
              <h3 className="font-bold">What stays with you</h3>
              <ul className="mt-3 space-y-2">{c.border.you.map((d) => <li key={d} className="flex gap-2 text-sm text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {d}</li>)}</ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-white/70">{c.border.note}</p>

          <h3 className="mt-12 text-xl font-bold">{c.docs.heading}</h3>
          <p className="mt-1 text-sm text-white/75">{c.docs.intro}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.docs.items.map((d) => (
              <li key={d.title} className="rounded-2xl border border-white/15 p-4">
                <span className="flex items-center gap-2 font-bold"><span className="flex size-5 items-center justify-center rounded border border-brass" aria-hidden="true" /> {d.title}</span>
                <span className="mt-1 block text-sm text-white/75">{d.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/65">{c.docs.disclaimer}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {c.border.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4 hover:text-white">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Drop-offs: photo grid */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker="Drop-off" title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {c.dropoffs.places.map((pl, i) => {
              const ph = P[pl.photo];
              return (
                <li key={pl.name} className={`group relative overflow-hidden rounded-3xl ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                  <div className={`relative w-full ${i < 2 ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white" style={{ background: "linear-gradient(to top, rgba(11,23,38,0.92), rgba(11,23,38,0))" }}>
                    <h3 className="font-bold">{pl.name}</h3>
                    <p className="text-sm text-white/85">{pl.km} · {pl.time} driving</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <table className="mt-8 w-full max-w-3xl text-left text-sm">
            <caption className="sr-only">More destinations from central Riyadh</caption>
            <thead>
              <tr className="border-b-2 border-midnight text-xs uppercase tracking-wider text-ink-muted">
                <th scope="col" className="py-2 pr-3 font-semibold">Also</th>
                <th scope="col" className="py-2 pr-3 font-semibold">By road</th>
                <th scope="col" className="py-2 font-semibold">Driving</th>
              </tr>
            </thead>
            <tbody>
              {c.dropoffs.more.map((r) => (
                <tr key={r.name} className="border-b border-hairline">
                  <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
                  <td className="whitespace-nowrap py-3 pr-3 text-ink">{r.km}</td>
                  <td className="whitespace-nowrap py-3 text-ink-soft">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-ink-soft">{c.dropoffs.note}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.airport.items.map((a) => (
              <div key={a.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drive or fly */}
      <section aria-labelledby="cf-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cf-h" kicker="Compare" title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide">
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink-muted"> </th>
                  <th scope="col" className="px-4 py-3 text-white" style={{ background: MID }}>Private car</th>
                  <th scope="col" className="bg-sand px-4 py-3 text-ink">Flight</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline">
                    <th scope="row" className="bg-offwhite px-4 py-3 font-semibold text-ink">{r.k}</th>
                    <td className="px-4 py-3 font-medium text-ink">{r.car}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.air}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Travellers" title={c.travellers.heading} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Pic p={P.marina} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 42vw, 100vw" caption />
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.travellers.items.map((t, i) => {
                const Icon = TRAVELLER_ICONS[i];
                return (
                  <li key={t.title} className="rounded-2xl bg-white p-5">
                    <Icon className="size-6 text-brass" aria-hidden="true" />
                    <h3 className="mt-3 font-bold text-ink">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 24/7 contact */}
      <section aria-labelledby="ct-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl p-7 sm:p-10 lg:grid-cols-[1fr_auto]" style={{ background: BRASS }}>
            <div>
              <h2 id="ct-h" className="text-2xl font-bold tracking-tight text-midnight">{c.contact.heading}</h2>
              <p className="mt-2 max-w-2xl text-midnight/85">{c.contact.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-midnight">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-midnight transition hover:bg-midnight hover:text-white">
                <Phone className="size-4" aria-hidden="true" /> <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.bookingEmail}`} className="inline-flex items-center gap-2 rounded-full border border-midnight/30 px-5 py-3 text-sm font-bold text-midnight transition hover:bg-midnight hover:text-white">
                <Mail className="size-4" aria-hidden="true" /> {siteConfig.bookingEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking + links */}
      <section aria-labelledby="bk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-midnight" style={{ background: BRASS }}>{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">More cross-border and Riyadh trips</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2 font-bold text-ink">{l.title} <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="mt-1 text-sm text-ink-soft">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Riyadh to Dubai transfer (cross-border)",
              route: "riyadh-to-dubai",
              pickup: "Riyadh",
              dropoff: "Dubai",
              dropoffPlaceholder: "Your hotel, address or DXB in Dubai",
              messagePlaceholder: "Exact Riyadh pickup, Dubai address, sedan/Fortuner/GMC, suitcases, child seats (with ages), return trip? (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Dubai questions" bg="bg-offwhite" />
    </>
  );
}
