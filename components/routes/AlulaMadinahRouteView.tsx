import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MessageCircle, Sun } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { ALM, ALM_AR, ALM_PHOTOS, ALM_PHOTOS_AR, ALM_UI, ALM_UI_AR } from "@/data/alula-to-madinah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/alula-to-madinah and its Arabic page (rebuilt 13 Dec 2026). "Sun arc" layout: a Prophet's Mosque hero with
 * price, WhatsApp and the form; three example departures drawn on a day arc (06:00–21:00) with the driving segment
 * highlighted; pickups around AlUla with photos; Madinah drop-off rows with thumbnails; the Umrah band; fares; a
 * checklist; wide photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const DAY = { start: 6, end: 21 };

function hourOf(t: string) {
  const m = t.match(/(\d{1,2}):(\d{2})/);
  return m ? Number(m[1]) + Number(m[2]) / 60 : 12;
}
function arcPoint(h: number) {
  const f = Math.min(1, Math.max(0, (h - DAY.start) / (DAY.end - DAY.start)));
  const a = Math.PI * (1 - f);
  return { x: 100 + 85 * Math.cos(a), y: 95 - 75 * Math.sin(a) };
}

export function AlulaMadinahRouteView({ faqs, crumbs, locale = "en", path = "/routes/alula-to-madinah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ALM_AR : ALM;
  const u = ar ? ALM_UI_AR : ALM_UI;
  const P = ar ? ALM_PHOTOS_AR : ALM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.plaza.src} alt={P.plaza.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <p className="rounded-2xl bg-brass px-5 py-3 text-midnight">
                  <span className="text-sm">{c.price.label} </span>
                  <span className="text-2xl font-bold">{c.price.value}</span>
                  <span className="block text-xs font-semibold">{c.price.note}</span>
                </p>
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
              </div>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
              <p className="mt-5 text-xs text-white/55">{P.plaza.caption}</p>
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

      {/* Sun arc */}
      <section aria-labelledby="sa-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="sa-h" kicker={u.k.arc} title={c.arc.heading} intro={c.arc.intro} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {c.arc.rows.map((r) => {
              const a = arcPoint(hourOf(r.leave));
              const b = arcPoint(hourOf(r.arrive));
              const f1 = (hourOf(r.leave) - DAY.start) / (DAY.end - DAY.start);
              const f2 = (hourOf(r.arrive) - DAY.start) / (DAY.end - DAY.start);
              const pts = Array.from({ length: 24 }, (_, i) => {
                const f = f1 + ((f2 - f1) * i) / 23;
                const ang = Math.PI * (1 - f);
                return `${(100 + 85 * Math.cos(ang)).toFixed(1)},${(95 - 75 * Math.sin(ang)).toFixed(1)}`;
              }).join(" ");
              return (
                <li key={r.name} className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline">
                  <p className="flex items-center gap-2 font-bold text-ink">
                    <Sun className="size-5 text-brass" aria-hidden="true" /> {r.name}
                  </p>
                  <svg viewBox="0 0 200 105" className="mt-4 w-full" direction="ltr" aria-hidden="true">
                    <path d="M15 95 A85 75 0 0 1 185 95" fill="none" stroke="#e7e2d8" strokeWidth="4" strokeDasharray="3 5" />
                    <polyline points={pts} fill="none" stroke="#c8a96b" strokeWidth="6" strokeLinecap="round" />
                    <line x1="5" y1="95" x2="195" y2="95" stroke="#e7e2d8" strokeWidth="1.5" />
                    <circle cx={a.x} cy={a.y} r="7" fill={MID} />
                    <circle cx={b.x} cy={b.y} r="8" fill="#c8a96b" stroke={MID} strokeWidth="2" />
                  </svg>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-offwhite p-2">
                      <dt className="text-[11px] text-ink-soft">{c.arc.leaveLabel}</dt>
                      <dd className="text-xl font-bold text-midnight" dir="ltr">{r.leave}</dd>
                    </div>
                    <div className="rounded-xl bg-midnight p-2">
                      <dt className="text-[11px] text-white/70">{c.arc.arriveLabel}</dt>
                      <dd className="text-xl font-bold text-brass">{r.arrive}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm text-ink-soft">{r.note}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {c.pickups.items.map((it) => {
              const p = P[it.photo];
              return (
                <li key={it.name} className="relative isolate aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="-z-10 object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent p-4 pt-12 font-bold text-white">{it.name}</span>
                </li>
              );
            })}
          </ul>
          <Link href={href(c.pickups.airportHref)} className={`mt-6 ${LINK}`}>
            {c.pickups.airportNote} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drop} title={c.drop.heading} intro={c.drop.intro} />
          <ul className="mt-8 space-y-3">
            {c.drop.rows.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.name} className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-hairline">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={p.src} alt={p.alt} fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1 font-semibold text-ink">{r.name}</span>
                  <span className="shrink-0 rounded-full bg-midnight px-3 py-1 text-sm font-bold text-brass">{r.km}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">{c.drop.note}</p>
        </div>
      </section>

      {/* Umrah */}
      <section aria-labelledby="um-h" className="py-14 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="um-h" kicker={u.k.umrah} title={c.umrah.heading} light />
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">{c.umrah.text}</p>
            <Link href={href(c.umrah.link.href)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.umrah.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
          <Pic p={P.gate} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
        </div>
      </section>

      <RouteVehicleFares slug="alula-to-madinah" path={path} locale={locale} schema={ar} />

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="bg-sand py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.checklist.items.map((t) => (
              <li key={t}>
                <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                  <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related rows */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.related.items.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.href}>
                  <Link href={href(r.href)} className="group relative isolate flex min-h-[7rem] items-end overflow-hidden rounded-2xl p-5 text-white">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" aria-hidden="true" />
                    <span className="flex items-center gap-1 text-lg font-bold">
                      {r.label} <ArrowRight className="size-5 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {c.related.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white transition hover:bg-midnight-soft">
                  {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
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
              <li key={s.title} className="rounded-2xl border-b-4 border-brass bg-white p-5 ring-1 ring-hairline">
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
