import Image from "next/image";
import { Ambulance, ArrowRight, Check, Flame, Headset, MessageCircle, Send, ShieldAlert, Siren, Stethoscope, Users } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { MakkahHeat, MakkahPrayerDay } from "@/components/makkah/MakkahToday";
import { CityEmergency, type EmergencyItem } from "@/components/city-transfer/CityEmergency";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { MP } from "@/data/makkah-photos";
import { TAXI_MKK as c } from "@/data/makkah-pages/taxi-makkah";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/** /taxi-service/makkah — "journey table" layout: split hero, journeys table,
 * Haram access note, who books, checklist, vehicles strip, links, quote, FAQs. */

const MAROON = "#0b1726";
const SAND = "#f3ede3";
const WA = "Hello! I'd like a quotation for a private transfer in Makkah.";

/** Pilgrim-focused emergency numbers (checked 20 Dec 2026): 911 unified in the Makkah region; 997 Saudi Red Crescent;
 * 937 Ministry of Health call centre, 24/7, multilingual (moh.gov.sa); 1966 Ministry of Hajj and Umrah pilgrim care
 * centre, 24/7 in 11 languages, inside the Kingdom (haj.gov.sa); 999 police; 998 Civil Defense (cst.gov.sa). */
const MAKKAH_SOS: EmergencyItem[] = [
  { num: "911", name: "Unified emergency number", note: "Police, ambulance and fire in Makkah", icon: Siren, main: true },
  { num: "997", name: "Ambulance", note: "Saudi Red Crescent", icon: Ambulance },
  { num: "937", name: "Health line", note: "Ministry of Health, medical advice 24/7", icon: Stethoscope },
  { num: "1966", name: "Pilgrim care", note: "Ministry of Hajj and Umrah, 11 languages", icon: Headset },
  { num: "999", name: "Police", icon: ShieldAlert },
  { num: "998", name: "Civil Defense", note: "Fire and rescue", icon: Flame },
];

export function MakkahTaxiView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Split hero */}
      <section className="text-white" style={{ background: MAROON }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pt-36">
          <div>
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> Get a Makkah Quote
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95">
                <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a href="#journeys" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                Common journeys <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image src={MP.plaza.src} alt={MP.plaza.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-2 text-xs text-white/60">{MP.plaza.caption}</p>
          </div>
        </div>
      </section>

      {/* Journeys table */}
      <section id="journeys" aria-labelledby="journeys-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="journeys-h" kicker="By road" title={c.journeys.heading} intro={c.journeys.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white/80" style={{ background: MAROON }}>
                  <th scope="col" className="px-4 py-3">Journey</th>
                  <th scope="col" className="px-4 py-3">Distance</th>
                  <th scope="col" className="px-4 py-3">Good to know</th>
                </tr>
              </thead>
              <tbody>
                {c.journeys.rows.map((r) => (
                  <tr key={r.journey} className="border-b border-hairline last:border-0 even:bg-offwhite">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.journey}</th>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink">{r.km}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Haram note + who books */}
      <section aria-labelledby="haram-h" className="py-16" style={{ background: SAND }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Pic p={MP.arches} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          </div>
          <div>
            <Head id="haram-h" kicker="Around the mosque" title={c.haram.heading} intro={c.haram.text} />
            <div className="mt-5">
              <Chip href={c.haram.link.href} label={c.haram.link.label} />
            </div>
            <h3 className="mt-10 text-xl font-bold text-ink">{c.who.heading}</h3>
            <ul className="mt-4 space-y-3">
              {c.who.items.map((w) => (
                <li key={w.title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <Users className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <span className="block font-bold text-ink">{w.title}</span>
                    <span className="block text-sm text-ink-soft">{w.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The day at the Haram (prayer times) + heat (weather) */}
      <MakkahPrayerDay />
      <MakkahHeat />

      {/* Checklist + vehicles */}
      <section aria-labelledby="check-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: MAROON }}>
            <h2 id="check-h" className="text-2xl font-bold">{c.checklist.heading}</h2>
            <ul className="mt-5 space-y-3">
              {c.checklist.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink">Vehicles</h2>
            <p className="mt-2 text-ink-soft">The vehicle is agreed in your quotation.</p>
            <ul className="mt-5 divide-y divide-hairline rounded-2xl ring-1 ring-hairline">
              {vehicles.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <span className="font-bold text-ink">{v.name}</span>
                  <span className="text-ink-soft">{v.passengers} · {v.luggage}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">Child seats can be requested. Tell us how many you need and the children&apos;s ages so availability can be confirmed.</p>
          </div>
        </div>
      </section>

      {/* Emergency numbers for pilgrims */}
      <CityEmergency
        city="Makkah"
        dark={MAROON}
        wa={WA}
        items={MAKKAH_SOS}
        Head={<Head id="sos-h" kicker="For pilgrims and visitors" title="Emergency and help numbers in Makkah" />}
        intro="Free to call from any phone in Saudi Arabia. Tap a number to call it. For an emergency, call 911. For health questions or help with your Umrah, the 937 and 1966 lines answer around the clock in several languages."
        footnote="Lost someone in the crowds at the Haram? Agree a meeting point before you go in, such as a numbered gate, and keep your hotel's name and address on your phone."
      />

      {/* More + quote */}
      <section aria-labelledby="more-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-h" className="text-xl font-bold text-ink">Other journeys from Makkah</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.more.map((l) => (
              <Chip key={l.href} href={l.href} label={l.label} />
            ))}
          </div>
          <div className="mt-12">
            <QuotePanel
              title="Request your Makkah quotation"
              text="Pickup, destination, date and passengers are enough to start."
              bg={MAROON}
              wa={WA}
              form={{ serviceType: "Makkah transfer", city: "Makkah", pickup: "Makkah", dropoffPlaceholder: "e.g. Haram area, Masjid Aisha, Jeddah", messagePlaceholder: "Stops, a return trip, luggage, child seats" }}
            />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Makkah transfer questions" />
    </>
  );
}
