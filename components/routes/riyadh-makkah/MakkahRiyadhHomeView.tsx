import Image from "next/image";
import Link from "next/link";
import { Accessibility, ArrowRight, Baby, Droplets, Fuel, Home, Landmark, MessageCircle, Moon, Send, ShoppingBag, Square, Briefcase, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { MKR as c } from "@/data/riyadh-makkah/makkah-to-riyadh";
import { RMC_PHOTOS as P, RMC_VEHICLES } from "@/data/riyadh-makkah/shared";
import { whatsappLink } from "@/lib/site";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";

/**
 * /routes/makkah-to-riyadh (report 104). "The journey home after Umrah": a Makkah hillside hero with a
 * luggage-tag card hanging over its lower edge, a two-part paper checklist (evening before / morning), a
 * luggage-and-Zamzam planner beside the vehicle bands, a left-to-right road home (vertical on mobile) with the
 * rest-stop photo, family cards, a one-day panel over the Riyadh skyline with the Madinah detour, booking steps
 * with the quote form, cluster links and an always-open two-column FAQ. Brand palette only.
 */

const MID = "#0b1726";
const BRASS = "#c8a96b";
const WA = "Hello! I'd like a quotation for a private transfer from Makkah to Riyadh.";
const TIP_ICON = [Droplets, ShoppingBag, Briefcase];
const FAMILY_ICON = [Baby, Accessibility, Moon, Landmark];

function Kicker({ children }: { children: React.ReactNode; light?: boolean }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">{children}</p>;
}

function Title({ id, kicker, title, intro, center = false }: { id: string; kicker: string; title: string; intro?: string; center?: boolean }) {
  return (
    <header className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="mt-3 font-serif text-[30px] italic leading-tight text-ink sm:text-[38px]">{title}</h2>
      {intro ? <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{intro}</p> : null}
    </header>
  );
}

export function MakkahRiyadhHomeView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* Hero with luggage tag */}
      <section className="relative isolate text-white" style={{ background: MID }}>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src={P.makkahAerial.src} alt={P.makkahAerial.alt} fill priority sizes="100vw" className="object-cover opacity-50" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(11,23,38,.92) 0%, rgba(11,23,38,.55) 60%, rgba(11,23,38,.35) 100%)" }} aria-hidden="true" />
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-20 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Kicker light>{c.kicker}</Kicker>
              <h1 className="mt-4 font-serif text-[38px] leading-[1.08] sm:text-[54px]">{c.h1}</h1>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/85 sm:text-lg">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold text-midnight transition hover:bg-white" style={{ background: BRASS }}>
                  <Send className="size-4" aria-hidden="true" /> Get a Makkah to Riyadh quote
                </a>
                <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-6 py-3.5 text-sm font-semibold hover:border-brass hover:text-brass">
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            {/* Luggage tag */}
            <div className="relative mx-auto w-full max-w-sm rotate-[-2deg] lg:mx-0">
              <span className="absolute -top-8 left-1/2 h-10 w-px -translate-x-1/2 bg-brass/70" aria-hidden="true" />
              <div className="relative rounded-[22px] bg-offwhite p-6 pt-10 text-ink shadow-2xl ring-1 ring-black/5">
                <span className="absolute left-1/2 top-3 size-4 -translate-x-1/2 rounded-full ring-2 ring-brass" style={{ background: MID }} aria-hidden="true" />
                <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-ink-muted">Going home</p>
                <dl className="mt-4 divide-y divide-dashed divide-ink/20">
                  {c.tag.map((t) => (
                    <div key={t.k} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{t.k}</dt>
                      <dd className="text-right font-serif text-lg text-ink">{t.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <p className="mt-10 text-xs text-white/50">{P.makkahAerial.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-riyadh" path="/routes/makkah-to-riyadh" />

      {/* In short */}
      <section aria-label="Makkah to Riyadh in short" className="bg-white py-12">
        <p className="mx-auto max-w-4xl px-4 text-center font-serif text-[20px] leading-relaxed text-ink sm:px-6 sm:text-[22px]">{c.summary}</p>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="chk-h" kicker="Departure checklist" title={c.checklist.heading} intro={c.checklist.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {c.checklist.groups.map((g) => (
              <div key={g.when} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-hairline sm:p-8" style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 39px, rgba(11,23,38,.06) 39px 40px)" }}>
                <h3 className="font-serif text-2xl text-ink">{g.when}</h3>
                <ul className="mt-5 space-y-4">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                      <Square className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luggage and Zamzam */}
      <section aria-labelledby="lug-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Title id="lug-h" kicker="Luggage and Zamzam" title={c.luggage.heading} intro={c.luggage.intro} />
            <ul className="mt-8 space-y-6">
              {c.luggage.tips.map((t, i) => {
                const Icon = TIP_ICON[i];
                return (
                  <li key={t.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sand"><Icon className="size-5 text-ink" aria-hidden="true" /></span>
                    <div>
                      <h3 className="font-bold text-ink">{t.title}</h3>
                      <p className="mt-1 leading-relaxed text-ink-soft">{t.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="self-start rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className="font-serif text-2xl">Which vehicle?</p>
            <p className="mt-1 text-sm text-white/65">Start with the number of people, then send your bag and Zamzam count so we can check the space.</p>
            <ul className="mt-6 space-y-3">
              {RMC_VEHICLES.map((v) => (
                <li key={v.who} className="flex items-center gap-4 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                  <Users className="size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block font-semibold">{v.who}</span>
                    <span className="block text-xs text-white/60">{v.note}</span>
                  </span>
                  <span className="rounded-full bg-brass px-3 py-1 text-xs font-bold text-midnight">{v.pick}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The road home */}
      <section aria-labelledby="home-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="home-h" kicker="Route 40, eastbound" title={c.road.heading} intro={c.road.intro} />
          <ol className="relative mt-12 grid gap-8 lg:grid-cols-6 lg:gap-4">
            <span className="absolute bottom-0 left-[15px] top-0 w-0.5 bg-brass/50 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[15px] lg:h-0.5 lg:w-auto" aria-hidden="true" />
            {c.road.stops.map((s, i) => {
              const last = i === c.road.stops.length - 1;
              const Icon = last ? Home : i === 0 ? Landmark : Fuel;
              return (
                <li key={s.place} className="relative pl-12 lg:pl-0 lg:pt-12">
                  <span className={`absolute left-0 top-0 flex size-8 items-center justify-center rounded-full ring-4 ring-offwhite ${last || i === 0 ? "text-midnight" : "bg-white text-ink"}`} style={last || i === 0 ? { background: BRASS } : { boxShadow: `inset 0 0 0 2px ${MID}` }}>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider text-brass">{s.km === "0" ? "Start" : `${s.km} km`}</p>
                  <h3 className="mt-1 font-bold text-ink">{s.place}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-14 grid items-center gap-8 md:grid-cols-[1fr_1fr]">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={P.fuelStop.src} alt={P.fuelStop.alt} fill sizes="(min-width: 768px) 32rem, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.fuelStop.caption}</figcaption>
            </figure>
            <div>
              <h3 className="font-serif text-2xl italic text-ink">{c.oneDay.heading}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{c.oneDay.text}</p>
              <p className="mt-4 text-sm text-ink-soft">
                Came by road from Riyadh? The outbound journey, with the miqat stop, is on our{" "}
                <Link href="/routes/riyadh-to-makkah" className="font-semibold text-ink underline decoration-brass underline-offset-4">Riyadh to Makkah transfer</Link> page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Family */}
      <section aria-labelledby="fam-h" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="fam-h" kicker="Families" title={c.family.heading} center />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.family.items.map((f, i) => {
              const Icon = FAMILY_ICON[i];
              return (
                <li key={f.title} className="rounded-3xl bg-sand p-6">
                  <Icon className="size-6 text-ink" aria-hidden="true" />
                  <h3 className="mt-4 font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{f.text}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-sm text-ink-soft">
            Travelling with little ones? Our notes on{" "}
            <Link href="/blog/umrah-with-children" className="font-semibold text-ink underline decoration-brass underline-offset-4">Umrah with children</Link> and{" "}
            <Link href="/blog/umrah-for-elderly-pilgrims" className="font-semibold text-ink underline decoration-brass underline-offset-4">older pilgrims</Link> may help.
          </p>
        </div>
      </section>

      {/* Onward via Madinah, over the Riyadh skyline */}
      <section aria-labelledby="onward-h" className="relative isolate overflow-hidden py-16 text-white sm:py-20" style={{ background: MID }}>
        <Image src={P.riyadh.src} alt={P.riyadh.alt} fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8">
          <div>
            <h2 id="onward-h" className="font-serif text-3xl italic">{c.onward.heading}</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-white/85">{c.onward.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/routes/makkah-to-madinah" className="inline-flex items-center justify-between gap-3 rounded-xl bg-white/10 px-5 py-3.5 font-semibold ring-1 ring-white/20 hover:ring-brass">Makkah to Madinah <ArrowRight className="size-4 text-brass" aria-hidden="true" /></Link>
            <Link href="/routes/madinah-to-riyadh" className="inline-flex items-center justify-between gap-3 rounded-xl bg-white/10 px-5 py-3.5 font-semibold ring-1 ring-white/20 hover:ring-brass">Madinah to Riyadh <ArrowRight className="size-4 text-brass" aria-hidden="true" /></Link>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl px-4 text-xs text-white/45 sm:px-6 lg:px-8">{P.riyadh.caption}</p>
      </section>

      {/* Booking + quote */}
      <section aria-labelledby="book-h" className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Title id="book-h" kicker="Quotation" title={c.steps.heading} />
              <ol className="mt-8 space-y-5">
                {c.steps.items.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="font-serif text-3xl leading-none text-brass">{i + 1}</span>
                    <div>
                      <h3 className="font-bold text-ink">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href={whatsappLink(WA)} className="mt-8 inline-flex items-center gap-2 rounded-lg border border-ink/20 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brass">
                <MessageCircle className="size-4 text-brass" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div id="quote" className="scroll-mt-28 rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-8">
              <h2 className="font-serif text-2xl text-ink">Request your Makkah to Riyadh quotation</h2>
              <p className="mt-2 text-sm text-ink-soft">Your Makkah hotel, your Riyadh address, the date, passengers, bags and Zamzam containers.</p>
              <div className="mt-6">
                <QuoteForm
                  serviceType="Makkah to Riyadh transfer"
                  route="makkah-to-riyadh"
                  defaultPickup="Makkah"
                  defaultDropoff="Riyadh"
                  dropoffPlaceholder="Your address in Riyadh"
                  messagePlaceholder="Start time, stops you'd like, bags and Zamzam, child seats"
                  flightField="airport"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cluster links */}
      <section aria-labelledby="more-h" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-h" className="font-serif text-2xl italic text-ink">More for your trip</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/routes/riyadh-to-makkah", label: "Riyadh to Makkah, for your next Umrah" },
              { href: "/routes/riyadh-airport-to-makkah", label: "Family flying into Riyadh? Riyadh Airport to Makkah" },
              { href: "/taxi-service/makkah", label: "Rides around Makkah before you leave" },
              { href: "/taxi-service/riyadh", label: "Private rides in Riyadh" },
              { href: "/umrah-taxi-service", label: "Umrah transport across the trip" },
              { href: "/blog/what-to-pack-for-umrah-checklist", label: "What to pack for Umrah" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-2 font-semibold text-ink">
                  <ArrowRight className="size-4 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" /> <span className="underline decoration-brass/60 underline-offset-4">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ, always open */}
      <section aria-labelledby="faq-h" className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Title id="faq-h" kicker="Questions" title="Makkah to Riyadh: before you book" />
          <dl className="mt-10 grid gap-5 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-2xl bg-white p-6 ring-1 ring-hairline">
                <dt className="font-bold text-ink">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
