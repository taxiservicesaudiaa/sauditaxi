import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Car, Check, MessageCircle, PlaneTakeoff, Send, TrainFront, CarTaxiFront, ParkingSquare, ChevronLeft } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { LeaveTimePlanner } from "@/components/routes/LeaveTimePlanner";
import type { Faq } from "@/data/faqs";
import { R2A as c, R2A_PHOTOS as P, R2A_ZONES } from "@/data/riyadh-to-riyadh-airport-route";
import { RUH_STATUS_NOTICE } from "@/data/airport-status";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/riyadh-to-riyadh-airport (report 105). "Departures" layout, the counterpart of the arrivals-board page
 * (RiyadhAirportCityView): a dark hero with the departures-entrance photo and a boarding-pass leave-time planner
 * hanging over its edge, the airport's dated status (shared RUH_STATUS_NOTICE), a "work back from your flight"
 * chain, district drive times grouped by zone with distance bars, four ways to the airport, how the day works with
 * a send-list, a flight-change note, travellers and vehicles beside the gate photo, a dark checklist, booking with
 * the quote form (flight field always shown), return and onward links, and a single-column FAQ.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh to Riyadh Airport (RUH) for my flight.";
const WAY_ICONS = [Car, CarTaxiFront, TrainFront, ParkingSquare];
const KM_MAX = 52;

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">{children}</p>;
}

