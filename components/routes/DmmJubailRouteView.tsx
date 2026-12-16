import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Building2, MessageCircle, Plane, PlaneLanding } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DMJ, DMJ_AR, DMJ_PHOTOS, DMJ_PHOTOS_AR, DMJ_UI, DMJ_UI_AR } from "@/data/dammam-airport-to-jubail-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-airport-to-jubail and its Arabic page (rebuilt 16 Dec 2026). "Boarding pass" layout: a hero with a
 * DMM → JUB pass card, WhatsApp and the form; an airport/Jubail photo pair; the arrival in three steps; a photo ladder
 * of Jubail destinations; the road as three proportional segments; fares; checklist with the ride back; related;
 * booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DmmJubailRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-airport-to-jubail" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DMJ_AR : DMJ;
  const u = ar ? DMJ_UI_AR : DMJ_UI;
  const P = ar ? DMJ_PHOTOS_AR : DMJ_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const total = c.road.parts.reduce((s, p) => s + p.km, 0);

  return (
    <>
      {/* Hero with boarding pass */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

              {/* Pass */}
              <div className="mt-8 overflow-hidden rounded-3xl bg-white text-ink shadow-2xl">
                <div className="flex items-center justify-between gap-4 bg-brass px-6 py-3 text-midnight">
                  <span className={`text-xs font-bold uppercase ${track}`}>{c.pass.label}</span>
                  <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 pt-6">
                  <div className="min-w-0">
                    <p className="text-4xl font-black tracking-tight" dir="ltr">{c.pass.fromCode}</p>
                    <p className="mt-1 text-sm text-ink-soft">{c.pass.fromName}</p>
                  </div>
                  <span className="h-px w-10 border-t-2 border-dashed border-brass sm:w-20" aria-hidden="true" />
                  <div className="min-w-0 text-end">
                    <p className="text-4xl font-black tracking-tight" dir="ltr">{c.pass.toCode}</p>
                    <p className="mt-1 text-sm text-ink-soft">{c.pass.toName}</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 px-6 sm:grid-cols-4">
                  {c.pass.cells.map((x) => (
                    <div key={x.k} className="min-w-0">
                      <dt className="text-[11px] font-bold uppercase text-ink-muted">{x.k}</dt>
                      <dd className="mt-0.5 text-sm font-bold">{x.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="relative mt-6 border-t-2 border-dashed border-hairline">
                  <span className="absolute -start-3 -top-3 size-6 rounded-full" style={{ background: MID }} aria-hidden="true" />
                  <span className="absolute -end-3 -top-3 size-6 rounded-full" style={{ background: MID }} aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                  <p>
                    <span className="text-sm text-ink-soft">{c.pass.priceLabel} </span>
                    <span className="text-3xl font-black text-midnight">{c.pass.price}</span>
                    <span className="block text-xs font-semibold text-ink-soft">{c.pass.priceNote}</span>
                  </p>
                  <a href={wa} className={WA_BTN}>
                    <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                  </a>
                </div>
              </div>
              <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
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

      {/* Photo pair */}
      <section className="bg-white pt-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {(["apron", "aerial"] as const).map((k) => (
            <figure key={k} className="m-0 min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image src={P[k].src} alt={P[k].alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P[k].caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Arrival */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrival} title={c.arrival.heading} />
          <ol className="mt-8 grid gap-0 overflow-hidden rounded-3xl ring-1 ring-hairline md:grid-cols-3">
            {c.arrival.steps.map((s, i) => (
              <li key={s.title} className={`p-6 ${i === 1 ? "bg-sand" : "bg-offwhite"} ${i > 0 ? "border-t border-hairline md:border-s md:border-t-0" : ""}`}>
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-4 block text-lg font-bold text-ink">{s.title}</span>
                <span className="mt-1 block leading-relaxed text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Destination ladder */}
      <section aria-labelledby="ld-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ld-h" kicker={u.k.ladder} title={c.ladder.heading} intro={c.ladder.intro} light />
          <ol className="mt-10 space-y-4">
            {c.ladder.items.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.place} className="grid grid-cols-[6rem_1fr] items-center gap-4 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 sm:grid-cols-[10rem_1fr_auto]">
                  <span className="relative block h-full min-h-[6rem]">
                    <Image src={p.src} alt={p.alt} fill sizes="10rem" className="object-cover" />
                  </span>
                  <span className="min-w-0 py-4 pe-4 sm:pe-0">
                    <span className="block text-lg font-bold">{d.place}</span>
                    <span className="block text-sm text-white/65">{d.text}</span>
                    <span className="mt-2 block font-bold tabular-nums text-brass sm:hidden">{d.km} · {d.time}</span>
                  </span>
                  <span className="hidden pe-6 text-end tabular-nums sm:block">
                    <span className="block text-2xl font-bold text-brass">{d.km}</span>
                    <span className="block text-sm text-white/65">{d.time}</span>
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <p className="flex gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">
              <Building2 className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.ladder.closer}
            </p>
            <p className="rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">{c.ladder.note}</p>
          </div>
        </div>
      </section>

      {/* Road in three parts */}
      <section aria-labelledby="rd-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <div className="mt-10 hidden overflow-hidden rounded-full md:flex" aria-hidden="true">
            {c.road.parts.map((p, i) => (
              <span key={p.label} className={`h-4 ${i === 1 ? "bg-brass" : i === 0 ? "bg-midnight" : "bg-midnight/50"}`} style={{ width: `${(p.km / total) * 100}%` }} />
            ))}
          </div>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {c.road.parts.map((p, i) => (
              <li key={p.label} className="min-w-0 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className={`block text-3xl font-bold tabular-nums ${i === 1 ? "text-brass" : "text-midnight"}`}>
                  ≈{p.km} <span className="text-base font-semibold">{c.road.unit}</span>
                </span>
                <span className="mt-2 block font-bold text-ink">{p.label}</span>
                <span className="mt-1 block text-sm text-ink-soft">{p.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-soft">{c.road.stops}</p>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-airport-to-jubail" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Checklist + return */}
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
          <div className="flex min-w-0 flex-col gap-5">
            <div className="overflow-hidden rounded-3xl text-white" style={{ background: MID }}>
              <div className="relative aspect-[16/9]">
                <Image src={P.terminal.src} alt={P.terminal.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                  <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {u.k.back}
                </p>
                <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
                <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
                <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                  {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl bg-sand p-6">
              <p className="text-ink">{c.back.city.text}</p>
              <Link href={href(c.back.city.link.href)} className="inline-flex items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.back.city.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group flex items-stretch overflow-hidden rounded-2xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block w-32 shrink-0 sm:w-40">
                      <Image src={p.src} alt={p.alt} fill sizes="10rem" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col justify-center p-4">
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
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="text-4xl font-black tabular-nums text-brass/70" aria-hidden="true">{i + 1}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-sand p-4 text-ink">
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
