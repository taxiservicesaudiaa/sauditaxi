import Image from "next/image";
import { Baby, Check, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { XDJ, XDJ_AR, XDJ_PHOTOS, XDJ_PHOTOS_AR, XDJ_UI, XDJ_UI_AR } from "@/data/dubai-to-jeddah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dubai-to-jeddah and its Arabic page (rebuilt 11 Dec 2026). "Countdown to Jeddah" layout: Downtown
 * Dubai hero with the form on the start side, facts and price; vehicle fares; Dubai pickups as photo tiles; the
 * road as a kilometres-left countdown (miqat highlighted); an Umrah section with the miqat and Haram photos and
 * an Umrah WhatsApp button; entering Saudi Arabia; what the fare covers with an "ask for another car" button;
 * arrivals in Jeddah and Makkah; related trips in sentences; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DubaiJeddahRouteView({ faqs, crumbs, locale = "en", path = "/routes/dubai-to-jeddah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? XDJ_AR : XDJ;
  const u = ar ? XDJ_UI_AR : XDJ_UI;
  const P = ar ? XDJ_PHOTOS_AR : XDJ_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const waUmrah = whatsappLink(u.waUmrah);
  const km = (x: string) => (ar ? x.replace("≈", "نحو ") : x);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-midnight/40 via-midnight/75 to-midnight rtl:bg-gradient-to-r" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[27rem_1fr] lg:items-start">
            <div className="order-2 min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6 lg:order-1">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:pt-4">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/90">{c.intro}</p>
              <p className="mt-6 inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl bg-white/10 px-5 py-3 ring-1 ring-brass/60">
                <span className="text-sm text-white/75">{c.price.label}</span>
                <span className="text-3xl font-bold text-brass">{c.price.value}</span>
                <span className="text-sm text-white/75">{c.price.note}</span>
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {c.facts.map((f) => (
                  <div key={f.k} className="rounded-xl bg-black/30 px-4 py-3 ring-1 ring-white/10">
                    <dt className="text-xs text-white/60">{f.k}</dt>
                    <dd className="font-bold">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href={waUmrah} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.waUmrahLabel}
                </a>
              </div>
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dubai-to-jeddah" path={path} locale={locale} schema={ar} />

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {c.pickups.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name}>
                  <div className="relative aspect-square overflow-hidden rounded-3xl">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    <span className="absolute top-3 start-3 rounded-full bg-midnight/85 px-3 py-1 text-xs font-bold text-brass">{x.km}</span>
                  </div>
                  <h3 className="mt-3 font-bold text-ink">{x.name}</h3>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.pickups.more}</p>
        </div>
      </section>

      {/* Countdown */}
      <section aria-labelledby="cd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="cd-h" kicker={u.k.countdown} title={c.countdown.heading} intro={c.countdown.intro} light />
            <ol className="mt-8 divide-y divide-white/10 rounded-3xl bg-white/5 ring-1 ring-white/10">
              {c.countdown.items.map((it, i) => {
                const hi = i === 6;
                return (
                  <li key={it.title} className={`grid grid-cols-[6.5rem_1fr] items-baseline gap-4 px-5 py-4 sm:grid-cols-[8rem_1fr] ${hi ? "bg-brass/15" : ""}`}>
                    <p className="text-end">
                      <span className={`block text-2xl font-bold leading-none ${hi ? "text-brass" : "text-white"}`}>{km(it.left)}</span>
                      <span className="text-[11px] text-white/55">{u.left}</span>
                    </p>
                    <div className="min-w-0">
                      <h3 className={`font-bold ${hi ? "text-brass" : ""}`}>{it.title}</h3>
                      <p className="text-sm text-white/70">{it.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="min-w-0 space-y-6 lg:pt-28">
            <Pic p={P.desert} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
            <Pic p={P.riyadh} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
          </div>
        </div>
      </section>

      {/* Umrah */}
      <section aria-labelledby="um-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="um-h" kicker={u.k.umrah} title={c.umrah.heading} intro={c.umrah.intro} />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Pic p={P.miqat} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
              </div>
              <Pic p={P.courtyard} ratio="aspect-square" sizes="(min-width: 1024px) 22vw, 50vw" caption />
              <Pic p={P.abraj} ratio="aspect-square" sizes="(min-width: 1024px) 22vw, 50vw" caption />
            </div>
            <div className="min-w-0">
              <ol className="space-y-4">
                {c.umrah.items.map((it, i) => (
                  <li key={it.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-hairline">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-brass" style={{ background: MID }}>{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-ink">{it.title}</h3>
                      <p className="mt-1 text-sm text-ink-soft">{it.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href={c.umrah.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.umrah.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
              <div className="mt-6">
                <a href={waUmrah} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.waUmrahLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Border + included */}
      <section aria-labelledby="bd-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline sm:p-8">
            <Head id="bd-h" kicker={u.k.border} title={c.border.heading} intro={c.border.intro} />
            <ul className="mt-6 space-y-3">
              {c.border.items.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.border.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-muted">{c.border.note}</p>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <Head id="inc-h" kicker={u.k.included} title={c.included.heading} light />
            <ul className="mt-6 space-y-3">
              {c.included.items.map((x) => (
                <li key={x} className="flex gap-3 text-white/90">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-white/75">{c.included.others}</p>
            <a href={whatsappLink(`${u.wa} ${u.waOthers}`)} className={`mt-4 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.waOthers}
            </a>
          </div>
        </div>
      </section>

      {/* Arrivals */}
      <section aria-labelledby="ar-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} intro={c.arrive.intro} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.arrive.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="flex overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative w-2/5 shrink-0">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 20vw, 40vw" className="object-cover" />
                  </div>
                  <div className="min-w-0 p-5">
                    <p className="flex items-center gap-1 text-sm font-bold text-brass">
                      <MapPin className="size-4" aria-hidden="true" /> {x.km}
                    </p>
                    <h3 className="mt-1 font-bold text-ink">{x.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{x.text}</p>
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

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={u.relatedTitle} />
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
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-brass" style={{ background: MID }}>{i + 1}</span>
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
