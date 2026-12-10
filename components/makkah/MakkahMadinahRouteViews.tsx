import Image from "next/image";
import { Check, Luggage, Send, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MAKKAH_TO_MADINAH as MM, MADINAH_TO_MAKKAH as DM } from "@/data/makkah-pages/makkah-madinah-routes";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * Makkah ⇄ Madinah route pages (report 82), each with its own layout:
 *  - MakkahToMadinahView: "two mosques" split-photo hero with a distance badge,
 *    checkout-day timeline, car vs train table, checklist beside the train photo.
 *  - MadinahToMakkahView: light hero with the Dhul Hulaifah photo, a vertical
 *    kilometre line with the miqat highlighted, ihram packing list on a dark band.
 */

export function MakkahToMadinahView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const GREEN = "#0b1726";
  const SAND = "#f3ede3";
  return (
    <>
      <section className="pt-24 text-white sm:pt-28" style={{ background: GREEN }}>
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-1 px-0 sm:gap-2 sm:px-6 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden sm:rounded-l-3xl">
            <Image src={MP.marwa.src} alt={MP.marwa.alt} fill priority sizes="(min-width: 1024px) 560px, 50vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold">Makkah</span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden sm:rounded-r-3xl">
            <Image src={MP.nabawi.src} alt={MP.nabawi.alt} fill priority sizes="(min-width: 1024px) 560px, 50vw" className="object-cover" />
            <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold">Madinah</span>
          </div>
          <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 text-center shadow-xl sm:size-32" style={{ background: GREEN, borderColor: SAND }}>
            <span className="text-xl font-bold sm:text-2xl">≈440</span>
            <span className="text-[11px] uppercase tracking-wider text-brass">km by road</span>
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-8 text-center sm:px-6">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} onDark /></div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{MM.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{MM.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{MM.intro}</p>
          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {MM.facts.map((f) => (
              <li key={f.label} className="rounded-full border border-white/20 px-4 py-2 text-sm">
                <span className="text-white/65">{f.label}:</span> <strong>{f.value}</strong>
              </li>
            ))}
          </ul>
          <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Get a Makkah to Madinah Quote
          </a>
          <p className="mt-4 text-xs text-white/50">{MP.marwa.caption} · {MP.nabawi.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-madinah" path="/routes/makkah-to-madinah" schema={false} />

      <section aria-labelledby="day-h" className="py-16" style={{ background: SAND }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker="The day" title={MM.day.heading} />
          <ol className="mt-10 grid gap-6 border-t-2 border-dashed pt-8 sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "#c8a96b" }}>
            {MM.day.steps.map((s) => (
              <li key={s.title} className="relative">
                <span className="absolute -top-[42px] left-0 size-4 rounded-full border-4" style={{ background: SAND, borderColor: GREEN }} aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-wider text-brass">{s.time}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="cmp-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cmp-h" kicker="Car or train" title={MM.compare.heading} intro={MM.compare.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide">
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink-muted"><span className="sr-only">Part of the journey</span></th>
                  <th scope="col" className="px-4 py-3 text-white" style={{ background: GREEN }}>Private car</th>
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink"><TrainFront className="mr-1 inline size-4" aria-hidden="true" />Haramain train</th>
                </tr>
              </thead>
              <tbody>
                {MM.compare.rows.map((r) => (
                  <tr key={r.item} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.item}</th>
                    <td className="px-4 py-3 font-medium text-ink" style={{ background: "#f3ede3" }}>{r.car}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.train}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            {MM.compare.note}
            <Chip href="/makkah/makkah-train-station-to-haram-hotels" label="Makkah station to Haram hotels" />
          </p>
        </div>
      </section>

      <section aria-labelledby="chk-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 id="chk-h" className="flex items-center gap-2 text-2xl font-bold text-ink sm:text-3xl">
              <Luggage className="size-7 text-brass" aria-hidden="true" /> {MM.checklist.heading}
            </h2>
            <ul className="mt-6 space-y-3">
              {MM.checklist.items.map((it) => (
                <li key={it} className="flex gap-3 rounded-xl bg-white p-4 text-ink-soft ring-1 ring-hairline">
                  <Check className="mt-0.5 size-5 shrink-0" style={{ color: GREEN }} aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/airport-transfer/madinah-airport" label="Madinah Airport transfers" />
              <Chip href="/cities/madinah" label="Getting around Madinah" />
              <Chip href="/routes/madinah-to-makkah" label="Madinah to Makkah" />
              <Chip href="/distance/makkah-to-madinah-distance" label="Makkah to Madinah distance" />
            </div>
          </div>
          <Pic p={MP.nabawiGate} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title="Request your Makkah to Madinah quotation"
            text="Your Makkah hotel, your Madinah hotel, the date and how many of you are travelling, with your bags."
            bg={GREEN}
            wa="Hello! I'd like a quotation for a private transfer from Makkah to Madinah."
            form={{ serviceType: "Makkah to Madinah transfer", route: "makkah-to-madinah", pickup: "Makkah", dropoff: "Madinah", dropoffPlaceholder: "Your hotel in Madinah, or Madinah Airport", messagePlaceholder: "Number of bags and Zamzam, a wheelchair, child seats" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Makkah to Madinah questions" bg="bg-offwhite" />
    </>
  );
}

export function MadinahToMakkahView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const PLUM = "#0b1726";
  const IVORY = "#f3ede3";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(IVORY)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{DM.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{DM.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{DM.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: PLUM }}>
                <Send className="size-4" aria-hidden="true" /> Get a Madinah to Makkah Quote
              </a>
              <span className="text-sm text-ink-muted">≈440 km · 4½–5 hours + miqat</span>
            </div>
          </div>
          <figure className="relative m-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={MP.dhulHulaifah.src} alt={MP.dhulHulaifah.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-white px-5 py-3 text-sm shadow-lg ring-1 ring-hairline">
              <strong className="text-ink">{MP.dhulHulaifah.caption}</strong>
              <span className="block text-ink-muted">About 14 km from the Prophet&apos;s Mosque</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <RouteVehicleFares slug="madinah-to-makkah" path="/routes/madinah-to-makkah" />

      <section aria-labelledby="route-h" className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Head id="route-h" kicker="Kilometre by kilometre" title={DM.route.heading} />
            <ol className="relative mt-8 space-y-6 border-l-2 pl-8" style={{ borderColor: "#e7e2d8" }}>
              {DM.route.legs.map((l) => (
                <li key={l.place} className="relative">
                  <span
                    className="absolute -left-[42px] top-1 flex size-5 items-center justify-center rounded-full ring-4 ring-white"
                    style={{ background: l.miqat ? "#c8a96b" : PLUM }}
                    aria-hidden="true"
                  />
                  <div className={l.miqat ? "rounded-2xl p-5 ring-1" : ""} style={l.miqat ? { background: IVORY, borderColor: "#e7e2d8" } : undefined}>
                    <p className="text-sm font-bold text-brass">{l.km}</p>
                    <h3 className="text-lg font-bold text-ink">
                      {l.place}
                      {l.miqat ? <span className="ml-2 rounded-full bg-white px-2 py-0.5 align-middle text-xs font-semibold text-ink ring-1 ring-hairline">Miqat</span> : null}
                    </h3>
                    <p className="mt-1 text-ink-soft">{l.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-ink-muted">{DM.route.note}</p>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Pic p={MP.aerial} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          </div>
        </div>
      </section>

      <section aria-labelledby="ihram-h" className="py-16 text-white" style={{ background: PLUM }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Head id="ihram-h" kicker="Checklist" title={DM.ihram.heading} light />
            <ul className="mt-6 space-y-3">
              {DM.ihram.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-white/10 pb-3 text-white/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
            <TrainFront className="size-7 text-brass" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-bold">Going by train instead?</h3>
            <p className="mt-2 leading-relaxed text-white/80">{DM.trainNote}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href="/makkah/makkah-train-station-to-haram-hotels" label="Makkah station to your hotel" light />
              <Chip href="/distance/madinah-to-makkah-distance" label="Madinah to Makkah distance" light />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: IVORY }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Also useful:</span>
            <Chip href="/airport-transfer/madinah-airport" label="From Madinah Airport" />
            <Chip href="/makkah/makkah-hotel-to-haram-transfer" label="Hotel to Haram in Makkah" />
            <Chip href="/routes/makkah-to-madinah" label="Makkah to Madinah" />
          </div>
          <QuotePanel
            title="Request your Madinah to Makkah quotation"
            text="Your Madinah pickup, your Makkah hotel, the date, passengers and bags, and whether you need the miqat stop."
            bg={PLUM}
            wa="Hello! I'd like a quotation for a private transfer from Madinah to Makkah with a stop at Dhul Hulaifah."
            form={{ serviceType: "Madinah to Makkah transfer", route: "madinah-to-makkah", pickup: "Madinah", dropoff: "Makkah", dropoffPlaceholder: "Your hotel in Makkah", messagePlaceholder: "Miqat stop at Dhul Hulaifah, bags, child seats" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Madinah to Makkah questions" />
    </>
  );
}
