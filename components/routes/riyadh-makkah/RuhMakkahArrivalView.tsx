import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Car, Check, MessageCircle, Minus, Moon, Plane, PlaneLanding, Send, Sun, Sunrise, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { RAM as c } from "@/data/riyadh-makkah/riyadh-airport-to-makkah";
import { RMC_PHOTOS as P, RMC_VEHICLES } from "@/data/riyadh-makkah/shared";
import { LIGHT_HERO_PAD, lightHeroBg } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";
import { RUH_STATUS_NOTICE } from "@/data/airport-status";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/riyadh-airport-to-makkah (report 104). "From arrivals to the holy city": a light split hero with the
 * terminal photo and a floating trip card, three side-by-side ways on from RUH (road highlighted), a day-band
 * showing how the landing time shapes the plan, the dated airport-status notice with the send-list and pickup steps, a dark ihram
 * panel with a four-step strip, a short road summary linking to the full Riyadh to Makkah page, a yes/no
 * suitability split, vehicles, booking with the quote form (flight field always shown), cluster links and a
 * numbered FAQ. Brand palette only.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'm landing at Riyadh Airport (RUH) and I'd like a quotation for a private transfer to Makkah by road.";
const WAY_ICON = { road: Car, jed: Plane, tif: Plane } as const;
const BAND_ICON = [Sunrise, Sun, Moon];

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-brass">{children}</p>;
}

