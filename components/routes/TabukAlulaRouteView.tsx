import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ChevronDown, Clock, Compass, Info, Landmark, MapPin, MessageCircle, Route as RouteIcon, Send, TrainFront, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import { vehicles } from "@/data/vehicles";
import { TABUK_ALULA as c, TABUK_ALULA_PHOTOS as P, type AlulaPhoto } from "@/data/tabuk-to-alula-route";
import { whatsappLink } from "@/lib/site";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { HeroWhatsAppCta } from "@/components/routes/HeroWhatsAppCta";

/**
 * /routes/tabuk-to-alula — "sandstone journey" layout: an AlUla valley hero
 * with a facts strip, a three-stage photo journey sequence, the Hejaz Railway
 * story (1906 track-laying near Tabuk, the station at Hegra), the road and
 * landscape, arrival places in AlUla, who it suits, vehicles from
 * data/vehicles.ts, the return journey, related routes, booking steps with
 * the shared QuoteForm, FAQs and a closing CTA. Photo credits are listed on
 * /image-credits. Copy: data/tabuk-to-alula-route.ts.
 */

const WA = "Hello! I'd like a quotation for a private transfer from Tabuk to AlUla.";
const NIGHT = "#211a16";
const SANDSTONE = "#a9532d";
const DUNE = "#f6ede1";