function Title({ id, label, title, intro, light = false }: { id: string; label: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="max-w-3xl">
      <Label>{label}</Label>
      <h2 id={id} className={`mt-3 text-[28px] font-semibold leading-tight tracking-tight sm:text-[36px] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro ? <p className={`mt-3 text-[17px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

const firstKm = (km: string) => Number((km.match(/\d+/) ?? ["0"])[0]);

export function RiyadhCityAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const districts = R2A_ZONES.flatMap((z) => z.items).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-40 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-44 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass"><PlaneTakeoff className="size-4" aria-hidden="true" /> {c.kicker}</p>
              <h1 className="mt-4 text-[38px] font-semibold leading-[1.08] tracking-tight sm:text-[52px]">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/80">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#planner" className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-midnight transition hover:bg-white" style={{ background: BRASS }}>
                  Plan my pickup time <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold hover:border-brass hover:text-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                {c.heroFacts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">{f.k}</dt>
                    <dd className="mt-1 text-lg font-semibold sm:text-xl">{f.v}</dd>
                    <dd className="text-xs text-white/55">{f.sub}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
                <Image src={P.departures.src} alt={P.departures.alt} fill priority sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-white/50">{P.departures.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Planner, overlapping the hero */}
      <section id="planner" aria-labelledby="plan-h" className="relative -mt-28 scroll-mt-24 pb-16 lg:-mt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="plan-h" className="text-2xl font-semibold text-white">{c.planner.heading}</h2>
          <p className="mb-5 mt-1 text-white/70">{c.planner.intro}</p>
          <LeaveTimePlanner districts={districts} buffers={c.planner.buffers} margins={c.planner.margins} note={c.planner.note} />
        </div>
      </section>

      {/* Airport status */}
      <section aria-labelledby="status-h" className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-l-4 bg-sand p-6 sm:p-8" style={{ borderColor: BRASS }}>
            <h2 id="status-h" className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-ink"><AlertTriangle className="size-5 text-brass" aria-hidden="true" /> {c.status.heading}</h2>
            <h3 className="mt-2 text-lg font-semibold text-ink">{RUH_STATUS_NOTICE.heading}</h3>
            {RUH_STATUS_NOTICE.paragraphs.map((p) => (
              <p key={p.slice(0, 30)} className="mt-3 max-w-4xl leading-relaxed text-ink-soft">{p}</p>
            ))}
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {RUH_STATUS_NOTICE.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="font-semibold text-ink underline decoration-brass underline-offset-4">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work back from your flight */}
      <section aria-labelledby="back-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="back-h" label="Timing" title={c.backwards.heading} intro={c.backwards.intro} />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {c.backwards.links.map((l, i) => {
              const airline = i === 1 || i === 2;
              return (
                <li key={l.t} className={`relative rounded-2xl p-5 ${i === 0 ? "text-white" : airline ? "bg-white ring-2 ring-brass" : "bg-white ring-1 ring-hairline"}`} style={i === 0 ? { background: MID } : undefined}>
                  {i > 0 ? <ChevronLeft className="absolute -left-3 top-6 hidden size-5 rounded-full bg-offwhite text-brass lg:block" aria-hidden="true" /> : null}
                  <span className={`text-xs font-bold ${i === 0 ? "text-brass" : "text-ink-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`mt-2 font-semibold ${i === 0 ? "text-white" : "text-ink"}`}>{l.t}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${i === 0 ? "text-white/75" : "text-ink-soft"}`}>{l.text}</p>
                  {airline ? <span className="mt-3 inline-block rounded-full bg-sand px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">Your airline</span> : null}
                </li>
              );
            })}
          </ol>
          <p className="mt-6 max-w-3xl rounded-2xl bg-white p-5 text-[15px] leading-relaxed text-ink ring-1 ring-hairline">{c.backwards.example}</p>
        </div>
      </section>

      {/* Districts */}
      <section aria-labelledby="dist-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="dist-h" label="Drive times" title="How long from your part of Riyadh?" intro="Road distance and driving time to Terminals 1 and 2 in light traffic, measured for this page. Your hotel, building or map pin decides the real figure." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {R2A_ZONES.map((z) => (
              <div key={z.zone} className="rounded-3xl p-6 ring-1 ring-hairline sm:p-7">
                <h3 className="text-lg font-semibold text-ink">{z.zone}</h3>
                <p className="text-sm text-ink-muted">{z.note}</p>
                <ul className="mt-5 space-y-4">
                  {z.items.map((it) => (
                    <li key={it.name}>
                      <div className="flex items-baseline justify-between gap-3 text-[15px]">
                        <span className="font-medium text-ink">{it.name}</span>
                        <span className="shrink-0 text-sm text-ink-soft"><span className="font-semibold text-ink">{it.min}</span> · {it.km}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-offwhite" aria-hidden="true">
                        <div className="h-full rounded-full" style={{ width: `${Math.round((firstKm(it.km) / KM_MAX) * 100)}%`, background: `linear-gradient(90deg, ${MID}, ${BRASS})` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-ink-muted">Weekday rush hours, prayer times, events and roadworks can make the same drive much longer. We plan the pickup time with you, but we don&apos;t promise an arrival time.</p>
        </div>
      </section>

      {/* Four ways */}
      <section aria-labelledby="ways-h" className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="ways-h" label="Options" title={c.ways.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.ways.items.map((w, i) => {
              const Icon = WAY_ICONS[i];
              const ours = i === 0;
              return (
                <li key={w.title} className={`flex gap-5 rounded-3xl p-6 ${ours ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={ours ? { background: MID } : undefined}>
                  <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${ours ? "bg-brass text-midnight" : "bg-sand text-ink"}`}><Icon className="size-6" aria-hidden="true" /></span>
                  <div>
                    <h3 className={`text-lg font-semibold ${ours ? "text-white" : "text-ink"}`}>{w.title}</h3>
                    <p className={`mt-1.5 leading-relaxed ${ours ? "text-white/80" : "text-ink-soft"}`}>{w.text}</p>
                    <p className={`mt-3 text-sm ${ours ? "text-brass" : "text-ink"}`}><span className="font-semibold">Best for:</span> {w.best}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How the day works */}
      <section aria-labelledby="day-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div>
            <Title id="day-h" label="Step by step" title={c.onTheDay.heading} />
            <ol className="mt-8 space-y-6">
              {c.onTheDay.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6 self-start">
            <div className="rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-7">
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-ink">Send us</h3>
              <ul className="mt-4 space-y-2.5">
                {c.onTheDay.send.map((s) => (
                  <li key={s} className="flex gap-2.5 text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {s}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-6 ring-2 ring-brass sm:p-7">
              <h3 className="font-semibold text-ink">{c.change.heading}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{c.change.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travellers and vehicles */}
      <section aria-labelledby="who-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <Title id="who-h" label="Your group" title="Families, business trips and luggage" />
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {c.travellers.map((t) => (
                <div key={t.title}>
                  <dt className="font-semibold text-ink">{t.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</dd>
                </div>
              ))}
            </dl>
            <table className="mt-8 w-full text-left text-[15px]">
              <caption className="pb-2 text-left text-sm font-semibold text-ink">Vehicle by group size, confirmed in your quotation</caption>
              <tbody>
                {c.vehicles.map((v) => (
                  <tr key={v.who} className="border-t border-hairline">
                    <th scope="row" className="py-2.5 pr-4 font-medium text-ink">{v.who}</th>
                    <td className="py-2.5 text-ink-soft">{v.pick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="self-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={P.gate.src} alt={P.gate.alt} fill sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.gate.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="py-16 text-white sm:py-20" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="chk-h" label="Checklist" title={c.checklist.heading} light />
          <ul className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {c.checklist.items.map((it) => (
              <li key={it} className="flex gap-3 border-b border-white/10 pb-3 text-white/85"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote */}
      <section aria-labelledby="quote-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div id="quote" className="grid scroll-mt-28 overflow-hidden rounded-3xl ring-1 ring-hairline lg:grid-cols-[0.9fr_1.4fr]">
            <div className="bg-sand p-6 sm:p-10">
              <Label>Quotation</Label>
              <h2 id="quote-h" className="mt-3 text-3xl font-semibold tracking-tight text-ink">Request your Riyadh to Riyadh Airport quotation</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">Your flight, your pickup address in Riyadh, passengers and bags. Add the pickup time from the planner if you used it. The confirmed quotation sets the price.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-ink/20 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brass">
                <MessageCircle className="size-4 text-brass" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="p-5 sm:p-8">
              <QuoteForm
                serviceType="Riyadh to Riyadh Airport transfer"
                route="Riyadh to Riyadh Airport"
                defaultPickup="Riyadh"
                defaultDropoff="Riyadh Airport (RUH)"
                dropoffPlaceholder="Riyadh Airport (RUH), terminal if known"
                messagePlaceholder="Pickup time, terminal, bags, child seats"
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Return and onward */}
      <section aria-labelledby="more-h" className="bg-offwhite py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-h" className="text-2xl font-semibold text-ink">Coming back, and other airport journeys</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            <Link href={c.links.arrival.href} className="group flex items-center gap-5 rounded-3xl p-6 text-white transition hover:opacity-95" style={{ background: MID }}>
              <Send className="size-7 shrink-0 rotate-180 text-brass" aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-lg font-semibold">{c.links.arrival.label}</span>
                <span className="mt-1 block text-sm text-white/75">{c.links.arrival.text}</span>
              </span>
              <ArrowRight className="size-5 text-brass transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <ul className="grid gap-2 text-[15px]">
              {[c.links.hub, ...c.links.more].map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-flex items-center gap-2 font-semibold text-ink underline decoration-brass underline-offset-4"><ArrowRight className="size-4 text-brass" aria-hidden="true" />{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Title id="faq-h" label="Questions" title="Riyadh to Riyadh Airport: before you go" />
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <details key={f.question} className="group rounded-r-2xl border-l-4 border-hairline bg-offwhite px-5 py-4 open:border-brass">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
                  {f.question}
                  <span className="mt-0.5 text-xl leading-none text-brass transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
