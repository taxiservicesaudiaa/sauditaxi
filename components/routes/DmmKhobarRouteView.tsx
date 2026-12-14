import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MapPin, MessageCircle, PlaneLanding, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DKB, DKB_AR, DKB_PHOTOS, DKB_PHOTOS_AR, DKB_UI, DKB_UI_AR } from "@/data/dammam-airport-to-khobar-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-airport-to-khobar and its Arabic page (rebuilt 14 Dec 2026). "Landing, then Khobar" layout: a Khobar
 * Water Tower hero with the price and WhatsApp beside the form; a distance ladder of Khobar and Dhahran districts
 * (bars scaled to the measured km); the arrival in three steps beside the terminal photo; fares; a Bahrain card over
 * the causeway photo; checklist with the ride back; related cards; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DmmKhobarRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-airport-to-khobar" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DKB_AR : DKB;
  const u = ar ? DKB_UI_AR : DKB_UI;
  const P = ar ? DKB_PHOTOS_AR : DKB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const max = Math.max(...c.ladder.rows.map((r) => r.km));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.waterTower.src} alt={P.waterTower.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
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
              <p className="mt-5 text-xs text-white/55">{P.waterTower.caption}</p>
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

      {/* Distance ladder */}
      <section aria-labelledby="ld-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ld-h" kicker={u.k.ladder} title={c.ladder.heading} intro={c.ladder.intro} />
          <ul className="mt-10 space-y-3">
            {c.ladder.rows.map((r) => (
              <li key={r.place} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[13rem_1fr_5.5rem]">
                <span className="col-span-2 text-sm font-semibold text-ink sm:col-span-1">{r.place}</span>
                <span className="relative block h-10 overflow-hidden rounded-xl bg-offwhite ring-1 ring-hairline">
                  <span className="absolute inset-y-0 start-0 flex items-center rounded-xl bg-midnight px-4" style={{ width: `${Math.round((r.km / max) * 100)}%` }}>
                    <span className="text-sm font-bold tabular-nums text-brass">
                      {ar ? `نحو ${Math.round(r.km)} ${c.ladder.unit}` : `≈${Math.round(r.km)} ${c.ladder.unit}`}
                    </span>
                  </span>
                </span>
                <span className="text-end text-sm text-ink-soft">{r.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.ladder.note}
          </p>
        </div>
      </section>

      {/* Arrival steps */}
      <section aria-labelledby="av-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <PlaneLanding className="size-4" aria-hidden="true" /> {u.k.arrival}
            </p>
            <h2 id="av-h" className="mt-2 text-3xl font-bold tracking-tight text-ink">{c.arrival.heading}</h2>
            <ol className="mt-8 space-y-5 border-s-2 border-brass/50 ps-6">
              {c.arrival.steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="absolute -start-[2.15rem] top-0 flex size-7 items-center justify-center rounded-full bg-midnight text-xs font-bold text-brass ring-4 ring-sand">{i + 1}</span>
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-xl">
              <Image src={P.terminal.src} alt={P.terminal.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-2 text-xs text-ink-muted">{P.terminal.caption}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-airport-to-khobar" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Bahrain */}
      <section aria-labelledby="bh-h" className="relative isolate overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.causeway.src} alt={P.causeway.alt} fill sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-transparent rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.bahrain}</p>
            <h2 id="bh-h" className="mt-2 text-3xl font-bold tracking-tight">{c.bahrain.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.bahrain.text}</p>
            <Link href={href(c.bahrain.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.bahrain.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs text-white/55">{P.causeway.caption}</p>
          </div>
        </div>
      </section>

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
          <div className="min-w-0 overflow-hidden rounded-3xl ring-1 ring-hairline lg:self-start">
            <div className="relative aspect-[16/10]">
              <Image src={P.apron.src} alt={P.apron.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="bg-offwhite p-6">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">{c.back.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-midnight-soft">
                {c.back.link.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <p className="mt-4 text-xs text-ink-muted">{P.apron.caption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group relative isolate block aspect-[4/5] overflow-hidden rounded-3xl text-white">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition duration-300 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                    <span className="flex h-full flex-col justify-end p-5">
                      <span className="flex items-center justify-between gap-2 font-bold">
                        {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 text-sm text-white/80">{s.text}</span>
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
                <p className="text-sm font-bold text-brass">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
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
