import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Car, Check, ChevronRight, ExternalLink, Luggage, MessageCircle, Plane, Send, TrainFront, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { JMD as c, MAP_AIRPORT, MAP_CITY, MAP_POINTS } from "@/data/jeddah-to-madinah-route";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { MP } from "@/data/makkah-photos";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/jeddah-to-madinah (report 92). "Postcard and map" layout in the brand palette: full-bleed
 * photo hero with an overlapping headline card, a city-vs-airport starting-point comparison, chevron
 * journey stages, audience cards, a good-to-know grid, an SVG route map drawn from OSRM geometry with
 * the route overview, Madinah arrival cards, a vehicle spec list, a private-car vs Haramain-train
 * comparison, the Makkah continuation, booking steps, related links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Jeddah to Madinah.";
const PH = { plaza: MED_PHOTOS.plaza, aerial: MED_PHOTOS.aerial, quba: MED_PHOTOS.quba, uhud: MED_PHOTOS.uhud, airport: JED_PHOTOS.aerial } as const;

/* ── Route map: equirectangular projection of the real route geometry ───────────── */
const B = { w: 38.55, e: 40.15, n: 24.65, s: 21.35 };
const K = Math.cos((23 * Math.PI) / 180);
const SC = 200;
const px = (lon: number) => (lon - B.w) * K * SC;
const py = (lat: number) => (B.n - lat) * SC;
const W = Math.round(px(B.e));
const H = Math.round(py(B.s));
const path = (pts: [number, number][]) => pts.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo).toFixed(1)} ${py(la).toFixed(1)}`).join(" ");
const KM50 = (50 / (111.32 * K)) * K * SC;

function RouteMap() {
  const P = MAP_POINTS;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="map-t map-d" className="mx-auto h-auto w-full max-w-[22rem] rounded-3xl bg-offwhite ring-1 ring-hairline">
        <title id="map-t">Route map: Jeddah to Madinah</title>
        <desc id="map-d">The road route from central Jeddah and from King Abdulaziz International Airport north to the Prophet&apos;s Mosque in Madinah, about 400 km.</desc>
        <text x={px(38.62)} y={py(22.55)} className="fill-ink-muted" fontSize="13" fontStyle="italic">Red Sea</text>
        <path d={path(MAP_AIRPORT)} fill="none" stroke="#c8a96b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 7" />
        <path d={path(MAP_CITY)} fill="none" stroke={MID} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x={px(39.78)} y={py(23.2)} textAnchor="end" className="fill-ink-soft" fontSize="12" fontWeight="700">Highway 15</text>
        {[
          { p: P.madinah, label: "Madinah", sub: "Prophet's Mosque", dx: -12, dy: 4, anchor: "end" as const },
          { p: P.airport, label: "JED Airport", sub: "Terminal 1", dx: 12, dy: -4, anchor: "start" as const },
          { p: P.jeddah, label: "Central Jeddah", sub: "", dx: 12, dy: 14, anchor: "start" as const },
        ].map(({ p, label, sub, dx, dy, anchor }) => (
          <g key={p.name}>
            <circle cx={px(p.lon)} cy={py(p.lat)} r="7" fill="#fff" stroke={MID} strokeWidth="3" />
            <text x={px(p.lon) + dx} y={py(p.lat) + dy} textAnchor={anchor} className="fill-ink" fontSize="13" fontWeight="700">{label}</text>
            {sub ? <text x={px(p.lon) + dx} y={py(p.lat) + dy + 14} textAnchor={anchor} className="fill-ink-muted" fontSize="11">{sub}</text> : null}
          </g>
        ))}
        <g transform={`translate(18 ${py(22.42)})`}>
          <line x1="0" y1="0" x2={KM50} y2="0" stroke={MID} strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke={MID} strokeWidth="2" />
          <line x1={KM50} y1="-5" x2={KM50} y2="5" stroke={MID} strokeWidth="2" />
          <text x={KM50 / 2} y="-9" textAnchor="middle" className="fill-ink-soft" fontSize="11">50 km</text>
        </g>
        <g transform="translate(26 30)">
          <path d="M0 -14 L7 6 L0 2 L-7 6 Z" fill={MID} />
          <text x="0" y="20" textAnchor="middle" className="fill-ink-soft" fontSize="11" fontWeight="700">N</text>
        </g>
      </svg>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-2"><span className="h-0.5 w-6 bg-midnight" /> From central Jeddah</span>
        <span className="inline-flex items-center gap-2"><span className="h-0 w-6 border-t-2 border-dotted border-brass" /> From the airport</span>
        <span>Drawn from routing data (OSRM)</span>
      </figcaption>
    </figure>
  );
}

export function JeddahMadinahRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: full-bleed photo with overlapping headline card */}
      <section className="relative isolate bg-midnight pt-28 sm:pt-32 lg:pt-40">
        <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] sm:h-[38rem]">
          <Image src={MP.nabawiGate.src} alt={MP.nabawiGate.alt} fill priority sizes="100vw" className="object-cover opacity-70" />
          <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(11,23,38,0.7), rgba(11,23,38,0.15) 45%, rgba(11,23,38,0) 70%)" }} />
        </div>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-36 rounded-t-3xl bg-white p-6 shadow-xl sm:mt-48 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">{c.kicker}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: MID }}>
                <Send className="size-4" aria-hidden="true" /> Get a Jeddah to Madinah Quote
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-y-5 border-t border-hairline pt-6 lg:grid-cols-4">
              {c.facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-ink-muted">{f.k}</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs text-ink-muted">{MP.nabawiGate.caption}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-madinah" path="/routes/jeddah-to-madinah" schema={false} />

      {/* City vs airport */}
      <section aria-label="Starting points" className="bg-white pb-14">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {c.starts.map((s, i) => (
            <div key={s.title} className="flex gap-4 rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl text-brass" style={{ background: MID }}>
                {i === 0 ? <Building2 className="size-5" aria-hidden="true" /> : <Plane className="size-5" aria-hidden="true" />}
              </span>
              <div>
                <p className="font-bold text-ink">{s.title}</p>
                <p className="mt-0.5 text-sm font-semibold text-midnight">{s.km} · {s.time} driving</p>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stages */}
      <section aria-labelledby="st-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker="Three stages" title={c.stages.heading} />
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {c.stages.items.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-white p-6 ring-1 ring-hairline">
                <span className="text-xs font-bold uppercase tracking-wider text-brass">Stage {i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
                {i < c.stages.items.length - 1 ? (
                  <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-midnight text-white md:flex"><ChevronRight className="size-4" /></span>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-xl font-bold text-ink">{c.benefits.heading}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {c.benefits.items.map((b) => <li key={b} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {b}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Audience */}
      <section aria-labelledby="au-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="au-h" kicker="Travellers" title={c.audience.heading} />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {c.audience.items.map((a) => {
              const ph = PH[a.photo];
              return (
                <li key={a.title} className="grid grid-cols-[7rem_1fr] overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline sm:grid-cols-[10rem_1fr]">
                  <div className="relative min-h-[8rem]"><Image src={ph.src} alt={ph.alt} fill sizes="10rem" className="object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{a.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{a.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Good to know */}
      <section aria-labelledby="gk-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gk-h" kicker="Before you book" title={c.goodToKnow.heading} light />
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {c.goodToKnow.items.map((g) => (
              <li key={g.title} className="p-5" style={{ background: MID }}>
                <h3 className="font-bold text-brass-soft">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Map + overview */}
      <section aria-labelledby="ov-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[22rem_1fr] lg:px-8">
          <RouteMap />
          <div>
            <Head id="ov-h" kicker="The road north" title={c.overview.heading} />
            {c.overview.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-ink-soft">{p}</p>)}
            <p className="mt-6 rounded-2xl bg-sand p-4 text-sm text-ink">{c.overview.tolls}</p>
            <div className="mt-8"><Pic p={MP.medinaRoad} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" caption /></div>
          </div>
        </div>
      </section>

      {/* Arriving in Madinah */}
      <section aria-labelledby="md-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="md-h" kicker="Madinah" title={c.madinah.heading} intro={c.madinah.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.madinah.items.map((d) => {
              const ph = PH[d.photo];
              return (
                <li key={d.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[3/2]"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{d.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 divide-y divide-hairline rounded-2xl ring-1 ring-hairline">
            {vehicles.map((v) => (
              <li key={v.id} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 p-4 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-x-8">
                <Car className="size-6 text-brass" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{v.name}</span>
                  <span className="block text-xs text-ink-muted">{v.examples}</span>
                </span>
                <span className="col-start-2 flex items-center gap-1.5 text-sm text-ink sm:col-start-auto"><Users className="size-4 text-ink-muted" aria-hidden="true" /> {v.passengers}</span>
                <span className="col-start-2 flex items-center gap-1.5 text-sm text-ink sm:col-start-auto"><Luggage className="size-4 text-ink-muted" aria-hidden="true" /> {v.luggage}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Train vs car */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Comparing options" title={c.train.heading} intro={c.train.intro} />
          <div className="relative mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink"><TrainFront className="size-5 text-brass" aria-hidden="true" /> Haramain train</h3>
              <ul className="mt-4 space-y-2.5">{c.train.train.map((t) => <li key={t} className="flex gap-3 text-ink-soft"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" /> {t}</li>)}</ul>
            </div>
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="flex items-center gap-2 text-lg font-bold"><Car className="size-5 text-brass" aria-hidden="true" /> Private car</h3>
              <ul className="mt-4 space-y-2.5">{c.train.car.map((t) => <li key={t} className="flex gap-3 text-white/85"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {t}</li>)}</ul>
            </div>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brass text-xs font-bold text-midnight ring-4 ring-sand md:flex">or</span>
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-ink">
            {c.train.note}
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">{c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" /></a>
          </p>
          <div className="mt-6 max-w-md"><Pic p={JED_PHOTOS.station} ratio="aspect-[16/9]" sizes="28rem" caption /></div>
        </div>
      </section>

      {/* Makkah + booking */}
      <section aria-labelledby="bk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-3xl border border-hairline p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-ink">{c.makkah.heading}</h2>
              <p className="mt-1 max-w-2xl text-ink-soft">{c.makkah.text}</p>
            </div>
            <Link href={c.makkah.href} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-bold text-white sm:self-auto" style={{ background: MID }}>
              {c.makkah.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14">
            <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
            <ol className="mt-8 flex flex-wrap gap-3">
              {c.booking.items.map((s, i) => (
                <li key={s.title} className="flex min-w-[13rem] flex-1 items-start gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brass text-sm font-bold text-midnight">{i + 1}</span>
                  <span>
                    <span className="block font-bold text-ink">{s.title}</span>
                    <span className="block text-sm text-ink-soft">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 font-semibold text-ink">Related:</span>
              <Chip href="/routes/madinah-to-jeddah" label="Madinah to Jeddah" />
              <Chip href="/airport-transfer/jeddah-airport" label="Jeddah Airport transfers" />
              <Chip href="/routes/riyadh-to-madinah" label="Riyadh to Madinah" />
              <Chip href="/taxi-service/jeddah" label="Transfers in Jeddah" />
              <Chip href="/taxi-service/madinah" label="Transfers in Madinah" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Jeddah to Madinah transfer",
              route: "jeddah-to-madinah",
              pickup: "Jeddah",
              dropoff: "Madinah",
              dropoffPlaceholder: "Your hotel or address in Madinah",
              messagePlaceholder: "Exact pickup address or terminal, number of suitcases and cabin bags, child seats (with ages), any stops you'd like",
              flight: "airport",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Jeddah to Madinah questions" />
    </>
  );
}
