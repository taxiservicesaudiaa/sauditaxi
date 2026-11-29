import Image from "next/image";
import { CheckCircle2, Info, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDU as c } from "@/data/makkah-pages/jed-to-makkah-umrah";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/** /makkah/jeddah-airport-to-makkah-umrah — "arrival timeline" layout: full-bleed
 * gate hero with facts, vertical timeline beside photos, terminal + ihram notes,
 * checklist card, related links, quote, FAQs. */

const INK = "#0b1726";
const PEARL = "#f3ede3";

export function JedMakkahUmrahView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: INK }}>
        <Image src={MP.gate.src} alt={MP.gate.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/80 to-[#0b1726]/40" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get an Airport to Makkah Quote
          </a>
          <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#0b1726]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{MP.gate.caption}</p>
        </div>
      </section>

      <section aria-labelledby="tl-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="tl-h" kicker="Your arrival" title={c.timeline.heading} />
            <ol className="mt-8 border-l-2 border-brass/60 pl-6">
              {c.timeline.steps.map((s, i) => (
                <li key={s.title} className="relative pb-7 last:pb-0">
                  <span className="absolute -left-[37px] flex size-7 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: INK }}>{i + 1}</span>
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4">
            <Pic p={MP.t1} ratio="aspect-[7/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <Pic p={MP.night} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="notes-h" className="py-16" style={{ background: PEARL }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="notes-h" className="sr-only">Before you fly</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {[c.terminal, c.ihram].map((n) => (
              <div key={n.heading} className="rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
                <Info className="size-6 text-brass" aria-hidden="true" />
                <h3 className="mt-3 text-xl font-bold text-ink">{n.heading}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{n.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 rounded-3xl p-6 text-white sm:p-8 lg:grid-cols-[1fr_1fr]" style={{ background: INK }}>
            <div>
              <h3 className="text-2xl font-bold">{c.checklist.heading}</h3>
              <p className="mt-2 text-white/75">With these, we can quote straight away.</p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {c.checklist.items.map((it) => (
                <li key={it} className="flex gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="rel-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="rel-h" className="text-xl font-bold text-ink">Planning the rest of your trip</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.related.map((l) => (
              <Chip key={l.href} href={l.href} label={l.label} />
            ))}
          </div>
          <div className="mt-12">
            <QuotePanel
              title="Request your airport to Makkah quotation"
              text="Your flight, hotel and passengers are enough to start."
              bg={INK}
              wa="Hello! I'd like a quotation for a private transfer from Jeddah Airport to my hotel in Makkah."
              form={{ serviceType: "Jeddah Airport to Makkah transfer", route: "Jeddah Airport to Makkah", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", dropoffPlaceholder: "Your hotel in Makkah", messagePlaceholder: "Terminal, luggage, child seats", flight: "always" }}
            />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Jeddah Airport to Makkah questions" bg="bg-offwhite" />
    </>
  );
}
