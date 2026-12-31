import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, MessageCircle, Mountain, Sun, Tag } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { ARF, ARF_AR, ARF_BLOCK, ARF_DISTRICTS, ARF_PATH, ARF_PHOTOS, ARF_PHOTOS_AR, ARF_PLAN, ARF_UI, ARF_UI_AR } from "@/data/makkah-to-arafat-page";
import { ZIYARAT_PRICE_TIERS } from "@/data/ziyarat-prices";
import { FARE_VEHICLES } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /makkah/makkah-to-arafat and its Arabic page (rebuilt 31 Dec 2026). "A 3-hour visit": an Arafat hero with the
 * price and the form; five facts; what you see at Arafat; the visit drawn as a 180-minute bar; distances from five
 * hotel districts; the Ziyarat time-block prices (2 × 2 grid); Mina and Muzdalifah on the same road; Arafat in the
 * Hajj; comfort checklist; related; steps; FAQs; quote panel. Copy: data/makkah-to-arafat-page.ts.
 * English Service.offers come from components/makkah/point-pages.tsx; the Arabic page emits its own OfferCatalog here.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const PLAN_SHADE: Record<string, string> = { out: "bg-sand", namirah: "bg-brass/70", rahmah: "bg-brass", plain: "bg-brass/50", back: "bg-sand" };
const fmt = (n: number) => n.toLocaleString("en-US");

