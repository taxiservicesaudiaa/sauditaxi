import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, Clock, ExternalLink, MessageCircle, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DMB as c, DMB_PHOTOS as P } from "@/data/dammam-airport-to-bahrain-route";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-airport-to-bahrain (rebuilt 10 Dec 2026). "Departures board" layout: the DMM
 * terminal hero with a board of Bahrain destinations, the vehicle fares, a landing-to-door
 * timeline beside the causeway photo, what to send and delay handling (DMM rules), the one-car
 * points, Passport Island and documents, city and return links, FAQs and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a price for a private car from Dammam Airport (King Fahd International) to Bahrain. My flight number is:";

export function DmmBahrainRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero with departures board */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/40" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
              <Plane className="size-4" aria-hidden="true" /> {c.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#fares" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> See cars and prices
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp your flight
              </a>
            </div>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl bg-black/70 ring-1 ring-white/15 backdrop-blur">
            <div className="flex items-center justify-between bg-brass px-5 py-3 text-midnight">
              <p className="text-sm font-bold uppercase tracking-[0.2em]">{c.board.title}</p>
              <p className="text-xs font-bold uppercase tracking-widest">Bahrain</p>
            </div>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Road distance and driving time from King Fahd International Airport to places in Bahrain</caption>
              <thead>
                <tr className="text-[11px] uppercase tracking-widest text-white/50">
                  <th scope="col" className="px-5 pb-1 pt-3 font-semibold">To</th>
                  <th scope="col" className="px-3 pb-1 pt-3 text-right font-semibold">Road</th>
                  <th scope="col" className="px-5 pb-1 pt-3 text-right font-semibold">Drive</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {c.board.rows.map((r) => (
                  <tr key={r.to} className="border-t border-white/10">
                    <th scope="row" className="px-5 py-2.5 font-bold uppercase tracking-wide text-white">{r.to}</th>
                    <td className="px-3 py-2.5 text-right text-brass">{r.km}</td>
                    <td className="px-5 py-2.5 text-right text-white/85">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-white/10 px-5 py-3 text-xs text-white/60">{c.board.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-airport-to-bahrain" path="/routes/dammam-airport-to-bahrain" schema={false} />

      {/* Landing-to-door timeline */}
      <section aria-labelledby="tl-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="tl-h" kicker="The journey" title={c.timeline.heading} intro={c.timeline.intro} />
            <ol className="mt-8 border-l-2 border-hairline">
              {c.timeline.items.map((s) => (
                <li key={s.title} className="relative pb-7 pl-7 last:pb-0">
                  <span className="absolute -left-[9px] top-1 size-4 rounded-full bg-brass ring-4 ring-white" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">{s.km}</p>
                  <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                  <p className="text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 space-y-6 lg:pt-16">
            <Pic p={P.border} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <Pic p={P.bay} ratio="aspect-[2/1]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* What to send + delays */}
      <section aria-labelledby="send-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="send-h" kicker="Booking" title={c.send.heading} />
            <ul className="mt-5 space-y-3">
              {c.send.items.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:brightness-95">
              <MessageCircle className="size-4" aria-hidden="true" /> Send it on WhatsApp
            </a>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass">
              <Clock className="size-4" aria-hidden="true" /> Delays
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.delays.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.delays.text}</p>
          </div>
        </div>
      </section>

      {/* One car points */}
      <section aria-labelledby="why-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="why-h" kicker="Same driver, same car" title="Why book one car from the airport" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.map((p) => (
              <li key={p.title} className="border-t-2 border-brass pt-4">
                <h3 className="font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Border + documents */}
      <section aria-labelledby="bord-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="bord-h" kicker="The border" title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href="/border-transfers/bahrain-causeway" label="King Fahd Causeway transfers" />
              <Chip href="/airport-transfer/dammam-airport" label="Dammam Airport transfers" />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{c.documents.heading}</h2>
            <ul className="mt-4 space-y-3">
              {c.documents.items.map((d) => (
                <li key={d} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
          </div>
        </div>
      </section>

      {/* City + return */}
      <section aria-label="Related trips" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[c.city, c.ret].map((x) => (
            <div key={x.href} className="min-w-0 rounded-3xl bg-sand p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{x.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{x.text}</p>
              <Link href={x.href} className="mt-4 inline-flex items-center gap-1 font-semibold text-midnight hover:text-brass">
                {x.label} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/routes/khobar-to-bahrain" label="Khobar to Bahrain" />
            <Chip href="/routes/riyadh-to-bahrain" label="Riyadh to Bahrain" />
            <Chip href="/distance/dammam-airport-to-bahrain-distance" label="Dammam Airport to Bahrain distance" />
            <Chip href="/taxi-service/dammam" label="Dammam taxi service" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Dammam Airport to Bahrain questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Cross-border Transfer",
              route: "Dammam Airport to Bahrain",
              pickup: "King Fahd International Airport (DMM)",
              dropoff: "Bahrain",
              messagePlaceholder: "Flight number, Bahrain address, bags, child seats",
              flight: "always",
            }}
          />
        </div>
      </section>
    </>
  );
}
