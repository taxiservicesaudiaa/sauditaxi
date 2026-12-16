import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, MapPin, MessageCircle, PlaneTakeoff, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KDB, KDB_AR, KDB_PHOTOS, KDB_PHOTOS_AR, KDB_UI, KDB_UI_AR } from "@/data/khobar-to-dammam-airport-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/khobar-to-dammam-airport and its Arabic page (rebuilt 16 Dec 2026). "Catching a flight" layout: a Khobar
 * skyline hero with the price and WhatsApp beside the form; a leave-by board of clock tiles (international and
 * domestic); pickup districts as a two-column list beside the terminal photo; fares; checklist with the ride back;
 * related cards; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function KhobarDmmRouteView({ faqs, crumbs, locale = "en", path = "/routes/khobar-to-dammam-airport" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KDB_AR : KDB;
  const u = ar ? KDB_UI_AR : KDB_UI;
  const P = ar ? KDB_PHOTOS_AR : KDB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.skyline.src} alt={P.skyline.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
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
              <p className="mt-5 text-xs text-white/55">{P.skyline.caption}</p>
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

      {/* Leave-by board */}
      <section aria-labelledby="lb-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lb-h" kicker={u.k.board} title={c.board.heading} intro={c.board.intro} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.board.rows.map((r) => (
              <li key={r.flight} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="flex items-center justify-between gap-2 bg-midnight px-5 py-4 text-white">
                  <span className="flex items-center gap-2 text-xs font-semibold text-white/70">
                    <PlaneTakeoff className="size-4 text-brass" aria-hidden="true" /> {c.board.cols.flight}
                  </span>
                  <span className="text-2xl font-bold tabular-nums" dir="ltr">{r.flight}</span>
                </div>
                <dl className="divide-y divide-hairline px-5">
                  {([["intl", r.intl], ["dom", r.dom]] as const).map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-3 py-3">
                      <dt className="text-sm text-ink-soft">{c.board.cols[k]}</dt>
                      <dd className="text-end">
                        <span className="block text-[11px] text-ink-muted">{c.board.leave}</span>
                        <span className="text-xl font-bold tabular-nums text-midnight" dir="ltr">{v}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.board.note}
          </p>
        </div>
      </section>

      {/* Pickups + terminal */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {c.pickups.rows.map((r) => (
                <li key={r.place} className="flex items-center gap-3 border-b border-hairline py-3">
                  <MapPin className="size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span className="min-w-0 flex-1 font-semibold text-ink">{r.place}</span>
                  <span className="shrink-0 text-end">
                    <span className="block font-bold tabular-nums text-midnight">{r.km}</span>
                    <span className="block text-xs text-ink-muted">{r.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 overflow-hidden rounded-3xl bg-midnight text-white lg:self-start">
            <div className="relative aspect-[16/10]">
              <Image src={P.apron.src} alt={P.apron.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.terminal}</p>
              <h2 className="mt-2 text-2xl font-bold">{c.terminal.heading}</h2>
              <p className="mt-3 leading-relaxed text-white/80">{c.terminal.text}</p>
              <p className="mt-4 text-xs text-white/55">{P.apron.caption}</p>
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="khobar-to-dammam-airport" path={path} locale={locale} schema={ar} />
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
            <Image src={P.waterTower.src} alt={P.waterTower.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover opacity-30" />
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs text-white/60">{P.waterTower.caption}</p>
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
                  <Link href={href(s.href)} className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[3/2]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block border-t-4 border-brass p-4">
                      <span className="block font-bold text-ink group-hover:text-brass">{s.label}</span>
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
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-black tabular-nums text-brass" aria-hidden="true">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{s.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
                </span>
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