export function ArafatVisitView({ faqs, crumbs, locale = "en", path = ARF_PATH }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ARF_AR : ARF;
  const u = ar ? ARF_UI_AR : ARF_UI;
  const P = ar ? ARF_PHOTOS_AR : ARF_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const pageUrl = absoluteUrl(path);
  const vehicle = { sedan: FARE_VEHICLES.camry, suv: FARE_VEHICLES.yukon };

  const offers = ZIYARAT_PRICE_TIERS.flatMap((t) =>
    c.prices.cars.map((car) => ({
      "@type": "Offer",
      price: String(t[car.id]),
      priceCurrency: "SAR",
      priceSpecification: { "@type": "PriceSpecification", minPrice: String(t[car.id]), priceCurrency: "SAR" },
      description: u.offer(car.name, c.prices.tiers[t.id]),
      url: `${pageUrl}#prices`,
      image: absoluteUrl(vehicle[car.id].photo.src),
      seller: { "@id": `${siteConfig.url}/#organization` },
    })),
  );

  return (
    <>
      {ar ? (
        <SchemaScript schema={{ "@context": "https://schema.org", "@type": "OfferCatalog", "@id": `${pageUrl}#prices`, name: u.catalog, url: pageUrl, inLanguage: "ar", itemListElement: offers }} />
      ) : null}

      {/* Hero: Jabal al-Rahmah */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.arafat.src} alt={P.arafat.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/45 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <Mountain className="size-4" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#prices" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <Tag className="size-4" aria-hidden="true" /> {u.pricesBtn}
                </a>
              </div>
              <p className="mt-6 text-xs text-white/50">{P.arafat.caption}</p>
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

      {/* Facts */}
      <section className="border-b border-hairline bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-hairline sm:grid-cols-5">
          {c.facts.map((f) => (
            <li key={f.k} className="bg-white px-4 py-5 last:col-span-2 sm:px-6 sm:last:col-span-1">
              <span className="block text-xs text-ink-muted">{f.k}</span>
              <span className="mt-1 block text-lg font-black text-ink">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* What you see */}
      <section aria-labelledby="see-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="see-h" kicker={u.k.see} title={c.see.heading} intro={c.see.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.see.items.map((s) => (
              <article key={s.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <figure className="relative aspect-[16/9]">
                  <Image src={P[s.photo].src} alt={P[s.photo].alt} fill sizes="(min-width: 768px) 34rem, 100vw" className="object-cover" />
                  <figcaption className="absolute bottom-0 end-0 rounded-ss-xl bg-black/55 px-2.5 py-1 text-[11px] text-white/85">{P[s.photo].caption}</figcaption>
                </figure>
                <div className="p-6">
                  <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-wider"}`}>{s.sub}</p>
                  <h3 className="mt-1 text-xl font-bold text-ink">{s.name}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 flex gap-4 rounded-3xl bg-sand/60 p-6">
            <Sun className="mt-0.5 size-6 shrink-0 text-brass" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-ink">{c.see.plain.title}</h3>
              <p className="mt-1 leading-relaxed text-ink-soft">{c.see.plain.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The 3-hour visit */}
      <section aria-labelledby="plan-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="plan-h" kicker={u.k.plan} title={c.plan.heading} intro={c.plan.intro} light />
          <div className="mt-10">
            <div className="flex h-5 overflow-hidden rounded-full" aria-hidden="true">
              {ARF_PLAN.map((s) => (
                <span key={s.id} className={`${PLAN_SHADE[s.id]} border-e-2 border-[#0b1726] last:border-e-0`} style={{ width: `${(s.min / ARF_BLOCK) * 100}%` }} />
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[11px] font-semibold text-white/50 tabular-nums" aria-hidden="true">
              <span>0</span>
              <span>60</span>
              <span>120</span>
              <span>{ARF_BLOCK} {c.plan.scale}</span>
            </div>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ARF_PLAN.map((s, i) => {
              const it = c.plan.items[s.id];
              return (
                <li key={s.id} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <span className="flex items-center justify-between gap-2">
                    <span className={`flex size-7 items-center justify-center rounded-full text-xs font-black text-midnight ${PLAN_SHADE[s.id]}`} aria-hidden="true">{i + 1}</span>
                    <span className="text-sm font-bold text-brass tabular-nums">{u.min(s.min)}</span>
                  </span>
                  <span className="mt-3 block font-bold">{it.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/70">{it.text}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-sm text-white/70">{c.plan.note}</p>
        </div>
      </section>

      {/* Distances */}
      <section aria-labelledby="ds-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ds-h" kicker={u.k.districts} title={c.districts.heading} intro={c.districts.intro} />
          {/* Phones: one card per district */}
          <ul className="mt-8 grid gap-3 sm:hidden">
            {ARF_DISTRICTS.map((d) => (
              <li key={d.id} className={`rounded-2xl p-4 ring-1 ring-hairline ${d.id === "haram" ? "bg-sand/40" : "bg-white"}`}>
                <p className="font-bold text-ink">{c.districts.names[d.id]}</p>
                <dl className="mt-2 grid gap-1.5 text-sm">
                  {([[c.districts.cols.rahmah, d.rahmah], [c.districts.cols.namirah, d.namirah], [c.districts.cols.mashar, d.mashar]] as const).map(([label, cell]) => (
                    <div key={label} className="flex items-baseline justify-between gap-3">
                      <dt className="text-ink-muted">{label}</dt>
                      <dd className="shrink-0 text-ink"><span className="font-bold tabular-nums">{u.km(cell[0])}</span> <span className="text-xs text-ink-muted tabular-nums">· {u.min(cell[1])}</span></dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden overflow-x-auto rounded-3xl ring-1 ring-hairline sm:block">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-offwhite text-ink">
                  <th scope="col" className="px-4 py-3 text-start text-xs font-semibold text-ink-muted">{c.districts.cols.place}</th>
                  <th scope="col" className="px-4 py-3 text-start font-bold">{c.districts.cols.rahmah}</th>
                  <th scope="col" className="px-4 py-3 text-start font-bold">{c.districts.cols.namirah}</th>
                  <th scope="col" className="px-4 py-3 text-start font-bold">{c.districts.cols.mashar}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {ARF_DISTRICTS.map((d) => (
                  <tr key={d.id} className={d.id === "haram" ? "bg-sand/40" : "bg-white"}>
                    <th scope="row" className="px-4 py-3 text-start font-bold text-ink">{c.districts.names[d.id]}</th>
                    {([d.rahmah, d.namirah, d.mashar] as const).map((cell, i) => (
                      <td key={i} className="px-4 py-3 text-ink">
                        <span className="font-bold tabular-nums">{u.km(cell[0])}</span> <span className="text-xs text-ink-muted tabular-nums">· {u.min(cell[1])}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section id="prices" aria-labelledby="pr-h" className="scroll-mt-24 bg-sand/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker={u.k.prices} title={c.prices.heading} intro={c.prices.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.prices.cars.map((car) => {
              const v = vehicle[car.id];
              return (
                <article key={car.id} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <span className="relative block aspect-[16/8] bg-offwhite">
                    <Image src={v.photo.src} alt={ar ? v.altAr : v.photo.alt} fill sizes="(min-width: 768px) 34rem, 100vw" className="object-cover" />
                  </span>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-ink">{car.name}</h3>
                    <p className="text-sm text-ink-muted">{car.detail}</p>
                    <ul className="mt-5 divide-y divide-hairline">
                      {ZIYARAT_PRICE_TIERS.map((t) => (
                        <li key={t.id} className="flex items-baseline justify-between gap-3 py-3">
                          <span className="font-semibold text-ink">
                            {c.prices.tiers[t.id]}
                            {t.id === "short" ? <span className="mt-0.5 block text-xs font-semibold text-brass">{c.prices.fits}</span> : null}
                          </span>
                          <span className="shrink-0 text-sm text-ink-muted">
                            {u.from} <span className="text-2xl font-black tabular-nums text-ink">{fmt(t[car.id])}</span> {u.sar}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a href={wa} className={`${WA_BTN} mt-auto w-full`}>
                      <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">{c.prices.note}</p>
        </div>
      </section>

      {/* Mina, Muzdalifah, Arafat */}
      <section aria-labelledby="rd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {c.road.items.map((r, i) => {
              const here = !r.href;
              const body = (
                <>
                  <span className="relative block aspect-[16/10]">
                    <Image src={P[r.photo].src} alt={P[r.photo].alt} fill sizes="(min-width: 768px) 22rem, 100vw" className="object-cover" />
                    <span className="absolute start-3 top-3 flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-black text-brass ring-2 ring-white/70" aria-hidden="true">{i + 1}</span>
                  </span>
                  <span className="block p-5">
                    <span className="flex items-center justify-between gap-2">
                      <span className={`text-lg font-bold ${here ? "text-white" : "text-ink group-hover:text-brass"}`}>{r.name}</span>
                      {here ? null : <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />}
                    </span>
                    <span className={`mt-0.5 block text-xs font-semibold ${here ? "text-brass" : "text-ink-muted"}`}>{r.km}</span>
                    <span className={`mt-2 block text-sm ${here ? "text-white/80" : "text-ink-soft"}`}>{r.text}</span>
                  </span>
                </>
              );
              return (
                <li key={r.id}>
                  {here ? (
                    <div className="h-full overflow-hidden rounded-2xl bg-midnight">{body}</div>
                  ) : (
                    <Link href={href(r.href)} className="group block h-full overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
          <Link href={href(c.road.more.href)} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
            {c.road.more.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Hajj + comfort */}
      <section aria-labelledby="hj-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="hj-h" kicker={u.k.hajj} title={c.hajj.heading} />
            {c.hajj.paragraphs.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <figure className="mt-6">
              <span className="relative block aspect-[16/9] overflow-hidden rounded-3xl">
                <Image src={P.dawn.src} alt={P.dawn.alt} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.dawn.caption}</figcaption>
            </figure>
            <p className="mt-5 rounded-2xl border-s-4 border-brass bg-white p-4 text-sm font-semibold text-ink">{c.hajj.note}</p>
          </div>
          <div className="min-w-0">
            <Head id="cf-h" kicker={u.k.comfort} title={c.comfort.heading} />
            <ul className="mt-6 space-y-3">
              {c.comfort.items.map((it) => (
                <li key={it.title} className="flex gap-3 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <span className="block font-bold text-ink">{it.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{it.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.related}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{c.related.heading}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.related.items.map((r) => (
                  <li key={r.href}>
                    <Link href={href(r.href)} className="inline-flex items-center gap-1.5 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                      {r.label} <ArrowRight className="size-3.5 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-black text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {u.childSeats}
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
