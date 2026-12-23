import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, Clock, Languages, MessageCircle, Plane, Route } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { AirportPicker, type PickerAirport } from "@/components/services/AirportPicker";
import { AT, AT_AIRPORTS, AT_AR, AT_HEADLINE, AT_MAP, AT_OTHER_AIRPORTS, AT_PATH, AT_PHOTOS, AT_PHOTOS_AR, AT_UI, AT_UI_AR, type AtPoint } from "@/data/airport-transfers-hub";
import { FARE_VEHICLES, ROUTE_FARES, type RouteFare } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /airport-transfers and its Arabic page (rebuilt 22 Dec 2026). "Pick your airport": photo hero with four headline
 * fares and the form; summary + service facts; an airport picker (every priced destination from each airport,
 * OfferCatalog #fares); the Umrah arrival legs on a map of the Hejaz; how airport prices work; what to send; booking
 * steps; every airport we cover; related; FAQs; quote panel. Copy and data: data/airport-transfers-hub.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const SERVICE_ICONS = [Clock, Languages, Route, Check];

const low = (key?: string): RouteFare | undefined => {
  const set = key ? ROUTE_FARES[key] : undefined;
  return set?.fares.length ? set.fares.reduce((a, b) => (b.from < a.from ? b : a)) : undefined;
};

/* Hejaz map: equirectangular, x compressed by cos(23°). */
const px = (p: { lat: number; lon: number }) => ({ x: 40 + (p.lon - 38.9) * 138, y: 40 + (24.8 - p.lat) * 150 });
const PTS = Object.fromEntries(Object.entries(AT_MAP.points).map(([k, v]) => [k, px(v)])) as Record<AtPoint, { x: number; y: number }>;
const LABEL: Record<AtPoint, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  med: { dx: 12, dy: -6, anchor: "start" },
  madinah: { dx: -12, dy: 14, anchor: "end" },
  jed: { dx: -4, dy: -14, anchor: "middle" },
  makkah: { dx: 0, dy: 26, anchor: "middle" },
  tif: { dx: 0, dy: -16, anchor: "middle" },
};

