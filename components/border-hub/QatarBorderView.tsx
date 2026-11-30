import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Check, Clock, ExternalLink, Flag, Luggage, MapPin, Minus, Plane, Send, ShieldCheck, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { QATAR as c, QATAR_PHOTOS } from "@/data/qatar-border-page";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { Chip, FaqList, Head, LIGHT_HERO_PAD, Pic, QuotePanel, lightHeroBg } from "@/components/makkah/kit";

/**
 * /border-transfers/qatar-border (report 88). "Route line" layout in the brand palette: split light hero
 * with a desert-highway photo and facts, a midnight boundary band, a horizontal route diagram whose last
 * leg (Qatar side) is dashed, the six steps grouped into "our transfer" and "after the drop-off", a
 * we-handle / authorities-control split, side-by-side route cards with driving times, the road story,
 * a dark Salwa explainer with the Gulf photo, documents with official sources, included / separate,
 * vehicle cards, booking steps, related pages, FAQs and the quote panel.
 */

const MID = "#0b1726";
const CITY_PHOTO = { dammam: BATHA_PHOTOS.dammam, khobar: KHOBAR_PHOTOS.waterTower, hofuf: HOFUF_PHOTOS.palms, riyadh: RIYADH_PHOTOS.skyline } as const;

export function QatarBorderView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const d = c.diagram;
  return (
    <>
      {/* Hero: split, light */}
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
              <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Get a Qatar Border Quote
              </a>
            </div>
            <Pic p={QATAR_PHOTOS.hero} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <dt className="text-xs uppercase tracking-wider text-ink-muted">{f.k}</dt>
                <dd className="mt-1 font-bold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Service boundary */}
      <section aria-label="Where the transfer ends" className="text-white" style={{ background: MID }}>
        <div className="mx-auto flex max-w-6xl items-start gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <Flag className="mt-0.5 size-6 shrink-0 text-brass" aria-hidden="true" />
          <p className="text-lg font-semibold leading-relaxed">{c.boundary}</p>
        </div>
      </section>

      {/* Route diagram + six steps */}
      <section aria-labelledby="jr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="jr-h" kicker="The journey" title={d.heading} intro={d.intro} />

          <ol className="mt-10 grid grid-cols-1 gap-0 md:grid-cols-4" aria-label="Journey diagram">
            {d.nodes.map((n, i) => (
              <li key={n.title} className="relative flex gap-4 pb-8 md:flex-col md:gap-0 md:pb-0 md:pr-4">
                {/* connector: vertical on mobile, horizontal on desktop */}
                {i < d.nodes.length - 1 ? (
                  <span aria-hidden="true" className="absolute left-[15px] top-8 h-full w-0.5 bg-brass md:left-8 md:top-[15px] md:h-0.5 md:w-full" />
                ) : (
                  <span aria-hidden="true" className="absolute left-[15px] top-8 h-full border-l-2 border-dashed border-ink/30 md:left-8 md:top-[15px] md:h-0 md:w-full md:border-l-0 md:border-t-2" />
                )}
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">{i + 1}</span>
                <span className="md:mt-4">
                  <span className="block font-bold text-ink">{n.title}</span>
                  <span className="block text-sm text-ink-soft">{n.text}</span>
                  {i === d.nodes.length - 1 ? (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brass px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-midnight">
                      <Flag className="size-3" aria-hidden="true" /> Transfer ends here
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
            <li className="relative flex gap-4 md:flex-col md:gap-0">
              <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-ink/30 bg-white text-sm font-bold text-ink-muted">4</span>
              <span className="md:mt-4">
                <span className="block font-bold text-ink-soft">{d.after.title}</span>
                <span className="block text-sm text-ink-muted">{d.after.text}</span>
              </span>
            </li>
          </ol>

          <div className="mt-12 grid gap-4 lg:grid-cols-[2fr_1fr]">
            <div className="rounded-3xl bg-offwhite p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">Your booked transfer</p>
              <ol className="mt-4 grid gap-4 sm:grid-cols-2">
                {c.steps.slice(0, 4).map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="text-2xl font-bold text-brass">{i + 1}</span>
                    <span><span className="block font-bold text-ink">{s.title}</span><span className="block text-sm text-ink-soft">{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-dashed border-ink/20 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">After the drop-off</p>
              <ol start={5} className="mt-4 grid gap-4">
                {c.steps.slice(4).map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="text-2xl font-bold text-ink-muted">{i + 5}</span>
                    <span><span className="block font-bold text-ink">{s.title}</span><span className="block text-sm text-ink-soft">{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* We handle vs authorities */}
      <section aria-labelledby="ct-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="ct-h" kicker="Responsibilities" title={c.control.heading} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="flex items-center gap-2 text-lg font-bold"><Car className="size-5 text-brass" aria-hidden="true" /> Our transfer covers</h3>
              <ul className="mt-4 space-y-2.5">
                {c.control.ours.map((it) => <li key={it} className="flex gap-3 text-white/85"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink"><ShieldCheck className="size-5 text-brass" aria-hidden="true" /> The authorities control</h3>
              <ul className="mt-4 space-y-2.5">
                {c.control.authorities.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-5 text-center font-semibold text-ink">{c.control.note}</p>
        </div>
      </section>

      {/* Route cards */}
      <section aria-labelledby="rt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rt-h" kicker="Saudi pickup" title={c.routes.heading} intro={c.routes.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {c.routes.cards.map((r) => {
              const ph = CITY_PHOTO[r.photo];
              return (
                <li key={r.city} className="grid grid-cols-1 overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline sm:grid-cols-[180px_1fr]">
                  <div className="relative aspect-[16/9] sm:aspect-auto sm:min-h-full"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 640px) 180px, 100vw" className="object-cover" /></div>
                  <div className="flex flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">{r.city} to Salwa</h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xl font-bold text-midnight"><MapPin className="size-4 text-brass" aria-hidden="true" />{r.km}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft"><Clock className="size-4 text-brass" aria-hidden="true" />{r.time} driving</span>
                    </div>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{r.road}</p>
                    <div className="mt-3 flex flex-col gap-1.5">
                      {r.links.map((l) => (
                        <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-sm font-semibold text-midnight hover:text-brass">{l.label} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 rounded-2xl bg-sand p-4 text-sm text-ink">{c.routes.timing}</p>
          <p className="mt-5 flex flex-wrap items-center gap-3 text-ink-soft">
            <Plane className="size-4 text-brass" aria-hidden="true" /> {c.routes.airport.text}
            <Chip href={c.routes.airport.href} label={c.routes.airport.label} />
          </p>
        </div>
      </section>

      {/* Road story */}
      <section aria-labelledby="rd-h" className="bg-sand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker="Across the Eastern Province" title={c.road.heading} />
          {c.road.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-ink-soft">{p}</p>)}
        </div>
      </section>

      {/* Salwa explainer */}
      <section aria-labelledby="sw-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Pic p={QATAR_PHOTOS.gulf} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          <div>
            <Head id="sw-h" kicker="At the border" title={c.salwa.heading} light />
            <dl className="mt-6 divide-y divide-white/10">
              {c.salwa.items.map((it) => (
                <div key={it.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
                  <dt className="text-sm font-bold text-brass">{it.k}</dt>
                  <dd className="text-white/85">{it.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="dc-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="dc-h" kicker="Before you travel" title={c.documents.heading} />
            <ul className="mt-6 space-y-3">
              {c.documents.items.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
            </ul>
            <p className="mt-5 text-sm text-ink-muted">{c.documents.note}</p>
          </div>
          <div className="rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-8">
            <p className="font-bold text-ink">Official sources</p>
            <ul className="mt-3 space-y-2">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-white p-4 text-sm text-ink ring-1 ring-hairline">{c.documents.privacy}</p>
          </div>
        </div>
      </section>

      {/* Included vs separate */}
      <section aria-labelledby="sc-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="sc-h" kicker="Service scope" title={c.scope.heading} center />
          <div className="mt-8 grid overflow-hidden rounded-3xl ring-1 ring-hairline md:grid-cols-2">
            <div className="bg-white p-6">
              <h3 className="font-bold text-ink">Included in our transfer</h3>
              <ul className="mt-4 space-y-2.5">
                {c.scope.included.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="border-t border-dashed border-ink/20 bg-sand p-6 md:border-l md:border-t-0">
              <h3 className="font-bold text-ink">Separate arrangements</h3>
              <ul className="mt-4 space-y-2.5">
                {c.scope.separate.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <p className="text-lg font-bold text-ink">{v.name}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink"><Users className="size-4 text-brass" aria-hidden="true" /> {v.passengers}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-ink"><Luggage className="size-4 text-brass" aria-hidden="true" /> {v.luggage}</p>
                <p className="mt-3 text-xs text-ink-muted">For example: {v.examples}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/distance/riyadh-to-qatar-border-distance" label="Riyadh to Qatar border distance" />
            <Chip href="/border-transfers/uae-border" label="UAE border" />
            <Chip href="/border-transfers/bahrain-causeway" label="Bahrain causeway" />
            <Chip href="/border-transfers" label="All border transfers" />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Qatar border transfer questions" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa="Hello! I'd like a quotation for a private transfer to Salwa Border Crossing (Saudi side)."
            form={{
              serviceType: "Qatar border transfer (to Salwa, Saudi side)",
              dropoff: "Salwa Border Crossing (Saudi side)",
              dropoffPlaceholder: "Salwa Border Crossing (Saudi side)",
              messagePlaceholder: "Exact pickup address, luggage, preferred vehicle, any stops you'd like (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>
    </>
  );
}
