import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info, Ship, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import {
  MAKKAH_TO_ABHA as AB,
  MAKKAH_TO_ALULA as AL,
  MAKKAH_TO_KAEC as KC,
  MAKKAH_TO_YANBU as YB,
  PORT_TO_MAKKAH as PM,
  MAKKAH_TO_PORT as MP_,
  MAKKAH_TO_DAMMAM as DM,
} from "@/data/makkah-pages/makkah-long-routes";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { HeroWhatsAppCta } from "@/components/routes/HeroWhatsAppCta";

/**
 * Makkah long routes and Jeddah port pages (report 85), each with its own layout:
 *  - MakkahToAbhaView: mountain photo hero, rising step bar Makkah → Taif → Al-Baha → Abha, place cards.
 *  - MakkahToAlulaView: sandstone split hero, one-day / two-day cards, photo strip.
 *  - MakkahToKaecView: light sea hero with waterfront photo, coast band, who-books cards.
 *  - MakkahToYanbuView: three-photo mosaic hero, checklist beside the old town at night.
 *  - PortToMakkahView: full-bleed port hero, numbered steps on a navy band, ihram note.
 *  - MakkahToPortView: light hero with Makkah at night, "working back" countdown list.
 */

type P = { faqs: Faq[]; crumbs: Crumb[] };

