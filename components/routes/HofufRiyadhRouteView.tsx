import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, Plane, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { HFR, HFR_AR, HFR_PHOTOS, HFR_PHOTOS_AR, HFR_UI, HFR_UI_AR } from "@/data/hofuf-to-riyadh-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { PickupTimeCalculator } from "@/components/routes/PickupTimeCalculator";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/hofuf-to-riyadh and its Arabic page (rebuilt 13 Dec 2026). "Back to the capital" layout: a Riyadh-skyline
 * hero with price, WhatsApp and the form; a schematic map of Riyadh districts placed by latitude and longitude with the
 * distance from Hofuf; a pickup-time calculator for flights from King Khalid International Airport; pickups across
 * Al-Ahsa with photos; the road west; fares; car or train; a checklist; wide photo links; booking; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const BOX = { lonMin: 46.57, lonMax: 46.83, latMin: 24.6, latMax: 24.99 };

export function HofufRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/hofuf-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? HFR_AR : HFR;
  const u = ar ? HFR_UI_AR : HFR_UI;
  const P = ar ? HFR_PHOTOS_AR : HFR_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const x = (lon: number) => ((lon - BOX.lonMin) / (BOX.lonMax - BOX.lonMin)) * 100;
  const y = (lat: number) => ((BOX.latMax - lat) / (BOX.latMax - BOX.latMin)) * 100;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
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
              <p className="mt-5 text-xs text-white/55">{P.hero.caption}</p>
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

      {/* District map */}
      <section aria-labelledby="mp-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="mp-h" kicker={u.k.map} title={c.map.heading} intro={c.map.intro} />
            <ul className="mt-6 divide-y divide-hairline rounded-2xl bg-white px-5 ring-1 ring-hairline">
              {c.map.points.map((p) => (
                <li key={p.name} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    {p.star ? <Plane className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" /> : <span className="size-2.5 rounded-full bg-midnight" aria-hidden="true" />}
                    {p.name}
                  </span>
                  <span className="shrink-0 text-end">
                    <span className="font-bold text-midnight">{p.km}</span> <span className="text-ink-soft">· {p.time}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">{c.map.note}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-midnight [background-image:linear-gradient(rgba(200,169,107,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,107,0.12)_1px,transparent_1px)] [background-size:40px_40px]" dir="ltr" aria-hidden="true">
            <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-brass/60 text-xs font-bold text-brass">{c.map.north}</span>
            <span className="absolute bottom-4 right-4 flex items-center gap-1 text-xs font-bold text-brass">
              {ar ? "الهفوف" : "Hofuf"} <ArrowRight className="size-4" />
            </span>
            {c.map.points.map((p) => (
              <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x(p.lon)}%`, top: `${y(p.lat)}%` }}>
                <span className={`mx-auto block rounded-full ring-4 ${p.star ? "size-5 bg-brass ring-brass/30" : "size-3.5 bg-white ring-white/20"}`} />
                <span className="mt-1 block whitespace-nowrap rounded bg-midnight/80 px-1.5 text-center text-[11px] font-bold text-brass" dir={ar ? "rtl" : "ltr"}>
                  {p.km}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flight calculator */}
      <section aria-labelledby="cl-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <Head id="cl-h" kicker={u.k.calc} title={c.calc.heading} intro={c.calc.intro} light />
            <div className="mt-8">
              <Pic p={P.airport} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" caption light />
            </div>
          </div>
          <PickupTimeCalculator labels={c.calc} driveMin={225} leaveMin={15} />
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.pickups.rows.map((r) => (
              <li key={r.place} className="rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                <p className="text-sm font-semibold text-ink">{r.place}</p>
                <p className="mt-1 text-lg font-bold text-midnight">{r.km}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {c.pickups.photos.map((k) => (
              <Pic key={k} p={P[k]} ratio="aspect-[4/3]" sizes="33vw" caption />
            ))}
          </div>
        </div>
      </section>

      {/* Road */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P[c.road.photo]} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="rd-h" kicker={u.k.road} title={c.road.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.road.text}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="hofuf-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* Train + checklist */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <TrainFront className="size-4" aria-hidden="true" /> {u.k.train}
            </p>
            <h2 id="tr-h" className="mt-2 text-2xl font-bold text-ink">{c.train.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className={`mt-4 ${LINK}`}>
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 space-y-3">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex cursor-pointer gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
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
              <li key={s.title} className="rounded-2xl border-t-4 border-brass bg-white p-5 ring-1 ring-hairline">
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
