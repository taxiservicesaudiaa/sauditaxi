import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Banknote, Briefcase, Check, ExternalLink, Home, Mail, MapPin, MessageCircle, Phone, Send, Users, PackageOpen } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { siteConfig, whatsappLink } from "@/lib/site";
import { R2K as c, KUWAIT_PHOTOS as P, KUWAIT_FARE as F, KUWAIT_INCLUDED } from "@/data/riyadh-to-kuwait-route";
import { FaqList, Head, LIGHT_HERO_PAD, Pic, QuotePanel, lightHeroBg } from "@/components/makkah/kit";

/**
 * /routes/riyadh-to-kuwait-city (report 110). "Postcard" layout in the brand palette: a light sand hero with a
 * three-photo Kuwait mosaic and a brass fare stamp, a stats strip, the road as three legs with a proportional bar,
 * one big fare card, a dark border section, a photo-led drop-off grid, drive-or-fly, travellers, the 24/7 band,
 * booking steps, onward links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private car from Riyadh to Kuwait.";
const TRAVELLER_ICONS = [Home, PackageOpen, Briefcase, Users];

const LINKS = [
  { href: "/routes/kuwait-city-to-riyadh", title: "Kuwait to Riyadh", text: "The return trip, same car and fare" },
  { href: "/border-transfers/kuwait-border", title: "Kuwait border transfers", text: "The Al Khafji / Nuwaiseeb crossing" },
  { href: "/routes/riyadh-to-dammam", title: "Riyadh to Dammam", text: "The first part of this road, on its own" },
  { href: "/routes/dammam-to-kuwait-city", title: "Dammam to Kuwait City", text: "Starting from the Eastern Province" },
  { href: "/routes/riyadh-to-bahrain", title: "Riyadh to Bahrain", text: "Another Gulf capital by road" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "Pickups at RUH" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Around the capital before you leave" },
  { href: "/distance/riyadh-to-kuwait-city-distance", title: "Riyadh to Kuwait distance", text: "Kilometres and driving time only" },
];

export function RiyadhKuwaitRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  const total = c.legs.items.reduce((s, l) => s + l.km, 0);
  const photos = { marina: P.marina, salmiya: P.salmiya, gulfRoad: P.gulfRoad };
  return (
    <>
      {/* Hero: light, text left, Kuwait mosaic right */}
      <section className={`relative overflow-hidden pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Book Riyadh to Kuwait
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-midnight/25 px-6 py-3 text-sm font-semibold text-midnight transition hover:border-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-[1fr_1.25fr] grid-rows-2 gap-3 sm:gap-4">
              <div className="relative row-span-2 overflow-hidden rounded-[2rem]">
                <Image src={P.towers.src} alt={P.towers.alt} fill priority sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image src={P.skyline.src} alt={P.skyline.alt} fill priority sizes="(min-width: 1024px) 28vw, 55vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image src={P.dasman.src} alt={P.dasman.alt} fill sizes="(min-width: 1024px) 28vw, 55vw" className="object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 flex size-32 -translate-x-1/2 rotate-[-8deg] flex-col items-center justify-center rounded-full border-4 border-white text-center text-midnight shadow-xl sm:size-36" style={{ background: BRASS }}>
              <span className="text-[10px] font-bold uppercase tracking-widest">From · per car</span>
              <span className="text-3xl font-black leading-none">{F.price}</span>
              <span className="mt-1 text-[10px] font-semibold">{F.sar}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Answer + stats */}
      <section aria-labelledby="an-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="an-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Riyadh to Kuwait, in short</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink-soft">{c.summary}</p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-midnight/10 sm:grid-cols-2 lg:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.k} className="bg-offwhite p-5">
                <dt className="text-xs font-bold uppercase tracking-wider text-brass">{s.k}</dt>
                <dd className="mt-1 text-xl font-bold text-ink">{s.v}</dd>
                <dd className="text-sm text-ink-soft">{s.s}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-ink-muted">Photos above: {P.towers.caption}, {P.skyline.caption}, {P.dasman.caption}.</p>
        </div>
      </section>

      {/* Three legs */}
      <section aria-labelledby="lg-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lg-h" kicker="The route" title={c.legs.heading} intro={c.legs.intro} />
          <div className="mt-10 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
            {c.legs.items.map((l, i) => (
              <span key={l.n} style={{ width: `${(l.km / total) * 100}%`, background: i === 2 ? BRASS : i === 1 ? "#33465c" : MID }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs font-semibold text-ink-muted">
            <span>Riyadh</span>
            <span>Al Khafji | Nuwaiseeb</span>
            <span>Kuwait City</span>
          </div>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {c.legs.items.map((l, i) => (
              <li key={l.n} className={`flex flex-col rounded-3xl p-6 ${i === 2 ? "text-midnight" : "bg-white text-ink"}`} style={i === 2 ? { background: BRASS } : undefined}>
                <span className={`text-xs font-bold uppercase tracking-[0.18em] ${i === 2 ? "text-midnight/70" : "text-brass"}`}>{l.n}</span>
                <h3 className="mt-2 text-lg font-bold">{l.title}</h3>
                <p className={`text-sm font-semibold ${i === 2 ? "text-midnight/80" : "text-ink-muted"}`}>{l.dist}</p>
                <p className={`mt-3 text-sm leading-relaxed ${i === 2 ? "text-midnight/90" : "text-ink-soft"}`}>{l.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Pic p={P.highway40} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={P.gulfRoad} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Fare */}
      <section aria-labelledby="fr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fr-h" kicker="Price" title={c.fare.heading} intro={c.fare.intro} />
          <div className="mt-8 grid overflow-hidden rounded-3xl ring-1 ring-hairline lg:grid-cols-[1fr_1.2fr]">
            <div className="p-7 text-white sm:p-9" style={{ background: MID }}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">{F.kind}</p>
              <h3 className="mt-2 text-2xl font-bold">{F.car}</h3>
              <p className="mt-6 text-sm font-bold uppercase tracking-widest text-white/70">From</p>
              <p className="text-5xl font-black tracking-tight text-brass">{F.price}</p>
              <p className="mt-1 text-white/80">{F.sar} · one way, for the whole car</p>
              <p className="mt-6 flex items-center gap-2 text-sm"><Users className="size-4 text-brass" aria-hidden="true" /> {F.pax}</p>
              <p className="mt-2 flex items-start gap-2 text-sm"><Banknote className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {F.pay}</p>
              <p className="mt-6 text-sm text-white/70">{F.other}</p>
            </div>
            <div className="bg-offwhite p-7 sm:p-9">
              <h3 className="font-bold text-ink">Included in the fare</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {KUWAIT_INCLUDED.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-muted">Not included: passports, visas and any immigration fees, and meals on the way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Border, dark */}
      <section aria-labelledby="bd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker="The border" title={c.border.heading} intro={c.border.intro} light />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {c.border.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Post {i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl p-6 text-midnight" style={{ background: BRASS }}>
              <h3 className="font-bold">Your driver</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {c.border.driver.map((x) => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {x}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 text-ink">
              <h3 className="font-bold">You bring</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {c.border.you.map((x) => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {x}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-white/70">{c.border.note}</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {c.border.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="do-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="do-h" kicker="Drop-offs" title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.dropoffs.items.map((d) => {
              const p = photos[d.photo];
              return (
                <li key={d.area} className="group relative overflow-hidden rounded-3xl text-white">
                  <div className="relative aspect-[4/5]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(11,23,38,0.92) 0%, rgba(11,23,38,0.2) 55%, rgba(11,23,38,0) 100%)" }} />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-sm font-bold text-brass">{d.km}</p>
                    <h3 className="text-xl font-bold">{d.area}</h3>
                    <p className="mt-1 text-sm text-white/85">{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.dropoffs.more.map((m) => (
              <li key={m.area} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-hairline">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink"><MapPin className="size-4 text-brass" aria-hidden="true" /> {m.area}</span>
                <span className="whitespace-nowrap text-sm text-ink-muted">{m.km}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{c.dropoffs.note}</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <Pic p={P.seif} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" caption />
            <Pic p={P.hamra} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" caption />
            <Pic p={P.towersNight} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Drive or fly */}
      <section aria-labelledby="cf-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cf-h" kicker="Compare" title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide">
                  <th scope="col" className="bg-offwhite px-4 py-3 text-ink-muted"> </th>
                  <th scope="col" className="px-4 py-3 text-midnight" style={{ background: BRASS }}>Private SUV</th>
                  <th scope="col" className="bg-sand px-4 py-3 text-ink">Flight</th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline">
                    <th scope="row" className="bg-offwhite px-4 py-3 font-semibold text-ink">{r.k}</th>
                    <td className="px-4 py-3 font-medium text-ink">{r.car}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.air}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Travellers" title={c.travellers.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.travellers.items.map((t, i) => {
              const Icon = TRAVELLER_ICONS[i];
              return (
                <li key={t.title} className="rounded-2xl bg-white p-5">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            Child seats can be requested. Please tell us how many you need and the children&apos;s ages so availability can be confirmed. Our drivers speak Arabic and Urdu.
          </p>
        </div>
      </section>

      {/* 24/7 contact */}
      <section aria-labelledby="ct-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl border-2 p-7 sm:p-10 lg:grid-cols-[1fr_auto]" style={{ borderColor: BRASS }}>
            <div>
              <h2 id="ct-h" className="text-2xl font-bold tracking-tight text-ink">{c.contact.heading}</h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{c.contact.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-midnight transition hover:bg-midnight hover:text-white" style={{ background: BRASS }}>
                <Phone className="size-4" aria-hidden="true" /> <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.bookingEmail}`} className="inline-flex items-center gap-2 rounded-full border border-midnight/30 px-5 py-3 text-sm font-bold text-midnight transition hover:bg-midnight hover:text-white">
                <Mail className="size-4" aria-hidden="true" /> {siteConfig.bookingEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking + links */}
      <section aria-labelledby="bk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-3xl font-black text-brass">0{i + 1}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">More Kuwait and Riyadh trips</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="flex items-center justify-between gap-2 font-bold text-ink">{l.title} <ArrowRight className="size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="mt-1 text-sm text-ink-soft">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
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
              serviceType: "Riyadh to Kuwait transfer (cross-border)",
              route: "riyadh-to-kuwait-city",
              pickup: "Riyadh",
              dropoff: "Kuwait",
              dropoffPlaceholder: "Your address, hotel or KWI in Kuwait",
              messagePlaceholder: "Exact Riyadh pickup, Kuwait address, number of passengers, suitcases, child seats (with ages), return trip? (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Kuwait questions" bg="bg-offwhite" />
    </>
  );
}
