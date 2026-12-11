import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Baby, Car, Check, ExternalLink, MessageCircle, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JMD, JMD_AR, JMD_PHOTOS, JMD_PHOTOS_AR, JMD_UI, JMD_UI_AR, MAP_AIRPORT, MAP_CITY, MAP_POINTS } from "@/data/jeddah-to-madinah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/jeddah-to-madinah and its Arabic page (rebuilt 11 Dec 2026). "Map-led" layout: centred title band, then a
 * wide Madinah photo with the form card overlapping it; three starting points (Jeddah, Jeddah Airport, Makkah); vehicle
 * fares; an SVG map drawn from the OSRM route beside the road milestones and district distances; Madinah drop-offs;
 * "Madinah first" and the miqat on a dark band; car vs Haramain train; planning; related trips; booking; FAQs; quote
 * panel. Brand palette only.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

/* Route map: equirectangular projection of the real route geometry. */
const B = { w: 38.55, e: 40.15, n: 24.65, s: 21.35 };
const K = Math.cos((23 * Math.PI) / 180);
const SC = 200;
const px = (lon: number) => (lon - B.w) * K * SC;
const py = (lat: number) => (B.n - lat) * SC;
const W = Math.round(px(B.e));
const H = Math.round(py(B.s));
const line = (pts: [number, number][]) => pts.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo).toFixed(1)} ${py(la).toFixed(1)}`).join(" ");
const KM50 = (50 / (111.32 * K)) * K * SC;

function RouteMap({ m }: { m: typeof JMD.road.map }) {
  const P = MAP_POINTS;
  const pins = [
    { p: P.madinah, label: m.madinah, dx: -12, dy: 4, anchor: "end" as const, big: true },
    { p: P.thuwal, label: m.thuwal, dx: -12, dy: 4, anchor: "end" as const, big: false },
    { p: P.airport, label: m.airport, dx: 12, dy: -2, anchor: "start" as const, big: true },
    { p: P.jeddah, label: m.city, dx: 12, dy: 16, anchor: "start" as const, big: true },
  ];
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="map-t map-d" className="mx-auto h-auto w-full max-w-[22rem] rounded-3xl bg-white ring-1 ring-hairline" direction="ltr">
        <title id="map-t">{m.title}</title>
        <desc id="map-d">{m.desc}</desc>
        <text x={px(38.62)} y={py(22.6)} className="fill-ink-muted" fontSize="13" fontStyle="italic">{m.sea}</text>
        <path d={line(MAP_AIRPORT)} fill="none" stroke={BRASS} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 7" />
        <path d={line(MAP_CITY)} fill="none" stroke={MID} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x={px(39.8)} y={py(23.2)} textAnchor="end" className="fill-ink-soft" fontSize="12" fontWeight="700">{m.road}</text>
        {pins.map(({ p, label, dx, dy, anchor, big }) => (
          <g key={label}>
            <circle cx={px(p.lon)} cy={py(p.lat)} r={big ? 7 : 5} fill={big ? "#fff" : BRASS} stroke={MID} strokeWidth={big ? 3 : 2} />
            <text x={px(p.lon) + dx} y={py(p.lat) + dy} textAnchor={anchor} className={big ? "fill-ink" : "fill-ink-soft"} fontSize={big ? 13 : 11} fontWeight="700">{label}</text>
          </g>
        ))}
        <g transform={`translate(18 ${py(22.42)})`}>
          <line x1="0" y1="0" x2={KM50} y2="0" stroke={MID} strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke={MID} strokeWidth="2" />
          <line x1={KM50} y1="-5" x2={KM50} y2="5" stroke={MID} strokeWidth="2" />
          <text x={KM50 / 2} y="-9" textAnchor="middle" className="fill-ink-soft" fontSize="11">{m.km50}</text>
        </g>
        <g transform="translate(26 30)">
          <path d="M0 -14 L7 6 L0 2 L-7 6 Z" fill={MID} />
          <text x="0" y="20" textAnchor="middle" className="fill-ink-soft" fontSize="11" fontWeight="700">{m.n}</text>
        </g>
      </svg>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-2"><span className="h-0.5 w-6 bg-midnight" /> {m.lCity}</span>
        <span className="inline-flex items-center gap-2"><span className="h-0 w-6 border-t-2 border-dotted border-brass" /> {m.lAir}</span>
        <span>{m.src}</span>
      </figcaption>
    </figure>
  );
}

export function JeddahMadinahRouteView({ faqs, crumbs, locale = "en", path = "/routes/jeddah-to-madinah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JMD_AR : JMD;
  const u = ar ? JMD_UI_AR : JMD_UI;
  const P = ar ? JMD_PHOTOS_AR : JMD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Centred title band */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-28 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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
        </div>
      </section>

      {/* Photo + form, overlapping the band */}
      <section className="flow-root bg-offwhite pb-16">
        <div className="mx-auto -mt-16 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_27rem] lg:px-8">
          <figure className="relative m-0 min-h-[16rem] overflow-hidden rounded-3xl shadow-xl lg:min-h-0">
            <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-3 start-3 rounded-full bg-midnight/75 px-3 py-1 text-xs text-white">{P.hero.caption}</figcaption>
          </figure>
          <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-xl ring-1 ring-hairline sm:p-6">
            <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} />
            </div>
          </div>
        </div>
      </section>

      {/* Starting points */}
      <section aria-labelledby="st-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker={u.k.starts} title={c.starts.heading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.starts.items.map((x, i) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className={`flex flex-col overflow-hidden rounded-3xl ${i === 0 ? "text-white" : "bg-offwhite ring-1 ring-hairline"}`} style={i === 0 ? { background: MID } : undefined}>
                  <div className="relative aspect-[16/9]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-2xl font-bold text-brass">{x.km}</p>
                    <h3 className={`mt-1 font-bold ${i === 0 ? "" : "text-ink"}`}>{x.name}</h3>
                    <p className={`mt-2 flex-1 text-[15px] leading-relaxed ${i === 0 ? "text-white/80" : "text-ink-soft"}`}>{x.text}</p>
                    {x.link ? (
                      <Link href={href(x.link.href)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {x.link.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : (
                      <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass">
                        <Check className="size-4" aria-hidden="true" /> {u.thisPage}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-madinah" path={path} locale={locale} schema={ar} />

      {/* Map + road */}
      <section aria-labelledby="rd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[22rem_1fr] lg:items-start">
            <RouteMap m={c.road.map} />
            <div className="min-w-0">
              <ol className="grid gap-3 sm:grid-cols-2">
                {c.road.stops.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-brass" style={{ background: MID }}>{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-brass">{s.km} {u.km}</span>
                      <span className="block font-bold text-ink">{s.title}</span>
                      <span className="block text-sm text-ink-soft">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 rounded-2xl bg-sand p-5">
                <h3 className="font-bold text-ink">{c.districts.heading}</h3>
                <p className="mt-1 text-sm text-ink-soft">{c.districts.intro}</p>
                <dl className="mt-3 divide-y divide-ink/10">
                  {c.districts.rows.map((r) => (
                    <div key={r.name} className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-ink">{r.name}</dt>
                      <dd className="shrink-0 font-bold text-midnight">{r.km}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="mt-5 text-sm text-ink-muted">{c.road.tolls}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Arriving in Madinah */}
      <section aria-labelledby="ar-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} intro={c.arrive.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.arrive.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[3/4]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/80 to-transparent p-5 pt-20 text-white">
                    <h3 className="text-lg font-bold">{x.name}</h3>
                    <p className="mt-1 text-sm text-white/85">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href={href(c.arrive.ziyarat.href)} className="mt-6 inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
            {c.arrive.ziyarat.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Madinah first, Makkah later */}
      <section aria-labelledby="or-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={P.dhul} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div className="min-w-0">
            <Head id="or-h" kicker={u.k.order} title={c.order.heading} light />
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{c.order.text}</p>
            <Link href={href(c.order.link.href)} className="mt-6 inline-flex items-center gap-1 font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.order.link.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Car or train */}
      <section aria-labelledby="tr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker={u.k.train} title={c.train.heading} intro={c.train.intro} />
          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr_18rem]">
            <div className="rounded-3xl bg-sand p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <Car className="size-5 text-midnight" aria-hidden="true" /> {u.carTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.train.car.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-offwhite p-6 ring-1 ring-hairline">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <TrainFront className="size-5 text-midnight" aria-hidden="true" /> {u.trainTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.train.train.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-midnight" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <Pic p={P.train} ratio="aspect-[4/3] lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 18rem, 100vw" />
          </div>
          <p className="mt-5 text-sm text-ink-muted">
            {c.train.note}{" "}
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      {/* Plan */}
      <section aria-labelledby="pl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.plan} title={c.plan.heading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.plan.items.map((x) => (
              <li key={x.title} className="rounded-2xl border-t-4 border-midnight bg-white p-5">
                <h3 className="font-bold text-ink">{x.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{x.text}</p>
              </li>
            ))}
          </ul>
          <a href={wa} className={`mt-8 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={u.relatedTitle} />
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-bold leading-none text-brass">{i + 1}</span>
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

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