export function AirportHubView({ crumbs, faqs, locale = "en", path = AT_PATH }: { crumbs: Crumb[]; faqs: Faq[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? AT_AR : AT;
  const u = ar ? AT_UI_AR : AT_UI;
  const P = ar ? AT_PHOTOS_AR : AT_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const pageUrl = absoluteUrl(path);
  const carName = (x: RouteFare) => (ar ? FARE_VEHICLES[x.vehicle].kindAr : FARE_VEHICLES[x.vehicle].kind);

  const pickerAirports: PickerAirport[] = AT_AIRPORTS.map((a) => ({
    code: a.code,
    city: ar ? a.cityAr : a.city,
    name: ar ? a.nameAr : a.name,
    dist: a.dist ? (ar ? a.dist.ar : a.dist.en) : undefined,
    page: href(`/airport-transfer/${a.slug}`),
    umrah: a.umrah,
    rows: a.rows.map((r) => {
      const f = low(r.key);
      return { to: ar ? r.toAr : r.to, href: href(r.href), price: f ? u.sar(f.from) : undefined, car: f ? carName(f) : undefined, same: r.same };
    }),
  }));

  const offers = AT_AIRPORTS.flatMap((a) =>
    a.rows.flatMap((r) => {
      const f = low(r.key);
      if (!f) return [];
      const v = FARE_VEHICLES[f.vehicle];
      return [
        {
          "@type": "Offer",
          price: String(f.from),
          priceCurrency: f.currency,
          priceSpecification: { "@type": "PriceSpecification", minPrice: String(f.from), priceCurrency: f.currency },
          description: ar
            ? `سعر يبدأ من: ${v.nameAr}، من ${a.nameAr} إلى ${r.toAr}، اتجاه واحد، للسيارة كاملة`
            : `Starting price: ${v.name}, ${a.name} (${a.code}) to ${r.to}, one way, for the whole vehicle`,
          url: absoluteUrl(href(r.href)),
          image: absoluteUrl(v.photo.src),
          seller: { "@id": `${siteConfig.url}/#organization` },
        },
      ];
    }),
  );

  const legs = AT_MAP.legs.map((l, i) => {
    const a = PTS[l.from];
    const b = PTS[l.to];
    const f = low(l.key);
    return { ...l, n: i + 1, a, b, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, price: f ? u.sar(f.from) : "" };
  });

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

      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/45 rtl:bg-gradient-to-l" />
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
                <a href="#airports" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {u.pick}
                </a>
              </div>
              <p className={`mt-10 text-xs font-bold uppercase text-white/60 ${track}`}>{c.headline}</p>
              <ul className="mt-3 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 sm:grid-cols-4">
                {AT_HEADLINE.map((h) => {
                  const f = low(h.key);
                  return (
                    <li key={h.key} className="bg-[#0b1726]/80 px-4 py-3">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-brass" dir="ltr">
                        {h.code} <ArrowRight className="size-3" aria-hidden="true" />
                      </span>
                      <span className="block text-sm font-semibold">{ar ? h.toAr : h.to}</span>
                      <span className="block text-sm text-white/75">{f ? `${ar ? "من" : "from"} ${u.sar(f.from)}` : ""}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-xs text-white/50">{P.hero.caption}</p>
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

      {/* Summary + service */}
      <section className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
          <p className="text-lg leading-relaxed text-ink">{c.summary}</p>
          <ul className="grid grid-cols-2 gap-3">
            {c.service.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <li key={s.k} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <Icon className="size-5 text-brass" aria-hidden="true" />
                  <span className="mt-2 block font-bold text-ink">{s.k}</span>
                  <span className="block text-sm text-ink-soft">{s.v}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Picker */}
      <section id="airports" aria-labelledby="pk-h" className="scroll-mt-24 bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.picker} title={c.picker.heading} intro={c.picker.intro} />
          <AirportPicker airports={pickerAirports} ui={{ page: c.picker.page, onRequest: c.picker.onRequest, sameCar: c.picker.sameCar, umrah: c.picker.umrah, reverse: c.picker.reverse, cols: c.picker.cols, tabs: u.pick }} />
        </div>
      </section>

      {/* Umrah map */}
      <section aria-labelledby="um-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="um-h" kicker={u.k.map} title={c.map.heading} intro={c.map.intro} light />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[22rem_1fr] lg:items-start">
            <figure className="min-w-0">
              <svg viewBox="0 0 340 600" className="mx-auto w-full max-w-[22rem]" role="img" aria-label={c.map.alt} direction="ltr">
                <rect width="340" height="600" rx="28" fill="#132238" />
                {[0, 1, 2, 3].map((i) => (
                  <line key={`h${i}`} x1="0" x2="340" y1={40 + (24.8 - (24 - i)) * 150} y2={40 + (24.8 - (24 - i)) * 150} stroke="#fff" strokeOpacity="0.05" />
                ))}
                {[39, 40].map((lon) => (
                  <line key={`v${lon}`} y1="0" y2="600" x1={40 + (lon - 38.9) * 138} x2={40 + (lon - 38.9) * 138} stroke="#fff" strokeOpacity="0.05" />
                ))}
                <text x="26" y="330" transform="rotate(-90 26 330)" textAnchor="middle" fill="#c8a96b" fillOpacity="0.45" fontSize="13" fontWeight="700" letterSpacing={ar ? 0 : 3}>
                  {c.map.sea}
                </text>
                {legs.map((l) => (
                  <line key={l.id} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} stroke="#c8a96b" strokeWidth="2.5" strokeDasharray={l.id === "jd" || l.id === "mm" ? "6 6" : undefined} strokeOpacity="0.85" />
                ))}
                {(Object.keys(PTS) as AtPoint[]).map((k) => {
                  const p = PTS[k];
                  const airport = k === "jed" || k === "med" || k === "tif";
                  const L = LABEL[k];
                  return (
                    <g key={k}>
                      {airport ? <rect x={p.x - 7} y={p.y - 7} width="14" height="14" rx="3" fill="#fff" /> : <circle cx={p.x} cy={p.y} r="8" fill="#c8a96b" stroke="#fff" strokeWidth="2" />}
                      <text x={p.x + L.dx} y={p.y + L.dy} textAnchor={L.anchor} fill="#fff" fontSize="13" fontWeight="700">
                        {c.map.names[k]}
                      </text>
                    </g>
                  );
                })}
                {legs.map((l) => (
                  <g key={`n${l.id}`}>
                    <circle cx={l.mx} cy={l.my} r="12" fill={MID} stroke="#c8a96b" strokeWidth="2" />
                    <text x={l.mx} y={l.my + 4.5} textAnchor="middle" fill="#c8a96b" fontSize="12" fontWeight="800">
                      {l.n}
                    </text>
                  </g>
                ))}
              </svg>
            </figure>
            <div className="min-w-0">
              <ol className="divide-y divide-white/10 overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                {legs.map((l) => (
                  <li key={l.id}>
                    <Link href={href(l.href)} className="group flex items-center gap-4 px-5 py-4 transition hover:bg-white/5">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-brass text-sm font-black text-brass" aria-hidden="true">{l.n}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-bold group-hover:text-brass">
                          {c.map.legs[l.id]} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                        </span>
                        <span className="block text-sm text-white/60">{ar ? l.km.replace("km", "كم").replace("≈", "نحو ") : l.km}</span>
                      </span>
                      <span className="whitespace-nowrap text-end">
                        <span className="block text-xs text-white/55">{ar ? "من" : "from"}</span>
                        <span className="block text-lg font-black tabular-nums text-brass">{l.price}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-2xl bg-brass/10 p-4 text-sm leading-relaxed text-white/85 ring-1 ring-brass/30">{c.picker.umrah}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{c.map.note}</p>
              <figure className="mt-6">
                <span className="relative block aspect-[16/9] overflow-hidden rounded-3xl">
                  <Image src={P.haram.src} alt={P.haram.alt} fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
                </span>
                <figcaption className="mt-2 text-xs text-white/50">{P.haram.caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing rules */}
      <section aria-labelledby="pr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker={u.k.rules} title={c.rules.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.rules.items.map((r, i) => (
              <li key={r.title} className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <span className="absolute -end-2 -top-5 text-8xl font-black text-sand" aria-hidden="true">{i + 1}</span>
                <span className="relative block pe-10 text-lg font-bold text-ink">{r.title}</span>
                <span className="relative mt-2 block text-sm leading-relaxed text-ink-soft">{r.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What to send */}
      <section aria-labelledby="sd-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-8">
          <figure className="min-w-0 lg:order-last">
            <span className="relative block aspect-[5/3] overflow-hidden rounded-3xl">
              <Image src={P.med.src} alt={P.med.alt} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
            </span>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.med.caption}</figcaption>
          </figure>
          <div className="min-w-0">
            <Head id="sd-h" kicker={u.k.send} title={c.send.heading} intro={c.send.intro} />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.send.items.map((it) => (
                <li key={it} className="flex items-start gap-2 text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
            <a href={wa} className="mt-6 flex items-start gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
              <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.send.note}
            </a>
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

      {/* Directory */}
      <section aria-labelledby="dir-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dir-h" kicker={u.k.directory} title={c.directory.heading} intro={c.directory.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[...AT_AIRPORTS.map((a) => ({ ...a, priced: true })), ...AT_OTHER_AIRPORTS.map((a) => ({ ...a, priced: false }))].map((a) => (
              <li key={a.code} className="min-w-0">
                <Link href={href(`/airport-transfer/${a.slug}`)} className="group flex h-full flex-col rounded-2xl bg-offwhite p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-2xl font-black tracking-wider text-ink group-hover:text-brass">{a.code}</span>
                    <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                  <span className="mt-1 font-bold text-ink">{ar ? a.cityAr : a.city}</span>
                  <span className="mt-0.5 text-xs leading-snug text-ink-muted">{ar ? a.nameAr : a.name}</span>
                  <span className={`mt-3 inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${a.priced ? "bg-midnight text-brass" : "bg-sand text-ink"}`}>
                    {a.priced ? c.directory.priced : c.directory.request}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.related.items.map((r) => (
              <li key={r.href}>
                <Link href={href(r.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-sand/50">
                  {r.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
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
