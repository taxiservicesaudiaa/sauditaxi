import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, Baby, Car, Check, Clock, ExternalLink, MessageCircle, Moon, Repeat, Timer, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { KhobarDohaPlanner } from "@/components/routes/KhobarDohaPlanner";
import { K2Q, K2Q_AR, K2Q_DROPS, K2Q_PATH, K2Q_PHOTOS, K2Q_PHOTOS_AR, K2Q_PICKUPS, K2Q_STOPS, K2Q_UI, K2Q_UI_AR } from "@/data/al-khobar-to-doha-route";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/al-khobar-to-doha and its Arabic page (rebuilt 27 Dec 2026). "Plan your departure": a Doha West Bay hero with
 * the form; a midnight facts band; a departure planner (client) beside the desert-road photo; what happens at the border
 * for each option, then fares; pickups and Doha drop-offs as tiles; leaving Saudi Arabia and entering Qatar; Qatar on
 * arrival; on the day; return and related; booking; FAQs; quote panel. Copy: data/al-khobar-to-doha-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const DAY_ICONS = [Clock, Moon, Repeat, Users];

export function KhobarDohaRouteView({ faqs, crumbs, locale = "en", path = K2Q_PATH }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? K2Q_AR : K2Q;
  const u = ar ? K2Q_UI_AR : K2Q_UI;
  const P = ar ? K2Q_PHOTOS_AR : K2Q_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const stops = K2Q_STOPS.map((s) => ({ ...s, name: c.planner.stops[s.id].name, text: c.planner.stops[s.id].text }));

  return (
    <>
      {/* Hero: Doha */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.doha.src} alt={P.doha.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/40 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#planner" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <Timer className="size-4" aria-hidden="true" /> {u.planBtn}
                </a>
              </div>
              <p className="mt-6 text-xs text-white/50">{P.doha.caption}</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facts band */}
      <section className="border-t border-white/10 text-white" style={{ background: MID }}>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-5">
          {c.facts.map((f) => (
            <li key={f.k} className="border-white/10 px-4 py-5 last:col-span-2 sm:border-s sm:px-6 sm:first:border-s-0 sm:last:col-span-1">
              <span className="block text-xs text-white/55">{f.k}</span>
              <span className="mt-1 block text-lg font-black text-brass">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Planner */}
      <section id="planner" aria-labelledby="pl-h" className="scroll-mt-24 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.planner} title={c.planner.heading} intro={c.planner.intro} />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem]">
            <KhobarDohaPlanner stops={stops} label={c.planner.label} plusBorder={c.planner.plusBorder} kmUnit={ar ? "كم" : "km"} />
            <figure className="min-w-0">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[3/4]">
                <Image src={P.road.src} alt={P.road.alt} fill sizes="(min-width: 1024px) 22rem, 100vw" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.road.caption}</figcaption>
            </figure>
          </div>
          <p className="mt-5 text-sm text-ink-soft">{c.planner.note}</p>
        </div>
      </section>

      {/* Options at the border */}
      <section aria-labelledby="op-h" className="bg-white pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="op-h" kicker={u.k.options} title={c.options.heading} intro={c.options.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.options.items.map((o) => {
              const same = o.id === "same";
              const Icon = same ? Car : ArrowLeftRight;
              return (
                <article key={o.id} className={`flex flex-col rounded-3xl p-6 sm:p-7 ${same ? "bg-midnight text-white" : "bg-sand/50 ring-1 ring-sand"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex size-12 items-center justify-center rounded-2xl ${same ? "bg-brass text-midnight" : "bg-white text-brass"}`}>
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className={`text-sm ${same ? "text-white/70" : "text-ink-muted"}`}>
                      {u.from} <span className={`text-3xl font-black tabular-nums ${same ? "text-brass" : "text-ink"}`}>{o.price}</span> {u.sar}
                    </span>
                  </div>
                  <p className={`mt-5 text-xs font-bold uppercase ${ar ? "" : "tracking-wider"} ${same ? "text-brass" : "text-ink-muted"}`}>{o.tag}</p>
                  <h3 className={`mt-1 text-xl font-bold ${same ? "text-white" : "text-ink"}`}>{o.title}</h3>
                  <p className={`mt-3 leading-relaxed ${same ? "text-white/80" : "text-ink-soft"}`}>{o.text}</p>
                  <p className={`mt-4 flex gap-2 text-sm font-semibold ${same ? "text-white" : "text-ink"}`}>
                    <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {o.who}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fares */}
      <div className="bg-sand/40">
        <RouteVehicleFares slug="al-khobar-to-doha" path={path} locale={locale} schema={ar} />
        <div className="mx-auto -mt-6 max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">{c.fares.note}</p>
        </div>
      </div>

      {/* Pickups and drop-offs */}
      <section aria-labelledby="pd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pd-h" kicker={u.k.places} title={c.places.heading} intro={c.places.intro} />
          <div className="mt-8">
            <h3 className="text-lg font-bold text-ink">
              {c.places.pickupTitle} <span className="text-sm font-normal text-ink-muted">· {c.places.pickupNote}</span>
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {K2Q_PICKUPS.map((p) => (
                <li key={p.id} className="rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
                  <span className="block min-h-[2.5rem] text-sm font-bold leading-snug text-ink">{c.places.pickups[p.id]}</span>
                  <span className="mt-2 block text-xl font-black tabular-nums text-ink">{u.km(p.km)}</span>
                  <span className="block text-xs text-ink-muted tabular-nums">{u.time(p.min)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <h3 className="text-lg font-bold text-ink">
              {c.places.dropTitle} <span className="text-sm font-normal text-ink-muted">· {c.places.dropNote}</span>
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {K2Q_DROPS.map((d) => (
                <li key={d.id} className="rounded-2xl bg-midnight p-4 text-white">
                  <span className="block min-h-[2.5rem] text-sm font-bold leading-snug">{c.places.drops[d.id]}</span>
                  <span className="mt-2 block text-xl font-black tabular-nums text-brass">{u.km(d.km)}</span>
                  <span className="block text-xs text-white/60 tabular-nums">{u.time(d.min)}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
            {c.places.airport.text}
            <Link href={href(c.places.airport.href)} className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
              {c.places.airport.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Leaving Saudi Arabia, entering Qatar */}
      <section aria-labelledby="dc-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dc-h" kicker={u.k.docs} title={c.docs.heading} intro={c.docs.intro} light />
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_20rem]">
            <ol className="grid content-start gap-3 sm:grid-cols-2">
              {c.docs.items.map((d, i) => (
                <li key={d.title} className="flex gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <span className="text-3xl font-black leading-none text-brass/70 tabular-nums" aria-hidden="true">{i + 1}</span>
                  <span>
                    <span className="block font-bold">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{d.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <aside className="min-w-0 space-y-4">
              <figure>
                <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image src={P.gulf.src} alt={P.gulf.alt} fill sizes="(min-width: 1024px) 20rem, 100vw" className="object-cover" />
                </span>
                <figcaption className="mt-2 text-xs text-white/50">{P.gulf.caption}</figcaption>
              </figure>
              <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-wider"}`}>{u.k.sources}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {c.docs.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-brass">
                        {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/65">{c.docs.note}</p>
          <p className="mt-2 text-sm font-semibold text-brass">{c.docs.privacy}</p>
        </div>
      </section>

      {/* Arrival + day */}
      <section aria-labelledby="av-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="av-h" kicker={u.k.arrive} title={c.arrive.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.arrive.items.map((a) => (
              <li key={a.k} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="block text-xs font-semibold text-ink-muted">{a.k}</span>
                <span className="mt-1 block text-2xl font-black text-ink">{a.v}</span>
                <span className="mt-2 block text-sm text-ink-soft">{a.d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            <Head id="dy-h" kicker={u.k.day} title={c.day.heading} />
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.day.items.map((d, i) => {
                const Icon = DAY_ICONS[i];
                return (
                  <li key={d.title} className="border-t-2 border-brass pt-4">
                    <Icon className="size-6 text-brass" aria-hidden="true" />
                    <span className="mt-3 block font-bold text-ink">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{d.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Return + related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-white ring-1 ring-hairline sm:grid-cols-[16rem_1fr]">
            <span className="relative block aspect-[16/9] sm:aspect-auto">
              <Image src={P.skyline.src} alt={P.skyline.alt} fill sizes="(min-width: 640px) 16rem, 100vw" className="object-cover" />
            </span>
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="min-w-0">
                <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.back}</p>
                <h2 className="mt-2 text-2xl font-bold text-ink">{c.back.heading}</h2>
                <p className="mt-2 max-w-xl text-ink-soft">{c.back.text}</p>
              </div>
              <Link href={href(c.back.link.href)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.related.items.map((r) => (
                <li key={r.href}>
                  <Link href={href(r.href)} className="group block h-full overflow-hidden rounded-2xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={P[r.photo].src} alt={P[r.photo].alt} fill sizes="(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {r.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.related.chips.map((ch) => (
                <li key={ch.href}>
                  <Link href={href(ch.href)} className="inline-flex items-center gap-1.5 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                    {ch.label} <ArrowRight className="size-3.5 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-black text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {u.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message, flight: "airport" }} />
        </div>
      </section>
    </>
  );
}
