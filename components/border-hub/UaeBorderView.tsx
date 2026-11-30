import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Flag, Minus, Plane, Send, ShieldCheck } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { UAE as c, UAE_PHOTO } from "@/data/uae-border-page";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /border-transfers/uae-border (report 87). "Where the transfer ends" layout in the brand palette:
 * desert hero with a facts rail, a service-boundary band, a six-step journey with ownership tags and a
 * visible "transfer ends here" divider, four pickup-city photo cards, the road story, border and
 * documents columns with official sources, an included / separate split, the fleet table, booking
 * steps, related pages, FAQs and the quote panel.
 */

const MID = "#0b1726";
const CITY_PHOTO = { dammam: BATHA_PHOTOS.dammam, khobar: KHOBAR_PHOTOS.waterTower, hofuf: HOFUF_PHOTOS.palms, riyadh: RIYADH_PHOTOS.skyline } as const;
const TAG: Record<string, string> = {
  Us: "bg-midnight text-white",
  You: "bg-brass text-midnight",
  Authorities: "bg-white text-ink ring-1 ring-hairline",
  Separate: "bg-white text-ink-muted ring-1 ring-hairline",
};

export function UaeBorderView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={UAE_PHOTO.src} alt={UAE_PHOTO.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a UAE Border Quote
          </a>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="p-4" style={{ background: "rgba(11,23,38,0.85)" }}>
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{UAE_PHOTO.caption}</p>
        </div>
      </section>

      <section aria-label="Where the transfer ends" className="border-b border-hairline bg-sand">
        <div className="mx-auto flex max-w-6xl items-start gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <Flag className="mt-0.5 size-6 shrink-0 text-midnight" aria-hidden="true" />
          <p className="text-lg font-semibold leading-relaxed text-ink">{c.boundary}</p>
        </div>
      </section>

      <section aria-labelledby="jr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="jr-h" kicker="Step by step" title={c.journey.heading} intro={c.journey.intro} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto_repeat(2,1fr)]">
            {c.journey.steps.flatMap((s, i) => [
              ...(i === 4
                ? [
                    <li key="divider" aria-hidden="true" className="hidden items-stretch lg:flex">
                      <span className="flex flex-col items-center justify-center gap-2 px-1">
                        <span className="w-0.5 flex-1 bg-brass" />
                        <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-wider text-brass [writing-mode:vertical-rl]">Transfer ends here</span>
                        <span className="w-0.5 flex-1 bg-brass" />
                      </span>
                    </li>,
                  ]
                : []),
              <li key={s.title} className={`flex flex-col rounded-2xl p-4 ${i < 4 ? "bg-offwhite" : "border border-dashed border-ink/20 bg-white"}`}>
                <span className={`self-start rounded-full px-2.5 py-0.5 text-[11px] font-bold ${TAG[s.who]}`}>{s.who}</span>
                <span className="mt-3 text-xs font-bold text-ink-muted">Step {i + 1}</span>
                <span className="font-bold text-ink">{s.title}</span>
                <span className="mt-1 text-sm text-ink-soft">{s.text}</span>
              </li>,
            ])}
          </ol>
          <p className="mt-4 text-sm text-ink-muted lg:hidden">Steps 1–4 are the transfer. Steps 5 and 6 are handled by the authorities and by your own onward arrangements.</p>
        </div>
      </section>

      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker="Saudi pickup" title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.pickups.cards.map((p) => {
              const ph = CITY_PHOTO[p.photo];
              return (
                <li key={p.city} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">{p.city} to Al Batha</h3>
                    <p className="mt-1 text-2xl font-bold text-midnight">{p.km}</p>
                    <p className="text-sm text-ink-soft">{p.time}</p>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{p.text}</p>
                    <div className="mt-4 flex flex-col gap-1.5">
                      {p.links.map((l) => (
                        <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">{l.label} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-ink-soft">
            <Plane className="size-4 text-brass" aria-hidden="true" /> {c.pickups.airport.text}
            <Chip href={c.pickups.airport.href} label={c.pickups.airport.label} />
          </p>
        </div>
      </section>

      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="rd-h" kicker="Across the Eastern Province" title={c.road.heading} light />
            {c.road.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>)}
          </div>
          <Pic p={HOFUF_PHOTOS.palms} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
        </div>
      </section>

      <section aria-labelledby="bd-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="bd-h" kicker="At the crossing" title={c.border.heading} />
            <ul className="mt-6 space-y-3">
              {c.border.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl bg-sand p-4 text-sm text-ink">{c.border.note}</p>
          </div>
          <div className="rounded-3xl p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-2xl font-bold text-ink">{c.documents.heading}</h2>
            <ul className="mt-5 space-y-3">
              {c.documents.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-semibold text-ink">Official sources</p>
            <ul className="mt-2 space-y-1.5">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-muted">{c.documents.privacy}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sc-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="sc-h" kicker="Service scope" title={c.scope.heading} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="text-lg font-bold">Our transfer</h3>
              <ul className="mt-4 space-y-2.5">
                {c.scope.ours.map((it) => <li key={it} className="flex gap-3 text-white/85"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-dashed border-ink/20 bg-white p-6">
              <h3 className="text-lg font-bold text-ink">Separate arrangements</h3>
              <ul className="mt-4 space-y-2.5">
                {c.scope.separate.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title="Choosing your vehicle" intro="Choose by passengers and luggage; for a drive of four hours or more, extra space helps. Models are examples." />
          <ul className="mt-8 grid gap-3 sm:hidden">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                <p className="font-bold text-ink">{v.name}</p>
                <p className="text-sm text-ink-soft">{v.passengers} · {v.luggage}</p>
                <p className="text-xs text-ink-muted">{v.examples}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden overflow-hidden rounded-2xl ring-1 ring-hairline sm:block">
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

      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/routes/al-batha-border-to-dammam" label="Al Batha back to Dammam" />
            <Chip href="/distance/dammam-to-al-batha-border-distance" label="Dammam to Al Batha distance" />
            <Chip href="/distance/riyadh-to-al-batha-border-distance" label="Riyadh to Al Batha distance" />
            <Chip href="/border-transfers" label="All border transfers" />
            <Chip href="/border-transfers/qatar-border" label="Qatar border" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="UAE border transfer questions" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa="Hello! I'd like a quotation for a private transfer to Al Batha Border Crossing (Saudi side)."
            form={{
              serviceType: "UAE border transfer (to Al Batha, Saudi side)",
              dropoff: "Al Batha Border Crossing (Saudi side)",
              dropoffPlaceholder: "Al Batha Border Crossing (Saudi side)",
              messagePlaceholder: "Exact pickup address, luggage, preferred vehicle, any stops you'd like (please don't include passport details)",
            }}
          />
        </div>
      </section>
    </>
  );
}
