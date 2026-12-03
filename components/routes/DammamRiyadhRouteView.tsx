import Link from "next/link";
import { ArrowRight, Baby, Building2, Check, GraduationCap, HardHat, Luggage, Mail, MapPin, MessageCircle, Phone, PlaneLanding, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { siteConfig, whatsappLink } from "@/lib/site";
import { D2R as c, D2R_PHOTOS as P } from "@/data/dammam-to-riyadh-route";
import { FaqList, Head, LIGHT_HERO_PAD, Pic, QuotePanel, lightHeroBg } from "@/components/makkah/kit";

/**
 * /routes/dammam-to-riyadh (report 108). "Start where you are" layout in the brand palette, unlike the reverse
 * page's timetable design: an offwhite hero with a tall Riyadh skyline photo and a westbound tag, a sand Q&A list,
 * three start-point cards (airport, coast cities, further north) with photos, four drive stages on midnight, the
 * Riyadh arrivals table with the Kingdom Centre photo, a quote-factors section (no published fare), travellers,
 * vehicles, a dark 24/7 contact band, booking steps, onward links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like a quote for a private transfer from Dammam to Riyadh.";
const START_ICONS = [PlaneLanding, Building2, MapPin];
const START_CHIPS = ["From Dammam airport", "From Dammam, Khobar or Dhahran", "From Qatif, Ras Tanura or Jubail"];
const TRAVELLER_ICONS = [PlaneLanding, HardHat, Baby, GraduationCap];

const LINKS = [
  { href: "/routes/riyadh-to-dammam", title: "Riyadh to Dammam", text: "The trip east, with fares" },
  { href: "/routes/bahrain-to-riyadh", title: "Bahrain to Riyadh", text: "Starting in Bahrain, same car all the way" },
  { href: "/airport-transfer/dammam-airport", title: "Dammam Airport transfers", text: "Every trip from King Fahd International" },
  { href: "/taxi-service/dammam", title: "Transfers in Dammam", text: "Rides around Dammam before you leave" },
  { href: "/taxi-service/khobar", title: "Transfers in Al Khobar", text: "Hotels, the Corniche and Dhahran" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Getting around once you arrive" },
  { href: "/airport-transfer/riyadh-airport", title: "Riyadh Airport transfers", text: "Terminals and the airport's status" },
  { href: "/routes/riyadh-to-makkah", title: "Riyadh to Makkah", text: "Travelling on to Makkah afterwards" },
];

export function DammamRiyadhRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: text left, tall Riyadh photo right */}
      <section className={`relative bg-offwhite pb-16 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--offwhite)")}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Get a Dammam to Riyadh Quote
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-midnight/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {c.starts.items.map((s, i) => (
                <li key={s.id}>
                  <a href={`#start-${s.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                    {START_CHIPS[i]} <ArrowRight className="size-3.5 text-brass" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Pic p={P.hero} ratio="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" priority />
            <div className="absolute left-4 top-4 rounded-2xl px-4 py-3 text-white shadow-xl" style={{ background: MID }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brass">{c.tag.label} →</p>
              <ul className="mt-1 space-y-0.5 text-sm font-semibold">
                {c.tag.rows.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{P.hero.caption}</p>
          </div>
        </div>
      </section>

      {/* Summary + Q&A */}
      <section aria-labelledby="sm-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 id="sm-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Dammam to Riyadh, the short answer</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{c.summary}</p>
          </div>
          <dl className="divide-y divide-midnight/10 rounded-3xl bg-white px-6 ring-1 ring-hairline">
            {c.glance.map((g) => (
              <div key={g.q} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-bold text-ink">{g.q}</dt>
                <dd className="text-ink-soft">{g.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Start points */}
      <section aria-labelledby="st-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker="Pickup" title={c.starts.heading} intro={c.starts.intro} />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {c.starts.items.map((s, i) => {
              const Icon = START_ICONS[i];
              const photo = i === 0 ? P.dmm : i === 1 ? P.coast : null;
              return (
                <article key={s.id} id={`start-${s.id}`} className="scroll-mt-32 flex flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  {photo ? (
                    <Pic p={photo} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 30vw, 100vw" rounded="rounded-none" />
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center" style={{ background: MID }}>
                      <p className="px-6 text-center text-sm font-semibold text-white/80">Qatif · Ras Tanura · Jubail</p>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex items-start gap-3 text-lg font-bold text-ink">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full" style={{ background: BRASS }}><Icon className="size-4 text-midnight" aria-hidden="true" /></span>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-brass">{s.dist}</p>
                    <ul className="mt-4 space-y-2">
                      {s.points.map((p) => <li key={p} className="flex gap-2 text-sm text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {p}</li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            {c.starts.bahrain}{" "}
            <Link href="/routes/bahrain-to-riyadh" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Bahrain to Riyadh transfer</Link>
          </p>
          <p className="mt-2 text-xs text-ink-muted">{P.dmm.caption} · {P.coast.caption}</p>
        </div>
      </section>

      {/* The drive west */}
      <section aria-labelledby="dw-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dw-h" kicker="The journey" title={c.drive.heading} intro={c.drive.intro} light />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.drive.stages.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <span className="text-4xl font-bold text-brass/90">{i + 1}</span>
                <h3 className="mt-2 font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-white/80">{c.drive.note}</p>
        </div>
      </section>

      {/* Arriving in Riyadh */}
      <section aria-labelledby="ar-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ar-h" kicker="Drop-off" title={c.arrive.heading} intro={c.arrive.intro} />
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Road distance and driving time from central Dammam to destinations in Riyadh</caption>
              <thead>
                <tr className="border-b-2 border-midnight text-xs uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="py-2 pr-3 font-semibold">Destination</th>
                  <th scope="col" className="py-2 pr-3 font-semibold">By road</th>
                  <th scope="col" className="py-2 font-semibold">Driving</th>
                </tr>
              </thead>
              <tbody>
                {c.arrive.rows.map((r) => (
                  <tr key={r.name} className="border-b border-hairline">
                    <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
                    <td className="whitespace-nowrap py-3 pr-3 text-ink">{r.km}</td>
                    <td className="whitespace-nowrap py-3 text-ink-soft">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="min-w-0">
            <Pic p={P.olaya} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-hairline">
              <h3 className="font-bold text-ink">{c.arrive.flight.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {c.arrive.flight.text}{" "}
                <Link href="/airport-transfer/riyadh-airport" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Riyadh airport status</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote factors */}
      <section aria-labelledby="qf-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Head id="qf-h" kicker="Price" title={c.quote.heading} intro={c.quote.intro} />
              <p className="mt-5 text-sm text-ink-soft">{c.quote.note}</p>
              <a href="#quote" className="mt-6 inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Ask for a quote
              </a>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {c.quote.factors.map((f, i) => (
                <li key={f.title} className="rounded-2xl bg-sand p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brass">Factor {i + 1}</span>
                  <h3 className="mt-1 font-bold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{f.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Travellers" title={c.travellers.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.travellers.items.map((t, i) => {
              const Icon = TRAVELLER_ICONS[i];
              return (
                <li key={t.title} className="border-t-4 bg-white p-5 ring-1 ring-hairline" style={{ borderTopColor: BRASS }}>
                  <Icon className="size-6 text-midnight" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="bg-sand text-xs font-semibold uppercase tracking-wide text-ink">
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3"><Users className="inline size-4" aria-hidden="true" /> Passengers</th>
                  <th scope="col" className="px-4 py-3"><Luggage className="inline size-4" aria-hidden="true" /> Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-t border-hairline">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-4">
                <span className="text-xs font-bold text-brass">Step {i + 1}</span>
                <span className="mt-1 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">Before and after Riyadh</h2>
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
          <p className="mt-6 text-sm text-ink-soft">
            Distance only? See <Link href="/distance/dammam-to-riyadh-distance" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Dammam to Riyadh distance</Link>.
          </p>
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
              serviceType: "Dammam to Riyadh transfer (intercity)",
              route: "dammam-to-riyadh",
              pickup: "Dammam",
              dropoff: "Riyadh",
              dropoffPlaceholder: "Your hotel, address or the airport in Riyadh",
              messagePlaceholder: "Pickup address or flight number, Riyadh address, sedan/SUV/van, suitcases and cabin bags, child seats (with ages), stops you'd like",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Dammam to Riyadh questions" bg="bg-offwhite" />
    </>
  );
}
