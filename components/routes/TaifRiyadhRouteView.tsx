import Image from "next/image";
import { AlertTriangle, Baby, MapPin, MessageCircle, Plane } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { TFR, TFR_AR, TFR_PHOTOS, TFR_PHOTOS_AR, TFR_UI, TFR_UI_AR } from "@/data/taif-to-riyadh-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/taif-to-riyadh and its Arabic page (rebuilt 10 Dec 2026). "Road log" layout: Riyadh-at-dusk
 * hero with the quote form on the start side and the H1 on the end side, vehicle fares, a road log
 * from Taif with photo thumbnails and the empty stretch flagged, Riyadh arrivals as photo cards,
 * pickup and airport notes (in-sentence links), who drives home this way, booking, FAQs and the
 * quote panel. WhatsApp buttons in the hero, road log, arrivals and quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function TaifRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/taif-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? TFR_AR : TFR;
  const u = ar ? TFR_UI_AR : TFR_UI;
  const P = ar ? TFR_PHOTOS_AR : TFR_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero: form on the start side */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-midnight/55" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[27rem_1fr] lg:items-start">
            <div className="order-2 min-w-0 rounded-3xl bg-white/95 p-5 text-ink shadow-2xl backdrop-blur sm:p-6 lg:order-1">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:pt-6">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <ul className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/20 rounded-2xl bg-midnight/70 ring-1 ring-white/15 rtl:divide-x-reverse">
                {c.stat.map((s) => (
                  <li key={s.k} className="p-4">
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

      <RouteVehicleFares slug="taif-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* Road log */}
      <section aria-labelledby="log-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="log-h" kicker={u.k.log} title={c.log.heading} intro={c.log.intro} />
          <ol className="mt-8 space-y-3">
            {c.log.items.map((it) => {
              const p = it.photo ? P[it.photo] : null;
              return (
                <li key={it.title} className={`grid grid-cols-[5.5rem_1fr] items-center gap-4 rounded-2xl p-3 sm:grid-cols-[6.5rem_1fr_8rem] ${it.warn ? "bg-brass/20 ring-1 ring-brass" : "bg-offwhite"}`}>
                  <span className={`rounded-xl px-2 py-3 text-center text-sm font-bold ${it.warn ? "bg-brass text-midnight" : "text-white"}`} style={it.warn ? undefined : { background: MID }}>
                    <bdi dir="ltr">{it.km}</bdi>
                    <span className="block text-[11px] font-semibold opacity-80">{ar ? "كم" : "km"}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 font-bold text-ink">
                      {it.warn ? <AlertTriangle className="size-4 shrink-0 text-midnight" aria-hidden="true" /> : null}
                      {it.title}
                    </h3>
                    <p className="text-sm text-ink-soft">{it.text}</p>
                  </div>
                  {p ? (
                    <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl sm:col-span-1 sm:aspect-[4/3]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 8rem, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                </li>
              );
            })}
          </ol>
          <a href={whatsappLink(`${u.wa} ${u.waStop}`)} className={`mt-6 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.waStop}
          </a>
        </div>
      </section>

      {/* Riyadh arrivals */}
      <section aria-labelledby="ryd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ryd-h" kicker={u.k.riyadh} title={c.riyadh.heading} intro={c.riyadh.intro} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.riyadh.items.map((d) => {
              const p = d.photo ? P[d.photo] : null;
              return (
                <li key={d.name} className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
                  {p ? (
                    <div className="relative aspect-[16/9]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center bg-white/5">
                      <MapPin className="size-8 text-brass" aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-3 p-4">
                    <span className="font-semibold">{d.name}</span>
                    <span className="shrink-0 font-bold text-brass">{d.km}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <a href={wa} className={`mt-8 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Pickup + airport */}
      <section aria-labelledby="pick-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="pick-h" kicker={u.k.pickup} title={c.pickup.heading} />
            <p className="mt-4 leading-relaxed text-ink-soft">
              <InlineLinks text={c.pickup.text} ar={ar} />
            </p>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Plane className="size-4" aria-hidden="true" /> {u.k.flight}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">{c.flight.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">
              <InlineLinks text={c.flight.text} ar={ar} light />
            </p>
          </div>
        </div>
      </section>

      {/* Who */}
      <section aria-labelledby="who-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="who-h" kicker={u.k.who} title={u.whoTitle} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.who.map((w) => (
              <li key={w.title} className="border-t-2 border-brass pt-4">
                <h3 className="font-bold text-ink">{w.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="text-sm font-bold text-brass">0{i + 1}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {u.chips.map((l) => (
              <Chip key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </div>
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
