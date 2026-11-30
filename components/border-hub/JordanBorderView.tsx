import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Flag, MessageCircle, Minus, Send, ShieldCheck } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { JORDAN as c, JORDAN_PHOTOS } from "@/data/jordan-border-page";
import { TUU_PHOTOS } from "@/data/tabuk-airport-page";
import { TABUK_ALULA_PHOTOS } from "@/data/tabuk-to-alula-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /border-transfers/jordan-border (report 89). "Two crossings" layout in the brand palette: dark split
 * hero with quote and WhatsApp CTAs, a boundary card, a north-vs-coast crossing comparison, a vertical
 * journey timeline with an "our transfer ends here" marker, includes / authorities columns, a city ×
 * crossing distance table plus city cards, document tiles with official sources, a dark long-distance
 * section, the fleet table, five booking steps, related pages, FAQs and the quote panel.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer to the Saudi side of the Jordan border.";
const CITY_PHOTO = { tabuk: TUU_PHOTOS.castle, hail: JORDAN_PHOTOS.hail, riyadh: RIYADH_PHOTOS.skyline, alula: TABUK_ALULA_PHOTOS.oldTown } as const;

function Cell({ v }: { v: { km: string; time: string } | null }) {
  if (!v) return <span className="text-ink-muted" aria-label="Not listed">—</span>;
  return (
    <span>
      <span className="block font-bold text-ink">{v.km}</span>
      <span className="block text-sm text-ink-soft">{v.time} driving</span>
    </span>
  );
}