function QuoteBlock({ bg, title, text, wa, service, route, pickup, dropoff, ph, msg, sectionBg = "bg-white" }: { bg: string; title: string; text: string; wa: string; service: string; route: string; pickup: string; dropoff: string; ph: string; msg: string; sectionBg?: string }) {
  return (
    <section className={`${sectionBg} py-16`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <QuotePanel title={title} text={text} bg={bg} wa={wa} form={{ serviceType: service, route, pickup, dropoff, dropoffPlaceholder: ph, messagePlaceholder: msg }} />
      </div>
    </section>
  );
}

/* ── Makkah → Abha ──────────────────────────────────────────────────────── */
export function MakkahToAbhaView({ faqs, crumbs }: P) {
  const FOREST = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: FOREST }}>
        <Image src={MP.soudah.src} alt={MP.soudah.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{AB.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{AB.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{AB.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brass-soft">
            <Send className="size-4" aria-hidden="true" /> Get a Makkah to Abha Quote
          </a>
            <HeroWhatsAppCta title={AB.h1} fareSlug="makkah-to-abha" />
          <p className="mt-6 text-xs text-white/55">{MP.soudah.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-abha" path="/routes/makkah-to-abha" />

      <section aria-labelledby="climb-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="climb-h" kicker="≈640–700 km · 8–9 hours with stops" title="Up into the highlands" />
          <ol className="mt-10 grid grid-cols-4 items-end gap-2 sm:gap-4">
            {AB.route.map((r, i) => (
              <li key={r.place} className="text-center">
                <div className="mx-auto w-full rounded-t-2xl" style={{ height: `${48 + i * 36}px`, background: `rgba(11,23,38,${0.35 + i * 0.2})` }} aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-ink sm:text-base">{r.place}</p>
                <p className="text-xs text-ink-muted sm:text-sm">{r.km}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-muted">Road distances from the Haram on the mountain road through Taif and Al-Baha. The bars show the road climbing, not exact heights.</p>
        </div>
      </section>

      <section aria-labelledby="pl-h" className="py-16" style={{ background: "#f3ede3" }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker="Asir" title={AB.places.heading} />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {AB.places.items.map((pl) => (
              <li key={pl.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <div className="relative aspect-[4/3]"><Image src={MP[pl.photo].src} alt={MP[pl.photo].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" /></div>
                <div className="p-5"><h3 className="font-bold text-ink">{pl.name}</h3><p className="mt-1 text-sm text-ink-soft">{pl.text}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-xl font-bold text-ink">{AB.choose.heading}</h2>
            <p className="mt-2 text-ink-soft">{AB.choose.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href="/routes/makkah-to-taif" label="Makkah to Taif" />
              <Chip href="/taxi-service/abha" label="Rides around Abha" />
              <Chip href="/airport-transfer/abha-airport" label="Abha Airport transfers" />
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock bg={FOREST} title="Request your Makkah to Abha quotation" text="Your Makkah hotel, your Abha address, the date, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to Abha." service="Makkah to Abha transfer" route="makkah-to-abha" pickup="Makkah" dropoff="Abha" ph="Your address in Abha" msg="Stops you'd like, bags, child seats" />
      <FaqList faqs={faqs} title="Makkah to Abha questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Makkah → AlUla ─────────────────────────────────────────────────────── */
export function MakkahToAlulaView({ faqs, crumbs }: P) {
  const SANDSTONE = "#0b1726";
  const SAND = "#f3ede3";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(SAND)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: SANDSTONE }}>{AL.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{AL.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{AL.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: SANDSTONE }}>
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to AlUla Quote
            </a>
              <HeroWhatsAppCta title={AL.h1} fareSlug="makkah-to-alula" />
          </div>
          <Pic p={MP.alulaValley} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" priority rounded="rounded-[2rem]" caption />
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-alula" path="/routes/makkah-to-alula" />

      <section aria-labelledby="days-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="days-h" kicker="Plan the trip" title={AL.days.heading} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {AL.days.items.map((d, i) => (
              <li key={d.title} className={`flex flex-col rounded-3xl p-6 ${i === 0 ? "text-white" : "ring-1 ring-hairline"}`} style={i === 0 ? { background: SANDSTONE } : { background: SAND }}>
                <span className={`self-start rounded-full px-3 py-1 text-xs font-bold ${i === 0 ? "bg-white/20" : "bg-white text-ink"}`}>{d.tag}</span>
                <h3 className={`mt-4 text-xl font-bold ${i === 0 ? "" : "text-ink"}`}>{d.title}</h3>
                <p className={`mt-1 text-2xl font-bold ${i === 0 ? "text-brass" : ""}`} style={i === 0 ? undefined : { color: SANDSTONE }}>{d.km}</p>
                <p className={`mt-2 flex-1 ${i === 0 ? "text-white/85" : "text-ink-soft"}`}>{d.text}</p>
                {"href" in d && d.href ? (
                  <Link href={d.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-brass">
                    See this route <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-16" style={{ background: "#fff" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {AL.places.map((pl) => (
            <Pic key={pl.name} p={MP[pl.photo]} ratio="aspect-[4/5]" sizes="(min-width: 640px) 33vw, 100vw" rounded="rounded-2xl" caption />
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          <Chip href="/taxi-service/alula" label="Rides around AlUla" />
          <Chip href="/distance/makkah-to-madinah-distance" label="Makkah to Madinah distance" />
          <Chip href="/cities/madinah" label="Transfers in Madinah" />
        </div>
      </section>

      <QuoteBlock bg={SANDSTONE} sectionBg="bg-offwhite" title="Request your Makkah to AlUla quotation" text="Your Makkah hotel, where you are staying in AlUla, the date, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to AlUla." service="Makkah to AlUla transfer" route="makkah-to-alula" pickup="Makkah" dropoff="AlUla" ph="Your hotel or resort in AlUla" msg="Stops you'd like, bags, child seats" />
      <FaqList faqs={faqs} title="Makkah to AlUla questions" />
    </>
  );
}

/* ── Makkah → KAEC ──────────────────────────────────────────────────────── */
export function MakkahToKaecView({ faqs, crumbs }: P) {
  const SEA = "#0b1726";
  const FOAM = "#f3ede3";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(FOAM)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: SEA }}>{KC.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{KC.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{KC.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: SEA }}>
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to KAEC Quote
            </a>
              <HeroWhatsAppCta title={KC.h1} fareSlug="makkah-to-kaec" />
          </div>
          <Pic p={MP.kaec} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
        </div>
      </section>

      <section aria-labelledby="band-h" className="py-14 text-white" style={{ background: SEA }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="band-h" className="text-2xl font-bold">The way there</h2>
          <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {KC.band.map((b, i) => (
              <li key={b.place} className="relative rounded-2xl border border-white/15 bg-white/5 p-4">
                <span className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-1 font-bold">{b.place}</p>
                <p className="text-sm text-white/70">{b.note}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-white/60">About 160–175 km and around 2 hours from the Haram, depending on traffic through Jeddah.</p>
        </div>
      </section>

      <section aria-labelledby="who-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="who-h" kicker="Trips" title={KC.who.heading} />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {KC.who.items.map((w) => (
              <li key={w.title} className="rounded-3xl p-6" style={{ background: FOAM }}>
                <h3 className="text-lg font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/routes/makkah-to-jeddah" label="Makkah to Jeddah" />
            <Chip href="/routes/makkah-to-yanbu" label="Makkah to Yanbu" />
            <Chip href="/makkah/makkah-train-station-to-haram-hotels" label="Makkah station transfers" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Pic p={MP.jeddahCorniche} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={MP.gate} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>

      <QuoteBlock bg={SEA} sectionBg="bg-offwhite" title="Request your Makkah to KAEC quotation" text="Your Makkah hotel, your address in KAEC, the date, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to King Abdullah Economic City." service="Makkah to KAEC transfer" route="makkah-to-kaec" pickup="Makkah" dropoff="King Abdullah Economic City" ph="Your address in KAEC" msg="Return date, bags, child seats" />
      <FaqList faqs={faqs} title="Makkah to KAEC questions" />
    </>
  );
}

/* ── Makkah → Yanbu ─────────────────────────────────────────────────────── */
export function MakkahToYanbuView({ faqs, crumbs }: P) {
  const CORAL = "#0b1726";
  return (
    <>
      <section className="pt-24 sm:pt-28" style={{ background: "#0b1726" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-1 sm:gap-2 sm:px-6 lg:px-8">
          {[MP.yanbuStreet, MP.yanbuHouse, MP.yanbuNight].map((p, i) => (
            <div key={p.src} className="relative aspect-[3/4] overflow-hidden sm:rounded-2xl">
              <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1024px) 380px, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white pb-14 pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: CORAL }}>{YB.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{YB.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{YB.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: CORAL }}>
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to Yanbu Quote
            </a>
            <span className="text-sm text-ink-muted">≈385 km · 4–4½ hours</span>
          </div>
              <HeroWhatsAppCta title={YB.h1} fareSlug="makkah-to-yanbu" />
          <p className="mt-6 text-xs text-ink-muted">Photos: {MP.yanbuStreet.caption}; {MP.yanbuHouse.caption}; {MP.yanbuNight.caption}.</p>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-yanbu" path="/routes/makkah-to-yanbu" />

      <section aria-labelledby="chk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="chk-h" kicker="Checklist" title={YB.checklist.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {YB.checklist.items.map((it) => (
              <li key={it} className="flex gap-3 rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0" style={{ color: CORAL }} aria-hidden="true" /> {it}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/taxi-service/yanbu" label="Rides around Yanbu" />
            <Chip href="/routes/makkah-to-kaec" label="Makkah to KAEC" />
            <Chip href="/routes/makkah-to-madinah" label="Makkah to Madinah" />
          </div>
        </div>
      </section>

      <QuoteBlock bg={CORAL} title="Request your Makkah to Yanbu quotation" text="Your Makkah hotel, your Yanbu address, the date, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to Yanbu." service="Makkah to Yanbu transfer" route="makkah-to-yanbu" pickup="Makkah" dropoff="Yanbu" ph="Your address in Yanbu" msg="Old town or industrial city, bags, child seats" />
      <FaqList faqs={faqs} title="Makkah to Yanbu questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Jeddah Islamic Port → Makkah ───────────────────────────────────────── */
export function PortToMakkahView({ faqs, crumbs }: P) {
  const HARBOUR = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: HARBOUR }}>
        <Image src={MP.jeddahPort.src} alt={MP.jeddahPort.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
            <Ship className="size-4" aria-hidden="true" /> {PM.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{PM.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{PM.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Port to Makkah Quote
            </a>
            <span className="text-sm text-white/80">≈80 km · 1–1¼ hours</span>
          </div>
              <HeroWhatsAppCta title={PM.h1} fareSlug="jeddah-port-to-makkah" />
          <p className="mt-6 text-xs text-white/55">{MP.jeddahPort.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-port-to-makkah" path="/routes/jeddah-port-to-makkah" schema={false} />

      <section aria-labelledby="steps-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="steps-h" kicker="Arrival day" title={PM.steps.heading} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {PM.steps.items.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl p-5 ring-1 ring-hairline">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white" style={{ background: HARBOUR }}>{i + 1}</span>
                <div><h3 className="font-bold text-ink">{s.title}</h3><p className="mt-1 text-ink-soft">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex gap-3 rounded-2xl p-5 text-ink" style={{ background: "#f3ede3" }}>
            <Info className="mt-0.5 size-5 shrink-0 text-midnight" aria-hidden="true" /> {PM.ihram}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/routes/makkah-to-jeddah-port" label="Makkah back to the port" />
            <Chip href="/jeddah/jeddah-islamic-port-to-jeddah-airport" label="Port to Jeddah Airport" />
            <Chip href="/makkah/makkah-hotel-to-haram-transfer" label="Hotel to the Haram" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Pic p={MP.medinaRoad} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={MP.gate} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>

      <QuoteBlock bg={HARBOUR} sectionBg="bg-offwhite" title="Request your port to Makkah quotation" text="The ship's name, arrival date and time, your Makkah hotel, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Jeddah Islamic Port to Makkah." service="Jeddah Port to Makkah transfer" route="jeddah-port-to-makkah" pickup="Jeddah Islamic Port" dropoff="Makkah" ph="Your hotel in Makkah" msg="Ship name and expected time off the ship, bags" />
      <FaqList faqs={faqs} title="Port to Makkah questions" />
    </>
  );
}

/* ── Makkah → Jeddah Islamic Port ───────────────────────────────────────── */
export function MakkahToPortView({ faqs, crumbs }: P) {
  const TIDE = "#0b1726";
  const MIST = "#f3ede3";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(MIST)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: TIDE }}>
              <Ship className="size-4" aria-hidden="true" /> {MP_.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{MP_.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{MP_.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: TIDE }}>
              <Send className="size-4" aria-hidden="true" /> Get a Makkah to Port Quote
            </a>
              <HeroWhatsAppCta title={MP_.h1} fareSlug="makkah-to-jeddah-port" />
          </div>
          <Pic p={MP.night} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
        </div>
      </section>

      <section aria-labelledby="plan-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="plan-h" kicker="Timing" title={MP_.plan.heading} />
          <ol className="relative mt-8 space-y-4">
            {MP_.plan.rows.map((r, i) => (
              <li key={r.step} className="flex items-start gap-4">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold" style={{ background: MIST, color: TIDE }}>−{MP_.plan.rows.length - i}</span>
                <div className="flex-1 rounded-2xl p-4 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{r.step}</h3>
                  <p className="mt-1 text-ink-soft">{r.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-muted">{MP_.plan.note}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/routes/jeddah-port-to-makkah" label="Port to Makkah" />
            <Chip href="/routes/makkah-to-jeddah-airport" label="Flying instead? Jeddah Airport" />
            <Chip href="/routes/makkah-to-jeddah" label="Makkah to Jeddah city" />
          </div>
        </div>
      </section>

      <section className="bg-offwhite pt-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Pic p={MP.jeddahPort} ratio="aspect-[21/9]" sizes="(min-width: 1024px) 72rem, 100vw" caption />
        </div>
      </section>
      <QuoteBlock bg={TIDE} sectionBg="bg-offwhite" title="Request your Makkah to port quotation" text="Your Makkah hotel, the sailing date and check-in time, passengers and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to Jeddah Islamic Port." service="Makkah to Jeddah Port transfer" route="makkah-to-jeddah-port" pickup="Makkah" dropoff="Jeddah Islamic Port" ph="Jeddah Islamic Port terminal" msg="Ship or cruise name, check-in time, bags" />
      <FaqList faqs={faqs} title="Makkah to port questions" />
    </>
  );
}

/* ── Makkah → Dammam ────────────────────────────────────────────────────── */
export function MakkahToDammamView({ faqs, crumbs }: P) {
  const GULF = "#0b1726";
  return (
    <>
      <section className="text-white" style={{ background: GULF }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{DM.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{DM.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{DM.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a Makkah to Dammam Quote
          </a>
            <HeroWhatsAppCta title={DM.h1} fareSlug="makkah-to-dammam" />
          <div className="mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
            <Pic p={MP.night} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 40vw" priority rounded="rounded-2xl" />
            <div className="text-center">
              <p className="text-2xl font-bold sm:text-4xl">≈1,280</p>
              <p className="text-xs uppercase tracking-wider text-brass">km by road</p>
            </div>
            <Pic p={MP.dammamStreet} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 40vw" priority rounded="rounded-2xl" />
          </div>
          <p className="mt-3 text-xs text-white/55">{MP.night.caption} · {MP.dammamStreet.caption}</p>
        </div>
      </section>

      <section aria-labelledby="split-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="split-h" kicker="Through Riyadh" title="The journey in two parts" />
          <div className="mt-8 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
            <span style={{ width: "68%", background: GULF }} />
            <span className="bg-brass" style={{ width: "32%" }} />
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {DM.split.map((s, i) => (
              <li key={s.label} className="rounded-2xl p-5 ring-1 ring-hairline">
                <span className="inline-block size-3 rounded-full" style={{ background: i === 0 ? GULF : "#0b1726" }} aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{s.label}</h3>
                <p className="text-2xl font-bold text-ink">{s.km}</p>
                <p className="text-sm text-ink-soft">{s.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="opt-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="opt-h" kicker="Choose" title="Drive it in a day, or fly" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {DM.options.map((o, i) => (
              <li key={o.title} className={`rounded-3xl p-6 ${i === 1 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 1 ? { background: GULF } : undefined}>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${i === 1 ? "bg-brass text-midnight" : "bg-offwhite text-ink"}`}>{o.tag}</span>
                <h3 className={`mt-3 text-xl font-bold ${i === 1 ? "" : "text-ink"}`}>{o.title}</h3>
                <p className={`mt-2 ${i === 1 ? "text-white/80" : "text-ink-soft"}`}>{o.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/routes/makkah-to-riyadh" label="Makkah to Riyadh" />
            <Chip href="/routes/riyadh-to-dammam" label="Riyadh to Dammam" />
            <Chip href="/taxi-service/dammam" label="Rides in Dammam" />
            <Chip href="/taxi-service/khobar" label="Rides in Khobar" />
          </div>
        </div>
      </section>

      <QuoteBlock bg={GULF} title="Request your Makkah to Dammam quotation" text="Your Makkah hotel, your Eastern Province address, the date, passengers, and bags." wa="Hello! I'd like a quotation for a private transfer from Makkah to Dammam." service="Makkah to Dammam transfer" route="makkah-to-dammam" pickup="Makkah" dropoff="Dammam" ph="Your address in Dammam, Khobar or Dhahran" msg="Stops you'd like, bags, child seats" />
      <FaqList faqs={faqs} title="Makkah to Dammam questions" bg="bg-offwhite" />
    </>
  );
}
