import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Clock, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_TO_MAKKAH as JM, MAKKAH_TO_JEDDAH as MJ, MAKKAH_TO_JED as MA } from "@/data/makkah-pages/jeddah-makkah-routes";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/**
 * Three Jeddah ⇄ Makkah route pages (report 81), each with its own layout:
 *  - JeddahToMakkahView: road-strip hero, distance table, three use cases.
 *  - MakkahToJeddahView: centred hero, destination photo grid, checklist.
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
  const TEAL = "#0b1726";
  return (
    <>
      <section className={`pb-14 text-center ${LIGHT_HERO_PAD}`} style={lightHeroBg("#f3ede3")}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MJ.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{MJ.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{MJ.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: TEAL }}>
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to Jeddah Quote
            </a>
            <Link href="/routes/makkah-to-jeddah-airport" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink hover:border-brass">
              Flying out? Airport transfer <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-ink">≈80–90 km · around 1–1¼ hours</p>
        </div>
      </section>

      <section aria-labelledby="dest-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker="Jeddah" title={MJ.destinations.heading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {MJ.destinations.items.map((d, i) => (
              <li key={d.name} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                <Pic p={MP[d.photo]} ratio="aspect-[4/3]" sizes="(min-width: 768px) 32vw, 100vw" rounded="rounded-none" priority={i === 0} />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-ink">{d.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
                  <p className="mt-2 text-xs text-ink-muted">{MP[d.photo].caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="chk-h" className="py-16 text-white" style={{ background: TEAL }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <h2 id="chk-h" className="text-2xl font-bold">{MJ.checklist.heading}</h2>
            <ul className="mt-5 space-y-3">
              {MJ.checklist.items.map((it) => (
                <li key={it} className="flex gap-3 text-white/90">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
          <Pic p={MP.night} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
        </div>
      </section>

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-2">
            <Chip href="/routes/jeddah-to-makkah" label="Jeddah to Makkah" />
            <Chip href="/taxi-service/jeddah" label="Private transfers in Jeddah" />
            <Chip href="/taxi-service/makkah" label="Private transfers in Makkah" />
          </div>
          <QuotePanel
            title="Request your Makkah to Jeddah quotation"
            text="Your Makkah pickup, your Jeddah address, the date and passengers."
            bg={TEAL}
            wa="Hello! I'd like a quotation for a private transfer from Makkah to Jeddah."
            form={{ serviceType: "Makkah to Jeddah transfer", route: "makkah-to-jeddah", pickup: "Makkah", dropoff: "Jeddah", dropoffPlaceholder: "Your hotel or address in Jeddah", messagePlaceholder: "Bags and Zamzam, child seats" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Makkah to Jeddah questions" />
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
