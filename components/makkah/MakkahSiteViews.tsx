import Image from "next/image";
import { AlertTriangle, Check, Clock, Landmark, MapPin, Mountain, Send, Sun } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { HIRA, THAWR, MINA, MUZDALIFAH, ARAFAT, HERITAGE } from "@/data/makkah-pages/makkah-sites";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/**
 * Makkah site visit pages (report 83), each with its own layout:
 *  - HiraView: night-blue photo hero, a morning time-table, climb checklist beside the cave photo.
 *  - ThawrView: sand split hero, Thawr vs Nour comparison table, tips beside a mountain photo.
 *  - MinaView: light hero over a full-width tent panorama, three photo stop cards, Hajj note band.
 *  - MuzdalifahView: dawn-violet photo hero, road strip with Muzdalifah highlighted, night story.
 *  - ArafatView: warm light hero, two stop cards with distances, heat checklist.
 *  - HeritageView: stone hero, four-place grid, "this tour or the Ziyarat tour" box.
 */

type P = { faqs: Faq[]; crumbs: Crumb[] };

function HajjNote({ text }: { text: string }) {
  return (
    <section className="py-10" style={{ background: "#f3ede3" }}>
      <p className="mx-auto flex max-w-5xl items-start gap-3 px-4 text-ink sm:px-6 lg:px-8">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#0b1726]" aria-hidden="true" />
        <span><strong>Hajj days:</strong> {text}</span>
      </p>
    </section>
  );
}

