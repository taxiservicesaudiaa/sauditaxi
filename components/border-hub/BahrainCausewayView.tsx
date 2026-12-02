import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, ExternalLink, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KFC as c, KFC_MAP_LABELS, KFC_PHOTOS as P } from "@/data/bahrain-causeway-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";

/**
 * /border-transfers/bahrain-causeway (report 99). "From above" layout in the brand palette:
 * a midnight hero with the numbered satellite view of the causeway, two confirmed one-car
 * services joined by a brass "same car" rail, a departures-board table of distances to Manama,
 * Passport Island with the authorities' list, documents with official sources, booking, FAQs
 * and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer across the King Fahd Causeway.";

function SatelliteMap() {
  const img = P.satellite;
  return (
    <figure className="m-0 min-w-0">
      <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/15" style={{ aspectRatio: `${img.w}/${img.h}` }}>
        <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        {KFC_MAP_LABELS.map((l) => (
          <span
            key={l.n}
            className="absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brass text-xs font-bold text-midnight shadow-lg ring-2 ring-midnight"
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
            aria-hidden="true"
          >
            {l.n}
          </span>
        ))}
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
        {KFC_MAP_LABELS.map((l) => (
          <li key={l.n} className="flex min-w-0 gap-2">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brass text-[11px] font-bold text-midnight">{l.n}</span>
            <span className="min-w-0">
              <span className="block font-semibold text-white">{l.name}</span>
              <span className="block text-xs text-white/60">{l.sub}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs text-white/55">{img.caption}</figcaption>
    </figure>
  );
}

export function BahrainCausewayView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                  <Send className="size-4" aria-hidden="true" /> Get a Causeway Quote
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15">
                {c.facts.map((f) => (
                  <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.92)" }}>
                    <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                    <dd className="mt-1 font-bold">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <SatelliteMap />
          </div>
        </div>
      </section>

      <section aria-labelledby="map-h" className="bg-sand py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="map-h" kicker="The crossing" title={c.map.heading} />
          {c.map.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="svc-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="svc-h" kicker="Same driver, same car" title={c.services.heading} intro={c.services.intro} />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.services.items.map((s) => (
              <li key={s.title} className="flex min-w-0 flex-col rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-ink">{s.title}</h3>
                <div className="mt-4 flex items-center gap-3 rounded-full px-4 py-2 text-xs font-semibold text-white" style={{ background: MID }}>
                  <Car className="size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span className="min-w-0">{s.route}</span>
                </div>
                <p className="mt-4 font-semibold text-midnight">{s.figures}</p>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{s.text}</p>
                <Link href={s.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">
                  {s.label} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl border-l-4 border-brass bg-sand p-5 text-ink">{c.services.other}</p>
        </div>
      </section>

      <section aria-labelledby="dist-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="dist-h" kicker="To central Manama" title={c.distances.heading} intro={c.distances.intro} light />
          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-white/15">
            <table className="w-full text-left">
              <caption className="sr-only">Road distance and driving time to central Manama</caption>
              <thead>
                <tr className="text-xs uppercase tracking-wider text-white/55">
                  <th scope="col" className="px-4 py-3 font-semibold">From</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Road</th>
                  <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell">Driving</th>
                </tr>
              </thead>
              <tbody>
                {c.distances.rows.map((r) => (
                  <tr key={r.from} className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {r.from}
                      <span className="block text-xs font-normal text-white/60 sm:hidden">{r.time}</span>
                    </th>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-lg font-bold text-brass">{r.km}</td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-right text-white/80 sm:table-cell">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/distance/riyadh-to-bahrain-distance" label="Riyadh to Bahrain distance" light />
            <Chip href="/distance/bahrain-airport-to-dammam-distance" label="Bahrain Airport to Dammam distance" light />
          </div>
        </div>
      </section>

      <section aria-labelledby="bord-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="bord-h" kicker="At the border" title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-6 rounded-2xl bg-sand p-5">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                <ShieldCheck className="size-4 text-brass" aria-hidden="true" /> Decided by the border authorities
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {c.border.authorities.map((a) => (
                  <li key={a} className="text-ink-soft">· {a}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/blog/king-fahd-causeway-guide" label="What to expect on the causeway" />
            </div>
          </div>
          <Pic p={P.tower} ratio="aspect-[5/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section aria-labelledby="doc-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="doc-h" kicker="Before you go" title={c.documents.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.documents.items.map((d) => (
              <li key={d.title} className="rounded-2xl border-t-4 border-brass bg-white p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">{d.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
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
      </section>

      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="border-l-2 border-brass pl-4">
                <span className="text-sm font-bold text-brass">Step {i + 1}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-muted">{c.steps.note}</p>
          <p className="mt-4 flex gap-3 rounded-2xl bg-sand p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.steps.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/border-transfers" label="All border transfers" />
            <Chip href="/taxi-service/khobar" label="Khobar taxi service" />
            <Chip href="/taxi-service/dammam" label="Dammam taxi service" />
            <Chip href="/airport-transfer/dammam-airport" label="Dammam Airport transfers" />
            <Chip href="/border-transfers/qatar-border" label="Qatar border" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="King Fahd Causeway transfer questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Bahrain causeway transfer",
              dropoffPlaceholder: "Your destination in Bahrain or Saudi Arabia",
              messagePlaceholder: "Pickup and destination, date, passengers, bags, child seats",
              flight: "airport",
            }}
          />
        </div>
      </section>
    </>
  );
}
