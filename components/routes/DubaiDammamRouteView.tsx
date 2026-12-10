import Image from "next/image";
import { Baby, Check, ExternalLink, MessageCircle, UserCheck, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { X2D, X2D_AR, X2D_PHOTOS, X2D_PHOTOS_AR, X2D_UI, X2D_UI_AR } from "@/data/dubai-to-dammam-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dubai-to-dammam and its Arabic page (rebuilt 10 Dec 2026). "Clock" layout: Jumeirah-at-night hero
 * with the quote form on the start side and WhatsApp, vehicle fares, a Dubai pickup board, the day as an
 * hour-by-hour clock timeline beside the road photos, entering Saudi Arabia (you vs your driver), Eastern
 * Province arrivals as photo cards, the car and what's included, related trips (in-sentence links), booking,
 * FAQs and the quote panel. Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DubaiDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/dubai-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? X2D_AR : X2D;
  const u = ar ? X2D_UI_AR : X2D_UI;
  const P = ar ? X2D_PHOTOS_AR : X2D_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero: form on the start side */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/70" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[27rem_1fr] lg:items-start">
            <div className="order-2 min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6 lg:order-1">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2.5 text-sm font-bold text-ink ring-1 ring-[#25D366]/40 hover:bg-[#25D366]/20">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:pt-4">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {c.stats.map((s) => (
                  <li key={s.k} className="rounded-2xl bg-midnight/70 px-4 py-3 ring-1 ring-white/15">
                    <p className="font-bold text-brass">{s.k}</p>
                    <p className="text-xs text-white/70">{s.v}</p>
                  </li>
                ))}
              </ul>
              <a href={wa} className={`mt-8 ${WA_BTN}`}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dubai-to-dammam" path={path} locale={locale} schema={ar} />

      {/* Pickup board */}
      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pick-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.pickups.items.map((p) => (
              <li key={p.name} className="rounded-2xl bg-sand px-5 py-3">
                <span className="font-semibold text-ink">{p.name}</span>
                <span className="ms-3 font-bold text-midnight">{p.km}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The day, hour by hour */}
      <section aria-labelledby="day-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="day-h" kicker={u.k.timeline} title={c.timeline.heading} intro={c.timeline.intro} light />
            <ol className="mt-8 space-y-4">
              {c.timeline.items.map((t, i) => (
                <li key={t.title} className="grid grid-cols-[4.5rem_1fr] gap-4">
                  <span className={`rounded-xl py-2 text-center font-mono text-sm font-bold ${i === 4 ? "bg-brass text-midnight" : "bg-white/10 text-brass"}`}>
                    <bdi dir="ltr">{t.at}</bdi>
                  </span>
                  <div className="min-w-0 border-b border-white/10 pb-4">
                    <p className="text-xs text-white/50">{t.km}</p>
                    <h3 className="font-bold">{t.title}</h3>
                    <p className="text-sm text-white/75">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 space-y-6 lg:pt-20">
            <Pic p={P.road} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
            <Pic p={P.desert} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
          </div>
        </div>
      </section>

      {/* Entering Saudi Arabia */}
      <section aria-labelledby="ent-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="ent-h" kicker={u.k.entry} title={c.entry.heading} intro={c.entry.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[c.entry.you, c.entry.driver].map((g, i) => (
              <div key={g.title} className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <h3 className="flex items-center gap-2 font-bold text-ink">
                  {i ? <UserCheck className="size-5 text-brass" aria-hidden="true" /> : <Check className="size-5 text-brass" aria-hidden="true" />} {g.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((x) => (
                    <li key={x} className="flex gap-3 text-ink-soft">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-muted">{c.entry.note}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {c.entry.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Arrivals */}
      <section aria-labelledby="arr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="arr-h" kicker={u.k.arrivals} title={c.arrivals.heading} intro={c.arrivals.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.arrivals.items.map((a) => {
              const p = P[a.photo];
              return (
                <li key={a.name} className="relative isolate flex min-h-[15rem] items-end overflow-hidden rounded-3xl text-white">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                  <div className="p-4">
                    <p className="text-lg font-bold">{a.name}</p>
                    <p className="text-sm text-white/80">{a.note}</p>
                    <p className="mt-1 font-bold text-brass">{a.km}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.arrivals.more}</p>
          <a href={wa} className={`mt-6 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Car + included */}
      <section aria-labelledby="car-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.car}</p>
            <h2 id="car-h" className="mt-2 text-2xl font-bold tracking-tight text-ink">{c.vehicles.main.name}</h2>
            <p className="mt-3 text-ink">
              <span className="text-sm text-ink-soft">{u.from} </span>
              <span className="text-4xl font-bold text-midnight">{c.vehicles.main.price}</span>
              <span className="text-sm font-semibold"> {u.sar}</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">{c.vehicles.main.pax} · {c.vehicles.main.bags}</p>
            <h3 className="mt-6 font-bold text-ink">{c.vehicles.onRequestTitle}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {c.vehicles.onRequest.map((v) => (
                <li key={v} className="rounded-full bg-offwhite px-3 py-1 text-sm text-ink-soft ring-1 ring-hairline">{v}</li>
              ))}
            </ul>
            <a href={whatsappLink(`${u.wa} ${u.askCar}`)} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.askCar}
            </a>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.incl}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">{c.included.heading}</h2>
            <ul className="mt-5 space-y-2.5">
              {c.included.yes.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-bold text-brass">{c.included.noTitle}</h3>
            <ul className="mt-3 space-y-2">
              {c.included.no.map((x) => (
                <li key={x} className="flex gap-3 text-sm text-white/75">
                  <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related + booking */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl rounded-3xl bg-offwhite p-6 text-[17px] leading-relaxed text-ink-soft ring-1 ring-hairline">
            <InlineLinks text={c.related} ar={ar} />
          </p>
          <div className="mt-12">
            <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brass pt-4">
                <span className="text-sm font-bold text-brass">0{i + 1}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
