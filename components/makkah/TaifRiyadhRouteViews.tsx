import Image from "next/image";
import { Check, Plane, Send, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import {
  MAKKAH_TO_TAIF as MT,
  TAIF_TO_MAKKAH as TM,
  TIF_TO_MAKKAH as TIF,
  RIYADH_TO_MAKKAH as RM,
  RUH_TO_MAKKAH as RUH,
  MAKKAH_TO_RIYADH as MR,
} from "@/data/makkah-pages/taif-riyadh-routes";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/**
 * Makkah ⇄ Taif and Makkah ⇄ Riyadh route pages (report 84), each with its own layout:
 *  - MakkahToTaifView: escarpment photo hero, zig-zag "road up", three Taif place cards.
 *  - TaifToMakkahView: light hero, "two roads, two miqats" fork cards, checklist band.
 *  - TifToMakkahView: miqat photo hero, horizontal kilometre timeline, "why Taif" box.
 *  - RiyadhToMakkahView: wide escarpment hero, proportional milestone bar, car vs flight table.
 *  - RuhToMakkahView: split airport hero, "right for you / not" decision lists, planning table.
 *  - MakkahToRiyadhView: centred skyline hero, two option cards, checklist beside a rest-stop photo.
 */

type P = { faqs: Faq[]; crumbs: Crumb[] };

function Quote({ title, text, bg, wa, service, route, pickup, dropoff, ph, msg, flight }: { title: string; text: string; bg: string; wa: string; service: string; route: string; pickup: string; dropoff: string; ph: string; msg: string; flight?: "always" | "airport" }) {
  return (
    <QuotePanel
      title={title}
      text={text}
      bg={bg}
      wa={wa}
      form={{ serviceType: service, route, pickup, dropoff, dropoffPlaceholder: ph, messagePlaceholder: msg, flight }}
    />
  );
}

/* ── Makkah → Taif ──────────────────────────────────────────────────────── */
export function MakkahToTaifView({ faqs, crumbs }: P) {
  const PINE = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: PINE }}>
        <Image src={MP.hadaHero.src} alt={MP.hadaHero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MT.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{MT.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{MT.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brass-soft">
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to Taif Quote
            </a>
            <span className="text-sm text-white/80">≈88 km · 1¼–1½ hours</span>
          </div>
          <p className="mt-6 text-xs text-white/55">{MP.hadaHero.caption}</p>
        </div>
      </section>

      <section aria-labelledby="up-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="up-h" kicker="Al-Hada" title={MT.climb.heading} center />
          <ol className="relative mt-10 space-y-6 before:absolute before:left-4 before:top-0 before:h-full before:w-0.5 before:bg-brass-soft sm:before:left-1/2">
            {MT.climb.steps.map((s, i) => (
              <li key={s.title} className={`relative pl-12 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10 sm:text-right"}`}>
                <span className={`absolute left-2 top-2 size-5 rounded-full ring-4 ring-white sm:top-2 ${i % 2 ? "sm:-left-2.5" : "sm:left-auto sm:-right-2.5"}`} style={{ background: PINE }} aria-hidden="true" />
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Pic p={MP.hada} ratio="aspect-[21/9]" sizes="(min-width: 1024px) 56rem, 100vw" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="places-h" className="py-16" style={{ background: "#f3ede3" }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="places-h" kicker="In Taif" title={MT.places.heading} />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {MT.places.items.map((pl) => (
              <li key={pl.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="relative aspect-[4/3]">
                  <Image src={MP[pl.photo].src} alt={MP[pl.photo].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-ink">{pl.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{pl.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="chk-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="chk-h" kicker="Checklist" title={MT.checklist.heading} />
            <ul className="mt-6 space-y-3">
              {MT.checklist.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft">
                  <Check className="mt-0.5 size-5 shrink-0" style={{ color: PINE }} aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/routes/taif-to-makkah" label="Taif to Makkah" />
              <Chip href="/taxi-service/taif" label="Rides around Taif" />
              <Chip href="/routes/jeddah-to-taif" label="Jeddah to Taif" />
              <Chip href="/taxi-service/makkah" label="Rides around Makkah" />
            </div>
          </div>
          <Pic p={MP.taifPlateau} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Makkah to Taif quotation" text="Your Makkah hotel, where you are going in Taif, the date and whether you need a return." bg={PINE} wa="Hello! I'd like a quotation for a private transfer from Makkah to Taif." service="Makkah to Taif transfer" route="makkah-to-taif" pickup="Makkah" dropoff="Taif" ph="Your hotel or address in Taif" msg="Return time, places to visit, child seats" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Makkah to Taif questions" />
    </>
  );
}

/* ── Taif → Makkah ──────────────────────────────────────────────────────── */
export function TaifToMakkahView({ faqs, crumbs }: P) {
  const IVORY = "#f3ede3";
  const OLIVE = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(IVORY)}>
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{TM.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{TM.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{TM.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: OLIVE }}>
            <Send className="size-4" aria-hidden="true" /> Get a Taif to Makkah Quote
          </a>
        </div>
      </section>

      <section aria-labelledby="roads-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="roads-h" kicker="Choose your road" title={TM.roads.heading} intro={TM.roads.intro} />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {TM.roads.items.map((r) => (
              <li key={r.road} className="overflow-hidden rounded-3xl ring-1 ring-hairline">
                <div className="relative aspect-[16/9]">
                  <Image src={MP[r.photo].src} alt={MP[r.photo].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-ink">{r.road}</span>
                </div>
                <div className="p-6">
                  <dl className="grid grid-cols-2 gap-4">
                    <div><dt className="text-xs uppercase tracking-wide text-ink-muted">To the Haram</dt><dd className="text-2xl font-bold text-ink">{r.km}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink-muted">Driving</dt><dd className="text-2xl font-bold text-ink">{r.time}</dd></div>
                  </dl>
                  <p className="mt-4 rounded-xl p-3 text-sm" style={{ background: IVORY }}>
                    <strong className="text-ink">Miqat: {r.miqat}</strong> <span className="text-ink-muted">· {r.miqatKm}</span>
                  </p>
                  <p className="mt-3 text-ink-soft">{r.text}</p>
                  <p className="mt-2 text-xs text-ink-muted">{MP[r.photo].caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="chk-h" className="py-16 text-white" style={{ background: OLIVE }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="chk-h" kicker="Checklist" title={TM.checklist.heading} light />
            <ul className="mt-6 space-y-3">
              {TM.checklist.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-white/10 pb-3 text-white/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-3">
            <p className="text-white/80">Staying a while in Makkah, or carrying on to Madinah?</p>
            <div className="flex flex-wrap gap-2">
              <Chip href="/makkah/makkah-hotel-to-haram-transfer" label="Hotel to the Haram" light />
              <Chip href="/routes/makkah-to-taif" label="Back up to Taif" light />
              <Chip href="/routes/makkah-to-madinah" label="Makkah to Madinah" light />
              <Chip href="/taxi-service/taif" label="Rides around Taif" light />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Taif to Makkah quotation" text="Your Taif pickup, your Makkah hotel, the date, passengers and the miqat you want to use." bg={OLIVE} wa="Hello! I'd like a quotation for a private transfer from Taif to Makkah with a miqat stop." service="Taif to Makkah transfer" route="taif-to-makkah" pickup="Taif" dropoff="Makkah" ph="Your hotel in Makkah" msg="Miqat: Wadi Muharram or Qarn al-Manazil, bags, child seats" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Taif to Makkah questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Taif Airport → Makkah ──────────────────────────────────────────────── */
export function TifToMakkahView({ faqs, crumbs }: P) {
  const SKY = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: SKY }}>
        <Image src={MP.qarnManazil.src} alt={MP.qarnManazil.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
            <Plane className="size-4" aria-hidden="true" /> {TIF.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{TIF.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{TIF.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a Taif Airport Quote
          </a>
          <p className="mt-6 text-xs text-white/55">{MP.qarnManazil.caption}</p>
        </div>
      </section>

      <section aria-labelledby="steps-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="steps-h" kicker="111 km" title={TIF.steps.heading} />
          <ol className="mt-10 grid gap-4 border-t-4 pt-6 sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: SKY }}>
            {TIF.steps.items.map((s) => (
              <li key={s.title} className={`rounded-2xl p-5 ${s.miqat ? "ring-2 ring-brass" : "bg-offwhite"}`}>
                <span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: s.miqat ? "#c8a96b" : SKY }}>{s.km}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="why-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={MP.taifPlateau} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <h2 id="why-h" className="text-2xl font-bold text-ink sm:text-3xl">{TIF.why.heading}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{TIF.why.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/airport-transfer/taif-airport" label="Taif Airport transfers" />
              <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Jeddah Airport to Makkah" />
              <Chip href="/routes/taif-to-makkah" label="Taif city to Makkah" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Taif Airport to Makkah quotation" text="Your flight number and arrival time, your Makkah hotel, passengers and bags." bg={SKY} wa="Hello! I'd like a quotation for a private transfer from Taif Airport to Makkah." service="Taif Airport to Makkah transfer" route="taif-airport-to-makkah" pickup="Taif International Airport" dropoff="Makkah" ph="Your hotel in Makkah" msg="Miqat stop, bags, child seats" flight="always" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Taif Airport to Makkah questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Riyadh → Makkah ────────────────────────────────────────────────────── */
export function RiyadhToMakkahView({ faqs, crumbs }: P) {
  const DUNE = "#0b1726";
  const TOTAL = 872;
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: "#0b1726" }}>
        <Image src={MP.tuwaiq.src} alt={MP.tuwaiq.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{RM.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{RM.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{RM.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh to Makkah Quote
            </a>
            <span className="text-sm text-white/80">≈870 km · 9–10 hours with stops</span>
          </div>
          <p className="mt-6 text-xs text-white/55">{MP.tuwaiq.caption}</p>
        </div>
      </section>

      <section aria-labelledby="ms-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ms-h" kicker="Milestones" title={RM.milestones.heading} />
          <div className="relative mx-3 mt-12 hidden h-3 rounded-full bg-sand md:block" aria-hidden="true">
            <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: "100%", background: `linear-gradient(90deg, ${DUNE}, #c8a96b)` }} />
            {RM.milestones.items.map((m) => (
              <span key={m.label} className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white" style={{ left: `${(m.km / TOTAL) * 100}%`, background: m.miqat ? "#c8a96b" : DUNE }} />
            ))}
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RM.milestones.items.map((m) => (
              <li key={m.label} className={`rounded-2xl p-5 ${m.miqat ? "ring-2 ring-brass" : "bg-offwhite"}`}>
                <p className="text-sm font-bold text-brass">{m.km === 0 ? "Start" : `≈${m.km} km`}</p>
                <h3 className="mt-1 font-bold text-ink">{m.label}</h3>
                <p className="mt-1 text-sm text-ink-soft">{m.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-muted">{RM.milestones.note}</p>
        </div>
      </section>

      <section aria-labelledby="cf-h" className="py-16" style={{ background: "#f3ede3" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <Head id="cf-h" kicker="Weighing it up" title={RM.choose.heading} />
            <div className="mt-6 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="text-xs font-semibold uppercase tracking-wide">
                    <th scope="col" className="px-4 py-3 text-ink-muted"><span className="sr-only">Compare</span></th>
                    <th scope="col" className="px-4 py-3 text-white" style={{ background: DUNE }}>Private car</th>
                    <th scope="col" className="px-4 py-3 text-ink">Fly to Jeddah</th>
                  </tr>
                </thead>
                <tbody>
                  {RM.choose.rows.map((r) => (
                    <tr key={r.item} className="border-t border-hairline">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.item}</th>
                      <td className="px-4 py-3 font-medium text-ink" style={{ background: "#f3ede3" }}>{r.car}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.fly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/routes/makkah-to-riyadh" label="Makkah to Riyadh" />
              <Chip href="/routes/riyadh-airport-to-makkah" label="From Riyadh Airport" />
              <Chip href="/routes/makkah-to-taif" label="Makkah to Taif" />
              <Chip href="/taxi-service/riyadh" label="Rides in Riyadh" />
            </div>
          </div>
          <Pic p={MP.qarnManazil} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 35vw, 100vw" caption />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Riyadh to Makkah quotation" text="Your Riyadh pickup, your Makkah hotel, the date, passengers and bags." bg={DUNE} wa="Hello! I'd like a quotation for a private transfer from Riyadh to Makkah." service="Riyadh to Makkah transfer" route="riyadh-to-makkah" pickup="Riyadh" dropoff="Makkah" ph="Your hotel in Makkah" msg="Start time, miqat stop, stops you'd like, child seats" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Riyadh to Makkah questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Riyadh Airport → Makkah ────────────────────────────────────────────── */
export function RuhToMakkahView({ faqs, crumbs }: P) {
  const INK = "#0b1726";
  return (
    <>
      <section className="text-white" style={{ background: INK }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-2 lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
              <Plane className="size-4" aria-hidden="true" /> {RUH.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{RUH.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{RUH.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh Airport to Makkah Quote
            </a>
          </div>
          <Pic p={MP.ruh} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" priority caption light />
        </div>
      </section>

      <section aria-labelledby="dec-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dec-h" kicker="Be honest with yourself" title={RUH.decide.heading} />
          <div className="mt-8 grid gap-6 md:grid-cols-[1.3fr_1fr]">
            <ul className="space-y-3 rounded-3xl p-6" style={{ background: "#f3ede3" }}>
              <li className="text-sm font-bold uppercase tracking-wide text-midnight">The road suits you if</li>
              {RUH.decide.yes.map((it) => (
                <li key={it} className="flex gap-3 text-ink"><Check className="mt-0.5 size-5 shrink-0 text-midnight" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            <ul className="space-y-3 rounded-3xl bg-offwhite p-6">
              <li className="text-sm font-bold uppercase tracking-wide text-ink-muted">Think again if</li>
              {RUH.decide.no.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft"><X className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="plan-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <Head id="plan-h" kicker="The day" title={RUH.plan.heading} />
            <dl className="mt-6 divide-y divide-hairline rounded-2xl bg-white ring-1 ring-hairline">
              {RUH.plan.rows.map((r) => (
                <div key={r.factor} className="grid gap-1 p-5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-bold text-ink">{r.factor}</dt>
                  <dd className="text-ink-soft">{r.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/airport-transfer/riyadh-airport" label="Riyadh Airport transfers" />
              <Chip href="/routes/riyadh-to-makkah" label="Riyadh city to Makkah" />
              <Chip href="/makkah/jeddah-airport-to-makkah-umrah" label="Jeddah Airport to Makkah" />
            </div>
          </div>
          <Pic p={MP.fuelStop} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 35vw, 100vw" caption />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Riyadh Airport to Makkah quotation" text="Your flight number and arrival time, your Makkah hotel, passengers and bags." bg={INK} wa="Hello! I'd like a quotation for a private transfer from Riyadh Airport to Makkah by road." service="Riyadh Airport to Makkah transfer" route="riyadh-airport-to-makkah" pickup="King Khalid International Airport (RUH)" dropoff="Makkah" ph="Your hotel in Makkah" msg="Miqat stop, bags, child seats" flight="always" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Riyadh Airport to Makkah questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Makkah → Riyadh ────────────────────────────────────────────────────── */
export function MakkahToRiyadhView({ faqs, crumbs }: P) {
  const NIGHT = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: NIGHT }}>
        <Image src={MP.riyadhSkyline.src} alt={MP.riyadhSkyline.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pt-32 lg:pt-40">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} onDark /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MR.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{MR.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{MR.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a Makkah to Riyadh Quote
          </a>
          <p className="mt-6 text-xs text-white/55">{MP.riyadhSkyline.caption}</p>
        </div>
      </section>

      <section aria-labelledby="opt-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="opt-h" kicker="Two ways to do it" title={MR.options.heading} center />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {MR.options.items.map((o, i) => (
              <li key={o.title} className={`rounded-3xl p-8 ${i === 0 ? "text-white" : "bg-offwhite ring-1 ring-hairline"}`} style={i === 0 ? { background: NIGHT } : undefined}>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${i === 0 ? "bg-brass text-midnight" : "bg-white text-ink ring-1 ring-hairline"}`}>{o.tag}</span>
                <h3 className={`mt-4 text-2xl font-bold ${i === 0 ? "" : "text-ink"}`}>{o.title}</h3>
                <p className={`mt-2 ${i === 0 ? "text-white/80" : "text-ink-soft"}`}>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="chk-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={MP.fuelStop} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <Head id="chk-h" kicker="Checklist" title={MR.checklist.heading} />
            <ul className="mt-6 space-y-3">
              {MR.checklist.items.map((it) => (
                <li key={it} className="flex gap-3 rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/routes/riyadh-to-makkah" label="Riyadh to Makkah" />
              <Chip href="/routes/makkah-to-taif" label="Makkah to Taif" />
              <Chip href="/taxi-service/riyadh" label="Rides in Riyadh" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Quote title="Request your Makkah to Riyadh quotation" text="Your Makkah hotel, your Riyadh address, the date, passengers and bags." bg={NIGHT} wa="Hello! I'd like a quotation for a private transfer from Makkah to Riyadh." service="Makkah to Riyadh transfer" route="makkah-to-riyadh" pickup="Makkah" dropoff="Riyadh" ph="Your address in Riyadh" msg="Start time, stops you'd like, bags and Zamzam, child seats" />
        </div>
      </section>
      <FaqList faqs={faqs} title="Makkah to Riyadh questions" bg="bg-offwhite" />
    </>
  );
}
