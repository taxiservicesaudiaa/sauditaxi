import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, CalendarX, Clock, HeartHandshake, Languages, MessageCircle, Mountain, Sunrise, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { ZiyaratLoops, type LoopCity } from "@/components/services/ZiyaratLoops";
import { ZIYARAT_PRICE_TIERS } from "@/data/ziyarat-prices";
import { ZS, ZS_AR, ZS_CITIES, ZS_PATH, ZS_PHOTOS, ZS_PHOTOS_AR, ZS_UI, ZS_UI_AR } from "@/data/ziyarat-service-page";
import { FARE_VEHICLES } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /ziyarat-taxi-service and /ar/نقل-الزيارة (rebuilt 26 Dec 2026). "Book by time": a two-photo hero (Jabal al-Nour
 * and Quba) with the form; two time-block price cards with what fits in each city (OfferCatalog #fares); Makkah /
 * Madinah loop tabs with measured road legs; tips for the day; links to the rest of an Umrah trip; steps; FAQs;
 * quote panel. Copy and data: data/ziyarat-service-page.ts; prices: data/ziyarat-prices.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const TIP_ICONS = [Sunrise, Mountain, CalendarX, HeartHandshake, Users, Languages];

export function ZiyaratServiceHub({ crumbs, faqs, locale = "en", path = ZS_PATH }: { crumbs: Crumb[]; faqs: Faq[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ZS_AR : ZS;
  const u = ar ? ZS_UI_AR : ZS_UI;
  const P = ar ? ZS_PHOTOS_AR : ZS_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const pageUrl = absoluteUrl(path);

  const cars = [
    { id: "sedan" as const, name: u.cars.sedan, detail: u.cars.sedanDetail, v: FARE_VEHICLES.camry },
    { id: "suv" as const, name: u.cars.suv, detail: u.cars.suvDetail, v: FARE_VEHICLES.yukon },
  ];
  const tierName = (id: "short" | "day") => (id === "short" ? u.tiers.short : `${u.tiers.day} (${u.tiers.dayHours})`);

  const offers = ZIYARAT_PRICE_TIERS.flatMap((t) =>
    cars.map((car) => ({
      "@type": "Offer",
      price: String(t[car.id]),
      priceCurrency: "SAR",
      priceSpecification: { "@type": "PriceSpecification", minPrice: String(t[car.id]), priceCurrency: "SAR" },
      description: u.offer(car.name, tierName(t.id)),
      url: `${pageUrl}#prices`,
      image: absoluteUrl(car.v.photo.src),
      seller: { "@id": `${siteConfig.url}/#organization` },
    })),
  );

  const loopCities: LoopCity[] = ZS_CITIES.map((x) => ({
    id: x.id,
    city: ar ? x.cityAr : x.city,
    start: ar ? x.startAr : x.start,
    stops: x.stops.map((s) => ({ name: ar ? s.nameAr : s.name, leg: ar ? u.km(s.leg) : `+${u.km(s.leg)}`, href: href(s.href), text: ar ? s.textAr : s.text, tag: ar ? s.tagAr : s.tag })),
    back: ar ? `${u.km(x.back)}: ${c.loops.back} ${x.startAr}` : `${u.km(x.back)} ${c.loops.back} ${x.start}`,
    total: ar ? x.totalAr : x.total,
    drive: ar ? x.driveAr : x.drive,
    extras: x.extras.map((e) => ({ name: ar ? e.nameAr : e.name, km: ar ? e.kmAr : e.km, href: e.href ? href(e.href) : undefined })),
    more: { href: href(x.more.href), label: ar ? x.more.labelAr : x.more.label },
    photos: x.photos.map((k) => ({ src: P[k].src, alt: P[k].alt, caption: P[k].caption })),
  }));

  return (
    <>
      <SchemaScript
        schema={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          "@id": `${pageUrl}#fares`,
          name: u.catalog,
          url: pageUrl,
          ...(ar ? { inLanguage: "ar" } : {}),
          itemListElement: offers,
        }}
      />

      {/* Hero: Jabal al-Nour | Quba */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="absolute inset-0 -z-10 grid grid-cols-2" aria-hidden="true">
          <span className="relative">
            <Image src={P.nour.src} alt="" fill priority sizes="50vw" className="object-cover" />
          </span>
          <span className="relative">
            <Image src={P.quba.src} alt="" fill priority sizes="50vw" className="object-cover" />
          </span>
        </div>
        <div className="absolute inset-0 -z-10 bg-[#0b1726]/80" />
        <div className="absolute inset-y-0 start-1/2 -z-10 hidden w-px bg-brass/40 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#prices" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <Clock className="size-4" aria-hidden="true" /> {u.seePrices}
                </a>
              </div>
              <ul className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 sm:grid-cols-3">
                {c.heroChips.map((h, i) => (
                  <li key={h.k} className={`bg-[#0b1726]/85 px-4 py-3 ${i === 2 ? "col-span-2 sm:col-span-1" : ""}`}>
                    <span className="block text-xs text-white/65">{h.k}</span>
                    <span className="mt-0.5 block text-sm font-bold text-brass sm:text-base">{h.v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-white/50">
                {P.nour.caption} · {P.quba.caption}
              </p>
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

      {/* Prices: two time blocks */}
      <section id="prices" aria-labelledby="pr-h" className="scroll-mt-24 bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker={u.k.prices} title={c.prices.heading} intro={c.prices.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {ZIYARAT_PRICE_TIERS.map((t) => (
              <article key={t.id} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <header className="flex items-baseline justify-between gap-3 bg-midnight px-6 py-5 text-white">
                  <h3 className="flex items-center gap-2 text-xl font-bold">
                    <Clock className="size-5 text-brass" aria-hidden="true" /> {t.id === "short" ? u.tiers.short : u.tiers.day}
                  </h3>
                  {t.id === "day" ? <span className="text-sm text-white/70">{u.tiers.dayHours}</span> : null}
                </header>
                <ul className="divide-y divide-hairline">
                  {cars.map((car) => (
                    <li key={car.id} className="flex items-center gap-4 px-6 py-4">
                      <span className="relative block h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-offwhite">
                        <Image src={car.v.photo.src} alt={ar ? car.v.altAr : car.v.photo.alt} fill sizes="5rem" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold text-ink">{car.name}</span>
                        <span className="block text-xs text-ink-muted">{car.detail}</span>
                      </span>
                      <span className="whitespace-nowrap text-end">
                        <span className="block text-xs text-ink-muted">{u.from}</span>
                        <span className="block text-2xl font-black tabular-nums text-ink">{u.sar(t[car.id])}</span>
                        <span className="block text-[11px] text-ink-muted">{c.prices.perCar}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto bg-offwhite px-6 py-5">
                  <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-wider"}`}>{c.prices.fits}</p>
                  <dl className="mt-3 space-y-3 text-sm">
                    {ZS_CITIES.map((city) => (
                      <div key={city.id} className="grid grid-cols-[6.5rem_1fr] gap-3">
                        <dt className="font-bold text-ink">{ar ? city.cityAr : city.city}</dt>
                        <dd className="leading-relaxed text-ink-soft">{c.prices.tiers[t.id][city.id]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {c.prices.notes.map((n) => (
              <li key={n} className="rounded-2xl bg-white/70 p-4 text-sm leading-relaxed text-ink">{n}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Loops */}
      <section aria-labelledby="lp-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lp-h" kicker={u.k.loops} title={c.loops.heading} intro={c.loops.intro} />
          <ZiyaratLoops cities={loopCities} ui={{ tabs: c.loops.tabs, from: c.loops.from, total: c.loops.total, extras: c.loops.extras, details: c.loops.details }} />
        </div>
      </section>

      {/* Tips */}
      <section aria-labelledby="tp-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[20rem_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="tp-h" kicker={u.k.tips} title={c.tips.heading} light />
            <figure className="mt-8 hidden lg:block">
              <span className="relative block aspect-[3/4] overflow-hidden rounded-3xl">
                <Image src={P.gate.src} alt={P.gate.alt} fill sizes="20rem" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-white/50">{P.gate.caption}</figcaption>
            </figure>
          </div>
          <ul className="grid min-w-0 gap-4 sm:grid-cols-2">
            {c.tips.items.map((t, i) => {
              const Icon = TIP_ICONS[i];
              return (
                <li key={t.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-bold">{t.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/75">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Combine */}
      <section aria-labelledby="cb-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cb-h" kicker={u.k.combine} title={c.combine.heading} intro={c.combine.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.combine.items.map((it) => (
              <li key={it.href}>
                <Link href={href(it.href)} className="group flex h-full flex-col rounded-2xl bg-offwhite p-5 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                    {it.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-sm text-ink-soft">{it.text}</span>
                </Link>
              </li>
            ))}
          </ul>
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
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message, flight: "airport" }} />
        </div>
      </section>
    </>
  );
}
