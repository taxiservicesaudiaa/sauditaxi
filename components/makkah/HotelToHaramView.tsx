import { HeartHandshake, MapPin, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { H2H as c } from "@/data/makkah-pages/hotel-to-haram";
import { Chip, FaqList, Head, Pic, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/** /makkah/makkah-hotel-to-haram-transfer — "district distances" layout: light
 * hero with photo mosaic, distance cards, numbered day flow on a dark band,
 * older-parents checklist beside a photo, links, quote, FAQs. */

const OLIVE = "#0b1726";
const CREAM = "#f3ede3";

export function HotelToHaramView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg(CREAM)}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <a href="#quote" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:opacity-90" style={{ background: OLIVE }}>
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Pic p={MP.marwa} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" priority />
            </div>
            <Pic p={MP.plaza} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, 50vw" rounded="rounded-2xl" />
            <Pic p={MP.arches} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, 50vw" rounded="rounded-2xl" />
          </div>
        </div>
      </section>

      <section aria-labelledby="dist-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dist-h" kicker="Your hotel" title={c.districts.heading} intro={c.districts.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.districts.rows.map((r) => (
              <li key={r.area} className="rounded-2xl p-5 ring-1 ring-hairline" style={{ background: CREAM }}>
                <MapPin className="size-5 text-brass" aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold text-ink">{r.km}</p>
                <h3 className="mt-1 font-bold text-ink">{r.area}</h3>
                <p className="mt-2 text-sm text-ink-soft">{r.tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="day-h" className="py-16 text-white" style={{ background: OLIVE }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker="The routine" title={c.day.heading} light />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.day.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="text-3xl font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="eld-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <Pic p={MP.courtyard} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <h2 id="eld-h" className="flex items-center gap-2 text-2xl font-bold text-ink">
              <HeartHandshake className="size-6 text-brass" aria-hidden="true" /> {c.elderly.heading}
            </h2>
            <ul className="mt-5 space-y-3">
              {c.elderly.items.map((it) => (
                <li key={it} className="rounded-xl p-4 text-ink-soft" style={{ background: CREAM }}>{it}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {c.related.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: CREAM }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title="Request your hotel to Haram quotation"
            text="Your hotel, the times you want to go and return, and how many of you are travelling."
            bg={OLIVE}
            wa="Hello! I'd like a quotation for rides between my Makkah hotel and the Haram."
            form={{ serviceType: "Makkah hotel to Haram", city: "Makkah", pickup: "Hotel in Makkah", dropoff: "Haram area", dropoffPlaceholder: "Haram area", messagePlaceholder: "Days and prayer times, a wheelchair or walker, the number of trips" }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Hotel to Haram questions" />
    </>
  );
}
