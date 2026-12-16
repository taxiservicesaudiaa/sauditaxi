import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, Clock, ExternalLink, MapPin, MessageCircle, Plane, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RAL, RAL_AR, RAL_PHOTOS, RAL_PHOTOS_AR, RAL_UI, RAL_UI_AR } from "@/data/riyadh-to-alula-route";
import { AL_EXPERIENCE } from "@/data/madinah-alula-shared";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/riyadh-to-alula and its Arabic page (rebuilt 16 Dec 2026). "Road trip" layout: a Hegra hero with price,
 * WhatsApp and the form; a four-figure fact band; quick answers; the road as an odometer line with photo stops; an
 * example day beside the desert-from-space photo; where in AlUla (thumbnail rows) beside the Riyadh pickup card; car or
 * plane; fares; checklist with the ride back; related; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
/** Odometer positions: share of the 1,035 km at each stop (0, 195, 350, 610, 1,035 km). */
const POS = [0, 18.8, 33.8, 58.9, 100];

export function RiyadhAlulaRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-alula" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RAL_AR : RAL;
  const u = ar ? RAL_UI_AR : RAL_UI;
  const P = ar ? RAL_PHOTOS_AR : RAL_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hegra.src} alt={P.hegra.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/30 rtl:bg-gradient-to-l" aria-hidden="true" />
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
              <p className="mt-5 text-xs text-white/55">{P.hegra.caption}</p>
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

      {/* Fact band */}
      <div className="border-b border-brass/40 bg-sand">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {c.facts.map((f, i) => (
            <div key={f.k} className={`py-7 ${i % 2 ? "ps-5" : "pe-5"} ${i > 0 ? "lg:border-s lg:border-brass/40 lg:ps-6" : ""} ${i > 1 ? "border-t border-brass/40 lg:border-t-0" : ""}`}>
              <dt className="text-xs font-semibold text-ink-soft">{f.k}</dt>
              <dd className="mt-1">
                <span className="block text-2xl font-bold tabular-nums text-midnight sm:text-3xl">{f.v}</span>
                <span className="mt-0.5 block text-sm text-ink-muted">{f.s}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Quick answers */}
      <section aria-labelledby="qa-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="qa-h" kicker={u.k.answers} title={c.answers.heading} intro={c.answers.intro} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.answers.items.map((a) => (
              <div key={a.q} className="rounded-3xl bg-offwhite p-6 ring-1 ring-hairline">
                <h3 className="text-lg font-bold text-ink">{a.q}</h3>
                <p className="mt-2 border-s-4 border-brass ps-4 leading-relaxed text-ink-soft">{a.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The road: odometer */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} light />
          <div className="relative mx-8 mt-12 hidden h-14 lg:block" aria-hidden="true">
            <div className="absolute inset-x-0 top-3 h-1.5 rounded-full bg-white/15" />
            <div className="absolute inset-x-0 top-3 h-1.5 rounded-full bg-gradient-to-r from-brass/40 to-brass rtl:bg-gradient-to-l" />
            {c.road.stops.map((s, i) => (
              <span
                key={s.place}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center rtl:translate-x-1/2"
                style={{ insetInlineStart: `${POS[i]}%` }}
              >
                <span className="size-7 rounded-full border-4 border-midnight bg-brass" />
                <span className="mt-1 whitespace-nowrap text-xs font-bold tabular-nums text-brass">{s.km}</span>
              </span>
            ))}
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-5">
            {c.road.stops.map((s) => {
              const p = s.photo ? P[s.photo] : null;
              return (
                <li key={s.place} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                  {p ? (
                    <span className="relative block aspect-[4/3]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex aspect-[4/3] items-center justify-center bg-brass/15 text-brass" aria-hidden="true">
                      <MapPin className="size-10" />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm font-bold text-brass">
                      <span className="tabular-nums">{s.km}</span>
                      <span className="text-xs font-semibold text-white/60">{s.t}</span>
                    </span>
                    <span className="mt-2 block text-lg font-bold">{s.place}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{s.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Example day */}
      <section aria-labelledby="dy-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="dy-h" kicker={u.k.day} title={c.day.heading} intro={c.day.intro} />
            <ol className="relative mt-8 space-y-4 border-s-2 border-brass/50 ps-6">
              {c.day.rows.map((r) => (
                <li key={r.time} className="relative">
                  <span className="absolute -start-[33px] top-4 size-4 rounded-full border-4 border-sand bg-midnight" aria-hidden="true" />
                  <div className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                    <span className="w-16 shrink-0 text-xl font-bold tabular-nums text-midnight" dir="ltr">{r.time}</span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink">{r.title}</span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
              <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
              <span>
                {c.day.note}{" "}
                <Link href={href(c.day.noteLink.href)} className="font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                  {c.day.noteLink.label}
                </Link>
              </span>
            </p>
          </div>
          <figure className="m-0 min-w-0 lg:self-center">
            <div className="relative aspect-[1400/728] overflow-hidden rounded-3xl">
              <Image src={P.desert.src} alt={P.desert.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.desert.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Where in AlUla + pickups */}
      <section aria-labelledby="wh-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="wh-h" kicker={u.k.where} title={c.where.heading} intro={c.where.intro} />
            <ul className="mt-8 divide-y divide-hairline">
              {c.where.rows.map((r) => {
                const p = r.photo ? P[r.photo] : null;
                return (
                  <li key={r.name} className="flex items-center gap-4 py-4">
                    {p ? (
                      <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl sm:w-32">
                        <Image src={p.src} alt={p.alt} fill sizes="128px" className="object-cover" />
                      </span>
                    ) : (
                      <span className="flex aspect-[4/3] w-24 shrink-0 items-center justify-center rounded-xl bg-midnight text-brass sm:w-32" aria-hidden="true">
                        <Plane className="size-8" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-ink">{r.name}</span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                    <span className="shrink-0 text-end font-bold tabular-nums text-midnight">{r.km}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">
              {c.where.hegraNote}{" "}
              <a href={AL_EXPERIENCE.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {u.experience} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>
          <aside aria-labelledby="pu-h" className="min-w-0 overflow-hidden rounded-3xl bg-midnight text-white lg:self-start">
            <div className="relative aspect-[16/9]">
              <Image src={P.airport.src} alt={P.airport.alt} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.pickups}</p>
              <h2 id="pu-h" className="mt-2 text-2xl font-bold">{c.pickups.heading}</h2>
              <ul className="mt-4 divide-y divide-white/10">
                {c.pickups.rows.map((r) => (
                  <li key={r.place} className="flex items-baseline justify-between gap-3 py-2.5">
                    <span className="text-white/85">{r.place}</span>
                    <span className="shrink-0 font-bold tabular-nums text-brass">{r.km}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-white/70">{c.pickups.note}</p>
              <p className="mt-3 text-xs text-white/50">{P.airport.caption}</p>
            </div>
          </aside>
        </div>
      </section>

      {/* Car or plane */}
      <section aria-labelledby="cp-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cp-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 ring-2 ring-brass sm:p-8">
              <h3 className="flex items-center gap-3 text-xl font-bold text-ink">
                <span className="flex size-10 items-center justify-center rounded-full bg-brass text-midnight" aria-hidden="true"><Car className="size-5" /></span>
                {c.compare.car.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.compare.car.items.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
              <h3 className="flex items-center gap-3 text-xl font-bold text-ink">
                <span className="flex size-10 items-center justify-center rounded-full bg-midnight text-brass" aria-hidden="true"><Plane className="size-5" /></span>
                {c.compare.plane.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.compare.plane.items.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-midnight/40" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
              <Link href={href(c.compare.plane.link.href)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.compare.plane.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-alula" path={path} locale={locale} schema={ar} />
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
            <ul className="mt-6 grid gap-3">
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
            <Image src={P.kingdom.src} alt={P.kingdom.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover opacity-30" />
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={href(c.back.link.href)} className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <Link href={href(c.back.link2.href)} className="inline-flex items-center gap-2 rounded-full border border-brass px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10">
                {c.back.link2.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/60">{P.kingdom.caption}</p>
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
                  <Link href={href(s.href)} className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                    <span className="block text-lg font-bold group-hover:text-brass">{s.label}</span>
                    <span className="mt-1 block text-sm text-white/80">{s.text}</span>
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

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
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
