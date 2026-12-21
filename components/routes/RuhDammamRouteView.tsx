import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, CalendarClock, Check, CircleAlert, MessageCircle, MoonStar, PlaneTakeoff, Route, Waves } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RDM, RDM_AR, RDM_DROPS, RDM_KM, RDM_LIVE, RDM_PHOTOS, RDM_PHOTOS_AR, RDM_PROFILE, RDM_UI, RDM_UI_AR } from "@/data/riyadh-airport-to-dammam-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { CoastWeather, JourneyTrack, TwoClocks } from "@/components/routes/RuhDammamLive";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/riyadh-airport-to-dammam and its Arabic page (new, 21 Dec 2026). "From the capital to the Gulf": a hero over
 * Dammam's Corniche with a road pass and the form; the dated RUH status strip; six big numbers; a live journey track;
 * "two cities, two clocks"; leaving the airport (split photo layout, checklist); the road as a dark descent chart with
 * kilometre posts; live dry → humid weather under a highway photo band; a departures board of coast drop-offs and a
 * photo mosaic; car / flight / train columns; notes in three stages; fares; return and related; booking; FAQs; quote.
 * Copy: data/riyadh-airport-to-dammam-route.ts. Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp
 * green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function RuhDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-airport-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RDM_AR : RDM;
  const u = ar ? RDM_UI_AR : RDM_UI;
  const P = ar ? RDM_PHOTOS_AR : RDM_PHOTOS;
  const live = RDM_LIVE[locale];
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  /* descent profile geometry (dark chart) */
  const W = 1000, H = 230, maxE = 760, PADX = 14;
  const x = (km: number) => PADX + (ar ? 1 - km / RDM_KM.centre : km / RDM_KM.centre) * (W - 2 * PADX);
  const y = (e: number) => H - (e / maxE) * (H - 24);
  const line = RDM_PROFILE.map(([k, e], i) => `${i ? "L" : "M"}${x(k).toFixed(1)},${y(e).toFixed(1)}`).join(" ");
  const area = `${line} L${x(RDM_KM.centre)},${H} L${x(0)},${H} Z`;
  const elevAt = (km: number) => RDM_PROFILE.reduce((b, p) => (Math.abs(p[0] - km) < Math.abs(b[0] - km) ? p : b))[1];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marjan.src} alt={P.marjan.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/85 to-[#0b1726]/40 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0b1726] to-transparent" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <Waves className="size-4" aria-hidden="true" /> {c.kicker}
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

              {/* Road pass: a boarding pass with a tear-off stub */}
              <div className="mt-10 flex overflow-hidden rounded-3xl bg-white text-ink shadow-2xl max-sm:flex-col">
                <div className="min-w-0 flex-1 p-5 sm:p-6">
                  <p className={`text-[11px] font-bold uppercase text-ink-muted ${track}`}>{c.pass.label}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="min-w-0">
                      <span className="block text-3xl font-black tracking-tight text-midnight sm:text-4xl" dir="ltr">{c.pass.from.code}</span>
                      <span className="block text-xs text-ink-soft">{c.pass.from.name}</span>
                    </span>
                    <span className="flex min-w-[2.5rem] flex-1 items-center gap-1 text-brass" aria-hidden="true">
                      <span className="h-px flex-1 border-t-2 border-dotted border-brass" />
                      <PlaneTakeoff className="size-5 shrink-0 rtl:-scale-x-100" />
                    </span>
                    <span className="min-w-0 text-end">
                      <span className="block text-3xl font-black tracking-tight text-midnight sm:text-4xl" dir="ltr">{c.pass.to.code}</span>
                      <span className="block text-xs text-ink-soft">{c.pass.to.name}</span>
                    </span>
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-hairline pt-4 sm:grid-cols-4">
                    {c.pass.cells.map((cell) => (
                      <div key={cell.k} className="min-w-0">
                        <dt className="text-[11px] font-bold uppercase text-ink-muted rtl:normal-case">{cell.k}</dt>
                        <dd className="text-sm font-bold text-midnight">{cell.v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="relative flex shrink-0 flex-col justify-center bg-brass p-5 text-midnight sm:w-44 sm:border-s-2 sm:border-dashed sm:border-white max-sm:border-t-2 max-sm:border-dashed max-sm:border-white">
                  <span className="text-xs font-bold">{c.pass.stub.k}</span>
                  <span className="text-3xl font-black leading-tight">{c.pass.stub.v}</span>
                  <span className="mt-1 text-xs font-semibold text-midnight/75">{c.pass.stub.note}</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-white/55">{P.marjan.caption}</p>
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

      {/* RUH status strip */}
      <section aria-label={c.status.k} className="bg-brass text-midnight">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-start md:gap-6 lg:px-8">
          <p className="flex shrink-0 items-center gap-2 rounded-full bg-midnight px-4 py-1.5 text-xs font-bold text-brass">
            <CircleAlert className="size-4" aria-hidden="true" /> {c.status.k}
          </p>
          <p className="text-sm font-medium leading-relaxed">{c.status.text}</p>
        </div>
      </section>

      {/* Six numbers */}
      <section aria-labelledby="num-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="num-h" kicker={u.k.numbers} title={c.numbers.heading} />
          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-3">
            {c.numbers.items.map((n, i) => (
              <div key={n.t} className={`p-6 ${i === 5 ? "bg-midnight text-white" : "bg-white"}`}>
                <dt className="flex items-baseline gap-2">
                  <span className={`text-6xl font-black tabular-nums tracking-tight ${i === 5 ? "text-brass" : "text-midnight"}`}>{n.n}</span>
                  <span className={`text-lg font-bold ${i === 5 ? "text-white/80" : "text-brass"}`}>{n.u}</span>
                </dt>
                <dd className={`mt-2 leading-relaxed ${i === 5 ? "text-white/80" : "text-ink-soft"}`}>{n.t}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-4xl leading-relaxed text-ink-soft">{c.summary}</p>
        </div>
      </section>

      {/* Journey track */}
      <section id="planner" aria-labelledby="pl-h" className="scroll-mt-24 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.planner} title={c.planner.heading} intro={c.planner.intro} />
          <div className="mt-10">
            <JourneyTrack t={live} ar={ar} />
          </div>
        </div>
      </section>

      {/* Two clocks */}
      <section aria-labelledby="ck-h" className="relative isolate overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.minaret.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/60 to-[#0b1726]" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <MoonStar className="mt-1 size-8 shrink-0 text-brass max-sm:hidden" aria-hidden="true" />
            <Head id="ck-h" kicker={u.k.clocks} title={c.clocks.heading} intro={c.clocks.intro} light />
          </div>
          <div className="mt-10">
            <TwoClocks t={live} ar={ar} />
          </div>
        </div>
      </section>

      {/* Airport: split photo + checklist */}
      <section aria-labelledby="ap-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[24rem_1fr] lg:px-8">
          <figure className="relative m-0 min-h-[18rem] overflow-hidden rounded-3xl lg:sticky lg:top-24 lg:h-[26rem]">
            <Image src={P.hall.src} alt={P.hall.alt} fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1726] to-transparent p-4 pt-12 text-xs text-white/80">{P.hall.caption}</figcaption>
          </figure>
          <div className="min-w-0">
            <Head id="ap-h" kicker={u.k.airport} title={c.airport.heading} intro={c.airport.intro} />
            <dl className="mt-6 flex flex-wrap gap-2">
              {c.airport.facts.map((f) => (
                <div key={f.k} className="flex items-baseline gap-2 rounded-full bg-sand px-4 py-2 text-sm">
                  <dt className="font-bold text-brass">{f.k}</dt>
                  <dd className="font-semibold text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex gap-3 rounded-2xl bg-midnight p-5 leading-relaxed text-white">
              <Route className="mt-1 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.airport.noCity}
            </p>
            <ul className="mt-6 divide-y divide-hairline rounded-3xl ring-1 ring-hairline">
              {c.airport.tips.map((tip) => (
                <li key={tip.title} className="flex gap-4 p-5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-brass" aria-hidden="true">
                    <Check className="size-4 text-brass" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-ink">{tip.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{tip.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Road: dark descent chart + kilometre posts */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} light />
          <figure className="m-0 mt-10 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10 sm:p-6">
            <svg viewBox={`0 0 ${W} ${H + 30}`} className="h-auto w-full" role="img" aria-label={c.road.heading}>
              <defs>
                <linearGradient id="rdm-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c8a96b" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#c8a96b" stopOpacity="0" />
                </linearGradient>
                <pattern id="rdm-dunes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
                  <line x1="0" y1="0" x2="0" y2="12" stroke="#c8a96b" strokeWidth="4" strokeOpacity="0.22" />
                </pattern>
              </defs>
              <rect x={Math.min(x(RDM_KM.dahnaIn), x(RDM_KM.dahnaOut))} y="0" width={Math.abs(x(RDM_KM.dahnaOut) - x(RDM_KM.dahnaIn))} height={H} fill="url(#rdm-dunes)" />
              {[200, 400, 600].map((e) => (
                <g key={e}>
                  <line x1={PADX} x2={W - PADX} y1={y(e)} y2={y(e)} stroke="#ffffff" strokeOpacity="0.08" />
                  <text x={ar ? PADX : W - PADX} y={y(e) - 5} textAnchor="end" fontSize="13" fill="#ffffff" fillOpacity="0.35">{e} {u.mUnit}</text>
                </g>
              ))}
              <line x1={PADX} x2={W - PADX} y1={y(0)} y2={y(0)} stroke="#c8a96b" strokeOpacity="0.6" strokeDasharray="6 6" />
              <path d={area} fill="url(#rdm-fill)" />
              <path d={line} fill="none" stroke="#c8a96b" strokeWidth="3" strokeLinejoin="round" />
              {c.road.stops.map((s) => (
                <circle key={s.km} cx={x(s.km)} cy={y(elevAt(s.km))} r="6.5" fill="#0b1726" stroke="#c8a96b" strokeWidth="3" />
              ))}
              {[0, 100, 200, 300, 418].map((k) => (
                <text key={k} x={x(k)} y={H + 22} textAnchor={k === 0 ? "start" : k === 418 ? "end" : "middle"} fontSize="16" fill="#ffffff" fillOpacity="0.6">
                  {k} {u.kmUnit}
                </text>
              ))}
            </svg>
            <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <span>628 {u.mUnit} → 686 {u.mUnit} → 11 {u.mUnit}</span>
              <span className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-sm bg-[repeating-linear-gradient(125deg,rgba(200,169,107,.5)_0_4px,transparent_4px_9px)]" aria-hidden="true" /> {c.road.stops[3].name} · {RDM_KM.dahnaIn}{ar ? " إلى " : "–"}{RDM_KM.dahnaOut} {u.kmUnit}</span>
            </figcaption>
          </figure>
          <ol className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {c.road.stops.map((s) => (
              <li key={s.km} className="min-w-0 overflow-hidden rounded-2xl bg-white text-ink">
                <span className="block bg-brass px-4 py-2 text-center text-2xl font-black tabular-nums text-midnight">
                  {Math.round(s.km)}
                  <span className="ms-1 text-xs font-bold">{u.kmUnit}</span>
                </span>
                <span className="block p-4">
                  <span className="block font-bold leading-snug">{s.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {c.road.facts.map((f) => (
              <li key={f} className="flex gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/85 ring-1 ring-white/10">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Weather: photo band + live strip */}
      <section aria-labelledby="wx-h" className="bg-sand pb-16">
        <div className="relative isolate overflow-hidden pb-24 pt-16 text-white">
          <Image src={P.fuel.src} alt={P.fuel.alt} fill sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/85 to-[#0b1726]/60" />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Head id="wx-h" kicker={u.k.weather} title={c.weather.heading} intro={c.weather.intro} light />
          </div>
        </div>
        <div className="mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
          <CoastWeather t={live} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.weather.seasons.map((s) => (
              <li key={s.t} className="rounded-2xl bg-white/70 p-5">
                <span className="block font-bold text-midnight">{s.t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{s.d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-muted">{P.fuel.caption}</p>
        </div>
      </section>

      {/* Drop-offs: departures board + mosaic */}
      <section aria-labelledby="dr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
            <div className="min-w-0 overflow-hidden rounded-3xl p-2 shadow-xl" style={{ background: MID }}>
              <table className="w-full text-sm">
                <caption className="sr-only">{c.drops.heading}</caption>
                <thead>
                  <tr className="text-[11px] uppercase text-white/50">
                    <th scope="col" className="px-3 py-3 text-start font-bold">{c.drops.board.dest}</th>
                    <th scope="col" className="px-3 py-3 text-end font-bold">{c.drops.board.km}</th>
                    <th scope="col" className="px-3 py-3 text-end font-bold">{c.drops.board.time}</th>
                  </tr>
                </thead>
                <tbody>
                  {RDM_DROPS.map((d) => (
                    <tr key={d.id} className="border-t border-white/10">
                      <th scope="row" className="px-3 py-2.5 text-start font-semibold text-white">{c.drops.names[d.id]}</th>
                      <td className={`whitespace-nowrap px-3 py-2.5 text-end font-bold tabular-nums text-brass ${ar ? "" : "font-mono"}`}>{d.km} {u.kmUnit}</td>
                      <td className={`whitespace-nowrap px-3 py-2.5 text-end tabular-nums text-white/75 ${ar ? "" : "font-mono"}`}>{u.minUnit(d.min)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="grid min-w-0 grid-cols-2 grid-rows-3 gap-3">
              {c.drops.mosaic.map((m, i) => {
                const p = P[m.photo];
                return (
                  <li key={m.photo} className={`relative isolate min-h-[9rem] overflow-hidden rounded-2xl ${i === 0 ? "col-span-2" : ""}`}>
                    <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 30rem, 100vw" : "(min-width: 1024px) 15rem, 50vw"} className="-z-10 object-cover" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726]/85 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-3 start-3 end-3 text-sm font-bold text-white">{m.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="mt-4 text-sm text-ink-soft">{c.drops.note}</p>
        </div>
      </section>

      {/* Compare */}
      <section aria-labelledby="cm-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cm-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.compare.cols.map((col) => (
              <article key={col.mode} className={`flex flex-col rounded-3xl p-6 ${col.best ? "bg-midnight text-white shadow-xl md:-my-3 md:py-9" : "bg-white ring-1 ring-hairline"}`}>
                <h3 className="text-xl font-bold">{col.mode}</h3>
                <p className={`mt-1 text-3xl font-black ${col.best ? "text-brass" : "text-midnight"}`}>{col.total}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.rows.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${col.best ? "bg-brass" : "bg-midnight/40"}`} aria-hidden="true" />
                      <span className={col.best ? "text-white/85" : "text-ink-soft"}>{r}</span>
                    </li>
                  ))}
                </ul>
                {col.best ? (
                  <a href={wa} className={`${WA_BTN} mt-6 w-full`}>
                    <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted">{c.compare.footnote}</p>
        </div>
      </section>

      {/* Notes in three stages */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notes.heading} intro={c.notes.intro} />
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {c.notes.stages.map((st, i) => (
              <li key={st.t} className="min-w-0">
                <p className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brass text-lg font-black text-midnight" aria-hidden="true">{i + 1}</span>
                  <span className="text-lg font-bold text-ink">{st.t}</span>
                  <span className="h-px flex-1 bg-hairline max-lg:hidden" aria-hidden="true" />
                </p>
                <ul className="mt-4 space-y-3">
                  {st.items.map((n) => (
                    <li key={n.title} className="rounded-2xl bg-sand/60 p-4">
                      <span className="block font-bold text-ink">{n.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{n.text}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-airport-to-dammam" path={path} locale={locale} schema={ar} />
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
          <div className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:p-8">
            <Image src={P.gate.src} alt={P.gate.alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/75 to-[#0b1726]/20" aria-hidden="true" />
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.back}</p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-3 leading-relaxed text-white/85">{c.back.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={href(c.back.link.href)} className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <Link href={href(c.back.link2.href)} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-2.5 text-sm font-bold text-white transition hover:border-brass hover:text-brass">
                {c.back.link2.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.related.items.map((s) => {
                const p = P[s.photo];
                return (
                  <li key={s.href} className="min-w-0">
                    <Link href={href(s.href)} className="group flex gap-4 overflow-hidden rounded-2xl bg-offwhite p-3 ring-1 ring-hairline transition hover:ring-brass">
                      <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl">
                        <Image src={p.src} alt={p.alt} fill sizes="5rem" className="object-cover" />
                      </span>
                      <span className="min-w-0 self-center">
                        <span className="flex items-center gap-2 font-bold text-ink group-hover:text-brass">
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
              <li key={s.title} className="relative rounded-2xl bg-white p-5 pt-7 ring-1 ring-hairline">
                <span className="absolute -top-4 start-5 flex size-8 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                <span className="block font-bold text-ink">{s.title}</span>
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