function Title({ id, kicker, title, intro, light = false, center = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <header className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className={`mt-3 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro ? <p className={`mt-4 text-[17px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

export function RuhMakkahArrivalView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero */}
      <section className={`pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0">
              <Kicker><PlaneLanding className="size-4" aria-hidden="true" /> {c.kicker}</Kicker>
              <h1 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-tight text-ink sm:text-[52px]">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:opacity-90" style={{ background: MID }}>
                  <Send className="size-4" aria-hidden="true" /> Quote from RUH to Makkah
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:border-brass">
                  <MessageCircle className="size-4 text-brass" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="relative min-w-0 pb-24 sm:pb-16">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                  <Image src={P.ruh.src} alt={P.ruh.alt} fill priority sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-ink-muted">{P.ruh.caption}</figcaption>
              </figure>
              <div className="absolute -bottom-2 left-4 right-4 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:left-auto sm:right-6 sm:w-80">
                <p className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                  <span>RUH</span>
                  <span className="mx-2 h-px flex-1 border-t border-dashed border-brass" aria-hidden="true" />
                  <span>Makkah</span>
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                  {c.facts.map((f) => (
                    <div key={f.k}>
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">{f.k}</dt>
                      <dd className="text-lg font-bold text-ink">{f.v}</dd>
                      <dd className="text-[11px] leading-snug text-ink-muted">{f.sub}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <p className="mt-10 max-w-3xl rounded-2xl bg-white/70 p-5 text-[15px] leading-relaxed text-ink ring-1 ring-hairline">{c.summary}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-airport-to-makkah" path="/routes/riyadh-airport-to-makkah" />

      {/* Three ways */}
      <section aria-labelledby="ways-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="ways-h" kicker="After landing" title={c.ways.heading} intro={c.ways.intro} />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.ways.items.map((w) => {
              const Icon = WAY_ICON[w.id as keyof typeof WAY_ICON];
              const road = w.id === "road";
              return (
                <li key={w.id} className={`flex flex-col rounded-3xl p-6 sm:p-7 ${road ? "text-white shadow-xl" : "bg-offwhite ring-1 ring-hairline"}`} style={road ? { background: MID } : undefined}>
                  <span className={`inline-flex size-11 items-center justify-center rounded-xl ${road ? "bg-brass text-midnight" : "bg-white text-ink ring-1 ring-hairline"}`}><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className={`mt-4 text-xl font-bold ${road ? "text-white" : "text-ink"}`}>{w.title}</h3>
                  <p className={`mt-1 text-sm font-semibold ${road ? "text-brass" : "text-ink-muted"}`}>{w.line}</p>
                  <ul className="mt-5 space-y-2.5 text-[15px]">
                    {w.good.map((g) => (
                      <li key={g} className={`flex gap-2.5 ${road ? "text-white/90" : "text-ink"}`}><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {g}</li>
                    ))}
                    {w.hard.map((h) => (
                      <li key={h} className={`flex gap-2.5 ${road ? "text-white/65" : "text-ink-soft"}`}><Minus className="mt-0.5 size-4 shrink-0 opacity-60" aria-hidden="true" /> {h}</li>
                    ))}
                  </ul>
                  {road ? (
                    <a href="#quote" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-brass">Get a quote for the road <ArrowRight className="size-4" aria-hidden="true" /></a>
                  ) : w.id === "jed" ? (
                    <Link href="/makkah/jeddah-airport-to-makkah-umrah" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink underline decoration-brass underline-offset-4">Jeddah Airport to Makkah</Link>
                  ) : (
                    <Link href="/routes/taif-airport-to-makkah" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink underline decoration-brass underline-offset-4">Taif Airport to Makkah</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-ink-muted">{c.ways.note}</p>
        </div>
      </section>

      {/* Landing time */}
      <section aria-labelledby="time-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="time-h" kicker="Timing" title={c.timing.heading} intro={c.timing.intro} />
          <div className="mt-10 h-3 rounded-full" style={{ background: `linear-gradient(90deg, ${BRASS} 0%, #f3ede3 45%, #e9dcc3 60%, ${MID} 100%)` }} aria-hidden="true" />
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {c.timing.bands.map((b, i) => {
              const Icon = BAND_ICON[i];
              const night = i === 2;
              return (
                <li key={b.when} className={`rounded-3xl p-6 ${night ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={night ? { background: MID } : undefined}>
                  <p className="flex items-center gap-2"><Icon className="size-5 text-brass" aria-hidden="true" /><span className={`text-lg font-bold ${night ? "text-white" : "text-ink"}`}>{b.when}</span></p>
                  <p className={`mt-1 text-xs font-semibold uppercase tracking-wider ${night ? "text-white/55" : "text-ink-muted"}`}>{b.detail}</p>
                  <p className={`mt-4 leading-relaxed ${night ? "text-white/85" : "text-ink-soft"}`}>{b.plan}</p>
                  {night ? (
                    <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm">
                      <Link href="/routes/riyadh-airport-to-riyadh" className="flex items-center gap-2 font-semibold text-brass"><BedDouble className="size-4" aria-hidden="true" /> Tonight: airport to your Riyadh hotel</Link>
                      <Link href="/routes/riyadh-to-makkah" className="flex items-center gap-2 font-semibold text-brass"><Sunrise className="size-4" aria-hidden="true" /> Tomorrow: Riyadh to Makkah by road</Link>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Meeting at RUH */}
      <section aria-labelledby="meet-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="meet-h" kicker="Pickup" title={c.meet.heading} intro={c.meet.intro} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="self-start rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-7">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink">{RUH_STATUS_NOTICE.heading}</h3>
              {/* The notice's third paragraph and links cover flights moved away from Riyadh; they lead to Riyadh,
                  not Makkah, so only the status and pickup paragraphs are shown here. */}
              {RUH_STATUS_NOTICE.paragraphs.slice(0, 2).map((p) => (
                <p key={p.slice(0, 30)} className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p}</p>
              ))}
            </div>
            <div>
              <div className="rounded-3xl p-6 ring-2 ring-brass sm:p-7">
                <h3 className="text-lg font-bold text-ink">Send us</h3>
                <ul className="mt-3 space-y-2">
                  {c.meet.send.map((s) => (
                    <li key={s} className="flex gap-2.5 text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {s}</li>
                  ))}
                </ul>
              </div>
              <ol className="mt-6 space-y-4">
                {c.meet.howItWorks.map((h, i) => (
                  <li key={h} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sand text-sm font-bold text-ink">{i + 1}</span>
                    <p className="pt-1 leading-relaxed text-ink-soft">{h}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-ink-soft">
                Everything else about the airport, including transfers in the other direction, is on our{" "}
                <Link href="/airport-transfer/riyadh-airport" className="font-semibold text-ink underline decoration-brass underline-offset-4">Riyadh Airport transfer page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ihram after a flight */}
      <section aria-labelledby="ihram-h" className="py-16 text-white sm:py-24" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <Title id="ihram-h" kicker="The miqat on your road" title={c.ihram.heading} light />
              {c.ihram.paras.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-[17px] leading-relaxed text-white/85">{p}</p>
              ))}
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
                <Image src={P.pilgrims.src} alt={P.pilgrims.alt} fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-white/55">{P.pilgrims.caption}</figcaption>
            </figure>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {c.ihram.steps.map((s, i) => (
              <li key={s.title} className="p-6" style={{ background: i === 2 ? "rgba(200,169,107,.16)" : MID }}>
                <span className="text-sm font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl rounded-2xl border border-brass/40 p-5 text-sm leading-relaxed text-white/75">{c.ihram.guidance}</p>
        </div>
      </section>

      {/* The road, in brief */}
      <section aria-labelledby="road-h" className="bg-sand py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 id="road-h" className="text-2xl font-bold text-ink">The road itself</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
              From the airport the car joins Route 40, the Makkah Road, west of the city and follows it past Al-Quway&apos;iyah, across the open Najd, through Al-Muwayh and north of Taif to the miqat. It is about 30 km longer than starting in central Riyadh. The stops, towns and the empty stretch are described town by town on our{" "}
              <Link href="/routes/riyadh-to-makkah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Riyadh to Makkah private transfer</Link> page.
            </p>
          </div>
          <Link href="/routes/riyadh-to-makkah" className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink ring-1 ring-hairline hover:ring-brass lg:self-center">
            The road, town by town <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Suitability */}
      <section aria-labelledby="fit-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="fit-h" kicker="Be honest with yourself" title={c.tired.heading} />
          <div className="mt-10 grid gap-6 md:grid-cols-[1.25fr_1fr]">
            <ul className="space-y-3 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-7">
              <li className="text-xs font-bold uppercase tracking-[0.2em] text-ink">The road suits you if</li>
              {c.tired.yes.map((it) => (
                <li key={it} className="flex gap-3 text-ink"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <ul className="space-y-3 rounded-3xl p-6 ring-1 ring-hairline sm:p-7">
              <li className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">Think again if</li>
              {c.tired.no.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><X className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <dl className="grid gap-5 sm:grid-cols-2">
              {c.travellers.map((t) => (
                <div key={t.title} className="border-l-2 border-brass pl-4">
                  <dt className="font-bold text-ink">{t.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</dd>
                </div>
              ))}
            </dl>
            <table className="w-full self-start text-left text-[15px]">
              <caption className="pb-3 text-left text-sm font-bold text-ink">Vehicle by group size</caption>
              <tbody>
                {RMC_VEHICLES.map((v) => (
                  <tr key={v.who} className="border-t border-hairline">
                    <th scope="row" className="py-2.5 pr-4 font-semibold text-ink">{v.who}</th>
                    <td className="py-2.5 text-ink-soft">{v.pick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Booking + quote */}
      <section aria-labelledby="book-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="book-h" kicker="Quotation" title={c.steps.heading} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-midnight" style={{ background: BRASS }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-10 grid scroll-mt-28 gap-8 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline lg:grid-cols-[0.9fr_1.4fr]">
            <div className="p-6 text-white sm:p-10" style={{ background: MID }}>
              <Kicker><PlaneLanding className="size-4" aria-hidden="true" /> RUH → Makkah</Kicker>
              <h2 className="mt-3 text-3xl font-bold">Request your Riyadh Airport to Makkah quotation</h2>
              <p className="mt-3 leading-relaxed text-white/80">Your flight number and landing time, your Makkah hotel, passengers and bags.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="p-5 sm:p-8">
              <QuoteForm
                serviceType="Riyadh Airport to Makkah transfer"
                route="riyadh-airport-to-makkah"
                defaultPickup="King Khalid International Airport (RUH)"
                defaultDropoff="Makkah"
                dropoffPlaceholder="Your hotel in Makkah"
                messagePlaceholder="Miqat stop, bags, child seats"
                flightField="always"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cluster links */}
      <section aria-labelledby="more-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-h" className="text-2xl font-bold text-ink">Related journeys</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/routes/riyadh-to-makkah", t: "Starting from a Riyadh address", d: "Riyadh to Makkah by private car" },
              { href: "/routes/makkah-to-riyadh", t: "Going home afterwards", d: "Makkah to Riyadh after Umrah" },
              { href: "/routes/riyadh-airport-to-riyadh", t: "Staying in Riyadh first", d: "From the airport into the city" },
              { href: "/makkah/jeddah-airport-to-makkah-umrah", t: "Flying into Jeddah instead", d: "Jeddah Airport to Makkah" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block h-full rounded-2xl p-5 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">{l.t}</span>
                  <span className="mt-1 block font-bold text-ink">{l.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Title id="faq-h" kicker="Questions" title="Riyadh Airport to Makkah: what travellers ask" />
          <ol className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <li key={f.question}>
                <details className="group rounded-2xl bg-white p-5 ring-1 ring-hairline open:ring-brass">
                  <summary className="flex cursor-pointer list-none gap-4 font-semibold text-ink">
                    <span className="w-6 shrink-0 text-sm font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">{f.question}</span>
                    <ArrowRight className="mt-0.5 size-4 shrink-0 text-brass transition group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 pl-10 leading-relaxed text-ink-soft">{f.answer}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
