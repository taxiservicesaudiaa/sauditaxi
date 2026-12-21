import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Building2, CalendarClock, CheckCircle2, Landmark, MessageCircle, Mountain, PlaneLanding, Route } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DMR, DMR_AR, DMR_DROPS, DMR_KM, DMR_LIVE, DMR_PHOTOS, DMR_PHOTOS_AR, DMR_PROFILE, DMR_UI, DMR_UI_AR, type DmrDropId } from "@/data/dammam-airport-to-riyadh-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { ArrivalPlanner, RoadWeather } from "@/components/routes/DmmRiyadhLive";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-airport-to-riyadh and its Arabic page (rebuilt 21 Dec 2026). "The traveller's four hours":
 * night-photo hero with a route ticket and the form; five answers; a live arrival planner; the airport guide over a
 * photo of the terminal; the road as an elevation profile with the Ad-Dahna marked; live weather at three points over
 * a Highway 40 photo; a traveller's notebook; door-to-door bars for car / flight / train; a photo board of Riyadh
 * drop-offs; fares; return and related; booking; FAQs; quote panel. Copy: data/dammam-airport-to-riyadh-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DmmRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-airport-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DMR_AR : DMR;
  const u = ar ? DMR_UI_AR : DMR_UI;
  const P = ar ? DMR_PHOTOS_AR : DMR_PHOTOS;
  const live = DMR_LIVE[locale];
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const drop = (id: DmrDropId) => DMR_DROPS.find((d) => d.id === id)!;

  /* elevation profile geometry */
  const W = 1000, H = 220, maxE = 750;
  const PADX = 14;
  const x = (km: number) => PADX + (ar ? 1 - km / DMR_KM.centre : km / DMR_KM.centre) * (W - 2 * PADX);
  const y = (e: number) => H - (e / maxE) * (H - 20);
  const line = DMR_PROFILE.map(([k, e], i) => `${i ? "L" : "M"}${x(k).toFixed(1)},${y(e).toFixed(1)}`).join(" ");
  const area = `${line} L${x(DMR_KM.centre)},${H} L${x(0)},${H} Z`;
  const maxBar = Math.max(...c.compare.rows.map((r) => r.parts.reduce((s, p) => s + p.min, 0)));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.night.src} alt={P.night.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/80 via-[#0b1726]/70 to-[#0b1726]" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#planner" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <CalendarClock className="size-4" aria-hidden="true" /> {u.k.planner}
                </a>
              </div>

              {/* Route ticket */}
              <div className="mt-10 rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-md sm:p-6">
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                  <div className="min-w-0">
                    <p className="text-2xl font-black tracking-tight sm:text-4xl" dir="ltr">{c.ticket.from.code}</p>
                    <p className="mt-1 max-w-[9rem] text-xs text-white/70 max-sm:hidden">{c.ticket.from.name}</p>
                  </div>
                  <div className="relative h-8 min-w-[2.5rem]" aria-hidden="true">
                    <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-brass/70" />
                    <span className="absolute start-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brass" />
                    <span className="absolute end-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brass" />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0b1726] px-3 py-1 text-xs font-bold text-brass ring-1 ring-brass/50 max-sm:hidden">{ar ? "397" : "≈397"} {u.kmUnit}</span>
                  </div>
                  <div className="min-w-0 text-end">
                    <p className="text-2xl font-black tracking-tight sm:text-4xl" dir="ltr">{c.ticket.to.code}</p>
                    <p className="mt-1 text-xs text-white/70 max-sm:hidden">{c.ticket.to.name}</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-4">
                  {c.ticket.cells.map((cell) => (
                    <div key={cell.k} className="min-w-0">
                      <dt className="text-[11px] font-bold uppercase text-white/55">{cell.k}</dt>
                      <dd className="mt-0.5 text-sm font-bold">{cell.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 border-t border-white/15 pt-4">
                  <span className="text-sm text-white/70">{c.ticket.priceLabel} </span>
                  <span className="text-3xl font-black text-brass">{c.ticket.price}</span>
                  <span className="block text-xs font-semibold text-white/60">{c.ticket.priceNote}</span>
                </p>
              </div>
              <p className="mt-3 text-xs text-white/50">{P.night.caption}</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five answers */}
      <section aria-labelledby="ans-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ans-h" kicker={u.k.answers} title={c.answers.heading} />
          <dl className="mt-8 grid overflow-hidden rounded-3xl ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-5">
            {c.answers.items.map((a, i) => (
              <div key={a.q} className={`p-5 ${i % 2 ? "bg-sand" : "bg-offwhite"} ${i ? "border-t border-hairline lg:border-s lg:border-t-0" : ""}`}>
                <dt className="text-sm font-bold text-brass">{a.q}</dt>
                <dd className="mt-2 leading-relaxed text-ink">{a.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-4xl leading-relaxed text-ink-soft">{c.summary}</p>
        </div>
      </section>

      {/* Planner */}
      <section id="planner" aria-labelledby="pl-h" className="relative isolate scroll-mt-24 overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.rings.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-10" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.planner} title={c.planner.heading} intro={c.planner.intro} light />
          <div className="mt-10">
            <ArrivalPlanner t={live} ar={ar} />
          </div>
        </div>
      </section>

      {/* Airport guide */}
      <section aria-labelledby="ap-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.apron.src} alt={P.apron.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#0b1726]/85" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ap-h" kicker={u.k.airport} title={c.airport.heading} intro={c.airport.intro} light />
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {c.airport.facts.map((f) => (
              <div key={f.k} className="bg-[#0b1726]/80 p-4 backdrop-blur">
                <dt className="text-xs font-bold text-brass">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <p className="flex gap-3 rounded-2xl bg-brass p-4 font-semibold text-midnight">
              <Route className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> {c.airport.noCity}
            </p>
            <p className="flex gap-3 rounded-2xl bg-white/10 p-4 text-sm text-white/85 ring-1 ring-white/15">
              <Building2 className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.airport.terminalNote}
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.airport.tips.map((tip, i) => (
              <li key={tip.title} className="rounded-2xl bg-white p-5 text-ink">
                <span className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                  <span className="font-bold">{tip.title}</span>
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{tip.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-white/50">{P.apron.caption}</p>
        </div>
      </section>

      {/* Road profile */}
      <section aria-labelledby="rd-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <figure className="m-0 mt-10 overflow-hidden rounded-3xl bg-white p-4 ring-1 ring-hairline sm:p-6">
            <svg viewBox={`0 0 ${W} ${H + 30}`} className="h-auto w-full" role="img" aria-label={c.road.heading}>
              <defs>
                <linearGradient id="dmr-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c8a96b" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#c8a96b" stopOpacity="0.05" />
                </linearGradient>
                <pattern id="dmr-dunes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                  <line x1="0" y1="0" x2="0" y2="14" stroke="#c8a96b" strokeWidth="5" strokeOpacity="0.25" />
                </pattern>
              </defs>
              <rect x={Math.min(x(DMR_KM.dahnaIn), x(DMR_KM.dahnaOut))} y="0" width={Math.abs(x(DMR_KM.dahnaOut) - x(DMR_KM.dahnaIn))} height={H} fill="url(#dmr-dunes)" />
              {[0, 200, 400, 600].map((e) => (
                <line key={e} x1="0" x2={W} y1={y(e)} y2={y(e)} stroke="#0b1726" strokeOpacity="0.08" />
              ))}
              <path d={area} fill="url(#dmr-fill)" />
              <path d={line} fill="none" stroke="#0b1726" strokeWidth="3" strokeLinejoin="round" />
              {c.road.stops.map((s) => {
                const e = DMR_PROFILE.reduce((best, p) => (Math.abs(p[0] - s.km) < Math.abs(best[0] - s.km) ? p : best))[1];
                return <circle key={s.km} cx={x(s.km)} cy={y(e)} r="7" fill="#c8a96b" stroke="#fff" strokeWidth="3" />;
              })}
              {[0, 100, 200, 300, 397].map((k) => (
                <text key={k} x={x(k)} y={H + 22} textAnchor={k === 0 ? "start" : k === 397 ? "end" : "middle"} fontSize="16" fill="#0b1726" fillOpacity="0.6">
                  {k} {u.kmUnit}
                </text>
              ))}
            </svg>
            <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              <span className="flex items-center gap-2"><Mountain className="size-4 text-brass" aria-hidden="true" /> 38 {u.mUnit} → 634 {u.mUnit}</span>
              <span className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-sm bg-[repeating-linear-gradient(55deg,rgba(200,169,107,.5)_0_4px,transparent_4px_9px)]" aria-hidden="true" /> {c.road.stops[2].name} · {DMR_KM.dahnaIn}{ar ? " إلى " : "–"}{DMR_KM.dahnaOut} {u.kmUnit}</span>
            </figcaption>
          </figure>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.road.stops.map((s, i) => (
              <li key={s.km} className={`min-w-0 rounded-2xl p-5 ${i === 2 ? "bg-midnight text-white" : "bg-white ring-1 ring-hairline"}`}>
                <span className={`block text-3xl font-black tabular-nums ${i === 2 ? "text-brass" : "text-midnight"}`}>
                  {s.km} <span className="text-base font-semibold">{u.kmUnit}</span>
                </span>
                <span className="mt-1 block font-bold">{s.name}</span>
                <span className={`mt-1 block text-sm leading-relaxed ${i === 2 ? "text-white/75" : "text-ink-soft"}`}>{s.text}</span>
              </li>
            ))}
          </ol>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {c.road.facts.map((f) => (
              <li key={f} className="flex gap-3 rounded-2xl bg-white/70 p-4 text-sm text-ink">
                <Landmark className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Live weather */}
      <section aria-labelledby="wx-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.station.src} alt={P.station.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/90 via-[#0b1726]/75 to-[#0b1726]/95" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="wx-h" kicker={u.k.weather} title={c.weather.heading} intro={c.weather.intro} light />
          <div className="mt-8">
            <RoadWeather t={live} />
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.weather.seasons.map((s) => (
              <li key={s.t} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
                <span className="block font-bold text-brass">{s.t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-white/80">{s.d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/50">{P.station.caption}</p>
        </div>
      </section>

      {/* Traveller's notebook */}
      <section aria-labelledby="nt-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notes.heading} intro={c.notes.intro} />
          <ol className="mt-10 grid gap-x-10 rounded-3xl bg-white px-6 py-2 ring-1 ring-hairline md:grid-cols-2 sm:px-10">
            {c.notes.items.map((n, i) => (
              <li key={n.title} className="flex gap-5 border-b border-dashed border-hairline py-6 md:[&:nth-last-child(-n+2)]:border-b-0 last:border-b-0">
                <span className="w-10 shrink-0 text-4xl font-black leading-none tabular-nums text-brass/60" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-bold text-ink">{n.title}</span>
                  <span className="mt-1 block leading-relaxed text-ink-soft">{n.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compare */}
      <section aria-labelledby="cm-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cm-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-10 space-y-6">
            {c.compare.rows.map((r) => {
              const tot = r.parts.reduce((s, p) => s + p.min, 0);
              return (
                <article key={r.mode} className={`rounded-3xl p-5 sm:p-6 ${r.best ? "bg-midnight text-white" : "bg-offwhite ring-1 ring-hairline"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-xl font-bold">
                      {r.best ? <CheckCircle2 className="size-5 text-brass" aria-hidden="true" /> : null} {r.mode}
                    </h3>
                    <span className={`text-lg font-black ${r.best ? "text-brass" : "text-midnight"}`}>{r.total}</span>
                  </div>
                  <div className="mt-4 flex h-10 overflow-hidden rounded-xl" style={{ width: `${(tot / maxBar) * 100}%`, minWidth: "40%" }} aria-hidden="true">
                    {r.parts.map((p, i) => (
                      <span key={i} className={`h-full ${p.tone === "brass" ? "bg-brass" : p.tone === "mid" ? "bg-midnight/80" : "bg-midnight/45"} ${i ? "border-s-2 border-white" : ""}`} style={{ width: `${(p.min / tot) * 100}%` }} />
                    ))}
                  </div>
                  <ul className={`mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm ${r.best ? "text-white/80" : "text-ink-soft"}`}>
                    {r.parts.map((p) => (
                      <li key={p.label}>{p.label}</li>
                    ))}
                  </ul>
                  <p className={`mt-3 text-sm ${r.best ? "text-white" : "text-ink"}`}>{r.note}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-ink-muted">{c.compare.footnote}</p>
        </div>
      </section>

      {/* Drop-off board */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} light />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.drops.featured.map((d) => {
              const p = P[d.photo];
              const m = drop(d.id as DmrDropId);
              return (
                <li key={d.id} className="group relative isolate flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-3xl p-5">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/60 to-transparent" aria-hidden="true" />
                  <span className="absolute end-4 top-4 rounded-full bg-[#0b1726]/80 px-3 py-1 text-sm font-bold tabular-nums text-brass backdrop-blur">
                    {m.km} {u.kmUnit} · {u.minUnit(m.min)}
                  </span>
                  <span className="text-xl font-bold">{d.name}</span>
                  <span className="text-sm text-white/75">{d.text}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-white/15">
            <table className="w-full text-sm">
              <caption className="sr-only">{c.drops.heading}</caption>
              <tbody>
                {c.drops.more.map((d) => {
                  const m = drop(d.id as DmrDropId);
                  return (
                    <tr key={d.id} className="border-b border-white/10 last:border-b-0">
                      <th scope="row" className="px-4 py-3 text-start font-semibold">{d.name}</th>
                      <td className="whitespace-nowrap px-4 py-3 text-end tabular-nums text-brass">{m.km} {u.kmUnit}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-end tabular-nums text-white/70">{u.minUnit(m.min)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/70">{c.drops.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-airport-to-riyadh" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Return + related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div className="relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:p-8">
            <Image src={P.apron.src} alt={P.apron.alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/75 to-[#0b1726]/20" aria-hidden="true" />
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.back}</p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-3 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
          <div className="min-w-0">
            <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.related.items.map((s) => {
                const p = P[s.photo];
                return (
                  <li key={s.href} className="min-w-0">
                    <Link href={href(s.href)} className="group block overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                      <span className="relative block aspect-[16/9]">
                        <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </span>
                      <span className="block p-4">
                        <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                          {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-soft">{s.text}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-3">
              {c.related.chips.map((ch) => (
                <li key={ch.href}>
                  <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                    {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-4xl font-black tabular-nums text-brass/70" aria-hidden="true">{i + 1}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {u.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-offwhite" />

      <section className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
