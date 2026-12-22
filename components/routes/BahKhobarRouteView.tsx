import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, CalendarClock, Car, Check, Clock, ExternalLink, MessageCircle, Phone, ShieldCheck, Waves } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { BKH, BKH_AR, BKH_DROPS, BKH_KM, BKH_LIVE, BKH_PHOTOS, BKH_PHOTOS_AR, BKH_PICKUPS, BKH_UI, BKH_UI_AR } from "@/data/bahrain-to-khobar-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { CausewayWeather, CrossingPlanner } from "@/components/routes/BahKhobarLive";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/bahrain-to-khobar and its Arabic page (rebuilt 22 Dec 2026). "48 km and one sea crossing": a split
 * Manama / Khobar hero with the form; the causeway drawn as a map with its islands; a crossing planner with a
 * border allowance the traveller chooses; one car door to door; entering Saudi Arabia over a photo of the border
 * area; Bahrain vs Saudi side by side; live causeway weather; Bahrain pickups and Khobar/Dhahran drop-offs; fares;
 * return and related; booking; FAQs; quote panel. Copy: data/bahrain-to-khobar-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function BahKhobarRouteView({ faqs, crumbs, locale = "en", path = "/routes/bahrain-to-khobar" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? BKH_AR : BKH;
  const u = ar ? BKH_UI_AR : BKH_UI;
  const P = ar ? BKH_PHOTOS_AR : BKH_PHOTOS;
  const live = BKH_LIVE[locale];
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  /* causeway map geometry: Bahrain on the start side, Saudi Arabia on the end side (mirrored for Arabic) */
  const W = 1000, H = 260, X0 = 130, X1 = 870;
  const xe = (km: number) => X0 + (km / BKH_KM.corniche) * (X1 - X0);
  const x = (km: number) => (ar ? W - xe(km) : xe(km));
  const yRoad = 150;
  const islands = [
    { km: BKH_KM.nasan, r: 16, label: c.map.labels.nasan },
    { km: BKH_KM.passport, r: 22, label: c.map.labels.passport, main: true },
  ];
  const ends = [
    { km: 0, label: c.map.labels.manama },
    { km: BKH_KM.jasra, label: c.map.labels.jasra },
    { km: BKH_KM.shore, label: c.map.labels.shore },
    { km: BKH_KM.corniche, label: c.map.labels.khobar },
  ];

  return (
    <>
      {/* Hero: Manama | Khobar */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="absolute inset-0 -z-10 grid grid-cols-2" aria-hidden="true">
          <span className="relative"><Image src={P.bay.src} alt="" fill priority sizes="50vw" className="object-cover" /></span>
          <span className="relative"><Image src={P.tower.src} alt="" fill priority sizes="50vw" className="object-cover" /></span>
        </div>
        <div className="absolute inset-0 -z-10 bg-[#0b1726]/80" />
        <span className="absolute inset-y-0 start-1/2 -z-10 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-brass to-transparent opacity-60 rtl:translate-x-1/2" aria-hidden="true" />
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
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-5">
                {c.facts.map((f, i) => (
                  <div key={f.k} className={`p-4 backdrop-blur ${i === 4 ? "col-span-2 bg-brass text-midnight sm:col-span-1" : "bg-[#0b1726]/70"}`}>
                    <dt className={`text-[11px] font-bold uppercase rtl:normal-case ${i === 4 ? "text-midnight/70" : "text-white/55"}`}>{f.k}</dt>
                    <dd className="mt-0.5 text-sm font-bold">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-white/50">{P.bay.caption} · {P.tower.caption}</p>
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

      {/* Summary + causeway map */}
      <section aria-labelledby="map-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-lg leading-relaxed text-ink">{c.summary}</p>
          <div className="mt-12">
            <Head id="map-h" kicker={u.k.map} title={c.map.heading} intro={c.map.intro} />
          </div>
          <figure className="m-0 mt-8 overflow-x-auto rounded-3xl ring-1 ring-hairline" style={{ background: MID }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[44rem]" role="img" aria-label={c.map.heading}>
              <defs>
                <pattern id="bkh-waves" width="28" height="14" patternUnits="userSpaceOnUse">
                  <path d="M0 7 Q7 2 14 7 T28 7" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="2" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="url(#bkh-waves)" />
              {/* land masses, drawn left to right and mirrored for Arabic */}
              <g transform={ar ? `translate(${W} 0) scale(-1 1)` : undefined} fill="#c8a96b" fillOpacity="0.22">
                <path d={`M0 0 L${X0 - 40} 0 Q${xe(BKH_KM.jasra) + 30} 120 ${xe(BKH_KM.jasra) - 10} ${H} L0 ${H} Z`} />
                <path d={`M${W} 0 L${xe(BKH_KM.shore) + 20} 0 Q${xe(BKH_KM.shore) - 10} 130 ${X1 + 20} ${H} L${W} ${H} Z`} />
              </g>
              <text x={ar ? W - 30 : 30} y="36" fontSize="15" fontWeight="700" fill="#c8a96b" letterSpacing={ar ? 0 : 3}>{c.map.labels.bahrain}</text>
              <text x={ar ? 30 : W - 30} y="36" textAnchor="end" fontSize="15" fontWeight="700" fill="#c8a96b" letterSpacing={ar ? 0 : 3}>{c.map.labels.saudi}</text>
              <text x={W / 2} y={H - 18} textAnchor="middle" fontSize="14" fill="#ffffff" fillOpacity="0.35" fontStyle="italic">{c.map.labels.sea}</text>
              {/* islands */}
              {islands.map((is) => (
                <ellipse key={is.km} cx={x(is.km)} cy={yRoad} rx={is.r * 1.8} ry={is.r} fill="#c8a96b" fillOpacity={is.main ? 0.45 : 0.25} />
              ))}
              {/* road */}
              <line x1={x(0)} x2={x(BKH_KM.jasra)} y1={yRoad} y2={yRoad} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" />
              <line x1={x(BKH_KM.jasra)} x2={x(BKH_KM.shore)} y1={yRoad} y2={yRoad} stroke="#c8a96b" strokeWidth="6" strokeDasharray="14 6" />
              <line x1={x(BKH_KM.shore)} x2={x(BKH_KM.corniche)} y1={yRoad} y2={yRoad} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" />
              {ends.map((e) => (
                <g key={e.km}>
                  <circle cx={x(e.km)} cy={yRoad} r="8" fill="#0b1726" stroke="#ffffff" strokeWidth="3" />
                  <text x={x(e.km)} y={yRoad + 38} textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffff">{e.label}</text>
                  <text x={x(e.km)} y={yRoad + 58} textAnchor="middle" fontSize="13" fill="#ffffff" fillOpacity="0.55">{e.km} {u.kmUnit}</text>
                </g>
              ))}
              {islands.map((is) => (
                <g key={`l-${is.km}`}>
                  <circle cx={x(is.km)} cy={yRoad} r={is.main ? 10 : 7} fill={is.main ? "#c8a96b" : "#0b1726"} stroke="#c8a96b" strokeWidth="3" />
                  <text x={x(is.km)} y={yRoad - (is.main ? 40 : 30)} textAnchor="middle" fontSize={is.main ? 16 : 14} fontWeight="700" fill={is.main ? "#c8a96b" : "#ffffff"}>{is.label}</text>
                  <text x={x(is.km)} y={yRoad - (is.main ? 22 : 14)} textAnchor="middle" fontSize="13" fill="#ffffff" fillOpacity="0.55">{is.km} {u.kmUnit}</text>
                </g>
              ))}
            </svg>
          </figure>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.map.stops.map((s) => (
              <li key={s.km} className={`flex gap-4 rounded-2xl p-4 ${s.km === BKH_KM.passport ? "bg-midnight text-white" : "bg-white/70"}`}>
                <span className={`w-14 shrink-0 text-2xl font-black tabular-nums ${s.km === BKH_KM.passport ? "text-brass" : "text-midnight"}`}>
                  {s.km}
                  <span className="ms-0.5 text-xs font-bold">{u.kmUnit}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{s.name}</span>
                  <span className={`mt-0.5 block text-sm leading-relaxed ${s.km === BKH_KM.passport ? "text-white/75" : "text-ink-soft"}`}>{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Crossing planner */}
      <section id="planner" aria-labelledby="pl-h" className="relative isolate scroll-mt-24 overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.causeway.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-15" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.planner} title={c.planner.heading} intro={c.planner.intro} light />
          <div className="mt-10">
            <CrossingPlanner t={live} ar={ar} />
          </div>
        </div>
      </section>

      {/* One car */}
      <section aria-labelledby="oc-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="oc-h" kicker={u.k.oneCar} title={c.oneCar.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.oneCar.points.map((pt, i) => {
              const Icon = [Car, ShieldCheck, Clock, Check][i];
              return (
                <li key={pt.title} className="rounded-2xl border-t-4 border-brass bg-offwhite p-5">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <span className="mt-3 block font-bold text-ink">{pt.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{pt.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Entering Saudi Arabia */}
      <section aria-labelledby="en-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.border.src} alt={P.border.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/70 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="en-h" kicker={u.k.entry} title={c.entry.heading} intro={c.entry.intro} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.entry.items.map((it) => (
              <li key={it.title} className="flex gap-3 rounded-2xl bg-white p-5 text-ink">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-midnight" aria-hidden="true">
                  <Check className="size-4 text-brass" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{it.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{it.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="space-y-2 text-sm text-white/80">
              <p>{c.entry.note}</p>
              <p className="text-white/60">{c.entry.privacy}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-brass">{u.k.sources}</p>
              <ul className="mt-2 flex flex-wrap gap-2 lg:max-w-md">
                {c.entry.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-xs font-semibold transition hover:border-brass hover:text-brass">
                      {s.label} <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-xs text-white/50">{P.border.caption}</p>
        </div>
      </section>

      {/* Bahrain vs Saudi */}
      <section aria-labelledby="cp-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cp-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
            <table className="w-full text-sm">
              <caption className="sr-only">{c.compare.heading}</caption>
              <thead>
                <tr className="bg-midnight text-white">
                  <th scope="col" className="px-4 py-3 text-start"><span className="sr-only">{c.compare.heading}</span></th>
                  <th scope="col" className="px-4 py-3 text-start font-bold">{c.compare.head.bh}</th>
                  <th scope="col" className="px-4 py-3 text-start font-bold text-brass">{c.compare.head.sa}</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r, i) => (
                  <tr key={r.what} className="border-t border-hairline align-top">
                    <th scope="row" className="px-4 py-4 text-start font-bold text-ink">
                      {r.what}
                      {r.same ? <span className="ms-2 rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-ink-soft">=</span> : null}
                    </th>
                    <td className="px-4 py-4 text-ink">
                      {i === 4 ? <a href={`tel:${r.bh}`} className="inline-flex items-center gap-1.5 font-black text-midnight underline decoration-brass underline-offset-4"><Phone className="size-4 text-brass" aria-hidden="true" />{r.bh}</a> : <span dir={i === 0 ? "ltr" : undefined}>{r.bh}</span>}
                    </td>
                    <td className="px-4 py-4 text-ink">
                      {i === 4 ? <a href={`tel:${r.sa}`} className="inline-flex items-center gap-1.5 font-black text-midnight underline decoration-brass underline-offset-4"><Phone className="size-4 text-brass" aria-hidden="true" />{r.sa}</a> : <span dir={i === 0 ? "ltr" : undefined}>{r.sa}</span>}
                      {r.note ? <span className="mt-1 block text-xs text-ink-muted">{r.note}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Live weather */}
      <section aria-labelledby="wx-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.view.src} alt={P.view.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/90 via-[#0b1726]/80 to-[#0b1726]/95" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="wx-h" kicker={u.k.weather} title={c.weather.heading} intro={c.weather.intro} light />
          <div className="mt-8">
            <CausewayWeather t={live} />
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.weather.seasons.map((s) => (
              <li key={s.t} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
                <span className="block font-bold text-brass">{s.t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-white/80">{s.d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/50">{P.view.caption}</p>
        </div>
      </section>

      {/* Pickups + drop-offs */}
      <section aria-labelledby="dr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.drops.featured.map((d) => {
              const p = P[d.photo];
              const m = BKH_DROPS.find((x) => x.id === d.id)!;
              return (
                <li key={d.id} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <span className="relative block aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute end-3 top-3 rounded-full bg-[#0b1726]/85 px-3 py-1 text-xs font-bold tabular-nums text-brass">{m.km} {u.kmUnit} · {u.minUnit(m.min)}</span>
                  </span>
                  <span className="block p-4">
                    <span className="block font-bold text-ink">{c.drops.names[d.id as keyof typeof c.drops.names]}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">{d.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="min-w-0">
              <table className="w-full text-sm">
                <caption className="sr-only">{c.drops.heading}</caption>
                <tbody>
                  {BKH_DROPS.map((d) => (
                    <tr key={d.id} className="border-b border-hairline">
                      <th scope="row" className="py-2.5 text-start font-semibold text-ink">{c.drops.names[d.id]}</th>
                      <td className="whitespace-nowrap py-2.5 text-end font-bold tabular-nums text-midnight">{d.km} {u.kmUnit}</td>
                      <td className="whitespace-nowrap py-2.5 ps-4 text-end tabular-nums text-ink-muted">{u.minUnit(d.min)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Link href={href(c.drops.dammam.href)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
                {c.drops.dammam.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
            <div className="min-w-0 rounded-3xl p-5 text-white sm:p-6" style={{ background: MID }}>
              <p className="text-sm font-bold text-brass">{c.pickups.heading}</p>
              <p className="mt-1 text-xs text-white/60">{c.pickups.intro}</p>
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">{c.pickups.heading}</caption>
                <tbody>
                  {BKH_PICKUPS.map((p) => (
                    <tr key={p.id} className="border-b border-white/10 last:border-b-0">
                      <th scope="row" className="py-2.5 text-start font-semibold">{c.pickups.names[p.id]}</th>
                      <td className="whitespace-nowrap py-2.5 text-end font-bold tabular-nums text-brass">{p.km} {u.kmUnit}</td>
                      <td className="whitespace-nowrap py-2.5 ps-4 text-end tabular-nums text-white/65">{u.minUnit(p.min)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Link href={href(c.pickups.airport.href)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brass hover:underline">
                {c.pickups.airport.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="bahrain-to-khobar" path={path} locale={locale} schema={ar} />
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
            <Image src={P.bab.src} alt={P.bab.alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/75 to-[#0b1726]/10" aria-hidden="true" />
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
                    <Link href={href(s.href)} className="group relative isolate flex min-h-[9rem] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/60 to-transparent" aria-hidden="true" />
                      <span className="flex items-center gap-2 font-bold group-hover:text-brass">
                        {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="text-sm text-white/75">{s.text}</span>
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
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-black tabular-nums text-brass" aria-hidden="true">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{s.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
                </span>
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
