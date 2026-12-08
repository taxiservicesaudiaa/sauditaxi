import Link from "next/link";
import { ArrowRight, Briefcase, Car, Check, ExternalLink, Luggage, MapPin, MessageCircle, Plane, PlaneTakeoff, Send, Users, Baby } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { B2R as c, B2R_PHOTOS as P } from "@/data/bahrain-to-riyadh-route";
import { FaqList, Head, LIGHT_HERO_PAD, Pic, QuotePanel, lightHeroBg } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/bahrain-to-riyadh (report 106). "Border first" layout in the brand palette, different from the reverse
 * page's dark "to scale" design: a light split hero with the Riyadh skyline and an overlapping fare ticket, an
 * at-a-glance answer strip, a drive-or-fly comparison, a kilometre-marked journey line that starts at the border,
 * a dark Saudi-entry section with the causeway photo, pickup and drop-off distance tables, the price band, traveller
 * cards, vehicles with prices, booking steps, onward links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private transfer from Bahrain to Riyadh.";
const TRAVELLER_ICONS = [Users, Briefcase, MapPin, PlaneTakeoff];

const LINKS = [
  { href: "/routes/riyadh-to-bahrain", title: "Riyadh to Bahrain", text: "The return trip, the same one-car service" },
  { href: "/border-transfers/bahrain-causeway", title: "King Fahd Causeway transfers", text: "Every route across the causeway" },
  { href: "/routes/bahrain-to-khobar", title: "Bahrain to Al Khobar", text: "If you're only going as far as the coast" },
  { href: "/routes/bahrain-airport-to-dammam", title: "Bahrain Airport to Dammam", text: "Landing in Bahrain for the Eastern Province" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Getting around the city once you arrive" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "Flights, terminals and the airport's status" },
  { href: "/routes/riyadh-to-makkah", title: "Riyadh to Makkah", text: "Continuing to Makkah after Riyadh" },
  { href: "/blog/travel-documents-bahrain-to-saudi-arabia", title: "Documents for the crossing", text: "Bahrain to Saudi Arabia, what to carry" },
];

function DistTable({ rows, label }: { rows: { name: string; km: string; time: string }[]; label: string }) {
  return (
    <table className="mt-5 w-full text-left text-sm">
      <caption className="sr-only">{label}</caption>
      <thead>
        <tr className="border-b-2 border-midnight text-xs uppercase tracking-wider text-ink-muted">
          <th scope="col" className="py-2 pr-3 font-semibold">Place</th>
          <th scope="col" className="py-2 pr-3 font-semibold">By road</th>
          <th scope="col" className="py-2 font-semibold">Driving</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-b border-hairline">
            <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
            <td className="py-3 pr-3 whitespace-nowrap text-ink">{r.km}</td>
            <td className="py-3 whitespace-nowrap text-ink-soft">{r.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function BahrainRiyadhRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: light split with skyline photo and fare ticket */}
      <section className={`relative bg-offwhite pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--offwhite)")}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Book Bahrain to Riyadh
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-midnight/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="relative pb-40 sm:pb-28">
            <Pic p={P.hero} ratio="aspect-[16/11]" sizes="(min-width: 1024px) 48vw, 100vw" priority />
            <div className="absolute inset-x-4 bottom-0 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:left-auto sm:right-6 sm:w-80">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brass">{c.ticket.label}</p>
              <p className="mt-1 text-4xl font-bold tracking-tight text-ink">{c.ticket.price}</p>
              <p className="text-sm text-ink-soft">{c.ticket.per}</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-dashed border-hairline pt-3 text-sm">
                {c.ticket.rows.map((r) => (
                  <div key={r.k}>
                    <dt className="text-[11px] uppercase tracking-wider text-ink-muted">{r.k}</dt>
                    <dd className="font-semibold text-ink">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-6xl px-4 text-xs text-ink-muted sm:px-6 lg:px-8">{c.ticket.note} · {P.hero.caption}</p>
      </section>

      <RouteVehicleFares slug="bahrain-to-riyadh" path="/routes/bahrain-to-riyadh" schema={false} />

      {/* At a glance */}
      <section aria-labelledby="ag-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="ag-h" className="text-xs font-bold uppercase tracking-[0.18em] text-brass">{c.answer.heading}</h2>
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-ink">{c.summary}</p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-4">
            {c.answer.items.map((it) => (
              <div key={it.q} className="bg-white p-5">
                <dt className="font-bold text-ink">{it.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{it.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Drive or fly */}
      <section aria-labelledby="fly-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fly-h" kicker="Road or air" title={c.fly.heading} intro={c.fly.intro} />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {[
              { d: c.fly.road, Icon: Car, dark: true },
              { d: c.fly.air, Icon: Plane, dark: false },
            ].map(({ d, Icon, dark }) => (
              <div key={d.title} className={`rounded-3xl p-6 sm:p-8 ${dark ? "text-white" : "bg-white text-ink ring-1 ring-hairline"}`} style={dark ? { background: MID } : undefined}>
                <h3 className="flex items-center gap-3 text-xl font-bold">
                  <span className="flex size-10 items-center justify-center rounded-full" style={{ background: BRASS }}><Icon className="size-5 text-midnight" aria-hidden="true" /></span>
                  {d.title}
                </h3>
                <ol className="mt-6 space-y-3">
                  {d.steps.map((s, i) => (
                    <li key={s} className="flex gap-3">
                      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${dark ? "bg-white/15 text-white" : "bg-offwhite text-ink"}`}>{i + 1}</span>
                      <span className={dark ? "text-white/85" : "text-ink-soft"}>{s}</span>
                    </li>
                  ))}
                </ol>
                <p className={`mt-6 border-t pt-4 text-sm font-semibold ${dark ? "border-white/15 text-brass" : "border-hairline text-ink"}`}>{d.good}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm text-ink-soft">
            {c.fly.status}{" "}
            <Link href="/airport-transfer/riyadh-airport" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Riyadh airport status</Link>
          </p>
        </div>
      </section>

      {/* Journey line */}
      <section aria-labelledby="day-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker="The journey" title={c.day.heading} intro={c.day.intro} />
          <ol className="relative mt-10 grid gap-8 lg:grid-cols-5 lg:gap-5">
            <span aria-hidden="true" className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-0.5 bg-hairline lg:left-0 lg:top-[11px] lg:h-0.5 lg:w-full" />
            {c.day.stages.map((s, i) => (
              <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0.5 size-6 rounded-full border-4 border-white lg:top-0" style={{ background: i === 1 ? BRASS : MID }} />
                <p className="text-xs font-bold uppercase tracking-wider text-brass">{s.km} km</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-ink-muted">Kilometres are approximate road distances from a pickup in Manama.</p>
        </div>
      </section>

      {/* Saudi entry */}
      <section aria-labelledby="bd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8">
          <div>
            <Pic p={P.causeway} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 42vw, 100vw" caption light />
            <p className="mt-6 text-sm text-white/80">{c.border.privacy}</p>
          </div>
          <div>
            <Head id="bd-h" kicker="At the border" title={c.border.heading} intro={c.border.intro} light />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.border.points.map((p) => (
                <li key={p.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{p.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/65">{c.border.note}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {c.border.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4 hover:text-white">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/80">
              More on the crossing: <Link href="/blog/king-fahd-causeway-guide" className="font-semibold text-white underline decoration-brass underline-offset-4 hover:text-brass">what to expect on the causeway</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Pickups and drop-offs */}
      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Pic p={P.bay} ratio="aspect-[2/1]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <h2 id="pk-h" className="mt-8 text-2xl font-bold tracking-tight text-ink">{c.pickups.heading}</h2>
            <p className="mt-2 text-ink-soft">{c.pickups.intro}</p>
            <DistTable rows={c.pickups.rows} label="Road distance and driving time to central Riyadh from pickup areas in Bahrain" />
          </div>
          <div className="min-w-0">
            <Pic p={P.roads} ratio="aspect-[2/1]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <h2 className="mt-8 text-2xl font-bold tracking-tight text-ink">{c.dropoffs.heading}</h2>
            <p className="mt-2 text-ink-soft">{c.dropoffs.intro}</p>
            <DistTable rows={c.dropoffs.rows} label="Road distance and driving time from central Manama to destinations in Riyadh" />
            <p className="mt-5 rounded-xl bg-white p-4 text-sm text-ink-soft ring-1 ring-hairline">{c.dropoffs.airport}</p>
          </div>
        </div>
      </section>

      {/* Price */}
      <section aria-labelledby="pr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl ring-1 ring-hairline lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-10" style={{ background: BRASS }}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-midnight/70">Price</p>
              <h2 id="pr-h" className="mt-2 text-2xl font-bold tracking-tight text-midnight sm:text-3xl">{c.price.heading}</h2>
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-midnight/80">{c.price.vehicle}</p>
              <p className="text-6xl font-bold tracking-tight text-midnight">{c.price.amount}</p>
              <p className="mt-1 text-midnight/80">{c.price.per}</p>
              <p className="mt-3 text-sm text-midnight/70">{c.price.examples}</p>
              <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Reserve the SUV
              </a>
            </div>
            <div className="bg-white p-7 sm:p-10">
              <p className="text-ink-soft">{c.price.intro}</p>
              <h3 className="mt-5 font-bold text-ink">What the price covers</h3>
              <ul className="mt-3 space-y-3">
                {c.price.covers.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
              <p className="mt-5 border-t border-hairline pt-4 text-sm text-ink-soft"><span className="font-semibold text-ink">Not included: </span>{c.price.notCovered}</p>
              <p className="mt-3 text-sm text-ink-soft">{c.price.others}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Travellers" title={c.travellers.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.travellers.items.map((t, i) => {
              const Icon = i === 0 ? Baby : TRAVELLER_ICONS[i];
              return (
                <li key={t.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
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
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3"><Users className="inline size-4" aria-hidden="true" /> Passengers</th>
                  <th scope="col" className="px-4 py-3"><Luggage className="inline size-4" aria-hidden="true" /> Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                  <th scope="col" className="px-4 py-3">Fare to Riyadh</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className={`border-t border-hairline ${v.id === "suv" ? "bg-sand" : ""}`}>
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                    <td className={v.id === "suv" ? "px-4 py-3 font-bold text-ink" : "px-4 py-3 text-ink-soft"}>{v.id === "suv" ? c.price.amount : "On request"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Booking + links */}
      <section aria-labelledby="bk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <span className="text-xs font-bold text-brass">0{i + 1}</span>
                <span className="mt-1 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">Plan the rest of your trip</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2 font-bold text-ink">{l.title} <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="mt-1 text-sm text-ink-soft">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            Distance only? See <Link href="/distance/bahrain-to-riyadh-distance" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Bahrain to Riyadh distance</Link>.
          </p>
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
              serviceType: "Bahrain to Riyadh transfer (cross-border)",
              route: "bahrain-to-riyadh",
              pickup: "Bahrain",
              dropoff: "Riyadh",
              dropoffPlaceholder: "Your hotel, address or the airport in Riyadh",
              messagePlaceholder: "Exact pickup address in Bahrain, Riyadh destination, suitcases and cabin bags, child seats (with ages), stops you'd like (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Bahrain to Riyadh questions" bg="bg-offwhite" />
    </>
  );
}
