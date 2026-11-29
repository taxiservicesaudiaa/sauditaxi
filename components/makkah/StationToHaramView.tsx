import Image from "next/image";
import { Clock, Send, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { STN as c } from "@/data/makkah-pages/station-to-haram";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/** /makkah/makkah-train-station-to-haram-hotels: "departures board" layout. Dark
 * station hero with the train photo, an amber-on-black distance board, three
 * numbered pickup steps beside the station interior, a return-trip callout. */

const NAVY = "#0b1726";

export function StationToHaramView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: NAVY }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
              <TrainFront className="size-4" aria-hidden="true" /> {c.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Station Transfer Quote
            </a>
          </div>
          <figure className="m-0">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image src={MP.train.src} alt={MP.train.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-white/55">{MP.train.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="board-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="board-h" kicker="Road distances" title={c.board.heading} />
          <div className="mt-8 overflow-hidden rounded-2xl bg-midnight p-2 shadow-xl sm:p-3">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left font-mono text-sm">
                <thead>
                  <tr className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                    <th scope="col" className="px-4 py-3 font-normal">To</th>
                    <th scope="col" className="px-4 py-3 font-normal">Road</th>
                    <th scope="col" className="px-4 py-3 font-normal">Drive</th>
                  </tr>
                </thead>
                <tbody>
                  {c.board.rows.map((r) => (
                    <tr key={r.to} className="border-t border-white/10">
                      <th scope="row" className="px-4 py-4 font-semibold text-brass">{r.to}</th>
                      <td className="px-4 py-4 text-white">{r.km}</td>
                      <td className="px-4 py-4 text-white/80">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{c.board.note}</p>
        </div>
      </section>

      <section aria-labelledby="steps-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <Head id="steps-h" kicker="Booking" title={c.steps.heading} />
            <ol className="mt-8 space-y-5">
              {c.steps.items.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-brass" style={{ background: NAVY }}>{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Pic p={MP.station} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="ret-h" className="py-14" style={{ background: "#f3ede3" }}>
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <Clock className="size-10 shrink-0 text-brass" aria-hidden="true" />
          <div>
            <h2 id="ret-h" className="text-2xl font-bold text-ink">{c.returnTrip.heading}</h2>
            <p className="mt-2 max-w-3xl text-ink-soft">{c.returnTrip.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {c.related.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title="Request your station transfer quotation"
            text="Your train date and time, your hotel, passengers and bags. Add the return train if you have it."
            bg={NAVY}
            wa="Hello! I'd like a quotation for a transfer between Makkah Haramain station and my hotel."
            form={{ serviceType: "Makkah station to hotel", city: "Makkah", pickup: "Makkah Haramain station (Al-Rusaifah)", dropoff: "Hotel in Makkah", dropoffPlaceholder: "Your hotel in Makkah", messagePlaceholder: "Train time, return train, bags, a wheelchair" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Station transfer questions" bg="bg-offwhite" />
    </>
  );
}
