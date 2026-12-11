import Image from "next/image";
import { Baby, Check, ExternalLink, MessageCircle, Plane } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { ADR, ADR_AR, ADR_PHOTOS, ADR_PHOTOS_AR, ADR_UI, ADR_UI_AR } from "@/data/abu-dhabi-to-riyadh-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/abu-dhabi-to-riyadh and its Arabic page (rebuilt 11 Dec 2026). "Two roads home" layout:
 * Emirates Palace hero with the quote form on the start side, price chip, stats and WhatsApp; vehicle
 * fares; Abu Dhabi pickups beside the airport photo with a flight-on-WhatsApp box; the two roads to Riyadh
 * as photo cards; entering Saudi Arabia; Riyadh arrivals as photo cards; related trips (in-sentence links);
 * booking; FAQs; quote panel. Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function AbuDhabiRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/abu-dhabi-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ADR_AR : ADR;
  const u = ar ? ADR_UI_AR : ADR_UI;
  const P = ar ? ADR_PHOTOS_AR : ADR_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero: form on the start side */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/70" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[27rem_1fr] lg:items-start">
            <div className="order-2 min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6 lg:order-1">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="always" />
              </div>
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:pt-4">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <p className="mt-6 inline-flex items-baseline gap-2 rounded-full bg-brass px-5 py-2 text-midnight">
                <span className="text-sm font-semibold">{c.price.label}</span>
                <span className="text-2xl font-bold">{c.price.value}</span>
                <span className="text-xs font-semibold">{c.price.note}</span>
              </p>
              <ul className="mt-6 grid max-w-xl grid-cols-3 gap-3">
                {c.stats.map((s) => (
                  <li key={s.k} className="rounded-2xl bg-midnight/70 p-3 ring-1 ring-white/15">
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

      <RouteVehicleFares slug="abu-dhabi-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* Pickups */}
      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pick-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <ul className="mt-6 divide-y divide-hairline rounded-2xl bg-offwhite ring-1 ring-hairline">
              {c.pickups.items.map((p) => (
                <li key={p.name} className="flex items-baseline justify-between gap-3 px-5 py-3">
                  <span className="font-semibold text-ink">{p.name}</span>
                  <span className="shrink-0 font-bold text-midnight">{p.km}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 space-y-5">
            <Pic p={P.airport} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <p className="flex items-start gap-3">
                <Plane className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.pickups.airport}
              </p>
              <a href={whatsappLink(`${u.wa} ${u.waFlight}`)} className={`mt-5 ${WA_BTN}`}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.waFlight}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two roads home */}
      <section aria-labelledby="roads-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="roads-h" kicker={u.k.roads} title={c.roads.heading} intro={c.roads.intro} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {c.roads.items.map((r) => {
              const p = P[r.photo];
              return (
                <article key={r.title} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/9]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute start-4 top-4 rounded-full bg-midnight/85 px-3 py-1 text-sm font-bold text-brass">{r.km}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-ink">{r.title}</h3>
                    <p className="mt-2 text-ink-soft">{r.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Entering Saudi Arabia */}
      <section aria-labelledby="ent-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="ent-h" kicker={u.k.entry} title={c.entry.heading} intro={c.entry.intro} light />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.entry.items.map((x) => (
              <li key={x} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {c.entry.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-white underline decoration-brass underline-offset-4 hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-white/60">{c.entry.note}</p>
        </div>
      </section>

      {/* Riyadh arrivals */}
      <section aria-labelledby="ryd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ryd-h" kicker={u.k.riyadh} title={c.riyadh.heading} intro={c.riyadh.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.riyadh.items.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.name} className="relative isolate flex min-h-[15rem] items-end overflow-hidden rounded-3xl text-white">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                  <div className="p-4">
                    <p className="text-lg font-bold">{d.name}</p>
                    <p className="font-bold text-brass">{d.km}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.riyadh.more}</p>
          <a href={wa} className={`mt-6 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Related + booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
          <div className="mt-12">
            <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brass bg-white p-5">
                <span className="text-sm font-bold text-brass">0{i + 1}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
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
