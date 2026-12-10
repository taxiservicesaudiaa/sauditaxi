import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, Check, MessageCircle, Plane, RotateCcw, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { RT as c, RT_MAP_MAIN, RT_MAP_PLACES, RT_MAP_TAYMA, RT_PHOTOS as P } from "@/data/riyadh-to-tabuk-route";
import { TUU_PHOTOS } from "@/data/tabuk-airport-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/riyadh-to-tabuk (report 101). "Across the north" layout in the brand palette: a space-view
 * hero, an at-a-glance strip, a milestone timeline, an SVG map of both roads drawn from OSRM geometry
 * with the two road cards, a midnight "day on the road" band, who it suits and a checklist, arriving
 * in Tabuk, a drive-or-fly table, fleet, return, booking, related links, FAQs and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh to Tabuk.";

// Equirectangular projection for the map box.
const BOX = { w: 900, h: 470, pad: 48 };
const LON0 = 36.3, LON1 = 46.95, LAT0 = 24.4, LAT1 = 30.1;
const KX = Math.cos((27.3 * Math.PI) / 180);
const SCALE = Math.min((BOX.w - 2 * BOX.pad) / ((LON1 - LON0) * KX), (BOX.h - 2 * BOX.pad) / (LAT1 - LAT0));
const px = (lon: number, lat: number): [number, number] => [
  Math.round((BOX.pad + (lon - LON0) * KX * SCALE) * 10) / 10,
  Math.round((BOX.h - BOX.pad - (lat - LAT0) * SCALE) * 10) / 10,
];
const path = (pts: [number, number][]) => pts.map(([lon, lat], i) => `${i ? "L" : "M"}${px(lon, lat).join(" ")}`).join("");

function RouteMap() {
  const km100 = 100 / 111.32 * SCALE * KX; // 100 km east–west at this latitude
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="h-auto w-full rounded-3xl bg-sand" role="img" aria-labelledby="rt-map-t rt-map-d">
        <title id="rt-map-t">Map of the road from Riyadh to Tabuk</title>
        <desc id="rt-map-d">Highway 65 runs north-west from Riyadh through Buraidah to the Hail region. From there the northern road passes near Dumat al-Jandal and turns west to Tabuk; the western road goes through Tayma.</desc>
        <path d={path(RT_MAP_TAYMA)} fill="none" stroke="#0b1726" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
        <path d={path(RT_MAP_MAIN)} fill="none" stroke="#c8a96b" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        {RT_MAP_PLACES.map((p) => {
          const [x, y] = px(p.lon, p.lat);
          const end = p.name === "Riyadh" || p.name === "Tabuk";
          return (
            <g key={p.name}>
              <circle cx={x} cy={y} r={end ? 8 : 5.5} fill={end ? "#0b1726" : "#ffffff"} stroke="#0b1726" strokeWidth="2.5" />
              <text x={x + p.dx} y={y + p.dy} textAnchor={p.anchor} fontSize={end ? 19 : 15} fontWeight={end ? 700 : 600} fill="#0b1726">
                {p.name}
              </text>
            </g>
          );
        })}
        <g transform={`translate(${BOX.w - BOX.pad - km100 - 10} ${BOX.h - 22})`}>
          <line x1="0" x2={km100} y1="0" y2="0" stroke="#0b1726" strokeWidth="2" />
          <line x1="0" x2="0" y1="-5" y2="5" stroke="#0b1726" strokeWidth="2" />
          <line x1={km100} x2={km100} y1="-5" y2="5" stroke="#0b1726" strokeWidth="2" />
          <text x={km100 / 2} y="-9" textAnchor="middle" fontSize="13" fill="#0b1726">100 km</text>
        </g>
        <g transform={`translate(${BOX.pad - 8} ${BOX.pad - 6})`}>
          <path d="M0 18 L7 0 L14 18 L7 13 Z" fill="#0b1726" />
          <text x="7" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b1726">N</text>
        </g>
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-2"><span className="h-1.5 w-8 rounded-full bg-brass" aria-hidden="true" /> Northern road (via Dumat al-Jandal)</span>
        <span className="inline-flex items-center gap-2"><span className="w-8 border-t-2 border-dashed border-midnight/60" aria-hidden="true" /> Western road (via Tayma)</span>
        <span className="text-xs text-ink-muted">Road lines from OpenStreetMap routing. Simplified.</span>
      </figcaption>
    </figure>
  );
}

