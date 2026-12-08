import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Check, ChevronRight, Clock, Luggage, MessageCircle, Plane, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_TO_MAKKAH as JM, MAKKAH_TO_JEDDAH as MJ, MAKKAH_TO_JED as MA, MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * Three Jeddah ⇄ Makkah route pages (report 81), each with its own layout:
 *  - JeddahToMakkahView: road-strip hero, distance table, three use cases.
 *  - MakkahToJeddahView (rebuilt, report 90): editorial sand hero, journey story, destination cards,
 *    Zamzam and luggage, checklist, vehicle cards, airport banner, booking line.
 *  - MakkahToJedAirportView: dark airport hero, planning-factor table, morning checklist.
 */

function Strip({ steps, color }: { steps: { place: string; note: string }[]; color: string }) {
  return (
    <ol className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.place} className="relative rounded-2xl bg-white/10 p-4 backdrop-blur">
          <span className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-1 font-bold">{s.place}</p>
          <p className="text-sm text-white/75">{s.note}</p>
          {i < steps.length - 1 ? <ChevronRight className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-brass sm:block" style={{ color }} aria-hidden="true" /> : null}
        </li>
      ))}
    </ol>
  );
}

export function JeddahToMakkahView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const GREEN = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: GREEN }}>
        <Image src={MP.gate.src} alt={MP.gate.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{JM.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{JM.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{JM.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a Jeddah to Makkah Quote
          </a>
          <Strip steps={JM.strip} color="#d9c092" />
          <p className="mt-3 text-xs text-white/60">{MP.gate.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-makkah" path="/routes/jeddah-to-makkah" schema={false} />

      <section aria-labelledby="tbl-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="tbl-h" kicker="Distances" title={JM.table.heading} />
            <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[460px] text-left text-sm">
                <thead>
                  <tr className="text-xs font-semibold uppercase tracking-wide text-white/80" style={{ background: GREEN }}>
                    <th scope="col" className="px-4 py-3">Starting from</th>
                    <th scope="col" className="px-4 py-3">To the Haram</th>
                    <th scope="col" className="px-4 py-3">Drive</th>
                  </tr>
                </thead>
                <tbody>
                  {JM.table.rows.map((r) => (
                    <tr key={r.from} className="border-b border-hairline last:border-0 even:bg-offwhite">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.from}</th>
                      <td className="px-4 py-3 text-ink">{r.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-muted">{JM.table.note}</p>
          </div>
          <Pic p={MP.alBalad} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="ways-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ways-h" kicker="Trips" title={JM.ways.heading} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {JM.ways.items.map((w) => (
              <li key={w.title} className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <h3 className="text-lg font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            <Plane className="size-4 text-brass" aria-hidden="true" /> {JM.arrivalNote}
            <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Jeddah Airport to Makkah" />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
            <span className="mr-1 font-semibold text-ink">Once you are in Makkah:</span>
            <Chip href="/makkah/makkah-hotel-to-haram-transfer" label="Hotel to the Haram" />
            <Chip href="/taxi-service/makkah" label="Rides around Makkah" />
            <Chip href="/routes/makkah-to-jeddah" label="Back to Jeddah" />
            <Chip href="/distance/jeddah-to-makkah-distance" label="Jeddah to Makkah distance" />
          </div>
          <div className="mt-12">
            <QuotePanel
              title="Request your Jeddah to Makkah quotation"
              text="Your Jeddah address, the date, time and passengers. Add a return if you need one."
              bg={GREEN}
              wa="Hello! I'd like a quotation for a private transfer from Jeddah to Makkah."
              form={{ serviceType: "Jeddah to Makkah transfer", route: "jeddah-to-makkah", pickup: "Jeddah", dropoff: "Makkah", dropoffPlaceholder: "Your hotel in Makkah, or the Haram area", messagePlaceholder: "Return time, luggage, child seats" }}
            />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Jeddah to Makkah questions" />
    </>
  );
}

export function MakkahToJeddahView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  // Report 90: editorial domestic-route layout. Brand palette only.
  const MID = "#0b1726";
  const DEST_PHOTO = { balad: JEDDAH_PHOTOS.balad, rahmah: JEDDAH_PHOTOS.rahmah, fountain: JEDDAH_PHOTOS.fountain, tahlia: MJ_PHOTOS.tahlia } as const;
  const WA = "Hello! I'd like a quotation for a private transfer from Makkah to Jeddah.";
  return (
    <>
      {/* Hero: sand, editorial headline with overlapping photo */}
      <section className={`pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("#f3ede3")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">{MJ.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">{MJ.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{MJ.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: MID }}>
                  <Send className="size-4" aria-hidden="true" /> Get a Makkah to Jeddah Quote
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm text-ink-soft">
                Flying home instead?{" "}
                <Link href={MJ.airport.href} className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">{MJ.airport.label}</Link>
              </p>
            </div>
            <Pic p={MP.jeddahWaterfront} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
          </div>
          <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl bg-white ring-1 ring-hairline lg:grid-cols-4">
            {MJ.facts.map((f, i) => (
              <div key={f.k} className={`p-4 ${i % 2 ? "border-l border-hairline" : ""} ${i > 1 ? "border-t border-hairline lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <dt className="text-xs uppercase tracking-wider text-ink-muted">{f.k}</dt>
                <dd className="mt-1 font-bold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Journey story */}
      <section aria-labelledby="jr-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="jr-h" kicker="The drive" title={MJ.journey.heading} />
            {MJ.journey.paragraphs.map((p, i) => (
              <p key={p.slice(0, 24)} className={`mt-4 text-lg leading-relaxed text-ink-soft ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-brass" : ""}`}>{p}</p>
            ))}
          </div>
          <div>
            <Pic p={MP.gate} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <dl className="mt-6 divide-y divide-hairline rounded-2xl bg-offwhite px-5 ring-1 ring-hairline">
              {MJ.journey.legs.map((l) => (
                <div key={l.k} className="py-3">
                  <dt className="text-sm font-bold text-ink">{l.k}</dt>
                  <dd className="text-sm text-ink-soft">{l.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section aria-labelledby="dest-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker="Jeddah" title={MJ.destinations.heading} intro={MJ.destinations.intro} />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {MJ.destinations.items.map((d) => {
              const ph = DEST_PHOTO[d.photo];
              return (
                <li key={d.name} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-sm">
                      <Clock className="size-3.5 text-brass" aria-hidden="true" /> {d.km} · {d.time}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-ink">{d.name}</h3>
                    <p className="mt-2 text-ink-soft">{d.text}</p>
                    <p className="mt-3 border-l-2 border-brass pl-3 text-sm text-ink">{d.why}</p>
                    <p className="mt-3 text-xs text-ink-muted">{ph.caption}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Zamzam and luggage */}
      <section aria-labelledby="lg-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lg-h" kicker="Bags and Zamzam" title={MJ.luggage.heading} intro={MJ.luggage.intro} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MJ.luggage.items.map((it) => (
              <li key={it.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <h3 className="font-bold text-brass-soft">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{it.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/65">{MJ.luggage.note}</p>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Head id="chk-h" kicker="Checkout day" title={MJ.checklist.heading} />
          <ol className="mt-8 space-y-3">
            {MJ.checklist.items.map((it, i) => (
              <li key={it} className="flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-1 text-ink">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={MJ.vehicles.heading} intro={MJ.vehicles.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {vehicles.map((v) => (
              <li key={v.id} className="flex flex-col rounded-2xl bg-offwhite p-4 text-center ring-1 ring-hairline">
                <Car className="mx-auto size-7 text-brass" aria-hidden="true" />
                <p className="mt-2 font-bold text-ink">{v.name}</p>
                <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-ink"><Users className="size-4 text-ink-muted" aria-hidden="true" /> {v.passengers}</p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-ink"><Luggage className="size-4 text-ink-muted" aria-hidden="true" /> {v.luggage}</p>
                <p className="mt-3 text-xs text-ink-muted">{v.examples}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Airport alternative */}
      <section aria-labelledby="ap-h" className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl border border-hairline bg-offwhite p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
            <span className="flex size-14 items-center justify-center rounded-2xl text-brass" style={{ background: MID }}><Plane className="size-7" aria-hidden="true" /></span>
            <div>
              <h2 id="ap-h" className="text-xl font-bold text-ink">{MJ.airport.heading}</h2>
              <p className="mt-1 text-ink-soft">{MJ.airport.text}</p>
            </div>
            <Link href={MJ.airport.href} className="inline-flex items-center gap-2 justify-self-start rounded-full px-5 py-2.5 text-sm font-bold text-white md:justify-self-end" style={{ background: MID }}>
              {MJ.airport.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={MJ.booking.heading} />
          <ol className="relative mt-10 grid gap-6 md:grid-cols-5">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[18px] hidden h-0.5 bg-brass/60 md:block" />
            {MJ.booking.items.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 md:block">
                <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white ring-4 ring-offwhite">{i + 1}</span>
                <span className="md:mt-4 md:block">
                  <span className="block font-bold text-ink">{s.title}</span>
                  <span className="block text-sm text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/routes/jeddah-to-makkah" label="Jeddah to Makkah" />
            <Chip href="/airport-transfer/jeddah-airport" label="Jeddah Airport transfers" />
            <Chip href="/taxi-service/jeddah" label="Private transfers in Jeddah" />
            <Chip href="/taxi-service/makkah" label="Private transfers in Makkah" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={MJ.cta.heading}
            text={MJ.cta.text}
            bg={MID}
            wa={WA}
            form={{ serviceType: "Makkah to Jeddah transfer", route: "makkah-to-jeddah", pickup: "Makkah", dropoff: "Jeddah", dropoffPlaceholder: "Your hotel or address in Jeddah", messagePlaceholder: "Hotel name, number of suitcases and Zamzam containers, child seats (with ages), anything else we should know" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Makkah to Jeddah questions" bg="bg-offwhite" />
    </>
  );
}

export function MakkahToJedAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const NIGHT = "#0b1726";
  return (
    <>
      <section className="text-white" style={{ background: NIGHT }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MA.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{MA.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{MA.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Plan my pickup time
            </a>
          </div>
          <div className="grid gap-3">
            <Pic p={MP.night} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption light />
            <Pic p={MP.t1} ratio="aspect-[7/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          </div>
        </div>
      </section>

      <section aria-labelledby="plan-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="plan-h" kicker="Timing" title={MA.plan.heading} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <tbody>
                {MA.plan.rows.map((r) => (
                  <tr key={r.factor} className="border-b border-hairline last:border-0">
                    <th scope="row" className="w-1/3 px-5 py-4 align-top font-bold text-ink">
                      <span className="flex items-center gap-2"><Clock className="size-4 text-brass" aria-hidden="true" /> {r.factor}</span>
                    </th>
                    <td className="px-5 py-4 text-ink-soft">{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 font-semibold text-ink">{MA.plan.note}</p>
        </div>
      </section>

      <section aria-labelledby="mor-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 id="mor-h" className="text-2xl font-bold text-ink">{MA.checklist.heading}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {MA.checklist.items.map((it) => (
                <li key={it} className="flex gap-2 rounded-xl bg-offwhite p-3 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/airport-transfer/jeddah-airport" label="Jeddah Airport transfers" />
            <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Arriving: Jeddah Airport to Makkah" />
            <Chip href="/routes/makkah-to-jeddah" label="Makkah to Jeddah city" />
          </div>
          <div className="mt-12">
            <QuotePanel
              title="Request your Makkah to Jeddah Airport quotation"
              text="Your hotel, flight number and departure time, passengers and bags."
              bg={NIGHT}
              wa="Hello! I'd like a quotation for a private transfer from Makkah to Jeddah Airport."
              form={{ serviceType: "Makkah to Jeddah Airport transfer", route: "makkah-to-jeddah-airport", pickup: "Makkah", dropoff: "Jeddah Airport (JED)", dropoffPlaceholder: "Jeddah Airport — your terminal", messagePlaceholder: "Flight number and departure time, bags and Zamzam", flight: "always" }}
            />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Makkah to Jeddah Airport questions" />
    </>
  );
}
