import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { MP } from "@/data/makkah-photos";
import { TIF as c, TIF_PHOTOS as P } from "@/data/taif-airport-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { FlightCancelledBox } from "@/components/airport-transfer/FlightCancelledBox";

/**
 * /airport-transfer/taif-airport (report 86). "Highland gateway" layout in the brand palette:
 * wide dusk panorama hero with a facts rail, a short service intro beside Al-Shafa, five
 * destination cards, a connected four-step arrival line, a midnight "travelling from Taif"
 * band with the night view from space, Makkah and Jeddah feature cards, traveller cards
 * with the child-seat note, the fleet table, booking steps, FAQs and the quote panel.
 */

const MID = "#0b1726";
const FEATURE_PHOTO = { qarn: MP.qarnManazil, jeddah: MP.jeddahWaterfront } as const;

export function TaifAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.city.src} alt={P.city.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
            <Plane className="size-4" aria-hidden="true" /> {c.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Taif Airport Quote
            </a>
            <Link href="/taxi-service/taif" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              Taif taxi service <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.85)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{P.city.caption}</p>
        </div>
      </section>

      <FlightCancelledBox airport="taif-airport" />

      <section aria-labelledby="svc-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="svc-h" kicker="Taif International Airport" title={c.service.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{c.service.text}</p>
          </div>
          <Pic p={P.shafa} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="pop-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pop-h" kicker="Where people go" title={c.popular.heading} intro={c.popular.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.popular.cards.map((d) => (
              <li key={d.to}>
                <Link href={d.href} className="group flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="text-xs uppercase tracking-wider text-ink-muted">To</span>
                  <span className="text-xl font-bold text-ink">{d.to}</span>
                  <span className="mt-2 text-2xl font-bold text-midnight">{d.km}</span>
                  <span className="text-sm text-ink-soft">{d.time}</span>
                  <span className="mt-3 flex-1 text-sm text-ink-soft">{d.text}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight group-hover:text-brass">{d.label} <ArrowRight className="size-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{c.popular.note}</p>
        </div>
      </section>

      <section aria-labelledby="arr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="arr-h" kicker="On arrival" title={c.arrival.heading} />
          <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:before:absolute lg:before:left-0 lg:before:right-0 lg:before:top-5 lg:before:h-0.5 lg:before:bg-brass/50">
            {c.arrival.steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="set-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="set-h" kicker="The mountain city" title={c.setting.heading} light />
            {c.setting.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>
            ))}
          </div>
          <Pic p={P.space} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
        </div>
      </section>

      <section aria-labelledby="maj-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="maj-h" kicker="The two big journeys" title={c.major.heading} />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {c.major.items.map((m) => {
              const ph = FEATURE_PHOTO[m.photo];
              return (
                <li key={m.title} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-ink">{m.title}</h3>
                    <p className="mt-1 font-semibold text-brass">{m.km}</p>
                    <p className="mt-3 text-ink-soft">{m.text}</p>
                    <Link href={m.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">{m.label} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                    <p className="mt-3 text-xs text-ink-muted">{ph.caption}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/umrah-taxi-service" label="Umrah transport" />
            <Chip href="/cities/makkah" label="Transfers in Makkah" />
            <Chip href="/airport-transfer/jeddah-airport" label="Jeddah Airport transfers" />
          </div>
        </div>
      </section>

      <section aria-labelledby="grp-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="grp-h" kicker="Who is travelling" title={c.groups.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.groups.items.map((g) => (
              <li key={g.title} className="rounded-2xl border-t-4 border-brass bg-offwhite p-5">
                <h3 className="font-bold text-ink">{g.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{g.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-3 rounded-2xl bg-sand p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.groups.childSeats}
          </p>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choose the right vehicle" intro="Compare by passengers and luggage. Models are examples." />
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
        </div>
      </section>

      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="how-h" kicker="Booking" title={c.steps.heading} />
            <ol className="mt-6 space-y-4">
              {c.steps.items.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-bold text-ink">{s.title}</h3>
                    <p className="text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-ink-muted">{c.steps.note}</p>
          </div>
          <Pic p={MP.hada} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      <FaqList faqs={faqs} title="Taif Airport transfer questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa="Hello! I'd like a quotation for a private transfer from Taif Airport."
            form={{
              serviceType: "Taif Airport transfer",
              pickup: "Taif Airport",
              dropoffPlaceholder: "Your hotel in Taif, Makkah, Jeddah or another city",
              messagePlaceholder: "Flight number, stops you'd like (for example the miqat), bags, child seats",
              flight: "always",
            }}
          />
        </div>
      </section>
    </>
  );
}
