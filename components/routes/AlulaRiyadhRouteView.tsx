import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, MessageCircle, Plane, PlaneTakeoff, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { ALR, ALR_AR, ALR_PHOTOS, ALR_PHOTOS_AR, ALR_UI, ALR_UI_AR } from "@/data/alula-to-riyadh-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/alula-to-riyadh and its Arabic page (rebuilt 16 Dec 2026). "Road home" layout: an AlUla Old Town hero with
 * price, WhatsApp and the form; an "In short" band; AlUla pickup photo tiles with the airport strip; the road home as
 * a vertical line beside two photos; a same-day flight table for King Khalid Airport; Riyadh drop-off photo cards; an
 * example-day strip; fares; checklist with the ride back; related; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function AlulaRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/alula-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ALR_AR : ALR;
  const u = ar ? ALR_UI_AR : ALR_UI;
  const P = ar ? ALR_PHOTOS_AR : ALR_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const km = (n: number) => `${ar ? "نحو" : "≈"}${ar ? " " : ""}${n.toLocaleString("en-US")} ${c.dropoffs.unit}`;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.oldTown.src} alt={P.oldTown.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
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
              <p className="mt-5 text-xs text-white/55">{P.oldTown.caption}</p>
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

      {/* In short */}
      <section aria-labelledby="is-h" className="bg-sand py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[14rem_1fr] lg:px-8">
          <h2 id="is-h" className="text-3xl font-bold tracking-tight text-midnight">{c.short.heading}</h2>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {c.short.rows.map((r) => (
              <div key={r.k} className="flex gap-4 border-b border-brass/40 py-3">
                <dt className="w-20 shrink-0 text-sm font-bold text-brass">{r.k}</dt>
                <dd className="text-ink">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pickups in AlUla */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.pickups.rows.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.name} className="relative isolate flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white sm:aspect-[4/5]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/90 via-midnight/30 to-transparent" aria-hidden="true" />
                  <span className="text-2xl font-bold tabular-nums text-brass">{r.km}</span>
                  <span className="mt-1 font-semibold">{r.name}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-midnight p-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3">
              <Plane className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.pickups.airport.text}
            </p>
            <Link href={href(c.pickups.airport.link.href)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.pickups.airport.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* The road home */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
            <ol className="mt-8">
              {c.road.stops.map((s, i) => (
                <li key={s.place} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < c.road.stops.length - 1 ? <span className="absolute start-[2.75rem] top-12 h-[calc(100%-2.5rem)] w-0.5 bg-brass/50" aria-hidden="true" /> : null}
                  <span className="relative flex size-[5.5rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-midnight text-center text-white">
                    <span className="text-sm font-bold leading-tight tabular-nums text-brass">{s.km}</span>
                    <span className="mt-1 text-[11px] leading-tight text-white/70">{s.t}</span>
                  </span>
                  <span className="min-w-0 pt-2">
                    <span className="block text-lg font-bold text-ink">{s.place}</span>
                    <span className="mt-1 block leading-relaxed text-ink-soft">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid min-w-0 gap-5 lg:self-center">
            {(["hail", "highway"] as const).map((k) => (
              <figure key={k} className="m-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image src={P[k].src} alt={P[k].alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-ink-muted">{P[k].caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Same-day flights */}
      <section aria-labelledby="fl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fl-h" kicker={u.k.flights} title={c.flights.heading} intro={c.flights.intro} />
          <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-hairline">
            <table className="w-full text-start">
              <thead className="bg-midnight text-white">
                <tr>
                  <th scope="col" className="px-4 py-4 text-start text-sm font-semibold sm:px-6">
                    <span className="inline-flex items-center gap-2"><PlaneTakeoff className="size-4 text-brass" aria-hidden="true" /> {c.flights.cols.flight}</span>
                  </th>
                  <th scope="col" className="px-4 py-4 text-start text-sm font-semibold sm:px-6">{c.flights.cols.intl}<span className="block text-[11px] font-normal text-white/60">{c.flights.leave}</span></th>
                  <th scope="col" className="px-4 py-4 text-start text-sm font-semibold sm:px-6">{c.flights.cols.dom}<span className="block text-[11px] font-normal text-white/60">{c.flights.leave}</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-white">
                {c.flights.rows.map((r) => (
                  <tr key={r.flight}>
                    <th scope="row" className="px-4 py-4 text-start text-2xl font-bold tabular-nums text-midnight sm:px-6" dir="ltr">{r.flight}</th>
                    <td className="px-4 py-4 text-xl font-bold tabular-nums text-brass sm:px-6" dir="ltr">{r.intl}</td>
                    <td className="px-4 py-4 text-xl font-bold tabular-nums text-brass sm:px-6" dir="ltr">{r.dom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.flights.note}
          </p>
        </div>
      </section>

      {/* Drop-offs in Riyadh */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} light />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.dropoffs.rows.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.place} className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                  <span className="relative block aspect-[16/9]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </span>
                  <span className="flex items-baseline justify-between gap-3 p-5">
                    <span className="font-bold">{r.place}</span>
                    <span className="shrink-0 font-bold tabular-nums text-brass">{km(r.km)}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Example day */}
      <section aria-labelledby="dy-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dy-h" kicker={u.k.day} title={c.day.heading} intro={c.day.intro} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-5">
            {c.day.rows.map((r, i) => (
              <li key={r.time} className={`rounded-2xl p-4 ${i === 0 || i === c.day.rows.length - 1 ? "bg-midnight text-white" : "bg-white text-ink ring-1 ring-hairline"}`}>
                <span className={`block text-2xl font-bold tabular-nums ${i === 0 || i === c.day.rows.length - 1 ? "text-brass" : "text-midnight"}`} dir="ltr">{r.time}</span>
                <span className="mt-1 block text-sm">{r.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-ink-soft">{c.day.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="alula-to-riyadh" path={path} locale={locale} schema={ar} />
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
          <div className="relative isolate flex min-h-[20rem] min-w-0 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:p-8 lg:self-stretch" style={{ background: MID }}>
            <Image src={P.wadi.src} alt={P.wadi.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover opacity-40" />
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs text-white/60">{P.wadi.caption}</p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group flex items-center gap-4 overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-xl sm:w-28">
                      <Image src={p.src} alt={p.alt} fill sizes="112px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-ink group-hover:text-brass">{s.label}</span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{s.text}</span>
                    </span>
                    <ArrowRight className="me-2 size-5 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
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
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-brass bg-offwhite p-5">
                <span className="text-sm font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-sand" />

      <section className="bg-sand pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
