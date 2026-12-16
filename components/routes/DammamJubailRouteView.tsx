import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MessageCircle, Plane, RotateCcw, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DJB, DJB_AR, DJB_PHOTOS, DJB_PHOTOS_AR, DJB_UI, DJB_UI_AR } from "@/data/dammam-to-jubail-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-to-jubail and its Arabic page (rebuilt 16 Dec 2026). "Up the coast" layout: a Jubail-coast hero with
 * price, WhatsApp and the form; a pickup × destination distance table; the road north as a proportional line; per-seat
 * price cards; fares; a six-photo Jubail guide; checklist with the ride back and the airport option; related; booking;
 * FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
/** Road line positions: 0, 11, 24, 34 and 84 km of 84. */
const POS = [0, 13, 29, 40, 100];

export function DammamJubailRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-jubail" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DJB_AR : DJB;
  const u = ar ? DJB_UI_AR : DJB_UI;
  const P = ar ? DJB_PHOTOS_AR : DJB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.aerial.src} alt={P.aerial.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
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
              <p className="mt-5 text-xs text-white/55">{P.aerial.caption}</p>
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

      {/* Distance grid */}
      <section aria-labelledby="gr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gr-h" kicker={u.k.grid} title={c.grid.heading} intro={c.grid.intro} />
          <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="bg-midnight text-white">
                  <th scope="col" className="px-4 py-4 text-start text-xs font-semibold text-white/60">{c.grid.corner}</th>
                  {c.grid.cols.map((col) => (
                    <th key={col} scope="col" className="px-4 py-4 text-start font-bold text-brass">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {c.grid.rows.map((r, i) => (
                  <tr key={r.from} className={i === 0 ? "bg-brass/10" : ""}>
                    <th scope="row" className="px-4 py-3.5 text-start font-bold text-ink">{r.from}</th>
                    {r.cells.map((cell, j) => (
                      <td key={j} className="whitespace-nowrap px-4 py-3.5 tabular-nums text-ink-soft">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-ink-soft">{c.grid.note}</p>
        </div>
      </section>

      {/* The road north */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} light />
          {/* Desktop: proportional line; labels alternate above and below so close stops don't collide */}
          <div className="relative mx-12 mt-10 hidden h-48 md:block">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-brass" aria-hidden="true" />
            {c.road.stops.map((s, i) => {
              const end = i === 0 || i === c.road.stops.length - 1;
              return (
                <div key={s.place} className="absolute inset-y-0 w-36 -translate-x-1/2 rtl:translate-x-1/2" style={{ insetInlineStart: `${POS[i]}%` }}>
                  <span className={`absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-midnight ${end ? "bg-brass" : "bg-white"}`} aria-hidden="true" />
                  <span className={`absolute inset-x-0 flex flex-col items-center text-center ${i % 2 ? "bottom-[calc(50%+1.5rem)]" : "top-[calc(50%+1.5rem)]"}`}>
                    <span className="text-xs font-bold tabular-nums text-brass">{s.km} {c.road.unit}</span>
                    <span className="font-bold">{s.place}</span>
                    <span className="text-xs text-white/65">{s.text}</span>
                  </span>
                </div>
              );
            })}
          </div>
          {/* Mobile: list */}
          <ol className="mt-8 space-y-3 md:hidden">
            {c.road.stops.map((s) => (
              <li key={s.place} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="w-16 shrink-0 font-bold tabular-nums text-brass">{s.km} {c.road.unit}</span>
                <span className="min-w-0">
                  <span className="block font-bold">{s.place}</span>
                  <span className="block text-sm text-white/65">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Per seat */}
      <section aria-labelledby="ps-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ps-h" kicker={u.k.seats} title={c.seats.heading} intro={c.seats.intro} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {c.seats.cards.map((s, i) => (
              <li key={s.car} className={`rounded-3xl p-6 ${i === 1 ? "bg-midnight text-white" : "bg-offwhite text-ink ring-1 ring-hairline"}`}>
                <p className="flex items-center gap-2 font-bold">
                  <Users className="size-5 text-brass" aria-hidden="true" /> {s.car}
                  <span className={`text-sm font-normal ${i === 1 ? "text-white/65" : "text-ink-muted"}`}>· {s.seats}</span>
                </p>
                <p className="mt-5 text-4xl font-bold tabular-nums text-brass">{s.each}</p>
                <p className={`text-sm ${i === 1 ? "text-white/75" : "text-ink-soft"}`}>{s.per}</p>
                <p className={`mt-5 border-t pt-4 text-sm ${i === 1 ? "border-white/15 text-white/75" : "border-hairline text-ink-soft"}`}>
                  {c.seats.wholeLabel} <span className="font-bold">{s.whole}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-jubail" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Jubail guide */}
      <section aria-labelledby="gd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gd-h" kicker={u.k.guide} title={c.guide.heading} intro={c.guide.intro} />
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.guide.items.map((g) => {
              const p = P[g.photo];
              return (
                <li key={g.title} className="min-w-0">
                  <figure className="m-0">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-4">
                      <span className="block text-lg font-bold text-ink">{g.title}</span>
                      <span className="mt-1 block leading-relaxed text-ink-soft">{g.text}</span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Checklist + ride back */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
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
          <div className="flex min-w-0 flex-col gap-5">
            <div className="relative isolate overflow-hidden rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
              <Image src={P.marjan.src} alt={P.marjan.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover opacity-30" />
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
              <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <p className="mt-6 text-xs text-white/60">{P.marjan.caption}</p>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl bg-white p-6 ring-1 ring-hairline">
              <p className="flex items-start gap-3 text-ink">
                <Plane className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.back.airport.text}
              </p>
              <Link href={href(c.back.airport.link.href)} className="inline-flex items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.back.airport.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group block overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[4/3]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{s.text}</span>
                    </span>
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
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-4xl font-black tabular-nums text-brass/70" aria-hidden="true">{i + 1}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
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
