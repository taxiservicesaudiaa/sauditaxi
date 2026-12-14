import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Factory, MapPin, MessageCircle, Navigation, PlaneLanding, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RJB, RJB_AR, RJB_PHOTOS, RJB_PHOTOS_AR, RJB_UI, RJB_UI_AR } from "@/data/riyadh-to-jubail-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/riyadh-to-jubail and its Arabic page (rebuilt 14 Dec 2026). "Which Jubail?" layout: a marina hero with the
 * price and WhatsApp beside the form; a split panel of Jubail town and Jubail Industrial City with measured distances
 * and a Ras Al Khair row; an arrivals card for King Khalid International Airport; a Highway 40 strip over the service
 * station photo; fares; checklist with the ride back; photo-strip related links; numbered booking cards; FAQs; quote
 * panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4";

export function RiyadhJubailRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-jubail" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RJB_AR : RJB;
  const u = ar ? RJB_UI_AR : RJB_UI;
  const P = ar ? RJB_PHOTOS_AR : RJB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marina.src} alt={P.marina.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/35 rtl:bg-gradient-to-l" aria-hidden="true" />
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
              <p className="mt-5 text-xs text-white/55">{P.marina.caption}</p>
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

      {/* Which Jubail: split panel */}
      <section aria-labelledby="sp-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="sp-h" kicker={u.k.split} title={c.split.heading} intro={c.split.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {c.split.sides.map((s, i) => {
              const ph = P[s.photo];
              return (
                <article key={s.title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-midnight/85 px-3 py-1 text-xs font-bold text-white">
                      {i === 0 ? <MapPin className="size-3.5 text-brass" aria-hidden="true" /> : <Factory className="size-3.5 text-brass" aria-hidden="true" />}
                      {s.title}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-ink-soft">{s.text}</p>
                    <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
                      {s.rows.map((r) => (
                        <li key={r.place} className="flex items-baseline justify-between gap-4 py-3">
                          <span className="font-semibold text-ink">{r.place}</span>
                          <span className="shrink-0 text-end">
                            <span className="text-lg font-bold tabular-nums text-midnight">{r.km}</span>
                            <span className="ms-2 text-sm text-ink-muted">{r.time}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-midnight px-6 py-4 text-white">
            <p className="flex min-w-0 items-center gap-3">
              <Navigation className="size-5 shrink-0 text-brass" aria-hidden="true" />
              <span>
                <span className={`block text-[11px] font-bold uppercase text-brass ${track}`}>{u.k.further}</span>
                <span className="font-bold">{c.split.further.place}</span> <span className="text-white/70">· {c.split.further.text}</span>
              </span>
            </p>
            <p className="shrink-0">
              <span className="text-lg font-bold tabular-nums text-brass">{c.split.further.km}</span>
              <span className="ms-2 text-sm text-white/70">{c.split.further.time}</span>
            </p>
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.split.note}
          </p>
        </div>
      </section>

      {/* Arrivals at King Khalid International */}
      <section aria-labelledby="ap-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="min-w-0 md:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={P.airport.src} alt={P.airport.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-2 text-xs text-ink-muted">{P.airport.caption}</p>
          </div>
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <PlaneLanding className="size-4" aria-hidden="true" /> {u.k.airport}
            </p>
            <h2 id="ap-h" className="mt-2 text-3xl font-bold tracking-tight text-ink">{c.airport.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{c.airport.text}</p>
            <Link href={href(c.airport.link.href)} className={`${LINK} mt-6 text-midnight decoration-brass/60 hover:text-brass`}>
              {c.airport.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Highway 40 strip */}
      <section aria-labelledby="rd-h" className="relative isolate overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.highway.src} alt={P.highway.alt} fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/70 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.road}</p>
          <h2 id="rd-h" className="mt-2 text-3xl font-bold tracking-tight">{c.road.heading}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/85">{c.road.text}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.road.stats.map((s) => (
              <li key={s.label} className="rounded-2xl bg-white/10 px-5 py-3 ring-1 ring-white/15 backdrop-blur-sm">
                <span className="block text-2xl font-bold tabular-nums text-brass">{s.value}</span>
                <span className="text-sm text-white/75">{s.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/55">{P.highway.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-jubail" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Checklist + ride back */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 overflow-hidden rounded-3xl bg-sand ring-1 ring-hairline lg:self-start">
            <div className="relative aspect-[16/9]">
              <Image src={P.skyline.src} alt={P.skyline.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">{c.back.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-midnight-soft">
                {c.back.link.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related: photo strip */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={p.src} alt={p.alt} fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-ink group-hover:text-brass">{s.label}</span>
                      <span className="block text-sm text-ink-soft">{s.text}</span>
                    </span>
                    <ArrowRight className="me-2 size-5 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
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
              <li key={s.title} className="rounded-2xl border-t-4 border-brass bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-8 items-center justify-center rounded-lg bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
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