function Head({ id, kicker, title, intro, light = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="max-w-3xl">
      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-amber-200" : "text-brass"}`}>{kicker}</p>
      <h2 id={id} className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-3 text-[17px] leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

function Pic({ p, ratio, sizes, priority = false }: { p: AlulaPhoto; ratio: string; sizes: string; priority?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden ${ratio}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

function Chip({ href, label, light = false }: { href: string; label: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={
        light
          ? "inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-sm font-semibold text-white transition hover:border-amber-200 hover:text-amber-200"
          : "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass"
      }
    >
      {label} <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export function TabukAlulaRouteView({ faqs, crumbs }: { faqs: Faq[]; crumbs: Crumb[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: NIGHT }}>
        <Image src={P.valley.src} alt={P.valley.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#211a16]/95 via-[#211a16]/75 to-[#211a16]/25" />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">{c.hero.kicker}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <Link href="/taxi-service/alula" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              Transfers in AlUla <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
              <HeroWhatsAppCta title={c.hero.h1} fareSlug="tabuk-to-alula" />
          <dl className="mt-10 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/20 sm:grid-cols-3">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-[#211a16]/85 px-4 py-3">
                <dt className="text-[11px] uppercase tracking-wider text-white/60">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold sm:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">{P.valley.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="tabuk-to-alula" path="/routes/tabuk-to-alula" />

      {/* ── At a glance: journey sequence ── */}
      <section aria-labelledby="glance-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="glance-h" kicker="Tabuk to AlUla" title={c.glance.heading} intro={c.glance.answer} />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {c.glance.steps.map((s, i) => (
              <li key={s.title} className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <Pic p={P[s.photo]} ratio="aspect-[16/10]" sizes="(min-width: 768px) 32vw, 100vw" />
                <span className="absolute left-4 top-4 flex size-9 items-center justify-center rounded-full font-bold text-white shadow" style={{ background: SANDSTONE }}>
                  {i + 1}
                </span>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                  <p className="mt-3 text-xs text-ink-muted">{P[s.photo].caption}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 flex gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.glance.note}
          </p>
        </div>
      </section>

      {/* ── Why + railway story ── */}
      <section aria-labelledby="why-h" className="py-16 text-white" style={{ background: NIGHT }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <Head id="why-h" kicker="Two anchors of the north-west" title={c.why.heading} light />
              {c.why.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-white/85">
                  {p}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <figure className="m-0">
                <div className="overflow-hidden rounded-2xl">
                  <Pic p={P.track1906} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 22vw, 50vw" />
                </div>
                <figcaption className="mt-2 flex gap-1.5 text-xs text-white/60">
                  <TrainFront className="size-3.5 shrink-0" aria-hidden="true" /> {P.track1906.caption}
                </figcaption>
              </figure>
              <figure className="m-0">
                <div className="overflow-hidden rounded-2xl">
                  <Pic p={P.station} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 22vw, 50vw" />
                </div>
                <figcaption className="mt-2 text-xs text-white/60">{P.station.caption}</figcaption>
              </figure>
            </div>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.travellers.map((t) => (
              <li key={t.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <Compass className="size-5 text-amber-200" aria-hidden="true" />
                <h3 className="mt-2 font-bold">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Road and landscape ── */}
      <section aria-labelledby="road-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <figure className="m-0">
            <div className="overflow-hidden rounded-3xl">
              <Pic p={P.wadi} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{P.wadi.caption}</figcaption>
          </figure>
          <div>
            <Head id="road-h" kicker="On the road" title={c.road.heading} />
            {c.road.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <p className="mt-4 flex gap-2 text-sm text-ink-muted">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {c.road.imageNote}
            </p>
          </div>
        </div>
      </section>

      {/* ── Arrival ── */}
      <section aria-labelledby="arrive-h" className="py-16" style={{ background: DUNE }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="arrive-h" kicker="Destination" title={c.arrival.heading} intro={c.arrival.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.arrival.places.map((pl) => (
              <li key={pl.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <Pic p={P[pl.photo]} ratio="aspect-[4/3]" sizes="(min-width: 768px) 32vw, 100vw" />
                <div className="p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                    <Landmark className="size-5 text-brass" aria-hidden="true" /> {pl.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pl.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex max-w-4xl gap-2.5 rounded-2xl bg-white/70 p-4 text-sm leading-relaxed text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.arrival.note}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {c.arrival.links.map((l) => (
              <Chip key={l.href} href={l.href} label={l.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Who it suits ── */}
      <section aria-labelledby="suits-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="suits-h" kicker="Travellers" title={c.suits.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.suits.items.map((s) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <Users className="size-5 text-brass" aria-hidden="true" />
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Vehicles ── */}
      <section aria-labelledby="veh-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="veh-h" kicker="Vehicles" title={c.vehicles.heading} intro={c.vehicles.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3">Class</th>
                  <th scope="col" className="px-5 py-3">Example models</th>
                  <th scope="col" className="px-5 py-3">Passengers</th>
                  <th scope="col" className="px-5 py-3">Luggage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {vehicles.map((v) => (
                  <tr key={v.id}>
                    <th scope="row" className="px-5 py-3 font-bold text-ink">{v.name}</th>
                    <td className="px-5 py-3 text-ink-soft">{v.examples}</td>
                    <td className="px-5 py-3 text-ink">{v.passengers}</td>
                    <td className="px-5 py-3 text-ink">{v.luggage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex gap-2.5 text-sm text-ink-soft">
            <Baby className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.vehicles.childSeats}
          </p>
        </div>
      </section>

      {/* ── Return + related ── */}
      <section aria-labelledby="return-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: SANDSTONE }}>
            <RouteIcon className="size-7 text-amber-100" aria-hidden="true" />
            <h2 id="return-h" className="mt-3 text-2xl font-bold tracking-tight">{c.ret.heading}</h2>
            <p className="mt-3 leading-relaxed text-white/90">{c.ret.text}</p>
            <div className="mt-5">
              <Chip href={c.ret.link.href} label={c.ret.link.label} light />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">{c.related.heading}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {c.related.items.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group flex h-full items-start justify-between gap-3 rounded-2xl bg-offwhite p-5 ring-1 ring-hairline transition hover:ring-brass">
                    <span>
                      <span className="block font-bold text-ink">{r.name}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-brass transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.related.cities.map((l) => (
                <Chip key={l.href} href={l.href} label={l.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Booking + form ── */}
      <section aria-labelledby="book-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Booking" title={c.booking.heading} />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.booking.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full font-bold text-white" style={{ background: SANDSTONE }}>
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="quote" className="mt-12 grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: NIGHT }}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Request your Tabuk to AlUla quotation</h3>
              <p className="mt-3 leading-relaxed text-white/80">Your Tabuk pickup, AlUla destination, date and passengers are enough to start.</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <MapPin className="size-4 text-amber-200" aria-hidden="true" /> Tabuk → AlUla
              </p>
              <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
            <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
              <QuoteForm
                serviceType="Tabuk to AlUla transfer"
                route="tabuk-to-alula"
                defaultPickup="Tabuk"
                defaultDropoff="AlUla"
                dropoffPlaceholder={c.booking.form.dropoffPlaceholder}
                messagePlaceholder={c.booking.form.messagePlaceholder}
                flightField="airport"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="faq-h" kicker="Questions" title="Tabuk to AlUla questions" />
          <div className="mt-8 max-w-4xl divide-y divide-hairline rounded-2xl bg-white px-5 ring-1 ring-hairline sm:px-8">
            {faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 marker:hidden">
                  <h3 className="text-base font-semibold text-ink">{f.question}</h3>
                  <ChevronDown className="mt-0.5 size-5 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative isolate overflow-hidden py-20 text-white" style={{ background: NIGHT }}>
        <Image src={P.wadi.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.final.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{c.final.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> Get a Quote
            </a>
            <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
