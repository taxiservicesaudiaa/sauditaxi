import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, ExternalLink, MessageCircle, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { R2Q, R2Q_AR, R2Q_PHOTOS, R2Q_PHOTOS_AR, R2Q_UI, R2Q_UI_AR } from "@/data/riyadh-to-doha-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/riyadh-to-doha and its Arabic page (rebuilt 10 Dec 2026). "Two options" layout: Doha
 * skyline hero with a four-figure answer bar, the two crossing options side by side (car change at
 * the border vs same car), vehicle fares, the road as a proportional three-part bar, Doha drop-offs,
 * Salwa / Abu Samra and documents, the day on the road, return and border-only links, booking, FAQs
 * and the quote panel. Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";
const ROAD_KM = [330, 150, 100];

export function RiyadhDohaRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-doha" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? R2Q_AR : R2Q;
  const u = ar ? R2Q_UI_AR : R2Q_UI;
  const P = ar ? R2Q_PHOTOS_AR : R2Q_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";
  const total = ROAD_KM.reduce((a, b) => a + b, 0);

  return (
    <>
      {/* Hero with answer bar */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/70" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className={`mt-6 text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-[0.2em]"}`}>{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#options" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> {u.seePrices}
            </a>
            <a href={whatsappLink(u.wa)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4" aria-label={c.answer.title}>
            {c.answer.points.map((x) => (
              <div key={x.k} className="p-4" style={{ background: "rgba(11,23,38,0.9)" }}>
                <dt className="text-xs text-white/60">{x.k}</dt>
                <dd className="mt-1 font-bold">{x.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      {/* The two options */}
      <section id="options" aria-labelledby="opt-h" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="opt-h" kicker={u.k.options} title={c.options.heading} intro={c.options.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {c.options.items.map((o, i) => {
              const dark = i === 1;
              return (
                <article key={o.tag} className={`flex flex-col rounded-3xl p-6 sm:p-8 ${dark ? "text-white" : "bg-sand text-ink"}`} style={dark ? { background: MID } : undefined}>
                  <p className={`text-xs font-bold uppercase text-brass ${track}`}>{o.tag}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{o.title}</h3>
                  <p className="mt-4">
                    <span className={`text-sm font-semibold ${dark ? "text-white/70" : "text-ink-soft"}`}>{u.from} </span>
                    <span className="text-4xl font-bold tracking-tight">{o.price}</span>
                    <span className="text-sm font-semibold"> {u.sar}</span>
                  </p>
                  <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-ink-soft"}`}>{o.car}</p>
                  <ul className="mt-6 space-y-3">
                    {o.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-6 text-sm ${dark ? "text-white/80" : "text-ink-soft"}`}>{o.who}</p>
                  <a
                    href={whatsappLink(`${u.wa} ${o.title}`)}
                    className="mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:brightness-95"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> {o.title}
                  </a>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-ink-muted">{c.options.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-doha" path={path} locale={locale} schema={ar} />

      {/* Road in three parts */}
      <section aria-labelledby="road-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8">
          <div className="min-w-0">
            <Head id="road-h" kicker={u.k.route} title={c.road.heading} />
            <div className="mt-8 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
              {ROAD_KM.map((km, i) => (
                <span key={km} className={i === 0 ? "bg-sand" : i === 1 ? "bg-brass" : "bg-midnight"} style={{ width: `${(km / total) * 100}%` }} />
              ))}
            </div>
            <ol className="mt-6 grid gap-6 sm:grid-cols-3">
              {c.road.parts.map((p, i) => (
                <li key={p.title} className="min-w-0">
                  <span className={`block h-1 w-10 rounded-full ${i === 0 ? "bg-sand" : i === 1 ? "bg-brass" : "bg-midnight"}`} aria-hidden="true" />
                  <p className="mt-3 text-xl font-bold text-midnight">{p.km}</p>
                  <h3 className="font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <Pic p={P.road} ratio="aspect-[8/5]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
        </div>
      </section>

      {/* Doha drop-offs */}
      <section aria-labelledby="dest-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker={u.k.drop} title={c.destinations.heading} intro={c.destinations.intro} light />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.destinations.items.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-4 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10">
                <span className="font-semibold">{d.name}</span>
                <span className="shrink-0 text-end text-sm">
                  <span className="block font-bold text-brass">{d.km}</span>
                  <span className="text-white/70">{d.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Border + documents */}
      <section aria-labelledby="bord-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="bord-h" kicker={u.k.border} title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-6">
              <Pic p={P.gulf} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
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

      {/* The day on the road + return */}
      <section aria-labelledby="day-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker={u.k.day} title={c.day.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.day.points.map((p) => (
              <li key={p.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[c.ret, c.border2].map((x, i) => (
              <div key={x.href} className={`min-w-0 rounded-3xl p-6 sm:p-8 ${i === 0 ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={i === 0 ? { background: MID } : undefined}>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{x.heading}</h2>
                <p className={`mt-3 leading-relaxed ${i === 0 ? "text-white/85" : "text-ink-soft"}`}>{x.text}</p>
                <Link href={L(x.href)} className={`mt-4 inline-flex items-center gap-1 font-semibold ${i === 0 ? "text-brass hover:text-white" : "text-midnight hover:text-brass"}`}>
                  {x.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking steps */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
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
