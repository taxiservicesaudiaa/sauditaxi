import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, PlaneTakeoff, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MJX, MJX_AR, MJX_PHOTOS, MJX_PHOTOS_AR, MJX_UI, MJX_UI_AR } from "@/data/makkah-to-jeddah-airport-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { PickupTimeCalculator } from "@/components/routes/PickupTimeCalculator";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/makkah-to-jeddah-airport and its Arabic page (rebuilt 12 Dec 2026). "Flight home" layout: a Makkah-at-night
 * hero with a live pickup-time calculator; summary and the form; Makkah pickups to Terminal 1 beside the airport
 * aerial; terminals with photos; car or train; a last-morning tick list; fares; related trips as wide photo rows;
 * booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function MakkahToJedRouteView({ faqs, crumbs, locale = "en", path = "/routes/makkah-to-jeddah-airport" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MJX_AR : MJX;
  const u = ar ? MJX_UI_AR : MJX_UI;
  const P = ar ? MJX_PHOTOS_AR : MJX_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero + calculator */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/50 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneTakeoff className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
              </p>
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
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
            </div>
            <div className="min-w-0">
              <p className={`mb-3 text-xs font-bold uppercase text-brass ${track}`}>{u.k.calc}</p>
              <h2 className="mb-2 text-2xl font-bold">{c.calc.heading}</h2>
              <p className="mb-4 text-sm text-white/80">{c.calc.intro}</p>
              <PickupTimeCalculator labels={c.calc} />
            </div>
          </div>
        </div>
      </section>

      {/* Summary + form */}
      <section className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <p className="text-[17px] leading-relaxed text-ink">{c.summary}</p>
            <div className="mt-8">
              <Pic p={P.kaia} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 55vw, 100vw" caption />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-ink">{c.formTitle}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 space-y-3">
            {c.pickups.rows.map((r) => (
              <li key={r.area} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-offwhite px-5 py-4 ring-1 ring-hairline">
                <span className="font-semibold text-ink">{r.area}</span>
                <span className="flex items-center gap-3 text-sm">
                  <span className="rounded-full bg-midnight px-3 py-1 font-bold text-brass">{r.km}</span>
                  <span className="text-ink-soft">{r.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">{c.pickups.note}</p>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="tm-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tm-h" kicker={u.k.terminals} title={c.terminals.heading} intro={c.terminals.text} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {c.terminals.items.map((t) => {
              const p = P[t.photo];
              return (
                <li key={t.name} className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight to-transparent p-5 pt-16 text-lg font-bold text-white">{t.name}</span>
                </li>
              );
            })}
          </ul>
          <a href={c.terminals.source.href} target="_blank" rel="noopener noreferrer" className={`mt-6 ${LINK}`}>
            {c.terminals.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Train */}
      <section aria-labelledby="tr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P.station} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" caption light />
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <TrainFront className="size-4" aria-hidden="true" /> {u.k.train}
            </p>
            <h2 id="tr-h" className="mt-2 text-2xl font-bold sm:text-3xl">{c.train.heading}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Morning checklist */}
      <section aria-labelledby="mc-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="mc-h" kicker={u.k.morning} title={c.morning.heading} intro={c.morning.intro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.morning.items.map((t) => (
                <li key={t}>
                  <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-sm text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <Pic p={P.aquarium} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 35vw, 100vw" caption />
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-jeddah-airport" path={path} locale={locale} schema={ar} />

      {/* Related as wide rows */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-8 space-y-4">
            {c.related.items.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.href}>
                  <Link href={href(r.href)} className="group relative isolate flex min-h-[7rem] items-center overflow-hidden rounded-2xl p-6 text-white">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/20 rtl:bg-gradient-to-l" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-brass">{r.tag}</span>
                      <span className="mt-1 block text-xl font-bold">{r.title}</span>
                    </span>
                    <ArrowRight className="size-6 shrink-0 text-brass transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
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
