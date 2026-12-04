import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Banknote, Check, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { siteConfig, whatsappLink } from "@/lib/site";
import { K2R as c, K2R_PHOTOS as P } from "@/data/kuwait-to-riyadh-route";
import { KUWAIT_FARE as F, KUWAIT_INCLUDED } from "@/data/riyadh-to-kuwait-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /routes/kuwait-city-to-riyadh (report 110). "Kilometre markers" layout in the brand palette: a dark hero with the
 * Liberation Tower in an arched frame, three answer cards (how far, how long, how much), a pickup photo pair with a
 * measured-distance table, the drive as a vertical road strip with kilometre markers and photos, a sand "entering
 * Saudi Arabia" checklist, a brass fare band, Riyadh drop-offs, why-not-fly, the 24/7 band, onward links, the quote
 * panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private car from Kuwait to Riyadh.";

const LINKS = [
  { href: "/routes/riyadh-to-kuwait-city", title: "Riyadh to Kuwait", text: "The trip the other way, same fare" },
  { href: "/border-transfers/kuwait-border", title: "Kuwait border transfers", text: "More on the Nuwaiseeb / Al Khafji crossing" },
  { href: "/routes/kuwait-city-to-dammam", title: "Kuwait City to Dammam", text: "Going to the Eastern Province instead" },
  { href: "/routes/kuwait-airport-to-dammam", title: "Kuwait Airport to Dammam", text: "Straight from a KWI arrival" },
  { href: "/routes/bahrain-to-riyadh", title: "Bahrain to Riyadh", text: "Another Gulf capital to Riyadh by road" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "If your trip ends with a flight from RUH" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Getting around once you've arrived" },
  { href: "/distance/kuwait-city-to-riyadh-distance", title: "Kuwait to Riyadh distance", text: "Kilometres and driving time only" },
];

export function KuwaitRiyadhRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const photos = { gulfRoad: P.gulfRoad, highway40: P.highway40, riyadh: P.riyadh };
  return (
    <>
      {/* Hero: dark, arched photo */}
      <section className="relative overflow-hidden text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:pt-40">
          <div className="pb-4">
            <Breadcrumbs items={crumbs} onDark />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> Book Kuwait to Riyadh
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
              </a>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">From <span className="text-brass">{F.price}</span> per car · pay on arrival</span>
            </div>
          </div>
          <figure className="m-0 mx-auto w-full max-w-sm">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-4" style={{ borderColor: BRASS }}>
              <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-center text-xs text-white/60">{P.hero.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Three answers */}
      <section aria-labelledby="qa-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="qa-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Kuwait to Riyadh: the three things people ask</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.answers.map((a) => (
              <li key={a.q} className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <p className="text-sm font-bold uppercase tracking-wider text-brass">{a.q}</p>
                <p className="mt-2 text-3xl font-black tracking-tight text-ink">{a.a}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-4xl text-lg leading-relaxed text-ink-soft">{c.summary}</p>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker="Pickups" title={c.pickups.heading} intro={c.pickups.intro} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><Pic p={P.marina} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" caption /></div>
              <Pic p={P.salmiya} ratio="aspect-square" sizes="(min-width: 1024px) 25vw, 50vw" caption />
              <Pic p={P.mubarakiya} ratio="aspect-square" sizes="(min-width: 1024px) 25vw, 50vw" caption />
            </div>
            <div>
              <div className="overflow-hidden rounded-2xl ring-1 ring-hairline">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                      <th scope="col" className="px-4 py-3">Pickup in Kuwait</th>
                      <th scope="col" className="px-4 py-3">To central Riyadh</th>
                      <th scope="col" className="px-4 py-3">Driving</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.pickups.rows.map((r, i) => (
                      <tr key={r.area} className={i % 2 ? "bg-sand/60" : "bg-white"}>
                        <th scope="row" className="px-4 py-3 font-semibold text-ink">{r.area}</th>
                        <td className="whitespace-nowrap px-4 py-3 text-ink">{r.km}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-ink-soft">{r.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-ink-muted">{c.pickups.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kilometre markers */}
      <section aria-labelledby="km-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="km-h" kicker="The drive" title={c.markers.heading} intro={c.markers.intro} />
          <ol className="relative mt-10 space-y-8 border-l-4 border-dashed pl-8 sm:pl-12" style={{ borderColor: MID }}>
            {c.markers.items.map((m) => {
              const p = m.photo ? photos[m.photo] : null;
              return (
                <li key={m.km} className="relative">
                  <span className="absolute -left-[3.15rem] top-0 flex h-9 min-w-[4.5rem] items-center justify-center rounded-md px-2 text-xs font-black text-midnight shadow sm:-left-[4.2rem]" style={{ background: BRASS }}>
                    {m.km} km
                  </span>
                  <div className={`grid gap-5 rounded-3xl bg-white p-5 sm:p-6 ${p ? "md:grid-cols-[1fr_0.9fr]" : ""}`}>
                    <div className="pt-6 sm:pt-0">
                      <h3 className="text-lg font-bold text-ink">{m.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{m.text}</p>
                    </div>
                    {p ? <Pic p={p} ratio="aspect-[16/10]" rounded="rounded-2xl" sizes="(min-width: 768px) 40vw, 100vw" caption /> : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Entering Saudi Arabia */}
      <section aria-labelledby="en-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="en-h" kicker="Documents" title={c.entry.heading} intro={c.entry.intro} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.entry.items.map((x, i) => (
                <li key={x.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                  <span className="flex size-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                  <h3 className="mt-3 font-bold text-ink">{x.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.text}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="font-bold text-brass">At the border, your driver</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {c.entry.driver.map((x) => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {x}</li>)}
              </ul>
              <p className="mt-6 text-xs text-white/60">Official sources:</p>
              <ul className="mt-2 space-y-2">
                {c.entry.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-brass underline-offset-4 hover:text-brass">
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fare band */}
      <section aria-labelledby="fr-h" className="py-16" style={{ background: BRASS }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="text-midnight">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-midnight/70">Price</p>
            <h2 id="fr-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.fare.heading}</h2>
            <p className="mt-3 text-midnight/85">{c.fare.intro}</p>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-midnight/70">From</p>
            <p className="text-6xl font-black tracking-tight">{F.price}</p>
            <p className="mt-1 font-semibold">{F.sar} · {F.car}</p>
            <p className="mt-4 flex items-center gap-2 text-sm"><Users className="size-4" aria-hidden="true" /> {F.pax}</p>
            <p className="mt-2 flex items-start gap-2 text-sm"><Banknote className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {F.pay}</p>
            <p className="mt-4 text-sm text-midnight/75">{F.other}</p>
          </div>
          <ul className="grid gap-3 rounded-3xl bg-white p-6 sm:grid-cols-2 sm:p-8">
            {KUWAIT_INCLUDED.map((x) => (
              <li key={x} className="flex items-start gap-2 text-sm text-ink">
                <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Riyadh drop-offs + fly */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <Head id="dr-h" kicker="Drop-offs" title={c.dropoffs.heading} intro={c.dropoffs.intro} />
              <ul className="mt-6 divide-y divide-hairline rounded-2xl bg-white ring-1 ring-hairline">
                {c.dropoffs.items.map((d) => (
                  <li key={d.area} className="flex items-center justify-between gap-4 px-5 py-4">
                    <span className="flex items-start gap-2 font-semibold text-ink"><MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {d.area}</span>
                    <span className="whitespace-nowrap text-sm text-ink-muted">{d.km}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-soft">{c.dropoffs.note}</p>
            </div>
            <div>
              <Pic p={P.kafd} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
              <div className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-hairline">
                <h2 className="text-xl font-bold text-ink">{c.fly.heading}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{c.fly.text}</p>
              </div>
            </div>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {c.good.map((g) => (
              <li key={g.title} className="rounded-2xl border-l-4 bg-white p-5" style={{ borderColor: BRASS }}>
                <h3 className="font-bold text-ink">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 24/7 contact, dark with mosque photo */}
      <section aria-labelledby="ct-h" className="relative isolate overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.mosque.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="ct-h" className="text-2xl font-bold tracking-tight sm:text-3xl">{c.contact.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">{c.contact.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-midnight transition hover:bg-brass">
              <Phone className="size-4" aria-hidden="true" /> <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </a>
            <a href={`mailto:${siteConfig.bookingEmail}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold transition hover:border-brass hover:text-brass">
              <Mail className="size-4" aria-hidden="true" /> {siteConfig.bookingEmail}
            </a>
          </div>
        </div>
      </section>

      {/* Links */}
      <section aria-labelledby="ln-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="ln-h" className="text-xl font-bold text-ink">Other trips from Kuwait and into Riyadh</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full flex-col rounded-2xl bg-offwhite p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2 font-bold text-ink">{l.title} <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="mt-1 text-sm text-ink-soft">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            <QuotePanel
              title={c.cta.heading}
              text={c.cta.text}
              bg={MID}
              wa={WA}
              form={{
                serviceType: "Kuwait to Riyadh transfer (cross-border)",
                route: "kuwait-city-to-riyadh",
                pickup: "Kuwait",
                dropoff: "Riyadh",
                dropoffPlaceholder: "Your address, hotel or RUH in Riyadh",
                messagePlaceholder: "Exact Kuwait pickup address, Riyadh destination, number of passengers, suitcases, child seats (with ages), flight from RUH? (please don't include passport or visa details)",
              }}
            />
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Kuwait to Riyadh questions" bg="bg-offwhite" />
    </>
  );
}
