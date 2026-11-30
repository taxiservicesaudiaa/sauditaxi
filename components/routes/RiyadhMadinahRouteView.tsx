import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, CheckCircle2, Clock, Coffee, Luggage, MapPin, MessageCircle, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { whatsappLink } from "@/lib/site";
import { RM as c } from "@/data/riyadh-to-madinah-route";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { JORDAN_PHOTOS } from "@/data/jordan-border-page";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /routes/riyadh-to-madinah (report 91). "Two cities" layout in the brand palette: dark hero pairing
 * the Riyadh skyline and the Prophet's Mosque with a brass distance line, a large-number fact row,
 * three journey stages, benefit tiles, photo-overlay audience cards, a pre-travel list, the road story
 * with the Highway 65 photo, Madinah destination cards, vehicle rows, the Makkah continuation card,
 * booking steps, related links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const WA = "Hello! I'd like a quotation for a private transfer from Riyadh to Madinah.";
const PH = { plaza: MED_PHOTOS.plaza, aerial: MED_PHOTOS.aerial, quba: MED_PHOTOS.quba, uhud: MED_PHOTOS.uhud, qiblatain: MED_PHOTOS.qiblatain, riyadh: RIYADH_PHOTOS.skyline } as const;
const PREP_ICON = [Clock, Luggage, Send, Baby, MapPin, Coffee];

