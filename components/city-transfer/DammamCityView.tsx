import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MapPin, MessageCircle, Phone, Plane } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { DammamToday } from "@/components/city-transfer/DammamToday";
import { DMC, DMC_AR, DMC_BOARD, DMC_METRO, DMC_PATH, DMC_PHOTOS, DMC_PHOTOS_AR, DMC_POINT, DMC_TODAY, DMC_UI, DMC_UI_AR } from "@/data/dammam-city-page";
import { FARE_VEHICLES, ROUTE_FARES, placeAr, seatsText, seatsTextAr } from "@/data/route-vehicle-fares";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /taxi-service/dammam and its Arabic page (rebuilt 22 Dec 2026). "The Eastern Province hub": hero over Marjan Island
 * with the form; summary; a departures board of starting fares from Dammam (OfferCatalog #fares); Dammam today (prayer
 * times + live weather); the metro drawn as distance rings around the city centre; King Fahd International Airport;
 * who rides with us; emergency numbers; pickups; related; booking; FAQs; quote panel. Copy: data/dammam-city-page.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

/* Metro map geometry: true bearing from the centre, radius on a square-root scale of road km so the close places fit. */
const SZ = 560;
const C = SZ / 2;
const R = (km: number) => Math.sqrt(km) * 34;
const RINGS = [5, 10, 20, 40];
const METRO = [...DMC_METRO]
  .sort((a, b) => a.km - b.km || a.min - b.min)
  .map((m, i) => {
    const dx = (m.lon - DMC_POINT.lon) * Math.cos((DMC_POINT.lat * Math.PI) / 180);
    const dy = m.lat - DMC_POINT.lat;
    const a = Math.atan2(dx, dy);
    return { ...m, n: i + 1, x: C + R(m.km) * Math.sin(a), y: C - R(m.km) * Math.cos(a) };
  });

