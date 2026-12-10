import Image from "next/image";
import { Baby, Car, Check, MessageCircle, Plane } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RTF, RTF_AR, RTF_PHOTOS, RTF_PHOTOS_AR, RTF_UI, RTF_UI_AR } from "@/data/riyadh-to-taif-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/riyadh-to-taif and its Arabic page (rebuilt 10 Dec 2026). "Mountain postcard" layout:
 * Taif-at-dusk hero with the quote form beside the H1, vehicle fares, car-vs-plane comparison, the
 * road west as four photo cards, Taif in a 2×2 photo mosaic, drop-off distances beside a WhatsApp
 * band, going on to Makkah (in-sentence links), booking, FAQs and the quote panel. WhatsApp buttons
 * in the hero, comparison, drop-offs and quote panel. Brand palette only; logical spacing for Arabic.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function RiyadhTaifRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-taif" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RTF_AR : RTF;
  const u = ar ? RTF_UI_AR : RTF_UI;
  const P = ar ? RTF_PHOTOS_AR : RTF_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero with the form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/85 via-midnight/60 to-midnight" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_27rem] lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {c.facts.map((f) => (
                <div key={f.k} className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
                  <dt className="text-xs text-white/60">{f.k}</dt>
                  <dd className="mt-1 font-bold">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa} className={WA_BTN}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div id="quote-hero" className="min-w-0 self-start rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
            <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-taif" path={path} locale={locale} schema={ar} />

      {/* Car or plane */}
      <section aria-labelledby="cmp-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cmp-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { x: c.compare.car, Icon: Car, dark: true },
              { x: c.compare.plane, Icon: Plane, dark: false },
            ].map(({ x, Icon, dark }) => (
              <div key={x.title} className={`rounded-3xl p-6 sm:p-7 ${dark ? "text-white" : "bg-sand text-ink"}`} style={dark ? { background: MID } : undefined}>
                <p className="flex items-center gap-2 text-lg font-bold">
                  <Icon className="size-5 text-brass" aria-hidden="true" /> {x.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {x.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-brass" : "text-ink-muted"}`} aria-hidden="true" /> <span className={dark ? "" : "text-ink-soft"}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-ink-soft">{c.compare.note}</p>
          <a href={wa} className={`mt-5 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* The road west in photos */}
      <section aria-labelledby="road-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="road-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.road.stops.map((s, i) => {
              const p = P[s.photo];
              return (
                <li key={s.title} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    <span className="absolute start-3 top-3 rounded-full bg-midnight/85 px-3 py-1 text-xs font-bold text-white">
                      {i + 1} · {s.km}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Taif mosaic */}
      <section aria-labelledby="taif-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="taif-h" kicker={u.k.taif} title={c.taif.heading} intro={c.taif.intro} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.taif.items.map((t) => {
              const p = P[t.photo];
              return (
                <li key={t.title} className="relative isolate flex min-h-[16rem] items-end overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                  <div className="p-5">
                    <h3 className="text-xl font-bold">{t.title}</h3>
                    <p className="mt-1 text-sm text-white/85">{t.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Drop-offs + WhatsApp band */}
      <section aria-labelledby="drop-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="drop-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.drops.items.map((d) => (
                <li key={d.name} className="flex items-baseline justify-between gap-3 rounded-xl bg-offwhite px-4 py-3">
                  <span className="font-semibold text-ink">{d.name}</span>
                  <span className="shrink-0 text-sm font-bold text-midnight">{d.km}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-[#25D366]/10 p-6 ring-1 ring-[#25D366]/30 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-ink">{c.waBand.title}</h2>
            <p className="mt-2 text-ink-soft">{c.waBand.text}</p>
            <a href={wa} className={`mt-5 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Going on to Makkah */}
      <section aria-labelledby="on-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="on-h" kicker={u.k.onward} title={c.onward.heading} />
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
              <InlineLinks text={c.onward.text} ar={ar} />
            </p>
          </div>
          <Pic p={P.shafa} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-brass text-sm font-bold text-midnight">{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {u.chips.map((l) => (
              <Chip key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </div>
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
