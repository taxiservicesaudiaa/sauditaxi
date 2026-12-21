import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MapPin, MessageCircle, Plane, Route, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { IntercityFinder, type FinderItem } from "@/components/services/IntercityFinder";
import { FINDER_ROUTES, IC, IC_AR, IC_CITIES, IC_CORRIDORS, IC_FLEET, IC_FLEET_PHOTOS, IC_PHOTOS, IC_PHOTOS_AR, IC_STATS, IC_TEXT, IC_UI, IC_UI_AR } from "@/data/intercity-hub";
import { placeAr } from "@/data/route-vehicle-fares";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { whatsappLink } from "@/lib/site";

/**
 * /intercity-transfers (rebuilt 21 Dec 2026). Layout: photo hero with the quote form and a stats strip; a route
 * finder over every priced route; four corridors (photo + table of distance, time and "from" price); how prices
 * work; the fleet; city links; FAQs; quote panel. Copy and data: data/intercity-hub.ts. Brand palette only.
 * Arabic: the same layout at /ar/النقل-بين-المدن (locale="ar", registered in components/routes/ArCustomRoutes.tsx).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const PRICE_ICONS = [Users, BadgeCheck, Plane, Clock];

export function IntercityHubView({ crumbs, locale = "en" }: { crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const C = ar ? IC_AR : IC;
  const UI = ar ? IC_UI_AR : IC_UI;
  const T = IC_TEXT[locale];
  const P = ar ? IC_PHOTOS_AR : IC_PHOTOS;
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const money = (n: number) => (ar ? `${n.toLocaleString("en-US")} ${T.sar}` : `SAR ${n.toLocaleString("en-US")}`);
  const wa = whatsappLink(UI.wa);
  const stats = [
    { v: `${IC_STATS.routes}`, k: T.stats[0] },
    { v: money(IC_STATS.lowest), k: T.stats[1] },
    { v: "24/7", k: T.stats[2] },
    { v: T.statLang, k: T.stats[3] },
  ];
  const finderItems: FinderItem[] = FINDER_ROUTES.map((r) => ({
    slug: r.slug,
    from: ar ? placeAr(r.from) : r.from,
    to: ar ? placeAr(r.to) : r.to,
    href: href(`/routes/${r.slug}`),
    price: r.price,
    currency: r.currency,
    curLabel: ar ? (r.currency === "SAR" ? T.sar : "دينار كويتي") : r.currency,
    border: r.border,
  }));
  const ARROW = "size-4 rtl:-scale-x-100";

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/40" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass rtl:tracking-normal">
                <Route className="size-4" aria-hidden="true" /> {C.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{C.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{C.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {T.whatsapp}
                </a>
                <a href="#finder" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  {T.findBtn} <ArrowRight className={ARROW} aria-hidden="true" />
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.k} className="bg-[#0b1726]/85 px-4 py-4">
                    <dt className="sr-only">{s.k}</dt>
                    <dd>
                      <span className="block text-xl font-black text-brass">{s.v}</span>
                      <span className="block text-xs text-white/65">{s.k}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-white/50">{P.hero.caption}</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{C.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {T.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={UI.form.serviceType} messagePlaceholder={UI.form.message} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finder */}
      <section id="finder" aria-labelledby="finder-h" className="scroll-mt-24 bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:items-start lg:px-8">
          <div className="min-w-0">
            <Head id="finder-h" kicker={T.finder.kicker} title={T.finder.title} intro={T.finder.intro(IC_STATS.routes, IC_STATS.places)} />
            <ul className="mt-6 space-y-2 text-ink-soft">
              {T.finder.points.map((t) => (
                <li key={t} className="flex gap-2"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>
          <IntercityFinder items={finderItems} initialFrom={ar ? placeAr("Riyadh") : "Riyadh"} ui={T.finder.ui} ar={ar} />
        </div>
      </section>

      {/* Corridors */}
      <section id="fares" aria-labelledby="corr-h" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="corr-h" kicker={T.corr.kicker} title={T.corr.title} intro={T.corr.intro} />
          <div className="mt-12 space-y-14">
            {IC_CORRIDORS.map((c, i) => {
              const p = P[c.photo];
              const title = ar ? c.ar.title : c.title;
              return (
                <article key={c.id} aria-labelledby={`${c.id}-h`} className={`grid grid-cols-1 gap-8 lg:items-start ${i % 2 ? "lg:grid-cols-[1.5fr_1fr] lg:[&>figure]:order-2" : "lg:grid-cols-[1fr_1.5fr]"}`}>
                  <figure className="m-0 min-w-0">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-xs text-ink-muted">{p.caption}</figcaption>
                  </figure>
                  <div className="min-w-0">
                    <h3 id={`${c.id}-h`} className="text-2xl font-bold tracking-tight text-ink">{title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{ar ? c.ar.text : c.text}</p>
                    <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-hairline">
                      <table className="w-full text-start text-sm">
                        <caption className="sr-only">{title}: {T.corr.caption}</caption>
                        <thead className="bg-offwhite text-[11px] uppercase text-ink-muted rtl:text-xs">
                          <tr>
                            <th scope="col" className="px-4 py-2.5 text-start font-semibold">{T.corr.head[0]}</th>
                            <th scope="col" className="hidden px-3 py-2.5 text-end font-semibold sm:table-cell">{T.corr.head[1]}</th>
                            <th scope="col" className="hidden px-3 py-2.5 text-end font-semibold md:table-cell">{T.corr.head[2]}</th>
                            <th scope="col" className="px-4 py-2.5 text-end font-semibold">{T.corr.head[3]}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {c.rows.map((r) => {
                            const [label, km, time] = ar ? r.ar : [r.label, r.km, r.time];
                            return (
                            <tr key={r.slug} className="border-t border-hairline">
                              <th scope="row" className="px-4 py-3 text-start font-semibold">
                                <Link href={href(r.href)} className="text-ink underline decoration-brass/50 underline-offset-4 hover:text-brass">{label}</Link>
                                <span className="mt-0.5 block text-xs font-normal text-ink-muted sm:hidden">{km} · {time}</span>
                              </th>
                              <td className="hidden whitespace-nowrap px-3 py-3 text-end tabular-nums text-ink-soft sm:table-cell">{km}</td>
                              <td className="hidden whitespace-nowrap px-3 py-3 text-end text-ink-soft md:table-cell">{time}</td>
                              <td className="whitespace-nowrap px-4 py-3 text-end font-bold tabular-nums text-ink">{r.price ? money(r.price) : T.corr.ask}</td>
                            </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {c.link ? (
                      <Link href={href(c.link.href)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {ar ? c.ar.link : c.link.label} <ArrowRight className={ARROW} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How prices work */}
      <section aria-labelledby="price-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="price-h" kicker={T.priceKicker} title={C.pricing.heading} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {C.pricing.items.map((x, i) => {
              const Icon = PRICE_ICONS[i] ?? BadgeCheck;
              return (
                <li key={x.t} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <span className="mt-3 block text-lg font-bold">{x.t}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/75">{x.d}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-white/70">{C.drivers}</p>
        </div>
      </section>

      {/* Fleet */}
      <section aria-labelledby="fleet-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fleet-h" kicker={T.fleet.kicker} title={T.fleet.title} intro={T.fleet.intro} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IC_FLEET.map((x) => {
              const p = IC_FLEET_PHOTOS[x.id as keyof typeof IC_FLEET_PHOTOS];
              return (
                <li key={x.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9] bg-white">
                    <Image src={p.src} alt={ar ? x.v.altAr : p.alt} fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brass rtl:tracking-normal">{ar ? x.v.kindAr : x.v.kind}</p>
                    <p className="mt-1 text-lg font-bold text-ink">{ar ? x.v.nameAr : x.v.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                      <Users className="size-4 text-brass" aria-hidden="true" /> {T.fleet.seats(x.v.seats)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ar ? x.useAr : x.use}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Cities + other services */}
      <section aria-labelledby="cities-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cities-h" kicker={T.cities.kicker} title={T.cities.title} intro={T.cities.intro} />
          <ul className="mt-6 flex flex-wrap gap-2">
            {IC_CITIES.map((c) => (
              <li key={c.href}>
                <Link href={href(c.href)} className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-brass">
                  <MapPin className="size-3.5 text-brass" aria-hidden="true" /> {ar ? c.nameAr : c.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {T.more.map((x) => (
              <Link key={x.href} href={href(x.href)} className="group rounded-2xl bg-offwhite p-5 ring-1 ring-hairline transition hover:ring-brass">
                <span className="flex items-center justify-between font-bold text-ink group-hover:text-brass">
                  {x.t} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-sm text-ink-soft">{x.d}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={C.faqs} title={T.faqTitle} kicker={T.faqKicker} bg="bg-sand" />

      <section className="bg-sand pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={C.cta.heading} text={C.cta.text} bg={MID} wa={UI.wa} waLabel={T.waLabel} form={{ serviceType: UI.form.serviceType, messagePlaceholder: UI.form.message }} />
        </div>
      </section>
    </>
  );
}
