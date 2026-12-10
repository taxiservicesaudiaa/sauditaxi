import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Check, ExternalLink, Luggage, MessageCircle, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { BAH as c, BAH_PHOTOS, BORDER_POINT, MAP_PLACES, MAP_ROUTE } from "@/data/bahrain-airport-to-dammam-route";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/bahrain-airport-to-dammam (report 96). "One continuous journey" layout in the brand palette:
 * causeway hero, a four-stage diagram under an unbroken "same vehicle" ribbon with Bahrain / Saudi zones,
 * a wide SVG route map from OSRM geometry, Muharraq start, a dark causeway section, the continuous-journey
 * statement, Dammam vs DMM destinations, audience, documents with official sources, vehicles, booking,
 * related links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Bahrain International Airport to Dammam.";
const DEST_PHOTO = { dammam: BATHA_PHOTOS.dammam, dmm: BATHA_PHOTOS.airport } as const;

/* Wide route map (equirectangular). */
const B = { w: 50.04, e: 50.7, n: 26.5, s: 26.12 };
const K = Math.cos((26.3 * Math.PI) / 180);
const SC = 900;
const px = (lon: number) => (lon - B.w) * K * SC;
const py = (lat: number) => (B.n - lat) * SC;
const W = Math.round(px(B.e));
const H = Math.round(py(B.s));
const KM10 = (10 / (111.32 * K)) * K * SC;

