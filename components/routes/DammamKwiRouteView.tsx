import Image from "next/image";
import { Baby, Car, Check, Clock, ExternalLink, MapPin, MessageCircle, Plane, ShieldCheck } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DKA, DKA_AR, DKA_PHOTOS, DKA_PHOTOS_AR, DKA_UI, DKA_UI_AR } from "@/data/dammam-to-kuwait-airport-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-to-kuwait-airport and its Arabic page (rebuilt 11 Dec 2026). "Departure board" layout:
 * a dark hero with a flight-board panel (from, to, road, driving, car), price, WhatsApp and the quote form
 * with a flight field; vehicle fares; "plan around your flight" as three timed blocks beside the terminal
 * hall photo with a WhatsApp flight box; the three KWI terminals beside the Terminal 4 photo; the road as a
 * horizontal five-stop strip; Eastern Province pickups with photos; included and documents side by side;
 * related trips in sentences; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DammamKwiRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-kuwait-airport" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DKA_AR : DKA;
  const u = ar ? DKA_UI_AR : DKA_UI;
  const P = ar ? DKA_PHOTOS_AR : DKA_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const planIcons = [Car, ShieldCheck, Plane];

  return (
    <>
      {/* Hero: departure board, price, WhatsApp, form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/50 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_27rem] lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

            <div className="mt-8 max-w-xl overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/15 backdrop-blur">
              <div className="flex items-center justify-between gap-3 bg-brass px-4 py-2 text-midnight">
                <span className="flex items-center gap-2 text-xs font-bold uppercase">
                  <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> KWI
                </span>
                <span className="text-sm font-bold">
                  {c.price.label} {c.price.value}
                </span>
              </div>
              <dl className="divide-y divide-white/10">
                {c.board.map((b) => (
                  <div key={b.k} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
                    <dt className="text-xs uppercase text-white/55">{b.k}</dt>
                    <dd className={`text-end text-sm font-bold text-brass ${ar ? "" : "font-mono"}`}>{b.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-white/10 px-4 py-2 text-xs text-white/70">{c.price.note}</p>
            </div>

            <a href={wa} className={`mt-8 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
            <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="always" />
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-kuwait-airport" path={path} locale={locale} schema={ar} />

      {/* Plan around your flight */}
      <section aria-labelledby="plan-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="plan-h" kicker={u.k.plan} title={c.plan.heading} intro={c.plan.intro} />
            <ol className="mt-8 space-y-4">
              {c.plan.items.map((it, i) => {
                const Icon = planIcons[i];
                return (
                  <li key={it.title} className="flex gap-4 rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl text-brass" style={{ background: MID }}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-bold text-ink">{it.title}</span>
                        <span className="text-sm font-bold text-brass">{it.v}</span>
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">{it.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="min-w-0 space-y-5">
            <Pic p={P.hall} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.plan.box}
              </p>
              <a href={whatsappLink(u.wa)} className={`mt-5 ${WA_BTN}`}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.waFlight}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="term-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="term-h" kicker={u.k.terminals} title={c.terminals.heading} intro={c.terminals.intro} />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
            <Pic p={P.hero} ratio="aspect-[16/11]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <ul className="grid content-start gap-4">
              {c.terminals.items.map((t) => (
                <li key={t.t} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <span className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brass text-midnight">
                    <span className="text-[10px] font-bold uppercase leading-none">{ar ? "مبنى" : "T"}</span>
                    <span className="text-xl font-bold leading-none">{t.t.replace(/\D/g, "")}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink">{t.t} · <span className="text-midnight">{t.who}</span></h3>
                    <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
                  </div>
                </li>
              ))}
              <li className="text-sm text-ink-muted">{c.terminals.note}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Road strip */}
      <section aria-labelledby="road-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="road-h" kicker={u.k.road} title={c.road.heading} light />
          <ol className="relative mt-10 grid gap-6 sm:grid-cols-5">
            <span className="absolute inset-x-[10%] top-5 hidden h-0.5 bg-brass/40 sm:block" aria-hidden="true" />
            {c.road.stops.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 sm:flex-col sm:items-center sm:text-center">
                <span className={`relative flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i === 3 ? "bg-brass text-midnight" : "bg-white text-midnight"}`}>
                  {i === 4 ? <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> : i === 3 ? <ShieldCheck className="size-4" aria-hidden="true" /> : <MapPin className="size-4" aria-hidden="true" />}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-brass">
                    {ar ? s.km.replace("≈", "نحو ") : s.km} {ar ? "كم" : "km"}
                  </p>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-sm text-white/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pick-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Pic p={P.dammam} ratio="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" caption />
            <Pic p={P.dmm} ratio="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" caption />
            <Pic p={P.jubail} ratio="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" caption />
          </div>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {c.pickups.items.map((p) => (
              <li key={p.name} className="flex items-baseline justify-between gap-3 rounded-xl bg-offwhite px-4 py-3 ring-1 ring-hairline">
                <span className="font-semibold text-ink">{p.name}</span>
                <span className="shrink-0 text-sm font-bold text-midnight">{p.km}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{c.pickups.note}</p>
        </div>
      </section>

      {/* Included + documents */}
      <section aria-labelledby="inc-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="inc-h" kicker={u.k.included} title={c.included.heading} />
            <ul className="mt-6 space-y-3">
              {c.included.items.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-sand p-4 font-semibold text-ink">{c.included.pay}</p>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <Head id="bring-h" kicker={u.k.bring} title={c.bring.heading} light />
            <ul className="mt-6 space-y-3">
              {c.bring.items.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.bring.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-white underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-white/60">{c.bring.note}</p>
            <a href={wa} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={ar ? "رحلات أخرى قد تحتاجها" : "Other trips you might need"} />
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
        </div>
      </section>

      {/* Booking */}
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
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
