import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, ExternalLink, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DQB, DQB_AR, DQB_PHOTOS, DQB_PHOTOS_AR, DQB_UI, DQB_UI_AR } from "@/data/dammam-to-qatar-border-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-to-qatar-border and its Arabic page (rebuilt 16 Dec 2026). "Where the ride ends" layout: split hero
 * (copy and price beside a framed desert-road photo, form underneath on wide screens); a three-panel handover
 * (our car → Saudi side of Salwa → Qatar side, greyed); distance bars from nine pickups; the road south as a vertical
 * governorate list beside the Gulf photo; a leave-by board; fares; documents checklist with official links; return,
 * Doha and hub cards; related; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const MIN_KM = 200;

export function DammamQatarBorderRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-qatar-border" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DQB_AR : DQB;
  const u = ar ? DQB_UI_AR : DQB_UI;
  const P = ar ? DQB_PHOTOS_AR : DQB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero: split, framed photo */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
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
            </div>
            <figure className="m-0 min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] ring-4 ring-brass/60">
                <Image src={P.road.src} alt={P.road.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs text-white/55">{P.road.caption}</figcaption>
            </figure>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
                {c.glance.map((g) => (
                  <div key={g.k} className="p-5" style={{ background: MID }}>
                    <dt className={`text-xs font-bold uppercase text-brass ${track}`}>{g.k}</dt>
                    <dd className="mt-1.5 font-semibold text-white">{g.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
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

      {/* Where the ride ends */}
      <section aria-labelledby="en-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="en-h" kicker={u.k.ends} title={c.ends.heading} intro={c.ends.intro} />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {c.ends.panels.map((p, i) => {
              const ph = P[p.photo];
              const last = i === c.ends.panels.length - 1;
              const drop = i === 1;
              return (
                <li key={p.step} className={`relative min-w-0 overflow-hidden rounded-3xl ${drop ? "bg-midnight text-white ring-4 ring-brass" : last ? "border-2 border-dashed border-ink/25 bg-white/60 text-ink" : "bg-white text-ink ring-1 ring-hairline"}`}>
                  <span className="relative block aspect-[3/2]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={`object-cover ${last ? "opacity-60 grayscale" : ""}`} />
                    <span className={`absolute start-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${drop ? "bg-brass text-midnight" : last ? "bg-white text-ink-soft" : "bg-midnight text-white"}`}>{p.tag}</span>
                  </span>
                  <span className="block p-6">
                    <span className="text-4xl font-black tabular-nums text-brass" aria-hidden="true">{p.step}</span>
                    <span className="mt-1 block text-xl font-bold">{p.title}</span>
                    <span className={`mt-2 block leading-relaxed ${drop ? "text-white/80" : "text-ink-soft"}`}>{p.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Distance bars */}
      <section aria-labelledby="br-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="br-h" kicker={u.k.bars} title={c.bars.heading} intro={c.bars.intro} />
          <ul className="mt-10 space-y-4">
            {c.bars.rows.map((r) => {
              const w = 35 + ((r.km - MIN_KM) / (c.bars.max - MIN_KM)) * 65;
              return (
                <li key={r.from} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[14rem_1fr] sm:items-center sm:gap-5">
                  <span className="font-bold text-ink">{r.from}</span>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="h-3 rounded-full bg-brass" style={{ width: `${w}%` }} aria-hidden="true" />
                    <span className="shrink-0 whitespace-nowrap text-sm tabular-nums text-ink-soft">
                      <span className="font-bold text-ink">{r.km} {c.bars.unit}</span> · {r.time}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 rounded-2xl bg-offwhite p-4 text-sm text-ink-soft ring-1 ring-hairline">{c.bars.note}</p>
        </div>
      </section>

      {/* The road south */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_24rem] lg:px-8">
          <div className="min-w-0">
            <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} light />
            <ol className="relative mt-10 space-y-6 border-s-2 border-brass/50 ps-8">
              {c.road.stops.map((s, i) => {
                const end = i === 0 || i === c.road.stops.length - 1;
                return (
                  <li key={s.place} className="relative">
                    <span className={`absolute -start-[2.6rem] top-1 size-5 rounded-full border-4 border-midnight ${end ? "bg-brass" : "bg-white"}`} aria-hidden="true" />
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-sm font-bold tabular-nums text-brass">{s.km} {c.road.unit}</span>
                      <span className="text-lg font-bold">{s.place}</span>
                    </span>
                    <span className="mt-1 block text-white/70">{s.text}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-8 text-sm text-white/65">{c.road.stopsNote}</p>
          </div>
          <figure className="m-0 min-w-0 lg:pt-24">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl max-lg:aspect-[3/2]">
              <Image src={P.road.src} alt={P.road.alt} fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-xs text-white/55">{P.road.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Leave-by board */}
      <section aria-labelledby="lv-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lv-h" kicker={u.k.leave} title={c.leave.heading} intro={c.leave.intro} />
          <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[36rem] text-sm">
              <thead>
                <tr className="border-b border-hairline">
                  {c.leave.cols.map((col, i) => (
                    <th key={col} scope="col" className={`px-5 py-4 text-start font-bold ${i === 0 ? "text-brass" : "text-ink"}`}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {c.leave.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="px-5 py-4 text-start text-2xl font-bold tabular-nums text-ink"><bdi>{cell}</bdi></th>
                      ) : (
                        <td key={j} className="px-5 py-4 text-start text-lg tabular-nums text-ink-soft"><bdi>{cell}</bdi></td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 flex gap-3 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.leave.note}
          </p>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-qatar-border" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Documents */}
      <section aria-labelledby="dc-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
          <div className="min-w-0">
            <Head id="dc-h" kicker={u.k.docs} title={c.docs.heading} intro={c.docs.intro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.docs.items.map((t) => (
                <li key={t}>
                  <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <aside className="min-w-0 self-start rounded-3xl bg-sand p-6">
            <h3 className="font-bold text-ink">{c.docs.linksTitle}</h3>
            <ul className="mt-4 space-y-3">
              {c.docs.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    <ExternalLink className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-ink-soft">{c.docs.note}</p>
          </aside>
        </div>
      </section>

      {/* After Salwa */}
      <section aria-labelledby="nx-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nx-h" kicker={u.k.next} title={c.next.heading} />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.next.items.map((n) => {
              const ph = P[n.photo];
              return (
                <li key={n.title} className="relative isolate flex min-h-[18rem] min-w-0 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white" style={{ background: MID }}>
                  <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="-z-10 object-cover opacity-35" />
                  <h3 className="text-xl font-bold">{n.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/85">{n.text}</p>
                  {n.link ? (
                    <Link href={href(n.link.href)} className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                      {n.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a href={wa} className={`mt-5 self-start ${WA_BTN}`}>
                      <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href={href(c.next.extra.href)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
            {c.next.extra.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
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
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border-t-4 border-brass bg-white p-5 ring-1 ring-hairline">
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
