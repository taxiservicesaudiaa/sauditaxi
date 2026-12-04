import Link from "next/link";
import { ArrowRight, Baby, Briefcase, Check, Clock, Home, Luggage, Mail, MessageCircle, Phone, PlaneTakeoff, Send, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { siteConfig, whatsappLink } from "@/lib/site";
import { R2D as c, R2D_PHOTOS as P } from "@/data/riyadh-to-dammam-route";
import { FaqList, Head, LIGHT_HERO_PAD, Pic, QuotePanel, lightHeroBg } from "@/components/makkah/kit";

/**
 * /routes/riyadh-to-dammam (report 107). "Timetable" layout in the brand palette, unlike the other rebuilt route
 * pages: a sand hero with a dark departure-board fare card, a wide KAFD photo band, four numbered answers, a
 * door-to-door time ledger (car vs train vs plane), an hour-by-hour day-trip schedule, the Highway 40 story, a dark
 * drop-off board for the Eastern Province, Riyadh pickups, two fare cards, travellers, vehicles with fares, a 24/7
 * contact band, booking steps, onward links, the quote panel and FAQs.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like to book a private transfer from Riyadh to Dammam.";
const TRAVELLER_ICONS = [Briefcase, Baby, Home, PlaneTakeoff];
const FARES: Record<string, string> = { comfort: "From 1,000 SAR", suv: "From 1,500 SAR" };

const LINKS = [
  { href: "/routes/dammam-to-riyadh", title: "Dammam to Riyadh", text: "The trip back to the capital" },
  { href: "/routes/riyadh-to-khobar", title: "Riyadh to Al Khobar", text: "Going to Khobar rather than Dammam" },
  { href: "/routes/riyadh-to-jubail", title: "Riyadh to Jubail", text: "The industrial city further up the coast" },
  { href: "/routes/riyadh-to-hofuf", title: "Riyadh to Hofuf", text: "Al-Ahsa and its palm oasis" },
  { href: "/routes/riyadh-to-bahrain", title: "Riyadh to Bahrain", text: "Carrying on over the King Fahd Causeway" },
  { href: "/taxi-service/dammam", title: "Transfers in Dammam", text: "Getting around once you arrive" },
  { href: "/airport-transfer/dammam-airport", title: "Dammam Airport transfers", text: "King Fahd International Airport" },
  { href: "/taxi-service/riyadh", title: "Transfers in Riyadh", text: "Rides around the capital" },
];

function DistRows({ rows, label, dark }: { rows: { name: string; km: string; time: string }[]; label: string; dark?: boolean }) {
  return (
    <table className="mt-5 w-full text-left text-sm">
      <caption className="sr-only">{label}</caption>
      <thead>
        <tr className={`border-b-2 text-xs uppercase tracking-wider ${dark ? "border-brass text-white/60" : "border-midnight text-ink-muted"}`}>
          <th scope="col" className="py-2 pr-3 font-semibold">Place</th>
          <th scope="col" className="py-2 pr-3 font-semibold">By road</th>
          <th scope="col" className="py-2 font-semibold">Driving</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className={`border-b ${dark ? "border-white/10" : "border-hairline"}`}>
            <th scope="row" className={`py-3 pr-3 font-semibold ${dark ? "text-white" : "text-ink"}`}>{r.name}</th>
            <td className={`whitespace-nowrap py-3 pr-3 font-mono ${dark ? "text-brass" : "text-ink"}`}>{r.km}</td>
            <td className={`whitespace-nowrap py-3 ${dark ? "text-white/75" : "text-ink-soft"}`}>{r.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RiyadhDammamRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero: sand, with a dark departure-board fare card */}
      <section className={`relative bg-sand pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brass">{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Book Riyadh to Dammam
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-midnight/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp 24/7
              </a>
            </div>
          </div>
          <div className="rounded-3xl p-6 text-white shadow-2xl sm:p-8" style={{ background: MID }}>
            <p className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-brass">
              <span>{c.board.label}</span>
              <Clock className="size-4" aria-hidden="true" />
            </p>
            <ul className="mt-5 divide-y divide-white/10">
              {c.board.fares.map((f) => (
                <li key={f.vehicle} className="flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="block text-lg font-bold">{f.vehicle}</span>
                    <span className="block text-xs text-white/60">{f.eg}</span>
                  </span>
                  <span className="whitespace-nowrap font-mono text-3xl font-bold tracking-tight text-brass"><span className="mr-1.5 font-sans text-sm font-semibold text-white/60">from</span>{f.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-1 text-sm text-white/70">{c.board.per}</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-white/20 pt-4 text-sm">
              {c.board.rows.map((r) => (
                <div key={r.k}>
                  <dt className="text-[11px] uppercase tracking-wider text-white/50">{r.k}</dt>
                  <dd className="font-mono font-semibold">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Photo band */}
      <section className="bg-sand pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Pic p={P.hero} ratio="aspect-[21/9]" sizes="(min-width: 1152px) 1152px, 100vw" caption priority />
        </div>
      </section>

      {/* Four answers */}
      <section aria-labelledby="ag-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="ag-h" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{c.answer.heading}</h2>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink-soft">{c.summary}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.answer.items.map((it, i) => (
              <div key={it.q} className="border-t-2 border-midnight pt-4">
                <dt className="flex items-baseline gap-2 font-bold text-ink"><span className="font-mono text-sm text-brass">0{i + 1}</span>{it.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{it.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Door-to-door ledger */}
      <section aria-labelledby="lg-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lg-h" kicker="Compare" title={c.ledger.heading} intro={c.ledger.intro} />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {c.ledger.columns.map((col) => (
              <div key={col.mode} className={`flex flex-col rounded-3xl p-6 ${col.highlight ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={col.highlight ? { background: MID } : undefined}>
                <h3 className={`text-lg font-bold ${col.highlight ? "text-white" : "text-ink"}`}>{col.mode}</h3>
                <p className={`mt-1 font-mono text-2xl font-bold ${col.highlight ? "text-brass" : "text-ink"}`}>{col.total}</p>
                <dl className="mt-5 flex-1 space-y-3 text-sm">
                  {col.lines.map((l) => (
                    <div key={l.k} className={`border-t pt-3 ${col.highlight ? "border-white/15" : "border-hairline"}`}>
                      <dt className={`text-[11px] uppercase tracking-wider ${col.highlight ? "text-white/55" : "text-ink-muted"}`}>{l.k}</dt>
                      <dd className={col.highlight ? "text-white/90" : "text-ink-soft"}>{l.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`mt-5 rounded-xl p-3 text-sm font-semibold ${col.highlight ? "bg-white/10 text-white" : "bg-sand text-ink"}`}>{col.verdict}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm text-ink-soft">
            {c.ledger.note}{" "}
            <Link href="/airport-transfer/riyadh-airport" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Riyadh airport status</Link>
          </p>
        </div>
      </section>

      {/* Day trip schedule */}
      <section aria-labelledby="day-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker="Same day there and back" title={c.day.heading} intro={c.day.intro} />
          <ol className="mt-10 space-y-0">
            {c.day.steps.map((s, i) => (
              <li key={s.time} className="grid grid-cols-[4.5rem_1fr] gap-4 sm:grid-cols-[6rem_1fr]">
                <span className="pt-1 text-right font-mono text-xl font-bold text-brass sm:text-2xl">{s.time}</span>
                <div className={`relative border-l-2 pb-8 pl-6 ${i === c.day.steps.length - 1 ? "border-transparent" : "border-hairline"}`}>
                  <span aria-hidden="true" className="absolute -left-[9px] top-2 size-4 rounded-full border-4 border-white" style={{ background: i === 3 ? BRASS : MID }} />
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="rounded-2xl bg-sand p-4 text-sm text-ink">{c.day.note}</p>
        </div>
      </section>

      {/* The road */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P.road} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          <div>
            <Head id="rd-h" kicker="The road" title={c.road.heading} />
            <div className="mt-5 space-y-4 leading-relaxed text-ink-soft">
              {c.road.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <p className="mt-5 text-sm text-ink-soft">
              Distance only? See <Link href="/distance/riyadh-to-dammam-distance" className="font-semibold text-midnight underline decoration-brass underline-offset-4 hover:text-brass">Riyadh to Dammam distance</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Drop-off board */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="dr-h" kicker="Arrivals" title={c.dropoffs.heading} intro={c.dropoffs.intro} light />
            <DistRows rows={c.dropoffs.rows} label="Road distance and driving time from central Riyadh to places in the Eastern Province" dark />
          </div>
          <div className="grid min-w-0 content-start gap-6">
            <Pic p={P.dammam} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
            <Pic p={P.coast} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
          </div>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker="Departures" title={c.pickups.heading} intro={c.pickups.intro} />
          <DistRows rows={c.pickups.rows} label="Road distance and driving time from places in Riyadh to central Dammam" />
          <p className="mt-4 text-sm text-ink-muted">{c.pickups.note}</p>
        </div>
      </section>

      {/* Price */}
      <section aria-labelledby="pr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pr-h" kicker="Price" title={c.price.heading} intro={c.price.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.price.fares.map((f, i) => (
              <div key={f.vehicle} className={`rounded-3xl p-7 ${i === 0 ? "bg-white ring-1 ring-hairline" : ""}`} style={i === 1 ? { background: BRASS } : undefined}>
                <p className="text-sm font-bold uppercase tracking-wider text-midnight/70">{f.vehicle}</p>
                <p className="mt-2 text-sm font-bold uppercase tracking-widest text-midnight/60">From</p>
                <p className="text-5xl font-bold tracking-tight text-midnight">{f.price}</p>
                <p className="mt-1 text-midnight/80">{c.price.per}</p>
                <p className="mt-4 text-sm text-midnight/75">{f.eg}</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-midnight"><Users className="size-4" aria-hidden="true" /> {f.fits}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 rounded-3xl bg-white p-7 ring-1 ring-hairline md:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 className="font-bold text-ink">Both fares include</h3>
              <ul className="mt-3 space-y-3">
                {c.price.covers.map((it) => <li key={it} className="flex gap-3 text-ink-soft"><Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {it}</li>)}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-4">
              <p className="text-sm text-ink-soft">{c.price.others}</p>
              <a href="#quote" className="inline-flex w-fit items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> Reserve your car
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Travellers */}
      <section aria-labelledby="tr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker="Travellers" title={c.travellers.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.travellers.items.map((t, i) => {
              const Icon = TRAVELLER_ICONS[i];
              return (
                <li key={t.title} className="rounded-2xl bg-offwhite p-5">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-wide text-white" style={{ background: MID }}>
                  <th scope="col" className="px-4 py-3">Vehicle</th>
                  <th scope="col" className="px-4 py-3"><Users className="inline size-4" aria-hidden="true" /> Passengers</th>
                  <th scope="col" className="px-4 py-3"><Luggage className="inline size-4" aria-hidden="true" /> Luggage</th>
                  <th scope="col" className="px-4 py-3">For example</th>
                  <th scope="col" className="px-4 py-3">To Dammam, one way</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className={`border-t border-hairline ${FARES[v.id] ? "bg-sand" : ""}`}>
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{v.id === "comfort" ? "Comfort sedan" : v.name}</th>
                    <td className="px-4 py-3 text-ink">{v.passengers}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.luggage}</td>
                    <td className="px-4 py-3 text-ink-soft">{v.examples}</td>
                    <td className={FARES[v.id] ? "px-4 py-3 font-bold text-ink" : "px-4 py-3 text-ink-soft"}>{FARES[v.id] ?? "On request"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 24/7 contact band */}
      <section aria-labelledby="ct-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl p-7 sm:p-10 lg:grid-cols-[1fr_auto]" style={{ background: BRASS }}>
            <div>
              <h2 id="ct-h" className="text-2xl font-bold tracking-tight text-midnight">{c.contact.heading}</h2>
              <p className="mt-2 max-w-2xl text-midnight/85">{c.contact.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-midnight">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-midnight transition hover:bg-midnight hover:text-white">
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
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.booking.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-4 ring-1 ring-hairline">
                <span className="font-mono text-xs font-bold text-brass">0{i + 1}</span>
                <span className="mt-1 block font-bold text-ink">{s.title}</span>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-xl font-bold text-ink">More trips from Riyadh and the Eastern Province</h2>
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
              serviceType: "Riyadh to Dammam transfer (intercity)",
              route: "riyadh-to-dammam",
              pickup: "Riyadh",
              dropoff: "Dammam",
              dropoffPlaceholder: "Your hotel or address in Dammam, Khobar or Dhahran",
              messagePlaceholder: "Exact pickup address in Riyadh, Dammam address, sedan or SUV, suitcases and cabin bags, child seats (with ages), stops you'd like",
            }}
          />
        </div>
      </section>

      <FaqList faqs={faqs} title="Riyadh to Dammam questions" bg="bg-offwhite" />
    </>
  );
}
