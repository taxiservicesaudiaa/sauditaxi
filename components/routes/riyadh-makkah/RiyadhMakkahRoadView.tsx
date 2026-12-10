import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, PlaneLanding, Send, Sunrise, Home } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { RMK as c } from "@/data/riyadh-makkah/riyadh-to-makkah";
import { RMC_PHOTOS as P, RMC_VEHICLES } from "@/data/riyadh-makkah/shared";
import { whatsappLink } from "@/lib/site";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/riyadh-to-makkah (report 104). "The long road" layout: a full-bleed escarpment hero with a figure strip,
 * a short answer beside an example-day clock, a vertical road with a dashed centre line carrying the towns in
 * order, a dark miqat panel, a three-way drive/fly comparison (table on desktop, cards on mobile), numbered
 * "before Makkah" notes, families and vehicles, booking steps with the quote form, cluster links and a
 * two-column <details> FAQ. Brand palette only.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh to Makkah.";

function Kicker({ children }: { children: React.ReactNode; light?: boolean }) {
  return <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">{children}</p>;
}

function Title({ id, kicker, title, intro, light = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="max-w-3xl">
      <Kicker light={light}>{kicker}</Kicker>
      <h2 id={id} className={`mt-3 font-serif text-[30px] leading-tight sm:text-[38px] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro ? <p className={`mt-4 text-[17px] leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

export function RiyadhMakkahRoadView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const half = Math.ceil(faqs.length / 2);
  return (
    <>
      {/* Hero: the road out of Riyadh */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.tuwaiq.src} alt={P.tuwaiq.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, rgba(11,23,38,.55) 0%, rgba(11,23,38,.35) 40%, rgba(11,23,38,.92) 100%)" }} aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-10 max-w-3xl lg:mt-16">
            <Kicker light>{c.kicker}</Kicker>
            <h1 className="mt-4 font-serif text-[40px] leading-[1.05] sm:text-[58px]">{c.h1}</h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-lg">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-midnight transition hover:bg-white" style={{ background: BRASS }}>
                <Send className="size-4" aria-hidden="true" /> Get a Riyadh to Makkah quote
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 backdrop-blur-sm lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-midnight/70 p-4 sm:p-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">{f.k}</dt>
                <dd className="mt-1 font-serif text-2xl text-white sm:text-[28px]">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-white/60">{f.sub}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/50">{P.tuwaiq.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-makkah" path="/routes/riyadh-to-makkah" />

      {/* Short answer + example day */}
      <section aria-labelledby="short-h" className="bg-sand py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
          <div>
            <Kicker>In short</Kicker>
            <h2 id="short-h" className="mt-3 font-serif text-[30px] leading-tight text-ink sm:text-[38px]">A full day across the middle of Saudi Arabia</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-ink">{c.summary}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              Landing at King Khalid International Airport rather than starting from home? See{" "}
              <Link href="/routes/riyadh-airport-to-makkah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Riyadh Airport to Makkah by road</Link>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <p className="flex items-center gap-2 text-sm font-bold text-ink"><Sunrise className="size-5 text-brass" aria-hidden="true" /> {c.day.heading}</p>
            <ol className="mt-5 space-y-0">
              {c.day.items.map((d, i) => (
                <li key={d.time} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < c.day.items.length - 1 ? <span className="absolute left-[27px] top-7 h-full w-px bg-hairline" aria-hidden="true" /> : null}
                  <span className="relative z-10 inline-flex h-7 w-14 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: i === 3 ? BRASS : MID }}>{d.time}</span>
                  <span className="pt-0.5 text-[15px] text-ink">{d.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">{c.day.note}</p>
          </div>
        </div>
      </section>

      {/* The road, town by town */}
      <section aria-labelledby="road-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Title id="road-h" kicker="Route 40 · the Makkah Road" title={c.road.heading} intro={c.road.intro} />
          <ol className="relative mt-12">
            <span className="absolute bottom-2 left-[19px] top-2 w-[10px] rounded-full sm:left-[27px]" style={{ background: MID }} aria-hidden="true" />
            <span className="absolute bottom-4 left-[23px] top-4 w-0.5 sm:left-[31px]" style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${BRASS} 0 10px, transparent 10px 20px)` }} aria-hidden="true" />
            {c.road.stages.map((s) => {
              const photo = "photo" in s && s.photo ? P[s.photo] : null;
              const miqat = "miqat" in s && s.miqat;
              return (
                <li key={s.place} className="relative pb-10 pl-14 last:pb-0 sm:pl-20">
                  <span className={`absolute left-[12px] top-1 size-6 rounded-full ring-4 ring-white sm:left-5 ${miqat ? "" : "bg-white"}`} style={{ background: miqat ? BRASS : undefined, boxShadow: `inset 0 0 0 3px ${MID}` }} aria-hidden="true" />
                  <div className={`${photo ? "grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-start" : ""} ${miqat ? "rounded-2xl p-5 ring-2 ring-brass sm:p-6" : ""}`}>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">{s.km === "0" ? "Start" : `${s.km} km`}</p>
                      <h3 className="mt-1 font-serif text-2xl text-ink">{s.place}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                      {miqat ? <a href="#miqat-h" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink underline decoration-brass underline-offset-4">About the miqat stop <ArrowRight className="size-4" aria-hidden="true" /></a> : null}
                    </div>
                    {photo ? (
                      <figure>
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
                        </div>
                        <figcaption className="mt-2 text-xs text-ink-muted">{photo.caption}</figcaption>
                      </figure>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Miqat */}
      <section aria-labelledby="miqat-h" className="scroll-mt-24 py-16 text-white sm:py-24" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <figure className="lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image src={P.qarn.src} alt={P.qarn.alt} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-white/55">{P.qarn.caption}</figcaption>
          </figure>
          <div className="lg:order-1">
            <Title id="miqat-h" kicker="≈790 km · As-Sayl al-Kabir" title={c.miqat.heading} light />
            {c.miqat.paras.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-[17px] leading-relaxed text-white/85">{p}</p>
            ))}
            <ul className="mt-7 space-y-3">
              {c.miqat.practical.map((it) => (
                <li key={it} className="flex gap-3 text-white/90"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <p className="mt-8 rounded-2xl border border-brass/40 p-5 text-sm leading-relaxed text-white/75">{c.miqat.guidance}</p>
            <p className="mt-4 text-sm text-white/70">
              More on every miqat around Makkah:{" "}
              <Link href="/blog/miqat-locations-for-umrah" className="font-semibold text-brass underline underline-offset-4">miqat locations for Umrah</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Drive or fly */}
      <section aria-labelledby="cmp-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="cmp-h" kicker="Weighing it up" title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-10 hidden overflow-hidden rounded-3xl bg-white ring-1 ring-hairline md:block">
            <table className="w-full table-fixed text-left text-[15px]">
              <caption className="sr-only">Private car compared with flying to Jeddah or Taif</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[16%] px-5 py-4"><span className="sr-only">Compare</span></th>
                  {c.compare.cols.map((col, i) => (
                    <th key={col} scope="col" className={`px-5 py-4 font-serif text-lg font-normal ${i === 0 ? "text-white" : "text-ink"}`} style={i === 0 ? { background: MID } : undefined}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline align-top">
                    <th scope="row" className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-ink-muted">{r.k}</th>
                    {r.v.map((v, i) => (
                      <td key={i} className={`px-5 py-4 leading-relaxed ${i === 0 ? "bg-sand/60 font-medium text-ink" : "text-ink-soft"}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-4 md:hidden">
            {c.compare.cols.map((col, i) => (
              <div key={col} className={`rounded-2xl p-5 ${i === 0 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 0 ? { background: MID } : undefined}>
                <h3 className={`font-serif text-xl ${i === 0 ? "text-white" : "text-ink"}`}>{col}</h3>
                <dl className="mt-3 space-y-3">
                  {c.compare.rows.map((r) => (
                    <div key={r.k}>
                      <dt className={`text-[11px] font-bold uppercase tracking-wider ${i === 0 ? "text-brass" : "text-ink-muted"}`}>{r.k}</dt>
                      <dd className={`mt-0.5 text-[15px] ${i === 0 ? "text-white/85" : "text-ink-soft"}`}>{r.v[i]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl font-serif text-xl leading-relaxed text-ink">{c.compare.verdict}</p>
          <p className="mt-4 text-sm text-ink-soft">
            Flying in? Our{" "}
            <Link href="/makkah/jeddah-airport-to-makkah-umrah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Jeddah Airport to Makkah transfer</Link> and{" "}
            <Link href="/routes/taif-airport-to-makkah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Taif Airport to Makkah transfer</Link> cover the last leg.
          </p>
        </div>
      </section>

      {/* Before Makkah */}
      <section aria-labelledby="before-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="before-h" kicker="Arriving" title={c.before.heading} />
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {c.before.items.map((b, i) => (
              <li key={b.title} className="flex gap-5 border-t border-hairline pt-6">
                <span className="font-serif text-4xl leading-none text-brass">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{b.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-ink-soft">
            Need help with the permit? Read{" "}
            <Link href="/blog/nusuk-app-umrah-guide" className="font-semibold text-ink underline decoration-brass underline-offset-4">how the Nusuk app works</Link>. Once in Makkah, a{" "}
            <Link href="/makkah/makkah-hotel-to-haram-transfer" className="font-semibold text-ink underline decoration-brass underline-offset-4">car between your hotel and the Haram</Link> can be arranged too.
          </p>
        </div>
      </section>

      {/* Families and vehicles */}
      <section aria-labelledby="fam-h" className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Title id="fam-h" kicker="Who is travelling" title={c.travellers.heading} />
            <dl className="mt-8 space-y-6">
              {c.travellers.items.map((t) => (
                <div key={t.title}>
                  <dt className="font-bold text-ink">{t.title}</dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">{t.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="self-start rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <p className="font-serif text-xl text-ink">Choosing a vehicle</p>
            <p className="mt-1 text-sm text-ink-muted">By the number of people. Luggage space is confirmed in your quotation.</p>
            <table className="mt-5 w-full text-left text-[15px]">
              <caption className="sr-only">Vehicle by group size</caption>
              <tbody>
                {RMC_VEHICLES.map((v) => (
                  <tr key={v.who} className="border-t border-hairline first:border-t-0">
                    <th scope="row" className="py-3 pr-4 font-semibold text-ink">{v.who}</th>
                    <td className="py-3 text-ink-soft"><span className="font-semibold text-ink">{v.pick}</span><span className="block text-xs text-ink-muted">{v.note}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Booking + quote */}
      <section aria-labelledby="book-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="book-h" kicker="Quotation" title={c.steps.heading} />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="border-t-2 pt-4" style={{ borderColor: i === 0 ? BRASS : MID }}>
                <p className="text-xs font-bold text-brass">Step {i + 1}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: MID }}>
            <div>
              <h2 className="font-serif text-3xl">Request your Riyadh to Makkah quotation</h2>
              <p className="mt-3 leading-relaxed text-white/80">Your Riyadh pickup, your Makkah hotel, the date, passengers and bags. Tell us if you will stop at the miqat.</p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Riyadh to Makkah transfer"
                route="riyadh-to-makkah"
                defaultPickup="Riyadh"
                defaultDropoff="Makkah"
                dropoffPlaceholder="Your hotel in Makkah"
                messagePlaceholder="Start time, miqat stop, stops you'd like, child seats"
                flightField="airport"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cluster links */}
      <section aria-labelledby="more-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-h" className="font-serif text-[28px] text-ink">Other journeys between Riyadh and Makkah</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Link href="/routes/riyadh-airport-to-makkah" className="group flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-hairline transition hover:ring-brass">
              <PlaneLanding className="mt-1 size-6 shrink-0 text-brass" aria-hidden="true" />
              <span>
                <span className="block font-bold text-ink">Just landed at Riyadh Airport?</span>
                <span className="mt-1 block text-sm text-ink-soft">Going on to Makkah from the terminal: timing, the airport pickup and ihram after a flight.</span>
              </span>
            </Link>
            <Link href="/routes/makkah-to-riyadh" className="group flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-hairline transition hover:ring-brass">
              <Home className="mt-1 size-6 shrink-0 text-brass" aria-hidden="true" />
              <span>
                <span className="block font-bold text-ink">The way back</span>
                <span className="mt-1 block text-sm text-ink-soft">Makkah to Riyadh after Umrah, with room for your bags and Zamzam.</span>
              </span>
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><Link href="/taxi-service/riyadh" className="font-semibold text-ink underline decoration-brass underline-offset-4">Private rides around Riyadh</Link></li>
            <li><Link href="/taxi-service/makkah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Getting around Makkah</Link></li>
            <li><Link href="/umrah-taxi-service" className="font-semibold text-ink underline decoration-brass underline-offset-4">Umrah transport</Link></li>
            <li><Link href="/routes/riyadh-to-madinah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Riyadh to Madinah</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="faq-h" kicker="Questions" title="Riyadh to Makkah: your questions" />
          <div className="mt-10 grid gap-x-10 md:grid-cols-2">
            {[faqs.slice(0, half), faqs.slice(half)].map((col, ci) => (
              <div key={ci} className="divide-y divide-hairline border-y border-hairline md:border-b-0 [&:first-child]:border-b-0 md:[&:first-child]:border-b">
                {col.map((f) => (
                  <details key={f.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
                      {f.question}
                      <span className="mt-0.5 text-xl leading-none text-brass transition group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink-soft">{f.answer}</p>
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
