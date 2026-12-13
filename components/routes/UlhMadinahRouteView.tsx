import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, MessageCircle, PlaneLanding, RotateCw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { ULM, ULM_AR, ULM_PHOTOS, ULM_PHOTOS_AR, ULM_UI, ULM_UI_AR } from "@/data/alula-airport-to-madinah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/alula-airport-to-madinah and its Arabic page (rebuilt 13 Dec 2026). "Flip cards" layout: a Wadi Ashar hero
 * with price, WhatsApp and the form; six flip cards from landing to the hotel (front: step, back: detail; hover, focus
 * or tap); Madinah drop-off tiles; flying into MED instead; fares; a checklist; round photo links; booking; FAQs;
 * quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function UlhMadinahRouteView({ faqs, crumbs, locale = "en", path = "/routes/alula-airport-to-madinah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? ULM_AR : ULM;
  const u = ar ? ULM_UI_AR : ULM_UI;
  const P = ar ? ULM_PHOTOS_AR : ULM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.wadi.src} alt={P.wadi.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <p className="rounded-2xl bg-brass px-5 py-3 text-midnight">
                  <span className="text-sm">{c.price.label} </span>
                  <span className="text-2xl font-bold">{c.price.value}</span>
                  <span className="block text-xs font-semibold">{c.price.note}</span>
                </p>
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
              </div>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
              <p className="mt-5 text-xs text-white/55">{P.wadi.caption}</p>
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

      {/* Flip cards */}
      <section aria-labelledby="fl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="fl-h" kicker={u.k.flip} title={c.flip.heading} intro={c.flip.intro} />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.flip.cards.map((card, i) => (
              <li key={card.t} className="route-flip h-48 rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-brass" tabIndex={0}>
                <div className="route-flip-inner">
                  <div className="route-flip-face flex flex-col justify-between rounded-3xl bg-midnight p-6 text-white">
                    <span className="text-5xl font-bold text-brass/80">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex items-end justify-between gap-3">
                      <span className="text-xl font-bold">{card.t}</span>
                      <RotateCw className="size-5 shrink-0 text-brass" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="route-flip-face route-flip-back flex flex-col justify-center rounded-3xl bg-white p-6 ring-1 ring-hairline">
                    <span className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")} · {card.t}</span>
                    <p className="mt-2 leading-relaxed text-ink">{card.back}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drop} title={c.drop.heading} intro={c.drop.intro} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {c.drop.rows.map((r) => {
              const p = P[r.photo];
              return (
                <li key={r.name} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-ink">{r.name}</p>
                    <p className="mt-1 text-sm font-semibold text-brass">{r.km}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">{c.drop.note}</p>
        </div>
      </section>

      {/* MED instead */}
      <section aria-labelledby="md-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P[c.med.photo]} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" caption light />
          <div className="min-w-0">
            <Head id="md-h" kicker={u.k.med} title={c.med.heading} light />
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">{c.med.text}</p>
            <Link href={href(c.med.link.href)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.med.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="alula-airport-to-madinah" path={path} locale={locale} schema={ar} />

      {/* Checklist + related */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 space-y-3">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex cursor-pointer gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
            <ul className="mt-8 grid grid-cols-2 gap-6">
              {c.related.items.map((s) => {
                const p = P[s.photo];
                return (
                  <li key={s.href}>
                    <Link href={href(s.href)} className="group flex flex-col items-center text-center">
                      <span className="relative size-28 overflow-hidden rounded-full ring-4 ring-sand transition group-hover:ring-brass">
                        <Image src={p.src} alt={p.alt} fill sizes="112px" className="object-cover" />
                      </span>
                      <span className="mt-3 font-bold text-ink group-hover:text-brass">{s.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-3">
              {c.related.chips.map((ch) => (
                <li key={ch.href}>
                  <Link href={href(ch.href)} className={LINK}>
                    {ch.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <p className="text-3xl font-bold text-brass/70">{i + 1}</p>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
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
