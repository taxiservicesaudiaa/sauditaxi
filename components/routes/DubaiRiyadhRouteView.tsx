import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Mail, MessageCircle, Moon, Phone, PlaneTakeoff, Send, Sunrise, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { siteConfig, whatsappLink } from "@/lib/site";
import { DUBAI_FARES, DUBAI_ON_REQUEST, DUBAI_INCLUDED, DUBAI_NOT_INCLUDED } from "@/data/riyadh-to-dubai-route";
import { X2R as c, X2R_PHOTOS as P } from "@/data/dubai-to-riyadh-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";

/**
 * /routes/dubai-to-riyadh (report 109). "Leaving the Emirates" layout in the brand palette, unlike the outbound
 * page's halfway-line design: a split hero (midnight text panel beside a full-height Dubai sunrise photo), a six-tile
 * quick-facts grid, the Dubai pickup table with the Creek photo, five alternating photo chapters for the drive, a
 * Saudi-entry checklist, a "when to leave" section with the night photo, a compact fare table with inclusions,
 * Riyadh drop-offs, a short fly-or-drive panel, travellers, the 24/7 contact band, booking, links, quote panel, FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private car from Dubai to Riyadh.";
const TIMING_ICONS = [Sunrise, Moon, PlaneTakeoff];

const LINKS = [
  { href: "/routes/riyadh-to-dubai", title: "Riyadh to Dubai", text: "The trip out, with the example day" },
  { href: "/routes/abu-dhabi-to-riyadh", title: "Abu Dhabi to Riyadh", text: "Starting in the UAE capital" },
  { href: "/routes/dubai-to-dammam", title: "Dubai to Dammam", text: "Heading for the Eastern Province instead" },
  { href: "/routes/dubai-to-jeddah", title: "Dubai to Jeddah", text: "All the way to the Red Sea" },
  { href: "/taxi-service/al-ahsa", title: "Transfers in Al-Ahsa", text: "If you'd rather stop at the oasis" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Getting around once you arrive" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "Terminals and the airport's status" },
  { href: "/distance/dubai-to-riyadh-distance", title: "Dubai to Riyadh distance", text: "Kilometres and driving time only" },
];

export function DubaiRiyadhRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: split, midnight panel + sunrise photo */}
      <section className="grid lg:min-h-[640px] lg:grid-cols-2" style={{ background: MID }}>
        <div className="flex flex-col justify-end px-4 pb-12 pt-28 text-white sm:px-8 sm:pt-32 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
          <ul className="mt-7 divide-y divide-white/10 rounded-2xl bg-white/[0.06] px-5 ring-1 ring-white/10">
            {DUBAI_FARES.map((f) => (
              <li key={f.id} className="flex items-baseline justify-between gap-3 py-2.5">
                <span className="text-sm font-semibold">{f.name}</span>
                <span className="text-lg font-bold text-brass">{f.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-white/60">{c.fareNote}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Book Dubai to Riyadh
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
            </a>
          </div>
        </div>
        <div className="relative min-h-[320px]">
          <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <p className="absolute bottom-3 right-4 rounded-full bg-midnight/70 px-3 py-1 text-xs text-white/85">{P.hero.caption}</p>
        </div>
      </section>

      {/* Quick facts */}
      <section aria-labelledby="qk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="qk-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Before you book</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink-soft">{c.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-6">
            {c.quick.map((q) => (
              <div key={q.k} className="rounded-2xl bg-sand p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-midnight/60">{q.k}</dt>
                <dd className="mt-1 text-lg font-bold leading-tight text-ink">{q.v}</dd>
                <dd className="mt-1 text-xs text-ink-soft">{q.s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="min-w-0">
            <Pic p={P.creek} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 42vw, 100vw" caption />
            <p className="mt-5 rounded-2xl bg-white p-4 text-sm text-ink-soft ring-1 ring-hairline">{c.pickups.west}</p>
          </div>
          <div className="min-w-0">
            <Head id="pk-h" kicker="Pickup" title={c.pickups.heading} intro={c.pickups.intro} />
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Road distance and driving time from places in Dubai to central Riyadh</caption>
              <thead>
                <tr className="border-b-2 border-midnight text-xs uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="py-2 pr-3 font-semibold">Pickup in Dubai</th>
                  <th scope="col" className="py-2 pr-3 font-semibold">To Riyadh</th>
                  <th scope="col" className="py-2 font-semibold">Driving</th>
                </tr>
              </thead>
              <tbody>
                {c.pickups.rows.map((r) => (
                  <tr key={r.name} className="border-b border-hairline">
                    <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
                    <td className="whitespace-nowrap py-3 pr-3 text-ink">{r.km}</td>
                    <td className="whitespace-nowrap py-3 text-ink-soft">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-ink-muted">{c.pickups.note}</p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section aria-labelledby="ch-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ch-h" kicker="The journey" title={c.chapters.heading} intro={c.chapters.intro} center />
          <ol className="mt-12 space-y-14">
            {c.chapters.items.map((ch, i) => {
              const ph = P[ch.photo];
              const flip = i % 2 === 1;
              return (
                <li key={ch.n} className="grid items-center gap-8 md:grid-cols-2">
                  <div className={flip ? "md:order-2" : ""}>
                    <Pic p={ph} ratio="aspect-[3/2]" sizes="(min-width: 768px) 46vw, 100vw" caption />
                  </div>
                  <div className={flip ? "md:order-1 md:text-right" : ""}>
                    <span className="font-mono text-5xl font-bold" style={{ color: BRASS }}>{ch.n}</span>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{ch.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-soft">{ch.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Saudi entry */}
      <section aria-labelledby="en-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="en-h" kicker="At the border" title={c.entry.heading} intro={c.entry.intro} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.entry.items.map((it) => (
              <li key={it.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <Check className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold">{it.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{it.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl p-5 text-sm font-semibold text-midnight" style={{ background: BRASS }}>{c.entry.driver}</p>
          <p className="mt-5 text-sm text-white/65">{c.entry.note}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {c.entry.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4 hover:text-white">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* When to leave */}
      <section aria-labelledby="tm-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <Pic p={P.night} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 46vw, 100vw" caption />
          <div>
            <Head id="tm-h" kicker="Timing" title={c.timing.heading} intro={c.timing.intro} />
            <ul className="mt-6 space-y-4">
              {c.timing.options.map((o, i) => {
                const Icon = TIMING_ICONS[i];
                return (
                  <li key={o.title} className="flex gap-4 rounded-2xl bg-white p-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full" style={{ background: MID }}><Icon className="size-5 text-brass" aria-hidden="true" /></span>
                    <span>
                      <span className="block font-bold text-ink">{o.title}</span>
                      <span className="block text-sm leading-relaxed text-ink-soft">{o.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Fares table + inclusions */}
      <section aria-labelledby="fr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fr-h" kicker="Prices" title="Dubai to Riyadh fares" intro="The same fares as Riyadh to Dubai: one way, per car, from your Dubai address to your Riyadh address." />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead>
                  <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                    <th scope="col" className="px-4 py-3">Vehicle</th>
                    <th scope="col" className="px-4 py-3">Seats</th>
                    <th scope="col" className="px-4 py-3">Bags</th>
                    <th scope="col" className="px-4 py-3">One way</th>
                  </tr>
                </thead>
                <tbody>
                  {DUBAI_FARES.map((f) => (
                    <tr key={f.id} className="border-t border-hairline bg-sand/60">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{f.name}</th>
                      <td className="px-4 py-3 text-ink">{f.pax}</td>
                      <td className="px-4 py-3 text-ink-soft">{f.bags}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-bold text-ink">{f.price}</td>
                    </tr>
                  ))}
                  {DUBAI_ON_REQUEST.map((v) => (
                    <tr key={v.name} className="border-t border-hairline">
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                      <td className="px-4 py-3 text-ink">{v.pax}</td>
                      <td className="px-4 py-3 text-ink-soft">{v.bags}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink-soft">On request</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid content-start gap-4">
              <div className="rounded-2xl bg-offwhite p-5">
                <h3 className="font-bold text-ink">Included</h3>
                <ul className="mt-3 space-y-2">{DUBAI_INCLUDED.map((it) => <li key={it} className="flex gap-2 text-sm text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}</ul>
              </div>
              <div className="rounded-2xl p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">Not included</h3>
                <ul className="mt-3 space-y-2">{DUBAI_NOT_INCLUDED.map((it) => <li key={it} className="flex gap-2 text-sm text-ink-soft"><X className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden="true" /> {it}</li>)}</ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Riyadh drop-offs + fly */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="rd-h" kicker="Drop-off" title={c.dropoffs.heading} intro={c.dropoffs.intro} />
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Road distance and driving time from Downtown Dubai to destinations in Riyadh</caption>
              <tbody>
                {c.dropoffs.rows.map((r) => (
                  <tr key={r.name} className="border-b border-hairline">
                    <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
                    <td className="whitespace-nowrap py-3 pr-3 text-ink">{r.km}</td>
                    <td className="whitespace-nowrap py-3 text-ink-soft">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="min-w-0 rounded-3xl p-7 text-white" style={{ background: MID }}>
            <h2 className="text-2xl font-bold tracking-tight">{c.fly.heading}</h2>
            <ul className="mt-5 space-y-4">
              {c.fly.points.map((p) => (
                <li key={p.title} className="border-l-2 border-brass pl-4">
                  <span className="block font-bold text-brass">{p.title}</span>
                  <span className="block text-sm text-white/80">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tv-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tv-h" kicker="Travellers" title="Who makes this trip" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.travellers.map((t) => (
              <li key={t.title} className="rounded-2xl bg-sand p-6">
                <h3 className="font-bold text-ink">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 24/7 contact */}
      <section aria-labelledby="ct-h" className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto]" style={{ background: MID }}>
            <div>
              <h2 id="ct-h" className="text-2xl font-bold tracking-tight">{c.contact.heading}</h2>
              <p className="mt-2 max-w-2xl text-white/85">{c.contact.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-brass hover:text-brass">
                <Phone className="size-4" aria-hidden="true" /> <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.bookingEmail}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-brass hover:text-brass">
                <Mail className="size-4" aria-hidden="true" /> {siteConfig.bookingEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking + links */}
      <section aria-labelledby="bk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bk-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-brass">Step {i + 1}</span>
                <span className="mt-1 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">Related trips</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full flex-col rounded-2xl bg-white p-4 transition hover:ring-1 hover:ring-brass">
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
              serviceType: "Dubai to Riyadh transfer (cross-border)",
              route: "dubai-to-riyadh",
              pickup: "Dubai",
              dropoff: "Riyadh",
              dropoffPlaceholder: "Your hotel, address or the airport in Riyadh",
              messagePlaceholder: "Exact Dubai pickup (or DXB flight), Riyadh address, sedan/Fortuner/GMC, suitcases, child seats (with ages) (please don't include passport or visa details)",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Dubai to Riyadh questions" bg="bg-offwhite" />
    </>
  );
}
