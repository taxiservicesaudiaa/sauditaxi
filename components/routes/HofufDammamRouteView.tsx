import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MessageCircle, Plane, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { HFD, HFD_AR, HFD_PHOTOS, HFD_PHOTOS_AR, HFD_UI, HFD_UI_AR } from "@/data/hofuf-to-dammam-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/hofuf-to-dammam and its Arabic page (rebuilt 14 Dec 2026). "To the coast" layout: a Dammam Corniche hero
 * with the price and WhatsApp beside the form; a departures board of destinations across Dammam, Khobar, Dhahran and
 * King Fahd International Airport; a flights card beside the airport photo; pickups across Al-Ahsa as photo cards;
 * fares with an "ask us" note for other cars; checklist beside the ride back; round photo links; booking; FAQs; quote
 * panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4";

export function HofufDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/hofuf-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? HFD_AR : HFD;
  const u = ar ? HFD_UI_AR : HFD_UI;
  const P = ar ? HFD_PHOTOS_AR : HFD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const last = c.board.rows.length - 1;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marjan.src} alt={P.marjan.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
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
              <p className="mt-5 text-xs text-white/55">{P.marjan.caption}</p>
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

      {/* Departures board */}
      <section aria-labelledby="bd-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker={u.k.board} title={c.board.heading} intro={c.board.intro} />
          <div className="mt-10 overflow-hidden rounded-3xl bg-midnight text-white shadow-xl">
            <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-white/10 px-5 py-3 text-[11px] font-bold uppercase text-white/50 sm:px-8">
              <span>{c.board.cols.place}</span>
              <span className="w-20 text-end sm:w-28">{c.board.cols.km}</span>
              <span className="w-20 text-end sm:w-28">{c.board.cols.time}</span>
            </div>
            <ul>
              {c.board.rows.map((r, i) => (
                <li key={r.place} className={`grid grid-cols-[1fr_auto_auto] items-center gap-4 px-5 py-4 sm:px-8 ${i % 2 ? "bg-white/[0.03]" : ""} ${i === last ? "bg-brass/15" : ""}`}>
                  <span className="flex min-w-0 items-center gap-2 font-semibold">
                    {i === last ? <Plane className="size-4 shrink-0 text-brass" aria-hidden="true" /> : <span className="size-2 shrink-0 rounded-full bg-brass" aria-hidden="true" />}
                    {r.place}
                  </span>
                  <span className={`w-20 text-end ${ar ? "" : "font-mono"} text-base font-bold tabular-nums text-brass sm:w-28 sm:text-lg`}>{r.km}</span>
                  <span className="w-20 text-end text-sm text-white/75 sm:w-28">{r.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Flights */}
      <section aria-labelledby="fl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[20rem]">
            <Image src={P.airport.src} alt={P.airport.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-8">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Plane className="size-4" aria-hidden="true" /> {u.k.flight}
            </p>
            <h2 id="fl-h" className="mt-2 text-2xl font-bold text-ink">{c.flight.heading}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{c.flight.text}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link href={href(c.flight.link.href)} className={`${LINK} text-midnight decoration-brass/60 hover:text-brass`}>
                {c.flight.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <Link href={href(c.flight.link2.href)} className={`${LINK} text-midnight decoration-brass/60 hover:text-brass`}>
                {c.flight.link2.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 text-xs text-ink-muted">{P.airport.caption}</p>
          </div>
        </div>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {c.pickups.items.map((p) => {
              const ph = P[p.photo];
              return (
                <li key={p.title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="hofuf-to-dammam" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Checklist + ride back */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 space-y-3">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex cursor-pointer gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative isolate min-w-0 overflow-hidden rounded-3xl p-6 text-white sm:p-8 lg:self-start" style={{ background: MID }}>
            <Image src={P.dome.src} alt={P.dome.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover opacity-30" />
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs text-white/60">{P.dome.caption}</p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} center />
          <ul className="mt-10 flex flex-wrap justify-center gap-8">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href}>
                  <Link href={href(s.href)} className="group flex w-36 flex-col items-center text-center">
                    <span className="relative size-32 overflow-hidden rounded-full ring-4 ring-white transition group-hover:ring-brass">
                      <Image src={p.src} alt={p.alt} fill sizes="128px" className="object-cover" />
                    </span>
                    <span className="mt-3 font-bold text-ink group-hover:text-brass">{s.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {c.related.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-offwhite">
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
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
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
