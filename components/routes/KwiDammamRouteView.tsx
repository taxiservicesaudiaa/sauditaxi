import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Baby, Car, Check, ExternalLink, Luggage, MessageCircle, PlaneLanding, Route, Ticket, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KAD, KAD_AR, KAD_PHOTOS, KAD_PHOTOS_AR, KAD_UI, KAD_UI_AR } from "@/data/kuwait-airport-to-dammam-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/kuwait-airport-to-dammam and its Arabic page (rebuilt 12 Dec 2026). "Arrivals to doorstep" layout: a dark hero
 * with an arrivals-board row and the form; a rail with six stops and a car that drives it; the "you enter Kuwait first"
 * warning; terminals beside the Terminal 1 hall; a before-you-board tick-box checklist; distance bars to each drop-off
 * with thumbnails; car vs a second flight; fares and inclusions; luggage-tag link cards; booking; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const WHY_ICONS = [Ticket, Luggage, Users, Route];

export function KwiDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/kuwait-airport-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KAD_AR : KAD;
  const u = ar ? KAD_UI_AR : KAD_UI;
  const P = ar ? KAD_PHOTOS_AR : KAD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const mono = ar ? "" : "font-mono";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const b = c.board;
  const cols = [
    { k: b.cols.from, v: b.row.from },
    { k: b.cols.to, v: b.row.to },
    { k: b.cols.via, v: b.row.via },
    { k: b.cols.km, v: b.row.km },
    { k: b.cols.drive, v: b.row.drive },
    { k: b.cols.fare, v: b.row.fare },
  ];

  return (
    <>
      {/* Hero: arrivals board + form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="absolute inset-0 -z-10 opacity-[0.07] [background-image:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_42px)]" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <figure className="mt-8 overflow-hidden rounded-2xl bg-midnight-soft ring-1 ring-brass/40">
                <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-xs font-bold text-brass">
                  <span className={`uppercase ${track}`}>{b.caption}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#25D366]">
                    <span className="size-2 animate-pulse rounded-full bg-[#25D366]" aria-hidden="true" /> {b.status}
                  </span>
                </figcaption>
                <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
                  {cols.map((x) => (
                    <div key={x.k} className="bg-midnight px-4 py-3">
                      <dt className="text-[11px] font-semibold text-white/55">{x.k}</dt>
                      <dd className={`mt-1 text-lg font-bold text-brass ${mono}`}>{x.v}</dd>
                    </div>
                  ))}
                </dl>
              </figure>
              <div className="mt-7">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
              </div>
              <div className="mt-8 hidden lg:block">
                <Pic p={P.t4} ratio="aspect-[16/7]" sizes="(min-width: 1024px) 40vw, 100vw" rounded="rounded-2xl" caption light />
              </div>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-sand py-10">
        <p className="mx-auto max-w-4xl px-4 text-[17px] leading-relaxed text-ink sm:px-6 lg:px-8">{c.summary}</p>
      </section>

      {/* Rail with moving car */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.rail} title={c.rail.heading} intro={c.rail.intro} />
          <div className="mt-10" aria-hidden="true">
            <div className="flex justify-between text-xs font-bold text-midnight">
              <span>{c.rail.start}</span>
              <span>{c.rail.end}</span>
            </div>
            <div className="relative mt-2 h-10">
              <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-sand" />
              <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-[calc(100%/12-0.5rem)]">
                {c.rail.stops.map((s) => (
                  <span key={s.t} className="size-4 rounded-full border-4 border-white bg-brass shadow" />
                ))}
              </div>
              <span className="route-drive absolute top-0 grid size-10 place-items-center rounded-full bg-midnight text-brass shadow-lg">
                <Car className="size-5 rtl:-scale-x-100" />
              </span>
            </div>
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-6">
            {c.rail.stops.map((s, i) => (
              <li key={s.t} className="relative min-w-0 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline md:p-3 lg:p-4">
                <p className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")} · {s.km}</p>
                <h3 className="mt-1 font-bold leading-snug text-ink">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Transit warning */}
      <section aria-labelledby="tw-h" className="bg-white pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 rounded-3xl border-s-8 border-brass bg-midnight p-6 text-white sm:flex-row sm:p-8">
            <AlertTriangle className="size-10 shrink-0 text-brass" aria-hidden="true" />
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.transit}</p>
              <h2 id="tw-h" className="mt-1 text-2xl font-bold">{c.transit.heading}</h2>
              <p className="mt-3 leading-relaxed text-white/85">{c.transit.text}</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {c.transit.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="tm-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="grid min-w-0 gap-4">
            <Pic p={P.hall} ratio="aspect-[16/11]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <div className="lg:hidden">
              <Pic p={P.t4} ratio="aspect-[16/9]" sizes="100vw" caption />
            </div>
          </div>
          <div className="min-w-0">
            <Head id="tm-h" kicker={u.k.terminals} title={c.terminals.heading} intro={c.terminals.intro} />
            <ul className="mt-8 space-y-4">
              {c.terminals.items.map((t) => (
                <li key={t.t} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-midnight text-xl font-bold text-brass">{t.t.replace(/\D/g, "")}</span>
                  <div className="min-w-0">
                    <p className="font-bold text-ink">
                      {t.t} <span className="font-semibold text-brass">· {t.who}</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">{c.terminals.note}</p>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {c.checklist.groups.map((g, gi) => (
              <fieldset key={g.title} className="min-w-0 rounded-3xl bg-sand p-6">
                <legend className="sr-only">{g.title}</legend>
                <p aria-hidden="true" className="flex items-center gap-3 text-lg font-bold text-ink">
                  <span className="grid size-8 place-items-center rounded-full bg-midnight text-sm text-brass">{gi + 1}</span> {g.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {g.items.map((t) => (
                    <li key={t}>
                      <label className="flex cursor-pointer gap-3 rounded-xl bg-white p-3 ring-1 ring-hairline">
                        <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                        <span className="text-sm leading-relaxed text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
        </div>
      </section>

      {/* Distance bars */}
      <section aria-labelledby="ds-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="ds-h" kicker={u.k.distances} title={c.distances.heading} intro={c.distances.intro} light />
          <ul className="mt-10 space-y-4">
            {c.distances.items.map((d) => {
              const p = d.photo ? P[d.photo] : null;
              return (
                <li key={d.name} className="flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-midnight-soft ring-1 ring-white/10">
                    {p ? <Image src={p.src} alt={p.alt} fill sizes="56px" className="object-cover" /> : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                      <span className="font-bold">{d.name}</span>
                      <span className="text-white/70">
                        <span className="font-bold text-brass">{d.km} {c.distances.unit}</span> · {d.time}
                      </span>
                    </p>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-brass/60 to-brass rtl:bg-gradient-to-l" style={{ width: `${Math.round((d.km / c.distances.max) * 100)}%` }} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-sm text-white/70">{c.distances.note}</p>
        </div>
      </section>

      {/* Car or plane */}
      <section aria-labelledby="wy-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="wy-h" kicker={u.k.why} title={c.why.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.why.items.map((w, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <li key={w.t} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                    <Icon className="size-6 text-brass" aria-hidden="true" />
                    <p className="mt-3 font-bold text-ink">{w.t}</p>
                    <p className="mt-1 text-sm text-ink-soft">{w.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
          <Pic p={P.jubail} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
        </div>
      </section>

      <RouteVehicleFares slug="kuwait-airport-to-dammam" path={path} locale={locale} schema={ar} />

      {/* Included */}
      <section aria-labelledby="in-h" className="bg-sand py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="in-h" kicker={u.k.included} title={c.included.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.included.items.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-semibold text-ink">{c.included.pay}</p>
        </div>
      </section>

      {/* Luggage-tag connections */}
      <section aria-labelledby="cn-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cn-h" kicker={u.k.connections} title={c.connections.heading} intro={c.connections.intro} />
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.connections.tags.map((t, i) => {
              const p = P[t.photo];
              return (
                <li key={t.href} className={`relative ${i % 2 ? "lg:mt-6" : ""}`}>
                  <span className="absolute -top-6 start-10 h-8 w-px bg-brass" aria-hidden="true" />
                  <Link href={href(t.href)} className="group flex h-full overflow-hidden rounded-2xl rounded-ss-[2.5rem] bg-offwhite shadow-sm ring-1 ring-hairline transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative w-28 shrink-0 sm:w-32">
                      <Image src={p.src} alt={p.alt} fill sizes="128px" className="object-cover" />
                      <span className="absolute start-3 top-3 size-4 rounded-full bg-white ring-2 ring-brass" aria-hidden="true" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col border-s-2 border-dashed border-brass/60 p-4">
                      <span className="text-xs font-bold text-brass">{t.tag}</span>
                      <span className="mt-1 font-bold text-ink">{t.title}</span>
                      <span className="mt-1 flex-1 text-sm text-ink-soft">{t.text}</span>
                      <ArrowRight className="mt-2 size-4 text-midnight transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap gap-3">
            {c.connections.guides.map((g) => (
              <li key={g.href}>
                <Link href={href(g.href)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white transition hover:bg-midnight-soft">
                  {g.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border-t-4 border-midnight bg-white p-5 ring-1 ring-hairline">
                <p className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
