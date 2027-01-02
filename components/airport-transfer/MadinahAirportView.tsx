import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, Clock, MapPin, MessageCircle, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED as c, MED_AIRPORT_PHOTOS as P } from "@/data/madinah-airport-page";
import { Chip, FaqList, Head, Pic, QuotePanel, LIGHT_HERO_PAD, lightHeroBg } from "@/components/makkah/kit";
import { whatsappLink } from "@/lib/site";
import { FlightCancelledBox } from "@/components/airport-transfer/FlightCancelledBox";

/**
 * /airport-transfer/madinah-airport (report 98). "Distance ladder" layout in the brand palette:
 * a light split hero with the terminal photo and three confirmed promises, a midnight band on
 * flight tracking / free waiting / the agreed meeting point, two ladders of road distances drawn
 * to scale (inside Madinah, beyond Madinah), the arrival timeline beside the forecourt at dusk,
 * Haram-hotel and Umrah feature panels, groups, fleet, booking, FAQs and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Madinah Airport (MED).";
const firstKm = (s: string) => Number((s.match(/[\d,]+/)?.[0] ?? "0").replace(/,/g, ""));

type Row = { to: string; km: string; time: string; href: string; label: string };

function Ladder({ title, unit, rows, max }: { title: string; unit: string; rows: Row[]; max: number }) {
  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-hairline sm:p-7">
      <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        <span className="text-xs uppercase tracking-wider text-ink-muted">{unit}</span>
      </div>
      <ol className="mt-4 space-y-5">
        {rows.map((r) => (
          <li key={r.to} className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-semibold text-ink">{r.to}</span>
              <span className="text-sm font-bold text-midnight">{r.km}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand" aria-hidden="true">
              <div className="h-full rounded-full bg-brass" style={{ width: `${Math.max(6, Math.round((firstKm(r.km) / max) * 100))}%` }} />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 text-sm">
              <span className="inline-flex items-center gap-1 text-ink-soft"><Clock className="size-3.5" aria-hidden="true" /> {r.time}</span>
              <Link href={r.href} className="inline-flex items-center gap-1 font-semibold text-midnight hover:text-brass">
                {r.label} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function MadinahAirportView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass">
                <Plane className="size-4 shrink-0" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.promises.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline">
                    <Check className="size-4 text-brass" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: MID }}>
                  <Send className="size-4" aria-hidden="true" /> Get a Madinah Airport Quote
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-midnight/25 px-6 py-3 text-sm font-semibold text-ink hover:border-brass hover:text-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            <figure className="m-0 min-w-0">
              <div className="relative aspect-[5/3] overflow-hidden rounded-3xl shadow-xl">
                <Image src={P.terminal.src} alt={P.terminal.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.terminal.caption}</figcaption>
            </figure>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-hairline lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-white p-4">
                <dt className="text-xs uppercase tracking-wider text-ink-muted">{f.k}</dt>
                <dd className="mt-1 font-bold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FlightCancelledBox airport="madinah-airport" />

      <section aria-labelledby="conf-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="conf-h" kicker="Flight tracking and waiting" title={c.confirmed.heading} intro={c.confirmed.intro} light />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {c.confirmed.items.map((it, i) => (
              <li key={it.title} className="border-t-2 border-brass pt-5">
                <span className="text-sm font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-lg font-bold">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="dist-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dist-h" kicker="Distances from MED" title={c.ladder.heading} intro={c.ladder.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Ladder title={c.ladder.city.title} unit={c.ladder.city.unit} rows={c.ladder.city.rows} max={32} />
            <Ladder title={c.ladder.onward.title} unit={c.ladder.onward.unit} rows={c.ladder.onward.rows} max={830} />
          </div>
          <p className="mt-5 text-sm text-ink-muted">{c.ladder.note}</p>
        </div>
      </section>

      <section aria-labelledby="arr-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="arr-h" kicker="On arrival" title={c.arrival.heading} />
            {c.arrival.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-8">
              <Pic p={P.dusk} ratio="aspect-[1024/533]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            </div>
          </div>
          <ol className="relative min-w-0 space-y-8 border-l-2 border-brass/40 pl-8 lg:mt-14">
            {c.arrival.steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[3.05rem] flex size-9 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="dest-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="dest-h" className="sr-only">Where most MED passengers are going</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { block: c.haram, photo: MED_PHOTOS.aerial, id: "haram-h", kicker: "Madinah hotels" },
              { block: c.umrah, photo: MP.dhulHulaifah, id: "umrah-h", kicker: "Umrah" },
            ].map(({ block, photo, id, kicker }) => (
              <article key={id} aria-labelledby={id} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="relative aspect-[16/9]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brass"><MapPin className="size-3.5" aria-hidden="true" /> {kicker}</p>
                  <h3 id={id} className="mt-2 text-2xl font-bold tracking-tight text-ink">{block.heading}</h3>
                  {block.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-3 leading-relaxed text-ink-soft">{p}</p>
                  ))}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {block.links.map((l) => <Chip key={l.href} href={l.href} label={l.label} />)}
                  </div>
                  <p className="mt-auto pt-4 text-xs text-ink-muted">{photo.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="grp-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="grp-h" kicker="Who is travelling" title={c.groups.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.groups.items.map((g) => (
              <li key={g.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/airport-transfers" label="All airport transfers" />
            <Chip href="/airport-transfer/jeddah-airport" label="Jeddah Airport transfers" />
            <Chip href="/cities/madinah" label="Transfers in Madinah" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Madinah Airport transfer questions" bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Madinah Airport transfer",
              pickup: "Madinah Airport (MED)",
              dropoffPlaceholder: "Your hotel in Madinah, or Makkah, Jeddah, AlUla…",
              messagePlaceholder: "Flight number, hotel name, bags, child seats, a stop at the miqat",
              flight: "always",
            }}
          />
        </div>
      </section>
    </>
  );
}
