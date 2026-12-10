import Image from "next/image";
import { Baby, Check, Clock, ExternalLink, MapPin, MessageCircle, Square, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { D2X, D2X_AR, D2X_PHOTOS, D2X_PHOTOS_AR, D2X_UI, D2X_UI_AR } from "@/data/dammam-to-dubai-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-to-dubai and its Arabic page (rebuilt 10 Dec 2026). "Two countries" layout: Dubai-sunrise
 * hero with the quote form and WhatsApp, vehicle fares, the route split into its Saudi and UAE parts with
 * the clock change, four photo scenes, a three-column pre-trip checklist, the two border posts, Dubai
 * drop-offs as photo cards, the car and what's included, related trips (in-sentence links), booking, FAQs
 * and the quote panel. Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DammamDubaiRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-dubai" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? D2X_AR : D2X;
  const u = ar ? D2X_UI_AR : D2X_UI;
  const P = ar ? D2X_PHOTOS_AR : D2X_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero with form + WhatsApp */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className={`absolute inset-0 -z-10 ${ar ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-midnight via-midnight/80 to-midnight/40`} aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_27rem] lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3">
              {c.facts.map((f) => (
                <div key={f.k} className="border-s-2 border-brass ps-3">
                  <dt className="text-xs text-white/60">{f.k}</dt>
                  <dd className="font-bold">{f.v}</dd>
                </div>
              ))}
            </dl>
            <a href={wa} className={`mt-8 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} aria-label={u.whatsapp} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white">
                <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp
              </a>
            </div>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-dubai" path={path} locale={locale} schema={ar} />

      {/* Two countries, one car */}
      <section aria-labelledby="split-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="split-h" kicker={u.k.split} title={c.split.heading} intro={c.split.intro} />
          <div className="mt-8 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
            <span className="bg-sand" style={{ width: "43%" }} />
            <span className="w-1.5 bg-brass" />
            <span className="flex-1 bg-midnight" />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-[43fr_57fr]">
            {[c.split.sa, c.split.uae].map((x, i) => (
              <div key={x.title} className={`rounded-3xl p-6 ${i ? "text-white" : "bg-sand text-ink"}`} style={i ? { background: MID } : undefined}>
                <p className={`text-2xl font-bold ${i ? "text-brass" : "text-midnight"}`}>{x.km}</p>
                <h3 className="mt-1 font-bold">{x.title}</h3>
                <p className={`mt-1 text-sm ${i ? "text-white/80" : "text-ink-soft"}`}>{x.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-offwhite p-4 font-semibold text-ink ring-1 ring-hairline">
            <Clock className="size-5 shrink-0 text-brass" aria-hidden="true" /> {c.split.clock}
          </p>
        </div>
      </section>

      {/* Four scenes */}
      <section aria-labelledby="story-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="story-h" kicker={u.k.story} title={u.storyTitle} />
          <ol className="mt-10 space-y-10">
            {c.story.map((s, i) => {
              const p = P[s.photo];
              return (
                <li key={s.title} className="grid items-center gap-6 md:grid-cols-2">
                  <div className={`relative aspect-[16/10] overflow-hidden rounded-3xl ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-5xl font-bold text-brass/70">{i + 1}</span>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{s.text}</p>
                    <p className="mt-2 text-xs text-ink-muted">{p.caption}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="chk-h" kicker={u.k.check} title={c.checklist.heading} intro={c.checklist.intro} light />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {c.checklist.groups.map((g) => (
              <div key={g.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <h3 className="font-bold text-brass">{g.title}</h3>
                <ul className="mt-4 space-y-3">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 text-sm text-white/90">
                      <Square className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href={wa} className={`mt-8 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Border */}
      <section aria-labelledby="bord-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="bord-h" kicker={u.k.border} title={c.border.heading} />
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {c.border.steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-sand p-6">
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-ink">{c.border.driver}</p>
          <p className="mt-2 text-sm text-ink-muted">{c.border.note}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {c.border.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dubai drop-offs */}
      <section aria-labelledby="dxb-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dxb-h" kicker={u.k.dubai} title={c.dubai.heading} intro={c.dubai.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.dubai.items.map((d) => {
              const p = d.photo ? P[d.photo] : null;
              return (
                <li key={d.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  {p ? (
                    <div className="relative aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center bg-sand">
                      <MapPin className="size-8 text-brass" aria-hidden="true" />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="font-bold text-ink">{d.name}</p>
                    <p className="text-sm text-ink-soft">
                      <span className="font-bold text-midnight">{d.km}</span> · {d.time}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.dubai.abuDhabi}</p>
        </div>
      </section>

      {/* Car + included */}
      <section aria-labelledby="car-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.car}</p>
            <h2 id="car-h" className="mt-2 text-2xl font-bold tracking-tight">{c.vehicles.main.name}</h2>
            <p className="mt-3">
              <span className="text-sm text-white/70">{u.from} </span>
              <span className="text-4xl font-bold">{c.vehicles.main.price}</span>
              <span className="text-sm font-semibold"> {u.sar}</span>
            </p>
            <p className="mt-1 text-sm text-white/75">{c.vehicles.main.pax} · {c.vehicles.main.bags}</p>
            <h3 className="mt-6 font-bold text-brass">{c.vehicles.onRequestTitle}</h3>
            <ul className="mt-2 grid gap-1.5 text-sm text-white/85 sm:grid-cols-2">
              {c.vehicles.onRequest.map((v) => (
                <li key={v}>· {v}</li>
              ))}
            </ul>
            <a href={whatsappLink(`${u.wa} ${u.askCar}`)} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.askCar}
            </a>
          </div>
          <div className="min-w-0">
            <Head id="inc-h" kicker={u.k.incl} title={c.included.heading} />
            <ul className="mt-5 space-y-2.5">
              {c.included.yes.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-bold text-ink">{c.included.noTitle}</h3>
            <ul className="mt-3 space-y-2">
              {c.included.no.map((x) => (
                <li key={x} className="flex gap-3 text-sm text-ink-soft">
                  <X className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related + booking */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
          <div className="mt-12">
            <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          </div>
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
