import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, RotateCcw, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { D2B, D2B_AR, D2B_PHOTOS, D2B_PHOTOS_AR, D2B_UI, D2B_UI_AR } from "@/data/dammam-to-bahrain-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-to-bahrain and its Arabic page (rebuilt 10 Dec 2026). "Seafront" layout: Marjan
 * Island hero with an answer card beside the H1, the vehicle fares straight after, a crossing
 * strip (horizontal on desktop, vertical on mobile), destinations as distance bars, typical trips,
 * Passport Island and documents, pickup and return, booking steps, FAQs and the quote panel.
 * Brand palette only; logical (start/end) spacing so the Arabic page mirrors correctly.
 */

const MID = "#0b1726";
const DOT = { sa: "bg-white ring-midnight", border: "bg-brass ring-midnight", bh: "bg-midnight ring-brass" } as const;

export function DammamBahrainRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-bahrain" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? D2B_AR : D2B;
  const u = ar ? D2B_UI_AR : D2B_UI;
  const P = ar ? D2B_PHOTOS_AR : D2B_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const kick = `text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-[0.18em]"}`;
  const arrow = "size-4 rtl:-scale-x-100";

  return (
    <>
      {/* Hero: seafront photo, H1 and answer card */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/80 via-midnight/55 to-midnight" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 ${kick} ${ar ? "" : "tracking-[0.2em]"}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#fares" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> {u.seePrices}
              </a>
              <a href={whatsappLink(u.wa)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 text-ink shadow-xl sm:p-7">
            <p className={kick}>{c.answer.title}</p>
            <dl className="mt-4 divide-y divide-hairline">
              {c.answer.points.map((x) => (
                <div key={x.k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="shrink-0 text-sm text-ink-muted">{x.k}</dt>
                  <dd className="text-end font-bold">{x.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-ink-muted">{P.hero.caption}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-bahrain" path={path} locale={locale} schema={ar} />

      {/* Crossing strip */}
      <section aria-labelledby="strip-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="strip-h" kicker={u.k.route} title={c.strip.heading} intro={c.strip.intro} />
          <ol className="relative mt-10 grid gap-6 lg:grid-cols-6 lg:gap-4">
            <span
              className={`absolute start-[0.6rem] top-2 h-[calc(100%-1rem)] w-1 rounded-full bg-gradient-to-b from-sand via-brass to-midnight lg:start-0 lg:top-[0.6rem] lg:h-1 lg:w-full ${ar ? "lg:bg-gradient-to-l" : "lg:bg-gradient-to-r"}`}
              aria-hidden="true"
            />
            {c.strip.stops.map((s, i) => {
              const newZone = i === 0 || c.strip.stops[i - 1].zone !== s.zone;
              return (
                <li key={s.name} className="relative grid grid-cols-[1.5rem_1fr] gap-x-4 lg:block">
                  <span className={`relative z-10 mt-0.5 block size-5 rounded-full ring-4 ${DOT[s.zone]}`} aria-hidden="true" />
                  <div className="min-w-0 lg:mt-5">
                    <p className={`text-[11px] font-bold uppercase text-brass ${ar ? "" : "tracking-[0.18em]"}`}>{newZone ? u.zones[s.zone] : " "}</p>
                    <p className="mt-1 text-2xl font-bold text-midnight">
                      <bdi dir="ltr">{s.km}</bdi>
                      <span className="ms-1 text-sm font-semibold text-ink-muted">{u.km}</span>
                    </p>
                    <h3 className="font-bold text-ink">{s.name}</h3>
                    <p className="text-sm text-ink-soft">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Destinations as distance bars */}
      <section aria-labelledby="dest-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
          <div className="min-w-0">
            <Head id="dest-h" kicker={u.k.drop} title={c.destinations.heading} intro={c.destinations.intro} light />
            <ul className="mt-8 space-y-4">
              {c.destinations.items.map((d) => (
                <li key={d.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-semibold">
                      {d.name} <span className="text-sm font-normal text-white/60">· {d.note}</span>
                    </p>
                    <p className="shrink-0 text-sm text-white/80">
                      <span className="font-bold text-brass">{ar ? `نحو ${d.km}` : `≈${d.km}`} {u.km}</span> · {d.time}
                    </p>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-brass" style={{ width: `${Math.round((d.km / c.destinations.max) * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip href={L(u.chips.distance.href)} label={u.chips.distance.label} light />
              <Chip href={L(u.chips.bahAirport.href)} label={u.chips.bahAirport.label} light />
            </div>
          </div>
          <Pic p={P.bab} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
        </div>
      </section>

      {/* Why a private car */}
      <section aria-labelledby="why-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="why-h" kicker={u.k.why} title={c.why.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.points.map((p) => (
              <li key={p.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Typical trips */}
      <section aria-labelledby="trips-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="trips-h" kicker={u.k.trips} title={c.trips.heading} />
          <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {c.trips.items.map((t) => (
              <li key={t.title} className="border-s-4 border-brass ps-5">
                <h3 className="font-bold text-ink">{t.title}</h3>
                <p className="mt-1 text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Border + documents */}
      <section aria-labelledby="bord-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="bord-h" kicker={u.k.border} title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-6">
              <Pic p={P.tower} ratio="aspect-[5/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href={L(u.chips.causeway.href)} label={u.chips.causeway.label} />
            </div>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{c.documents.heading}</h2>
            <ul className="mt-4 space-y-3">
              {c.documents.items.map((d) => (
                <li key={d} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
          </div>
        </div>
      </section>

      {/* Pickup + return */}
      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-sand p-6 sm:p-8">
            <Head id="pick-h" kicker={u.k.pickup} title={c.pickup.heading} />
            <p className="mt-4 leading-relaxed text-ink-soft">{c.pickup.text}</p>
            <Link href={L(c.pickup.airport.href)} className="mt-4 inline-flex items-center gap-1 font-semibold text-midnight hover:text-brass">
              {c.pickup.airport.label} <ArrowRight className={arrow} aria-hidden="true" />
            </Link>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`flex items-center gap-2 ${kick}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.ret}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.ret.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.ret.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {c.ret.links.map((l) => (
                <Chip key={l.href} href={L(l.href)} label={l.label} light />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking steps */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-brass text-sm font-bold text-midnight">{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {u.chips.related.map((l) => (
              <Chip key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={u.wa}
            waLabel={u.waLabel}
            form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }}
          />
        </div>
      </section>
    </>
  );
}