export function JordanBorderView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: dark split with two CTAs */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                  <Send className="size-4" aria-hidden="true" /> Get a Jordan Border Quote
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            <Pic p={JORDAN_PHOTOS.hero} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" priority caption light />
          </div>
          <dl className="mt-10 grid grid-cols-2 divide-white/10 border-t border-white/10 pt-6 lg:grid-cols-4 lg:divide-x">
            {c.facts.map((f) => (
              <div key={f.k} className="py-2 lg:px-5 lg:first:pl-0">
                <dt className="text-xs uppercase tracking-wider text-white/55">{f.k}</dt>
                <dd className="mt-1 font-bold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Boundary card */}
      <section aria-label="Where the transfer ends" className="bg-offwhite">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 rounded-2xl border-l-4 border-brass bg-white p-5 ring-1 ring-hairline">
            <Flag className="mt-0.5 size-6 shrink-0 text-midnight" aria-hidden="true" />
            <p className="text-lg font-semibold leading-relaxed text-ink">{c.boundary}</p>
          </div>
        </div>
      </section>

      {/* Two crossings */}
      <section aria-labelledby="cx-h" className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cx-h" kicker="Two crossings" title={c.crossings.heading} intro={c.crossings.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.crossings.items.map((x, i) => (
              <article key={x.id} className={`rounded-3xl p-6 sm:p-8 ${i === 0 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 0 ? { background: MID } : undefined}>
                <p className={`text-xs font-bold uppercase tracking-[0.18em] ${i === 0 ? "text-brass" : "text-ink-muted"}`}>{x.tag}</p>
                <h3 className="mt-1 text-2xl font-bold">{x.name}</h3>
                <p className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-bold ${i === 0 ? "bg-brass text-midnight" : "bg-sand text-ink"}`}>Best for {x.bestFor}</p>
                <dl className={`mt-5 divide-y ${i === 0 ? "divide-white/10" : "divide-hairline"}`}>
                  {[["Saudi side", x.saudi], ["Jordan side", x.jordan], ["Practical from", x.from]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-sm">
                      <dt className={`font-semibold ${i === 0 ? "text-white/60" : "text-ink-muted"}`}>{k}</dt>
                      <dd className={i === 0 ? "text-white/90" : "text-ink"}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-muted">{c.crossings.note}</p>
        </div>
      </section>

      {/* Journey timeline */}
      <section aria-labelledby="jr-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div>
            <Head id="jr-h" kicker="Step by step" title={c.journey.heading} />
            <p className="mt-4 text-ink-soft">Steps 1 to 3 are the transfer you book with us. After the drop-off, the border authorities and your own onward arrangements take over.</p>
          </div>
          <ol className="relative">
            {c.journey.steps.map((s, i) => (
              <li key={s.title}>
                {i === 3 ? (
                  <div className="my-4 flex items-center gap-3" aria-hidden="true">
                    <span className="h-0.5 flex-1 bg-brass" />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brass px-3 py-1 text-xs font-bold uppercase tracking-wider text-midnight"><Flag className="size-3.5" /> Our transfer ends here</span>
                    <span className="h-0.5 flex-1 bg-brass" />
                  </div>
                ) : null}
                <div className="flex gap-4 pb-5">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${s.ours ? "bg-midnight text-white" : "border-2 border-dashed border-ink/30 text-ink-muted"}`}>{i + 1}</span>
                  <span className={`flex-1 rounded-2xl p-4 ${s.ours ? "bg-offwhite" : "border border-dashed border-ink/20"}`}>
                    <span className={`block font-bold ${s.ours ? "text-ink" : "text-ink-soft"}`}>{s.title}</span>
                    <span className="block text-sm text-ink-soft">{s.text}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Includes vs authorities */}
      <section aria-labelledby="ct-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="ct-h" kicker="Responsibilities" title={c.control.heading} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
              <h3 className="text-lg font-bold text-ink">Our transfer</h3>
              <ul className="mt-4 space-y-2.5">
                {c.control.ours.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-dashed border-ink/25 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink"><ShieldCheck className="size-5 text-midnight" aria-hidden="true" /> Border authorities</h3>
              <ul className="mt-4 space-y-2.5">
                {c.control.authorities.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Distances */}
      <section aria-labelledby="rt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rt-h" kicker="Saudi pickup" title={c.routes.heading} intro={c.routes.intro} />
          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-hairline">
            <table className="w-full text-left">
              <caption className="sr-only">Approximate road distance and driving time from each city to the Saudi side of each crossing</caption>
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                  <th scope="col" className="px-4 py-3">From</th>
                  <th scope="col" className="px-4 py-3">To Al Haditha</th>
                  <th scope="col" className="px-4 py-3">To Al Durra</th>
                </tr>
              </thead>
              <tbody>
                {c.routes.rows.map((r) => (
                  <tr key={r.city} className="border-t border-hairline align-top even:bg-offwhite">
                    <th scope="row" className="px-4 py-3 font-bold text-ink">{r.city}</th>
                    <td className="px-4 py-3"><Cell v={r.haditha} /></td>
                    <td className="px-4 py-3"><Cell v={r.durra} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-muted">{c.routes.dash}</p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.routes.cards.map((p) => {
              const ph = CITY_PHOTO[p.photo];
              return (
                <li key={p.city} className="flex flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[3/2]"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">From {p.city}</h3>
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
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="dc-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dc-h" kicker="Before you travel" title={c.documents.heading} intro={c.documents.intro} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.documents.tiles.map((t) => (
                <li key={t.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <p className="font-bold">Official sources</p>
              <ul className="mt-3 space-y-2.5">
                {c.documents.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-sm font-semibold text-white underline decoration-brass underline-offset-4 hover:text-brass">
                      {s.label} <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-white/75">{c.documents.privacy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Long distance */}
      <section aria-labelledby="ld-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={JORDAN_PHOTOS.highway} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div>
            <Head id="ld-h" kicker="Long-distance travel" title={c.longDistance.heading} light />
            {c.longDistance.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>)}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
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
                <tr className="bg-sand text-xs font-semibold uppercase tracking-wide text-ink">
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3">Passengers</th>
                  <th scope="col" className="px-4 py-3">Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline">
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

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-semibold text-ink">{c.booking.unsure}</p>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/border-transfers/qatar-border" label="Qatar border" />
            <Chip href="/border-transfers/uae-border" label="UAE border" />
            <Chip href="/border-transfers/kuwait-border" label="Kuwait border" />
            <Chip href="/border-transfers" label="All border transfers" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Jordan border transfer questions" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Jordan border transfer (Saudi side)",
              dropoffPlaceholder: "Al Haditha or Al Durra (Saudi side), or write \"not sure\"",
              messagePlaceholder: "Exact pickup address, destination in Jordan, luggage, any stops you'd like (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>
    </>
  );
}