export function DammamCityView({ faqs, crumbs, locale = "en", path = DMC_PATH }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DMC_AR : DMC;
  const u = ar ? DMC_UI_AR : DMC_UI;
  const P = ar ? DMC_PHOTOS_AR : DMC_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const pageUrl = absoluteUrl(path);

  const board = DMC_BOARD.flatMap((b) => {
    const set = ROUTE_FARES[b.slug];
    if (!set) return [];
    const fares = [...set.fares].sort((x, y) => x.from - y.from);
    const same = b.slug.includes("bahrain") || fares.some((x) => x.option);
    return [{ ...b, set, low: fares[0], rest: fares.slice(1), same }];
  });
  const km = (s: string) => (ar ? s.replace("km", "كم").replace("≈", "نحو ") : s);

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
          itemListElement: board.flatMap((b) =>
            b.set.fares.map((x) => {
              const v = FARE_VEHICLES[x.vehicle];
              const to = ar ? placeAr(b.set.to) : b.set.to;
              return {
                "@type": "Offer",
                price: String(x.from),
                priceCurrency: x.currency,
                priceSpecification: { "@type": "PriceSpecification", minPrice: String(x.from), priceCurrency: x.currency },
                description: ar
                  ? `سعر يبدأ من: ${v.nameAr}، من الدمام إلى ${to}${x.option ? `، ${x.option.ar}` : ""}، اتجاه واحد، للسيارة كاملة (${seatsTextAr(x)})`
                  : `Starting price: ${v.name}, Dammam to ${to}${x.option ? `, ${x.option.en.toLowerCase()}` : ""}, one way, for the whole vehicle (${seatsText(x).toLowerCase()})`,
                url: absoluteUrl(href(b.href)),
                image: absoluteUrl(v.photo.src),
                seller: { "@id": `${siteConfig.url}/#organization` },
              };
            }),
          ),
        }}
      />

      {/* Hero: Marjan Island + form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marjan.src} alt={P.marjan.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/85 to-[#0b1726]/35 rtl:bg-gradient-to-l" />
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
                <a href="#fares" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  {u.seeFares} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>
              <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 sm:grid-cols-4">
                {c.facts.map((f) => (
                  <div key={f.k} className="bg-[#0b1726]/80 px-4 py-3">
                    <dt className="text-[11px] font-bold uppercase text-brass rtl:normal-case">{f.k}</dt>
                    <dd className="mt-0.5 text-sm font-bold">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-white/50">{P.marjan.caption}</p>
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

      {/* Summary + street */}
      <section className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <p className="text-lg leading-relaxed text-ink">{c.summary}</p>
          <figure className="min-w-0">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={P.street.src} alt={P.street.alt} fill sizes="(min-width: 1024px) 26rem, 100vw" className="object-cover" />
            </span>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.street.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Departures board */}
      <section id="fares" aria-labelledby="fares-h" className="scroll-mt-24 py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fares-h" kicker={u.k.board} title={c.board.heading} intro={c.board.intro} light />
          <div className="mt-10 overflow-hidden rounded-3xl ring-1 ring-white/15">
            <div className="hidden grid-cols-[1.4fr_1fr_1fr_1.6fr] gap-4 bg-brass px-6 py-3 text-xs font-bold uppercase text-midnight md:grid rtl:normal-case">
              <span>{c.board.cols.to}</span>
              <span>{c.board.cols.dist}</span>
              <span>{c.board.cols.fare}</span>
              <span>{c.board.cols.more}</span>
            </div>
            <ul className="divide-y divide-white/10">
              {board.map((b) => {
                const v = FARE_VEHICLES[b.low.vehicle];
                return (
                  <li key={b.slug}>
                    <Link href={href(b.href)} className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition hover:bg-white/5 md:grid-cols-[1.4fr_1fr_1fr_1.6fr] md:px-6">
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-lg font-bold group-hover:text-brass">
                          {ar ? placeAr(b.set.to) : b.set.to}
                          <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                        </span>
                        {b.same ? <span className="mt-1 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-brass">{c.board.sameCar}</span> : null}
                      </span>
                      <span className="text-sm tabular-nums text-white/70 max-md:col-start-1 max-md:row-start-2">{km(b.km)}</span>
                      <span className="text-end md:text-start max-md:col-start-2 max-md:row-span-2 max-md:row-start-1">
                        <span className="block text-xl font-black tabular-nums text-brass">{u.sar(b.low.from)}</span>
                        <span className="block text-xs text-white/60">{ar ? v.kindAr : v.kind}</span>
                      </span>
                      <span className="flex flex-wrap gap-1.5 max-md:col-span-2">
                        {b.rest.map((x) => (
                          <span key={x.vehicle + x.from} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/75 ring-1 ring-white/10">
                            {ar ? FARE_VEHICLES[x.vehicle].kindAr : FARE_VEHICLES[x.vehicle].kind} · {u.sar(x.from)}
                          </span>
                        ))}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <a href={wa} className="mt-6 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-white/90 ring-1 ring-white/15 transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#25D366]" aria-hidden="true" /> {c.board.city}
          </a>
        </div>
      </section>

      {/* Dammam today */}
      <section aria-labelledby="td-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="td-h" kicker={u.k.today} title={c.today.heading} intro={c.today.intro} />
          <DammamToday t={DMC_TODAY[locale]} lat={DMC_POINT.lat} lon={DMC_POINT.lon} ar={ar} />
        </div>
      </section>

      {/* Metro rings */}
      <section aria-labelledby="mt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="mt-h" kicker={u.k.metro} title={c.metro.heading} intro={c.metro.intro} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <figure className="min-w-0">
              <svg viewBox={`0 0 ${SZ} ${SZ}`} className="mx-auto w-full max-w-[34rem]" role="img" aria-label={c.metro.heading} direction="ltr">
                <rect width={SZ} height={SZ} rx="32" fill={MID} />
                {RINGS.map((k) => (
                  <g key={k}>
                    <circle cx={C} cy={C} r={R(k)} fill="none" stroke="#c8a96b" strokeOpacity="0.35" strokeDasharray="4 6" />
                    <text x={C - R(k) * 0.707 - 6} y={C + R(k) * 0.707 + 16} textAnchor="end" fill="#c8a96b" fillOpacity="0.8" fontSize="13" fontWeight="700">
                      {k} {u.kmUnit}
                    </text>
                  </g>
                ))}
                <g transform={`translate(${SZ - 44} 50)`} aria-hidden="true">
                  <path d="M0 -22 L8 4 L0 -2 L-8 4 Z" fill="#c8a96b" />
                  <text y="22" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{c.metro.north}</text>
                </g>
                {METRO.map((m) => (
                  <line key={`l${m.id}`} x1={C} y1={C} x2={m.x} y2={m.y} stroke="#fff" strokeOpacity="0.12" />
                ))}
                <circle cx={C} cy={C} r="9" fill="#c8a96b" />
                <circle cx={C} cy={C} r="16" fill="none" stroke="#c8a96b" strokeOpacity="0.6" />
                {METRO.map((m) => (
                  <g key={m.id}>
                    <circle cx={m.x} cy={m.y} r="12" fill={m.id === "airport" ? "#c8a96b" : "#fff"} />
                    <text x={m.x} y={m.y + 4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={MID}>
                      {m.n}
                    </text>
                  </g>
                ))}
              </svg>
              <figcaption className="mx-auto mt-3 max-w-[34rem] text-xs text-ink-muted">{c.metro.scale}</figcaption>
            </figure>
            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <li className="flex items-center gap-3 rounded-2xl bg-midnight px-4 py-3 text-white sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <MapPin className="size-5 shrink-0 text-brass" aria-hidden="true" />
                <span className="font-bold">{c.metro.centre}</span>
              </li>
              {METRO.map((m) => (
                <li key={m.id} className="flex items-center gap-3 rounded-2xl bg-offwhite px-4 py-3 ring-1 ring-hairline">
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${m.id === "airport" ? "bg-brass text-midnight" : "bg-midnight text-white"}`} aria-hidden="true">
                    {m.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-snug text-ink">{c.metro.names[m.id]}</span>
                    <span className="block text-xs tabular-nums text-ink-muted">
                      {m.km} {u.kmUnit} · {u.minUnit(m.min)}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Airport */}
      <section aria-labelledby="ap-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
          <figure className="min-w-0">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={P.airport.src} alt={P.airport.alt} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
            </span>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.airport.caption}</figcaption>
          </figure>
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {u.k.airport}
            </p>
            <h2 id="ap-h" className="mt-2 text-3xl font-bold tracking-tight text-ink">{c.airport.heading}</h2>
            {c.airport.text.map((t) => (
              <p key={t} className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t}</p>
            ))}
            <dl className="mt-6 grid grid-cols-3 gap-2">
              {c.airport.facts.map((f) => (
                <div key={f.k} className="rounded-2xl bg-white p-3 ring-1 ring-hairline">
                  <dt className="text-[11px] leading-snug text-ink-muted">{f.k}</dt>
                  <dd className="mt-1 font-bold text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.airport.links.map((l) => (
                <li key={l.href}>
                  <Link href={href(l.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                    {l.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Who rides */}
      <section aria-labelledby="who-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="who-h" kicker={u.k.who} title={c.who.heading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.who.items.map((w) => {
              const p = P[w.photo];
              return (
                <li key={w.title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline sm:flex-row">
                  <span className="relative block aspect-[16/9] shrink-0 sm:aspect-auto sm:w-44">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 11rem, 100vw" className="object-cover" />
                  </span>
                  <span className="flex min-w-0 flex-col p-5">
                    <span className="flex items-center gap-2 font-bold text-ink">
                      {w.title}
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-ink-soft">{w.text}</span>
                    <Link href={href(w.href)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-brass underline-offset-4 hover:text-brass">
                      {w.link} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Emergency */}
      <section aria-labelledby="sos-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="sos-h" kicker={u.k.sos} title={c.sos.heading} intro={c.sos.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {c.sos.items.map((s) => (
              <li key={s.num} className={"main" in s && s.main ? "col-span-2 sm:col-span-3 lg:col-span-2" : ""}>
                <a
                  href={`tel:${s.num}`}
                  aria-label={u.callAria(s.num, s.name)}
                  className={`flex h-full flex-col rounded-2xl p-4 transition ${"main" in s && s.main ? "bg-midnight text-white hover:ring-2 hover:ring-brass" : "bg-white text-ink ring-1 ring-hairline hover:ring-brass"}`}
                >
                  <span className="flex items-center gap-2">
                    <Phone className="size-4 text-brass" aria-hidden="true" />
                    <span className={`font-black tabular-nums ${"main" in s && s.main ? "text-4xl text-brass" : "text-2xl"}`} dir="ltr">{s.num}</span>
                  </span>
                  <span className="mt-2 text-sm font-bold">{s.name}</span>
                  {s.note ? <span className={`text-xs ${"main" in s && s.main ? "text-white/65" : "text-ink-muted"}`}>{s.note}</span> : null}
                </a>
              </li>
            ))}
          </ul>
          <a href={wa} className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.sos.booking}
          </a>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <p className="mt-6 rounded-2xl bg-white/70 p-4 text-sm leading-relaxed text-ink">{c.pickups.note}</p>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {c.pickups.items.map((p) => (
              <li key={p} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-hairline">
                <MapPin className="size-3.5 text-brass" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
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

      {/* Booking */}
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

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-offwhite" />

      <section className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