export function RiyadhMadinahRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: two cities joined by the road */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Riyadh to Madinah Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            <figure className="m-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image src={RIYADH_PHOTOS.skyline.src} alt={RIYADH_PHOTOS.skyline.alt} fill priority sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-midnight/85 px-3 py-1 text-xs font-bold">Riyadh</span>
              </div>
            </figure>
            <div className="flex items-center justify-center gap-3 md:flex-col" aria-hidden="true">
              <span className="h-0.5 w-10 border-t-2 border-dashed border-brass md:h-10 md:w-0 md:border-l-2 md:border-t-0" />
              <span className="whitespace-nowrap rounded-full border border-brass px-3 py-1 text-xs font-bold text-brass">≈825–830 km</span>
              <span className="h-0.5 w-10 border-t-2 border-dashed border-brass md:h-10 md:w-0 md:border-l-2 md:border-t-0" />
            </div>
            <figure className="m-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image src={MED_PHOTOS.plaza.src} alt={MED_PHOTOS.plaza.alt} fill priority sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-midnight/85 px-3 py-1 text-xs font-bold">Madinah</span>
              </div>
            </figure>
          </div>
          <p className="mt-3 text-xs text-white/55">{RIYADH_PHOTOS.skyline.caption} · {MED_PHOTOS.plaza.caption}</p>
        </div>
      </section>

      {/* Journey at a glance */}
      <section aria-label="Journey at a glance" className="border-b border-hairline bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {c.facts.map((f, i) => (
            <div key={f.k} className={`py-6 ${i % 2 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-hairline lg:pl-6" : ""}`}>
              <dt className="text-xs font-bold uppercase tracking-wider text-ink-muted">{f.k}</dt>
              <dd className="mt-1 text-2xl font-bold text-ink sm:text-3xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Stages */}
      <section aria-labelledby="st-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker="Three stages" title={c.stages.heading} />
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {c.stages.items.map((s) => (
              <li key={s.n} className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <span className="text-6xl font-bold leading-none text-sand-soft" aria-hidden="true">{s.n}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="bn-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bn-h" kicker="Why private" title={c.benefits.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.items.map((b) => (
              <li key={b.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <CheckCircle2 className="size-6 text-brass" aria-hidden="true" />
                <h3 className="mt-3 font-bold text-ink">{b.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Audience */}
      <section aria-labelledby="au-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="au-h" kicker="Travellers" title={c.audience.heading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.audience.items.map((a) => {
              const ph = PH[a.photo];
              return (
                <li key={a.title} className="relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white">
                  <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="-z-10 object-cover" />
                  <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to top, rgba(11,23,38,0.95) 0%, rgba(11,23,38,0.55) 55%, rgba(11,23,38,0.1) 100%)" }} />
                  <h3 className="text-xl font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{a.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Before travelling */}
      <section aria-labelledby="pr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker="Planning" title={c.prepare.heading} />
          <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {c.prepare.items.map((p, i) => {
              const Icon = PREP_ICON[i] ?? CheckCircle2;
              return (
                <li key={p.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-brass" style={{ background: MID }}><Icon className="size-5" aria-hidden="true" /></span>
                  <span>
                    <span className="block font-bold text-ink">{p.title}</span>
                    <span className="block text-ink-soft">{p.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Road story */}
      <section aria-labelledby="rd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div>
            <Head id="rd-h" kicker="Across Najd and Al-Qassim" title={c.road.heading} light />
            {c.road.paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-white/85">{p}</p>)}
            <p className="mt-6 rounded-2xl border border-white/15 p-4 text-sm text-white/75">{c.road.tolls}</p>
          </div>
          <div className="self-center">
            <Pic p={JORDAN_PHOTOS.highway} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
          </div>
        </div>
      </section>

      {/* Madinah destinations */}
      <section aria-labelledby="md-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="md-h" kicker="Madinah" title={c.madinah.heading} intro={c.madinah.intro} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.madinah.items.map((d) => {
              const ph = PH[d.photo];
              return (
                <li key={d.name} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]"><Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{d.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {vehicles.map((v) => (
              <li key={v.id} className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-white p-4 ring-1 ring-hairline sm:flex-nowrap">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-offwhite"><Car className="size-6 text-midnight" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-ink">{v.name}</span>
                  <span className="block text-xs text-ink-muted">{v.examples}</span>
                </span>
                <span className="w-full text-sm text-ink sm:w-auto sm:shrink-0 sm:text-right">
                  <span className="flex items-center gap-1.5 sm:justify-end"><Users className="size-4 text-brass" aria-hidden="true" /> {v.passengers}</span>
                  <span className="flex items-center gap-1.5 sm:justify-end"><Luggage className="size-4 text-brass" aria-hidden="true" /> {v.luggage}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Continuing to Makkah */}
      <section aria-labelledby="mk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl ring-1 ring-hairline md:grid-cols-[1fr_1.2fr]">
            <div className="relative min-h-[14rem]"><Image src={MED_PHOTOS.aerial.src} alt={MED_PHOTOS.aerial.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" /></div>
            <div className="flex flex-col justify-center bg-offwhite p-6 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Onward journey</p>
              <h2 id="mk-h" className="mt-2 text-2xl font-bold text-ink">{c.makkah.heading}</h2>
              <p className="mt-3 text-ink-soft">{c.makkah.text}</p>
              <Link href={c.makkah.href} className="mt-6 inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: MID }}>
                {c.makkah.label} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="bk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline lg:flex-col">
                <span className="text-3xl font-bold leading-none text-brass">{i + 1}</span>
                <span>
                  <span className="block font-bold text-ink">{s.title}</span>
                  <span className="block text-sm text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            <Chip href="/routes/madinah-to-riyadh" label="Madinah to Riyadh" />
            <Chip href="/routes/riyadh-to-makkah" label="Riyadh to Makkah" />
            <Chip href="/routes/riyadh-to-qassim" label="Riyadh to Qassim" />
            <Chip href="/taxi-service/riyadh" label="Transfers in Riyadh" />
            <Chip href="/taxi-service/madinah" label="Transfers in Madinah" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            form={{
              serviceType: "Riyadh to Madinah transfer",
              route: "riyadh-to-madinah",
              pickup: "Riyadh",
              dropoff: "Madinah",
              dropoffPlaceholder: "Your hotel or address in Madinah",
              messagePlaceholder: "Exact pickup address, number of suitcases and cabin bags, child seats (with ages), any stops you'd like",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Madinah questions" bg="bg-offwhite" />
    </>
  );
}