function QuoteSection({ title, text, bg, wa, service, dropoff, msg, sectionBg = "bg-white" }: { title: string; text: string; bg: string; wa: string; service: string; dropoff: string; msg: string; sectionBg?: string }) {
  return (
    <section className={`${sectionBg} py-16`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <QuotePanel
          title={title}
          text={text}
          bg={bg}
          wa={wa}
          form={{ serviceType: service, city: "Makkah", pickup: "Hotel in Makkah", dropoff, dropoffPlaceholder: dropoff, messagePlaceholder: msg }}
        />
      </div>
    </section>
  );
}

/* ── Cave of Hira ───────────────────────────────────────────────────────── */
export function HiraView({ faqs, crumbs }: P) {
  const NIGHT = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: NIGHT }}>
        <Image src={MP.nour2024.src} alt={MP.nour2024.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{HIRA.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{HIRA.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{HIRA.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Jabal al-Nour Quote
            </a>
            <span className="text-sm text-white/75">≈11 km from the Haram · car waits while you visit</span>
          </div>
          <p className="mt-6 text-xs text-white/55">{MP.nour2024.caption}</p>
        </div>
      </section>

      <section aria-labelledby="plan-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="plan-h" kicker="A typical visit" title={HIRA.plan.heading} />
          <ol className="mt-8 divide-y divide-hairline rounded-2xl ring-1 ring-hairline">
            {HIRA.plan.rows.map((r) => (
              <li key={r.when} className="grid grid-cols-[8.5rem_1fr] gap-4 p-5 sm:grid-cols-[11rem_1fr]">
                <span className="flex items-center gap-2 font-bold" style={{ color: NIGHT }}>
                  <Clock className="size-4 text-brass" aria-hidden="true" /> {r.when}
                </span>
                <span className="text-ink-soft">{r.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="climb-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={MP.hiraCave} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <h2 id="climb-h" className="flex items-center gap-2 text-2xl font-bold text-ink sm:text-3xl">
              <Mountain className="size-7 text-brass" aria-hidden="true" /> {HIRA.climb.heading}
            </h2>
            <ul className="mt-6 space-y-3">
              {HIRA.climb.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink-soft">
                  <Check className="mt-0.5 size-5 shrink-0" style={{ color: NIGHT }} aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/makkah-to-jabal-thawr" label="Jabal Thawr" />
              <Chip href="/makkah/makkah-ziyarat-tour" label="Several sites in one trip" />
              <Chip href="/makkah/makkah-historical-sites-tour" label="Historical sites tour" />
            </div>
          </div>
        </div>
      </section>

      <QuoteSection
        title="Request your Jabal al-Nour quotation"
        text="Your hotel, the date, your start time, how many of you and whether you plan to climb."
        bg={NIGHT}
        wa="Hello! I'd like a quotation for a private car to Jabal al-Nour (Cave of Hira) and back."
        service="Makkah to Cave of Hira"
        dropoff="Jabal al-Nour (Cave of Hira)"
        msg="Start time, climbing or not, how long you want to stay"
      />
      <FaqList faqs={faqs} title="Cave of Hira questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Jabal Thawr ────────────────────────────────────────────────────────── */
export function ThawrView({ faqs, crumbs }: P) {
  const SAND = "#f3ede3";
  const RUST = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(SAND)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: RUST }}>{THAWR.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{THAWR.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{THAWR.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: RUST }}>
              <Send className="size-4" aria-hidden="true" /> Get a Jabal Thawr Quote
            </a>
          </div>
          <Pic p={MP.thawr} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" priority rounded="rounded-[2rem]" caption />
        </div>
      </section>

      <section aria-labelledby="cmp-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cmp-h" kicker="Two mountains" title={THAWR.compare.heading} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: RUST }}>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Compare</span></th>
                  <th scope="col" className="px-4 py-3">Jabal Thawr</th>
                  <th scope="col" className="px-4 py-3">Jabal al-Nour</th>
                </tr>
              </thead>
              <tbody>
                {THAWR.compare.rows.map((r) => (
                  <tr key={r.item} className="border-t border-hairline even:bg-offwhite">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.item}</th>
                    <td className="px-4 py-3 text-ink">{r.thawr}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.nour}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="tips-h" className="py-16" style={{ background: SAND }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Head id="tips-h" kicker="On the day" title={THAWR.tips.heading} />
            <ul className="mt-6 grid gap-3">
              {THAWR.tips.items.map((it) => (
                <li key={it} className="rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline">{it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/makkah-to-cave-of-hira" label="Jabal al-Nour" />
              <Chip href="/makkah/makkah-ziyarat-tour" label="Makkah Ziyarat tour" />
              <Chip href="/taxi-service/makkah" label="Rides around Makkah" />
            </div>
          </div>
          <Pic p={MP.nour} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      <QuoteSection
        title="Request your Jabal Thawr quotation"
        text="Your hotel, the date, start time, how many of you and whether you plan to climb."
        bg={RUST}
        wa="Hello! I'd like a quotation for a private car to Jabal Thawr and back."
        service="Makkah to Jabal Thawr"
        dropoff="Jabal Thawr"
        msg="Start time, climbing or not, other stops"
      />
      <FaqList faqs={faqs} title="Jabal Thawr questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Mina ───────────────────────────────────────────────────────────────── */
export function MinaView({ faqs, crumbs }: P) {
  const SLATE = "#0b1726";
  return (
    <>
      <section className={`pb-0 ${LIGHT_HERO_PAD}`} style={lightHeroBg("#f3ede3")}>
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MINA.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{MINA.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{MINA.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: SLATE }}>
            <Send className="size-4" aria-hidden="true" /> Get a Mina Quote
          </a>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-0 sm:px-6 lg:px-8">
          <Pic p={MP.minaTents} ratio="aspect-[21/9]" sizes="(min-width: 1024px) 72rem, 100vw" priority rounded="sm:rounded-t-3xl" />
        </div>
      </section>

      <section aria-labelledby="stops-h" className="py-16 text-white" style={{ background: SLATE }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="stops-h" kicker="In the valley" title={MINA.stops.heading} light />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {MINA.stops.items.map((s) => (
              <li key={s.name} className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                <div className="relative aspect-[4/3]">
                  <Image src={MP[s.photo].src} alt={MP[s.photo].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip href="/makkah/makkah-to-muzdalifah" label="Muzdalifah" light />
            <Chip href="/makkah/makkah-to-arafat" label="Arafat" light />
            <Chip href="/makkah/makkah-ziyarat-tour" label="Makkah Ziyarat tour" light />
          </div>
        </div>
      </section>

      <HajjNote text={MINA.hajjNote} />
      <QuoteSection
        title="Request your Mina quotation"
        text="Your hotel, the date, the time and how many of you. Add Muzdalifah and Arafat if you like."
        bg={SLATE}
        wa="Hello! I'd like a quotation for a private car to visit Mina."
        service="Makkah to Mina"
        dropoff="Mina"
        msg="Other stops, how long you want, a wheelchair"
      />
      <FaqList faqs={faqs} title="Mina questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Muzdalifah ─────────────────────────────────────────────────────────── */
export function MuzdalifahView({ faqs, crumbs }: P) {
  const DUSK = "#0b1726";
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: DUSK }}>
        <Image src={MP.muzdalifahDawn.src} alt={MP.muzdalifahDawn.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MUZDALIFAH.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{MUZDALIFAH.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{MUZDALIFAH.intro}</p>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brass-soft">
            <Send className="size-4" aria-hidden="true" /> Get a Hajj Sites Quote
          </a>
          <p className="mt-6 text-xs text-white/55">{MP.muzdalifahDawn.caption}</p>
        </div>
      </section>

      <section aria-labelledby="road-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="road-h" kicker="On the map" title={MUZDALIFAH.road.heading} />
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MUZDALIFAH.road.legs.map((l) => (
              <li key={l.place} className={`rounded-2xl p-5 ${l.here ? "text-white" : "bg-offwhite ring-1 ring-hairline"}`} style={l.here ? { background: DUSK } : undefined}>
                <MapPin className={`size-5 ${l.here ? "text-brass" : "text-brass"}`} aria-hidden="true" />
                <p className={`mt-2 text-lg font-bold ${l.here ? "" : "text-ink"}`}>{l.place}</p>
                <p className={`text-sm ${l.here ? "text-white/75" : "text-ink-soft"}`}>{l.km}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-muted">{MUZDALIFAH.road.note}</p>
        </div>
      </section>

      <section aria-labelledby="night-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="night-h" kicker="During Hajj" title={MUZDALIFAH.night.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{MUZDALIFAH.night.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/makkah-to-mina" label="Mina" />
              <Chip href="/makkah/makkah-to-arafat" label="Arafat" />
              <Chip href="/makkah/makkah-ziyarat-tour" label="Makkah Ziyarat tour" />
            </div>
          </div>
          <Pic p={MP.mashar} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <HajjNote text={MUZDALIFAH.hajjNote} />
      <QuoteSection
        title="Request your Hajj sites quotation"
        text="Your hotel, the date, the time and the stops: Muzdalifah alone or with Mina and Arafat."
        bg={DUSK}
        wa="Hello! I'd like a quotation for a private car to Muzdalifah, Mina and Arafat."
        service="Makkah to Muzdalifah"
        dropoff="Muzdalifah"
        msg="Other stops, how long you want, a wheelchair"
      />
      <FaqList faqs={faqs} title="Muzdalifah questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Arafat ─────────────────────────────────────────────────────────────── */
export function ArafatView({ faqs, crumbs }: P) {
  const WARM = "#f3ede3";
  const OCHRE = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(WARM)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: OCHRE }}>
              <Sun className="size-4" aria-hidden="true" /> {ARAFAT.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{ARAFAT.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{ARAFAT.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: OCHRE }}>
                <Send className="size-4" aria-hidden="true" /> Get an Arafat Quote
              </a>
              <span className="text-sm text-ink-muted">≈30 km from the Haram</span>
            </div>
          </div>
          <Pic p={MP.arafat} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
        </div>
      </section>

      <section aria-labelledby="two-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="two-h" kicker="The plain" title={ARAFAT.stops.heading} />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {ARAFAT.stops.items.map((s) => (
              <li key={s.name} className="grid grid-cols-1 overflow-hidden rounded-3xl ring-1 ring-hairline sm:grid-cols-[1fr_1.1fr]">
                <div className="relative aspect-[4/3] sm:aspect-auto">
                  <Image src={MP[s.photo].src} alt={MP[s.photo].alt} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-3xl font-bold" style={{ color: OCHRE }}>{s.km}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="heat-h" className="py-16" style={{ background: WARM }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="heat-h" kicker="Checklist" title={ARAFAT.heat.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {ARAFAT.heat.items.map((it) => (
              <li key={it} className="flex gap-3 rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0" style={{ color: OCHRE }} aria-hidden="true" /> {it}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip href="/makkah/makkah-to-mina" label="Mina" />
            <Chip href="/makkah/makkah-to-muzdalifah" label="Muzdalifah" />
            <Chip href="/makkah/makkah-ziyarat-tour" label="Makkah Ziyarat tour" />
          </div>
        </div>
      </section>

      <HajjNote text={ARAFAT.hajjNote} />
      <QuoteSection
        title="Request your Arafat quotation"
        text="Your hotel, the date, the time and how many of you. Add Mina and Muzdalifah on the way if you like."
        bg={OCHRE}
        wa="Hello! I'd like a quotation for a private car to Arafat and Jabal al-Rahmah."
        service="Makkah to Arafat"
        dropoff="Arafat (Jabal al-Rahmah)"
        msg="Other stops, how long you want, a wheelchair"
      />
      <FaqList faqs={faqs} title="Arafat questions" bg="bg-offwhite" />
    </>
  );
}

/* ── Historical sites tour ──────────────────────────────────────────────── */
export function HeritageView({ faqs, crumbs }: P) {
  const STONE = "#0b1726";
  return (
    <>
      <section className="text-white" style={{ background: STONE }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass">
              <Landmark className="size-4" aria-hidden="true" /> {HERITAGE.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{HERITAGE.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{HERITAGE.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Plan My Heritage Tour
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Pic p={MP.mualla} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 22vw, 50vw" priority rounded="rounded-2xl" />
            <Pic p={MP.arches} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 22vw, 50vw" priority rounded="rounded-2xl" />
          </div>
        </div>
      </section>

      <section aria-labelledby="places-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="places-h" kicker="Choose your stops" title={HERITAGE.stops.heading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {HERITAGE.stops.items.map((s) => (
              <li key={s.name} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl sm:size-28" style={{ background: "#e7e2d8" }}>
                  {s.photo ? (
                    <Image src={MP[s.photo].src} alt={MP[s.photo].alt} fill sizes="112px" className="object-cover" />
                  ) : (
                    <Landmark className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-[#c8a96b]" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-brass">{s.km}</p>
                  <h3 className="font-bold text-ink">{s.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{HERITAGE.stops.note}</p>
        </div>
      </section>

      <section aria-labelledby="vs-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl rounded-3xl px-6 py-10 text-center ring-1 ring-hairline sm:px-10">
          <h2 id="vs-h" className="text-2xl font-bold text-ink">{HERITAGE.versus.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink-soft">{HERITAGE.versus.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Chip href="/makkah/makkah-ziyarat-tour" label="Makkah Ziyarat tour" />
            <Chip href="/makkah/makkah-to-cave-of-hira" label="Jabal al-Nour" />
            <Chip href="/taxi-service/makkah" label="Rides around Makkah" />
          </div>
        </div>
      </section>

      <QuoteSection
        title="Request your heritage tour quotation"
        text="Your hotel, the date, start time, how many of you and the places you would like to see."
        bg={STONE}
        wa="Hello! I'd like a quotation for a Makkah historical sites tour by private car."
        service="Makkah historical sites tour"
        dropoff="Historical sites in Makkah"
        msg="Which places, start time, how long you have"
        sectionBg="bg-offwhite"
      />
      <FaqList faqs={faqs} title="Historical sites tour questions" />
    </>
  );
}