export function RiyadhTabukRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/40 via-midnight/30 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh to Tabuk Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.88)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-tabuk" path="/routes/riyadh-to-tabuk" />

      <section aria-labelledby="ans-h" className="bg-sand py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ans-h" kicker="Quick answers" title={c.answers.heading} />
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.answers.items.map((g) => (
              <div key={g.q} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <dt className="font-bold text-ink">{g.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{g.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="stages-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="stages-h" kicker="The journey" title={c.stages.heading} intro={c.stages.intro} />
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {c.stages.items.map((s, i) => (
              <li key={s.title} className="relative min-w-0 border-t-4 pt-4" style={{ borderColor: i === c.stages.items.length - 1 ? MID : "#c8a96b" }}>
                <span className="text-sm font-bold text-midnight">{s.km}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="map-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="map-h" kicker="Route overview" title={c.roads.heading} intro={c.roads.intro} />
          <div className="mt-8">
            <RouteMap />
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {c.roads.items.map((r) => {
              const ph = P[r.photo];
              return (
                <li key={r.name} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-ink">{r.name} <span className="font-normal text-ink-soft">{r.via}</span></h3>
                    <p className="mt-2 font-semibold text-midnight">{r.km} · {r.time} of driving</p>
                    <p className="mt-3 flex-1 text-ink-soft">{r.text}</p>
                    <p className="mt-4 text-xs text-ink-muted">{ph.caption}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">{c.roads.note}</p>
        </div>
      </section>

      <section aria-labelledby="day-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker="The long road" title={c.longRoad.heading} light />
          {c.longRoad.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-white/85">{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="suit-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="suit-h" kicker="Who travels this way" title={c.suits.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.suits.items.map((s) => (
                <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-3xl bg-sand p-6 sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink">{c.before.heading}</h2>
            <ul className="mt-5 space-y-3">
              {c.before.items.map((b) => (
                <li key={b} className="flex gap-3 text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="ex-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ex-h" kicker="Your quotation" title={c.exchange.heading} light />
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
              <h3 className="text-lg font-bold text-brass">{c.exchange.send.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.exchange.send.items.map((i) => (
                  <li key={i} className="flex gap-3 text-white/85">
                    <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 text-ink sm:p-8">
              <h3 className="text-lg font-bold">{c.exchange.get.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.exchange.get.items.map((i) => (
                  <li key={i} className="flex gap-3 text-ink-soft">
                    <ArrowRight className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-midnight">{c.exchange.get.note}</p>
              <a href="#quote" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight hover:bg-midnight hover:text-white">
                <Send className="size-4" aria-hidden="true" /> Request your quotation
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="arr-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={TUU_PHOTOS.castle} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="arr-h" kicker="Destination" title={c.arrive.heading} />
            {c.arrive.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              {c.arrive.links.map((l) => <Chip key={l.href} href={l.href} label={l.label} />)}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="fly-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="fly-h" kicker="Compare" title={c.fly.heading} intro={c.fly.intro} />
          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-hairline">
            <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
              <span className="px-3 py-3 sm:px-4" />
              <span className="inline-flex items-center gap-1.5 px-3 py-3 sm:px-4"><Plane className="size-3.5 shrink-0 text-brass" aria-hidden="true" /> Flying</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-3 sm:px-4"><Car className="size-3.5 shrink-0 text-brass" aria-hidden="true" /> Private car</span>
            </div>
            <dl>
              {c.fly.rows.map((r) => (
                <div key={r.k} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] border-t border-hairline text-sm even:bg-offwhite">
                  <dt className="px-3 py-3 font-semibold text-ink sm:px-4">{r.k}</dt>
                  <dd className="px-3 py-3 text-ink-soft sm:px-4">{r.fly}</dd>
                  <dd className="px-3 py-3 text-ink sm:px-4">{r.drive}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.fly.links.map((l) => <Chip key={l.href} href={l.href} label={l.label} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.vehicles.byGroup.map((g) => (
              <li key={g.who} className="rounded-2xl p-4 text-white" style={{ background: MID }}>
                <p className="text-sm text-white/70">{g.who}</p>
                <p className="mt-1 font-bold text-brass">{g.pick}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-3 sm:hidden">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <p className="font-bold text-ink">{v.name}</p>
                <p className="text-sm text-ink-soft">{v.passengers} · {v.luggage}</p>
                <p className="text-xs text-ink-muted">{v.examples}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden overflow-hidden rounded-2xl bg-white ring-1 ring-hairline sm:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3">Passengers</th>
                  <th scope="col" className="px-4 py-3">Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline even:bg-offwhite">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
        </div>
      </section>

      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 rounded-2xl bg-sand p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-ink">
              <RotateCcw className="size-4 shrink-0 text-brass" aria-hidden="true" />
              <span><strong>{c.ret.heading}</strong> {c.ret.text}</span>
            </p>
            <Link href={c.ret.href} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">
              {c.ret.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Head id="how-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl p-5 text-white" style={{ background: MID }}>
                <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-ink-muted">{c.steps.note}</p>
          <h3 className="mt-10 text-sm font-bold uppercase tracking-wider text-ink">Related routes and city transfers</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {c.related.map((l) => <Chip key={l.href} href={l.href} label={l.label} />)}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Tabuk questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Intercity Transfer",
              route: "Riyadh to Tabuk",
              pickup: "Riyadh",
              dropoff: "Tabuk",
              messagePlaceholder: "Your Riyadh address or flight, Tabuk destination, preferred departure time, breaks you'd like, bags, child seats",
              flight: "airport",
            }}
          />
        </div>
      </section>
    </>
  );
}