function RouteMap() {
  const d = MAP_ROUTE.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo).toFixed(1)} ${py(la).toFixed(1)}`).join(" ");
  const P = MAP_PLACES;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="bm-t bm-d" className="h-auto w-full rounded-3xl bg-offwhite ring-1 ring-hairline">
        <title id="bm-t">Route map: Bahrain International Airport to Dammam</title>
        <desc id="bm-d">The road from Bahrain International Airport on Muharraq through Manama, across the King Fahd Causeway and its border island, to Al Khobar and Dammam in Saudi Arabia.</desc>
        <text x={px(50.47)} y={py(26.16)} className="fill-ink-muted" fontSize="14" fontStyle="italic">Gulf of Bahrain</text>
        <text x={px(50.52)} y={py(26.42)} className="fill-ink-muted" fontSize="13" fontWeight="700" letterSpacing="2">BAHRAIN</text>
        <text x={px(50.07)} y={py(26.2)} className="fill-ink-muted" fontSize="13" fontWeight="700" letterSpacing="2">SAUDI ARABIA</text>
        <path d={d} fill="none" stroke={MID} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <g>
          <rect x={px(BORDER_POINT[0]) - 7} y={py(BORDER_POINT[1]) - 7} width="14" height="14" rx="3" fill="#c8a96b" stroke={MID} strokeWidth="2" />
          <text x={px(BORDER_POINT[0])} y={py(BORDER_POINT[1]) + 26} textAnchor="middle" className="fill-ink" fontSize="13" fontWeight="700">Border · Passport Island</text>
        </g>
        {[
          { p: P.bah, dx: -10, dy: -14, anchor: "end" as const },
          { p: P.khobar, dx: 12, dy: 18, anchor: "start" as const },
          { p: P.dammam, dx: 12, dy: -10, anchor: "start" as const },
        ].map(({ p, dx, dy, anchor }) => (
          <g key={p.name}>
            <circle cx={px(p.lon)} cy={py(p.lat)} r="8" fill="#fff" stroke={MID} strokeWidth="3" />
            <text x={px(p.lon) + dx} y={py(p.lat) + dy} textAnchor={anchor} className="fill-ink" fontSize="14" fontWeight="700">{p.name}</text>
            {p.sub ? <text x={px(p.lon) + dx} y={py(p.lat) + dy + 15} textAnchor={anchor} className="fill-ink-muted" fontSize="12">{p.sub}</text> : null}
          </g>
        ))}
        <g transform={`translate(${W - 30 - KM10} ${H - 28})`}>
          <line x1="0" y1="0" x2={KM10} y2="0" stroke={MID} strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke={MID} strokeWidth="2" />
          <line x1={KM10} y1="-5" x2={KM10} y2="5" stroke={MID} strokeWidth="2" />
          <text x={KM10 / 2} y="-9" textAnchor="middle" className="fill-ink-soft" fontSize="12">10 km</text>
        </g>
        <g transform={`translate(${W - 30} 34)`}>
          <path d="M0 -14 L7 6 L0 2 L-7 6 Z" fill={MID} />
          <text x="0" y="20" textAnchor="middle" className="fill-ink-soft" fontSize="11" fontWeight="700">N</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-muted">Route drawn from routing data (OSRM); the border marker is approximate.</figcaption>
    </figure>
  );
}

export function BahrainAirportDammamView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const st = c.stages.items;
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={BAH_PHOTOS.hero.src} alt={BAH_PHOTOS.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-55" />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "linear-gradient(90deg, rgba(11,23,38,0.92) 0%, rgba(11,23,38,0.7) 45%, rgba(11,23,38,0.15) 100%)" }} />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Bahrain Airport to Dammam Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {c.figures.map((f) => (
              <div key={f.k} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                <p className="text-xs uppercase tracking-wider text-white/60">{f.k}</p>
                <p className="mt-1 text-2xl font-bold">{f.v}</p>
                <p className="text-sm text-white/80">{f.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 max-w-3xl text-xs text-white/60">{c.figuresNote} · {BAH_PHOTOS.hero.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="bahrain-airport-to-dammam" path="/routes/bahrain-airport-to-dammam" />

      {/* At a glance */}
      <section aria-label="Journey at a glance" className="border-b border-hairline bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-y-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {c.facts.map((f) => (
            <div key={f.k} className="lg:border-l lg:border-hairline lg:pl-5 lg:first:border-l-0 lg:first:pl-0">
              <dt className="text-xs font-bold uppercase tracking-wider text-ink-muted">{f.k}</dt>
              <dd className="mt-1 font-bold text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Stages under one continuous ribbon */}
      <section aria-labelledby="st-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker="Four stages" title={c.stages.heading} />
          <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-hairline">
            <div className="flex items-center gap-3 px-5 py-3 text-sm font-bold text-midnight" style={{ background: "#c8a96b" }}>
              <Car className="size-5 shrink-0" aria-hidden="true" />
              <span>{c.stages.ribbon}</span>
              <ArrowRight className="ml-auto hidden size-5 shrink-0 sm:block" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 text-[11px] font-bold uppercase tracking-wider md:grid-cols-4">
              <span className="col-span-1 bg-white px-5 py-2 text-ink-muted md:col-span-2">Bahrain</span>
              <span className="col-span-1 bg-sand px-5 py-2 text-ink-muted md:col-span-2">Border → Saudi Arabia</span>
            </div>
            <ol className="grid gap-px bg-hairline md:grid-cols-4">
              {st.map((s, i) => (
                <li key={s.title} className={`p-5 ${i < 2 ? "bg-white" : "bg-sand"}`}>
                  <span className="flex size-8 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Map + Muharraq */}
      <section aria-labelledby="mh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RouteMap />
          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Head id="mh-h" kicker="The start" title={c.muharraq.heading} />
              {c.muharraq.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-ink-soft">{p}</p>)}
            </div>
            <Pic p={BAH_PHOTOS.terminal} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Causeway */}
      <section aria-labelledby="cw-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={BAH_PHOTOS.border} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div>
            <Head id="cw-h" kicker="The border" title={c.causeway.heading} light />
            {c.causeway.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>)}
            <div className="mt-6 flex flex-wrap gap-3">
              {c.causeway.links.map((l) =>
                l.external ? (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                    {l.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold hover:border-brass hover:text-brass">
                    {l.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Continuous journey */}
      <section aria-labelledby="cj-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">The main benefit</p>
          <h2 id="cj-h" className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{c.continuous.heading}</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{c.continuous.text}</p>
          <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {c.continuous.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                <span className="font-semibold text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Destinations */}
      <section aria-labelledby="ds-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ds-h" kicker="Where you're going" title={c.destinations.heading} intro={c.destinations.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {c.destinations.items.map((d) => {
              const ph = DEST_PHOTO[d.photo];
              return (
                <li key={d.title} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" /></div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-ink">{d.title}</h3>
                      <span className="text-sm font-bold text-midnight">{d.km}</span>
                    </div>
                    <p className="mt-2 text-ink-soft">{d.text}</p>
                    <Link href={d.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">{d.label} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Audience + documents */}
      <section aria-labelledby="au-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="au-h" kicker="Travellers" title={c.audience.heading} />
            <ul className="mt-6 space-y-3">
              {c.audience.items.map((a) => (
                <li key={a.title} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{a.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Head id="dc-h" kicker="Before you travel" title={c.documents.heading} />
            <ul className="mt-6 space-y-3">
              {c.documents.items.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
            <ul className="mt-5 space-y-2">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl bg-white p-4 text-sm text-ink ring-1 ring-hairline">{c.documents.privacy}</p>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="flex items-center gap-4 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                <Car className="size-7 shrink-0 text-brass" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{v.name}</span>
                  <span className="flex flex-wrap gap-x-4 text-sm text-ink">
                    <span className="inline-flex items-center gap-1"><Users className="size-4 text-ink-muted" aria-hidden="true" /> {v.passengers}</span>
                    <span className="inline-flex items-center gap-1"><Luggage className="size-4 text-ink-muted" aria-hidden="true" /> {v.luggage}</span>
                  </span>
                  <span className="block text-xs text-ink-muted">{v.examples}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-bold leading-none text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/airport-transfer/dammam-airport" label="Dammam Airport transfers" />
            <Chip href="/taxi-service/dammam" label="Transfers in Dammam" />
            <Chip href="/taxi-service/khobar" label="Transfers in Khobar" />
            <Chip href="/distance/bahrain-airport-to-dammam-distance" label="Bahrain Airport to Dammam distance" />
            <Chip href="/border-transfers" label="Border transfers" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Bahrain Airport to Dammam transfer (cross-border)",
              route: "bahrain-airport-to-dammam",
              pickup: "Bahrain International Airport",
              dropoff: "Dammam",
              dropoffPlaceholder: "Your Dammam address, or King Fahd International Airport",
              messagePlaceholder: "Flight number and arrival time, number of suitcases and cabin bags, child seats (with ages), anything else we should know (please don't include passport or visa details)",
              flight: "always",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Bahrain Airport to Dammam questions" bg="bg-offwhite" />
    </>
  );
}
