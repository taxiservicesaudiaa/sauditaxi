import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Banknote, CalendarDays, CalendarClock, Car, Check, Clock, ExternalLink, LogIn, LogOut, MessageCircle, Phone, ShieldCheck, Waypoints } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KB, KB_AR, KB_DESTS, KB_LIVE, KB_PHOTOS, KB_PHOTOS_AR, KB_PICKUPS, KB_UI, KB_UI_AR } from "@/data/khobar-to-bahrain-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { ArriveByPlanner, TripWeather } from "@/components/routes/KhobarBahrainLive";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/khobar-to-bahrain and its Arabic page (rebuilt 22 Dec 2026). "Be there on time": a ticket-style hero with
 * the form; the summary beside the one-car points; an arrive-by planner that works back from the time you need to be in
 * Bahrain; the 50 km as a vertical line over the causeway from space; where in Bahrain (photo mosaic + table); leaving
 * Saudi Arabia / entering Bahrain; Bahrain weather for the next five days; your first hour in Bahrain; Khobar, Dhahran
 * and Dammam pickups; fares; return and related; booking; FAQs; quote panel. Copy: data/khobar-to-bahrain-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function KhobarBahrainRouteView({ faqs, crumbs, locale = "en", path = "/routes/khobar-to-bahrain" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KB_AR : KB;
  const u = ar ? KB_UI_AR : KB_UI;
  const P = ar ? KB_PHOTOS_AR : KB_PHOTOS;
  const live = KB_LIVE[locale];
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const [big, ...small] = c.dests.featured;

  return (
    <>
      {/* Hero: Manama at dusk, ticket + form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/85 to-[#0b1726]/40 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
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

              {/* Ticket */}
              <div className="mt-10 flex max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-2xl sm:flex-row">
                <div className="min-w-0 flex-1 p-5">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black">{c.ticket.from}</span>
                    <span className="relative h-px flex-1 border-t-2 border-dashed border-brass" aria-hidden="true">
                      <Car className="absolute -top-[11px] start-1/2 size-5 -translate-x-1/2 bg-white px-0.5 text-midnight rtl:translate-x-1/2 rtl:-scale-x-100" />
                    </span>
                    <span className="text-lg font-black">{c.ticket.to}</span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                    {c.ticket.fields.map((f) => (
                      <div key={f.k} className="min-w-0">
                        <dt className="text-[11px] font-bold uppercase text-ink-muted rtl:normal-case">{f.k}</dt>
                        <dd className="text-sm font-bold">{f.v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="relative flex shrink-0 flex-col justify-center border-t-2 border-dashed border-midnight/20 bg-brass px-6 py-4 text-midnight sm:border-s-2 sm:border-t-0">
                  <span className="absolute -start-2.5 -top-2.5 hidden size-5 rounded-full sm:block" style={{ background: MID }} aria-hidden="true" />
                  <span className="absolute -bottom-2.5 -start-2.5 hidden size-5 rounded-full sm:block" style={{ background: MID }} aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase text-midnight/70 rtl:normal-case">{c.ticket.price.k}</span>
                  <span className="text-lg font-black">{c.ticket.price.v}</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-white/50">{P.hero.caption}</p>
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

      {/* Summary + one car */}
      <section aria-labelledby="oc-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <p className="text-lg leading-relaxed text-ink">{c.summary}</p>
          <div className="min-w-0">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.oneCar}</p>
            <h2 id="oc-h" className="mt-2 text-2xl font-bold tracking-tight text-ink">{c.oneCar.heading}</h2>
            <ul className="mt-5 divide-y divide-hairline rounded-3xl bg-white ring-1 ring-hairline">
              {c.oneCar.points.map((pt, i) => {
                const Icon = [Car, ShieldCheck, Clock, Check][i];
                return (
                  <li key={pt.title} className="flex gap-4 p-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-midnight" aria-hidden="true">
                      <Icon className="size-4 text-brass" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink">{pt.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">{pt.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Arrive-by planner */}
      <section id="planner" aria-labelledby="pl-h" className="scroll-mt-24 bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.planner} title={c.planner.heading} intro={c.planner.intro} />
          <div className="mt-10">
            <ArriveByPlanner t={live} ar={ar} />
          </div>
        </div>
      </section>

      {/* The line */}
      <section aria-labelledby="ln-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.satellite.src} alt={P.satellite.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#0b1726]/85" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ln-h" kicker={u.k.line} title={c.line.heading} intro={c.line.intro} light />
            <p className="mt-6 text-xs text-white/50">{P.satellite.caption}</p>
          </div>
          <ol className="min-w-0">
            {c.line.stations.map((s, i) => (
              <li key={s.km} className="relative flex gap-5 pb-8 last:pb-0">
                {i < c.line.stations.length - 1 ? (
                  <span className={`absolute start-[27px] top-12 h-[calc(100%-2.5rem)] w-1 rounded-full ${s.zone === "sa" ? "bg-white/30" : s.zone === "border" ? "bg-brass" : "bg-brass/50"}`} aria-hidden="true" />
                ) : null}
                <span className={`relative z-10 flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl leading-none ${s.zone === "border" ? "bg-brass text-midnight" : "bg-white text-midnight"}`}>
                  <span className="text-lg font-black tabular-nums">{s.km}</span>
                  <span className="text-[10px] font-bold">{u.kmUnit}</span>
                </span>
                <span className="min-w-0 pt-1.5">
                  <span className={`block text-lg font-bold ${s.zone === "border" ? "text-brass" : ""}`}>{s.name}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-white/75">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Destinations */}
      <section aria-labelledby="ds-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ds-h" kicker={u.k.dests} title={c.dests.heading} intro={c.dests.intro} />
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            {[big].map((d) => {
              const p = P[d.photo];
              const m = KB_DESTS.find((x) => x.id === d.id)!;
              return (
                <div key={d.id} className="relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white lg:min-h-[26rem]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 40rem, 100vw" className="-z-10 object-cover" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/50 to-transparent" aria-hidden="true" />
                  <span className="w-fit rounded-full bg-brass px-3 py-1 text-xs font-bold tabular-nums text-midnight">{m.km} {u.kmUnit} · {u.minUnit(m.min)}</span>
                  <span className="mt-3 block text-2xl font-bold">{c.dests.names[d.id as keyof typeof c.dests.names]}</span>
                  <span className="text-white/80">{d.text}</span>
                </div>
              );
            })}
            <div className="grid gap-4">
              {small.map((d) => {
                const p = P[d.photo];
                const m = KB_DESTS.find((x) => x.id === d.id)!;
                return (
                  <div key={d.id} className="relative isolate flex min-h-[12rem] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="-z-10 object-cover" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/50 to-transparent" aria-hidden="true" />
                    <span className="w-fit rounded-full bg-[#0b1726]/80 px-3 py-1 text-xs font-bold tabular-nums text-brass">{m.km} {u.kmUnit} · {u.minUnit(m.min)}</span>
                    <span className="mt-2 block text-lg font-bold">{c.dests.names[d.id as keyof typeof c.dests.names]}</span>
                    <span className="text-sm text-white/80">{d.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {KB_DESTS.map((d) => (
              <li key={d.id} className="flex items-baseline justify-between gap-4 border-b border-hairline py-3 text-sm">
                <span className="font-semibold text-ink">{c.dests.names[d.id]}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-bold text-midnight">{d.km} {u.kmUnit}</span>
                  <span className="ms-3 text-ink-muted">{u.minUnit(d.min)}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href={href(c.dests.airport.href)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
            {c.dests.airport.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Two countries, one island */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-3xl px-6 py-10 text-white sm:px-10">
            <Image src={P.border.src} alt={P.border.alt} fill sizes="(min-width: 1152px) 72rem, 100vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-[#0b1726]/80" aria-hidden="true" />
            <Head id="ck-h" kicker={u.k.checks} title={c.checks.heading} intro={c.checks.intro} light />
          </div>
          <div className="-mt-6 grid gap-4 px-2 sm:px-6 lg:grid-cols-2">
            {[
              { b: c.checks.leave, Icon: LogOut, dark: false },
              { b: c.checks.enter, Icon: LogIn, dark: true },
            ].map(({ b, Icon, dark }) => (
              <div key={b.title} className={`relative min-w-0 rounded-3xl p-6 shadow-xl ${dark ? "bg-midnight text-white" : "bg-white text-ink ring-1 ring-hairline"}`}>
                <p className="flex items-center gap-2 text-lg font-bold">
                  <Icon className="size-5 text-brass rtl:-scale-x-100" aria-hidden="true" /> {b.title}
                </p>
                <ul className="mt-4 space-y-4">
                  {b.items.map((it) => (
                    <li key={it.t} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block font-bold">{it.t}</span>
                        <span className={`block text-sm leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>{it.d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="space-y-2 text-sm text-ink-soft">
              <p>{c.checks.note}</p>
              <p className="text-ink-muted">{c.checks.privacy}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink">{u.k.sources}</p>
              <ul className="mt-2 flex flex-wrap gap-2 lg:max-w-md">
                {c.checks.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-brass bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-sand/50">
                      {s.label} <ExternalLink className="size-3 text-brass" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-xs text-ink-muted">{P.border.caption}</p>
        </div>
      </section>

      {/* Weather */}
      <section aria-labelledby="wx-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.view.src} alt={P.view.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1726]/90 via-[#0b1726]/80 to-[#0b1726]/95" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="wx-h" kicker={u.k.weather} title={c.weather.heading} intro={c.weather.intro} light />
          <div className="mt-8">
            <TripWeather t={live} />
          </div>
          <p className="mt-4 text-xs text-white/50">{P.view.caption}</p>
        </div>
      </section>

      {/* First hour in Bahrain */}
      <section aria-labelledby="av-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="av-h" kicker={u.k.arrival} title={c.arrival.heading} intro={c.arrival.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
            {c.arrival.tiles.map((tl, i) => {
              const Icon = { money: Banknote, clock: Clock, sos: Phone, road: Waypoints, week: CalendarDays }[tl.k] ?? Check;
              const inner = (
                <>
                  <Icon className={`size-5 ${tl.k === "sos" ? "text-midnight" : "text-brass"}`} aria-hidden="true" />
                  <span className={`mt-3 block text-2xl font-black ${tl.k === "sos" ? "text-midnight" : "text-ink"}`} dir={tl.k === "clock" || tl.k === "money" ? "ltr" : undefined}>{tl.v}</span>
                  <span className="mt-1 block text-sm font-bold">{tl.t}</span>
                  <span className={`mt-1 block text-xs leading-relaxed ${tl.k === "sos" ? "text-midnight/75" : "text-ink-soft"}`}>{tl.d}</span>
                </>
              );
              return (
                <li key={tl.k} className={`min-w-0 ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
                  {tl.k === "sos" ? (
                    <a href={`tel:${tl.v}`} className="block h-full rounded-2xl bg-brass p-4 text-midnight transition hover:brightness-95">{inner}</a>
                  ) : (
                    <div className="h-full rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
          <div className="relative min-h-[18rem] overflow-hidden rounded-3xl lg:min-h-[28rem]">
            <Image src={P.lawns.src} alt={P.lawns.alt} fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <table className="mt-6 w-full text-sm">
              <caption className="sr-only">{c.pickups.heading}</caption>
              <tbody>
                {KB_PICKUPS.map((p) => (
                  <tr key={p.id} className="border-b border-hairline">
                    <th scope="row" className="py-2.5 text-start font-semibold text-ink">{c.pickups.names[p.id]}</th>
                    <td className="whitespace-nowrap py-2.5 text-end font-bold tabular-nums text-midnight">{p.km} {u.kmUnit}</td>
                    <td className="whitespace-nowrap py-2.5 ps-4 text-end tabular-nums text-ink-muted">{u.minUnit(p.min)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href={href(c.pickups.dammam.href)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
              {c.pickups.dammam.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-xs text-ink-muted">{P.lawns.caption}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="khobar-to-bahrain" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Return */}
      <section aria-labelledby="bk-h" className="relative isolate overflow-hidden py-16 text-white">
        <Image src={P.manama.src} alt={P.manama.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/85 to-[#0b1726]/30 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.back}</p>
            <h2 id="bk-h" className="mt-2 text-3xl font-bold tracking-tight">{c.back.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs text-white/50">{P.manama.caption}</p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group block overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </span>
                    <span className="block p-4">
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
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-black text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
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
