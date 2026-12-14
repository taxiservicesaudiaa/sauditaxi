import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MapPin, MessageCircle, Plane, RotateCcw, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { QRY, QRY_AR, QRY_PHOTOS, QRY_PHOTOS_AR, QRY_UI, QRY_UI_AR } from "@/data/qassim-to-riyadh-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/qassim-to-riyadh and its Arabic page (rebuilt 14 Dec 2026). "Down Highway 65" layout: a highway hero with
 * the price and WhatsApp beside the form; a pickup × drop-off matrix (four Qassim towns against central Riyadh and
 * King Khalid International Airport); Highway 65 in three numbers; a photo mosaic of Riyadh drop-offs with the flights
 * note; fares; car or train beside the checklist and the ride back; rectangular related cards; a booking timeline;
 * FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4";

export function QassimRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/qassim-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? QRY_AR : QRY;
  const u = ar ? QRY_UI_AR : QRY_UI;
  const P = ar ? QRY_PHOTOS_AR : QRY_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const [lead, ...rest] = c.dropoffs.items;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.highway.src} alt={P.highway.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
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
              <p className="mt-5 text-xs text-white/55">{P.highway.caption}</p>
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

      {/* Pickup × drop-off matrix */}
      <section aria-labelledby="mx-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="mx-h" kicker={u.k.matrix} title={c.matrix.heading} intro={c.matrix.intro} />
          {/* Desktop: a true grid */}
          <div className="mt-10 hidden overflow-hidden rounded-3xl ring-1 ring-hairline md:block">
            <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-midnight text-white">
              <div className="px-6 py-4 text-[11px] font-bold uppercase text-white/55">{c.matrix.corner}</div>
              {c.matrix.cols.map((col, j) => (
                <div key={col} className="flex items-center gap-2 border-s border-white/10 px-6 py-4 font-bold">
                  {j === 1 ? <Plane className="size-4 text-brass" aria-hidden="true" /> : <MapPin className="size-4 text-brass" aria-hidden="true" />}
                  {col}
                </div>
              ))}
            </div>
            {c.matrix.rows.map((r, i) => (
              <div key={r.place} className={`grid grid-cols-[1.2fr_1fr_1fr] ${i % 2 ? "bg-offwhite" : "bg-white"}`}>
                <div className="px-6 py-5">
                  <p className="text-lg font-bold text-ink">{r.place}</p>
                  <p className="text-sm text-ink-muted">{r.sub}</p>
                </div>
                {r.cells.map((cell, j) => (
                  <div key={j} className="flex items-baseline gap-3 border-s border-hairline px-6 py-5">
                    <span className="text-2xl font-bold tabular-nums text-midnight">{cell.km}</span>
                    <span className="text-sm text-ink-soft">{cell.time}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {/* Mobile: one card per town */}
          <ul className="mt-8 space-y-4 md:hidden">
            {c.matrix.rows.map((r) => (
              <li key={r.place} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <p className="text-lg font-bold text-ink">{r.place}</p>
                <p className="text-sm text-ink-muted">{r.sub}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  {r.cells.map((cell, j) => (
                    <div key={j} className="rounded-xl bg-white p-3 ring-1 ring-hairline">
                      <dt className="flex items-center gap-1 text-[11px] font-semibold text-ink-muted">
                        {j === 1 ? <Plane className="size-3 text-brass" aria-hidden="true" /> : <MapPin className="size-3 text-brass" aria-hidden="true" />}
                        {c.matrix.cols[j]}
                      </dt>
                      <dd className="mt-1 text-xl font-bold tabular-nums text-midnight">{cell.km}</dd>
                      <dd className="text-xs text-ink-soft">{cell.time}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.matrix.note}
          </p>
        </div>
      </section>

      {/* Highway 65 in numbers */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.road}</p>
          <h2 id="rd-h" className="mt-2 text-3xl font-bold tracking-tight">{c.road.heading}</h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-3">
            {c.road.stats.map((s) => (
              <div key={s.label} className="bg-midnight p-6 sm:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-bold tabular-nums text-brass sm:text-5xl">{s.value}</dd>
                <dd className="mt-2 text-white/75">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl leading-relaxed text-white/85">{c.road.text}</p>
        </div>
      </section>

      {/* Riyadh drop-offs mosaic */}
      <section aria-labelledby="dr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[lead, ...rest].map((d, i) => {
              const ph = P[d.photo];
              const big = i === 0;
              return (
                <li key={d.title} className={`relative isolate min-h-[15rem] overflow-hidden rounded-3xl text-white ${big ? "sm:col-span-2 lg:row-span-2 lg:min-h-[31rem]" : ""} ${i === rest.length ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <Image src={ph.src} alt={ph.alt} fill sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"} className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/95 via-midnight/45 to-transparent" aria-hidden="true" />
                  <span className="absolute end-4 top-4 rounded-full bg-midnight/85 px-3 py-1 text-sm font-bold tabular-nums text-brass">{d.km}</span>
                  <div className="flex h-full flex-col justify-end p-5">
                    <h3 className={`font-bold ${big ? "text-2xl" : "text-lg"}`}>{d.title}</h3>
                    <p className="mt-1 text-sm text-white/85">{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <Plane className="size-4" aria-hidden="true" /> {u.k.flight}
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">{c.flight.heading}</h3>
              <p className="mt-2 max-w-3xl text-ink-soft">{c.flight.text}</p>
            </div>
            <Link href={href(c.flight.link.href)} className={`${LINK} shrink-0 text-midnight decoration-brass/60 hover:text-brass`}>
              {c.flight.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="qassim-to-riyadh" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Train, checklist, ride back */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline lg:self-start">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <TrainFront className="size-4" aria-hidden="true" /> {u.k.train}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink">{c.train.heading}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className={`${LINK} mt-5 text-midnight decoration-brass/60 hover:text-brass`}>
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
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
          <div className="min-w-0 rounded-3xl p-6 text-white lg:self-start" style={{ background: MID }}>
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-105" />
                    </span>
                    <span className="flex items-center justify-between gap-3 p-5">
                      <span className="min-w-0">
                        <span className="block font-bold text-ink group-hover:text-brass">{s.label}</span>
                        <span className="block text-sm text-ink-soft">{s.text}</span>
                      </span>
                      <ArrowRight className="size-5 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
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

      {/* Booking timeline */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="relative mt-10 grid gap-8 lg:grid-cols-4 lg:gap-6">
            <span className="absolute inset-x-6 top-5 hidden h-0.5 bg-brass/40 lg:block" aria-hidden="true" />
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 lg:block">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass ring-4 ring-offwhite">{i + 1}</span>
                <div className="min-w-0 lg:mt-4">
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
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
