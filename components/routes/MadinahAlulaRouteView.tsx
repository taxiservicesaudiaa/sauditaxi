import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MapPin, MessageCircle, Plane, Landmark } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MAL, MAL_AR, MAL_PHOTOS, MAL_PHOTOS_AR, MAL_UI, MAL_UI_AR } from "@/data/madinah-to-alula-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/madinah-to-alula and its Arabic page (rebuilt 13 Dec 2026). "Rock city" layout: an AlUla-valley hero with
 * price, WhatsApp and the form; "AlUla at a glance" as a north-south strip (Hegra, town, airport) with Madinah off the
 * corner; drop-off photo cards; four planning cards with the Experience AlUla link; the road; fares; a checklist; round
 * photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function MadinahAlulaRouteView({ faqs, crumbs, locale = "en", path = "/routes/madinah-to-alula" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MAL_AR : MAL;
  const u = ar ? MAL_UI_AR : MAL_UI;
  const P = ar ? MAL_PHOTOS_AR : MAL_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const top = c.glance.points.find((p) => p.pos === "top")!;
  const bottom = c.glance.points.find((p) => p.pos === "bottom")!;
  const corner = c.glance.points.find((p) => p.pos === "corner")!;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.valley.src} alt={P.valley.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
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
              <p className="mt-5 text-xs text-white/55">{P.valley.caption}</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AlUla at a glance */}
      <section aria-labelledby="gl-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="gl-h" kicker={u.k.glance} title={c.glance.heading} intro={c.glance.intro} />
            <p className="mt-5 text-sm text-ink-soft">{c.glance.note}</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Pic p={P.hegra} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 22vw, 50vw" caption />
              <Pic p={P.oldTown} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 22vw, 50vw" caption />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <ol className="relative space-y-6 border-s-4 border-dashed border-brass ps-8">
              <li className="relative rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="absolute -start-[2.85rem] top-5 grid size-9 place-items-center rounded-full bg-midnight text-brass"><Landmark className="size-4" aria-hidden="true" /></span>
                <p className="font-bold text-ink">{top.name}</p>
                <p className="text-sm font-semibold text-brass">{top.km}</p>
              </li>
              <li className="relative rounded-2xl bg-midnight p-6 text-white shadow-xl">
                <span className="absolute -start-[3.1rem] top-6 grid size-11 place-items-center rounded-full bg-brass text-midnight"><MapPin className="size-5" aria-hidden="true" /></span>
                <p className="text-xl font-bold">{c.glance.center}</p>
              </li>
              <li className="relative rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="absolute -start-[2.85rem] top-5 grid size-9 place-items-center rounded-full bg-midnight text-brass"><Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /></span>
                <p className="font-bold text-ink">{bottom.name}</p>
                <p className="text-sm font-semibold text-brass">{bottom.km}</p>
              </li>
            </ol>
            <p className="mt-6 flex items-center justify-end gap-2 text-sm font-bold text-midnight">
              {corner.name} <span className="text-brass">{corner.km}</span> <ArrowRight className="size-4 rotate-45 text-brass rtl:-rotate-45 rtl:-scale-x-100" aria-hidden="true" />
            </p>
          </div>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drop} title={c.drop.heading} intro={c.drop.intro} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.drop.cards.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.name} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-3 start-3 rounded-full bg-midnight px-3 py-1 text-xs font-bold text-brass">{d.km}</span>
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-ink">{d.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Planning */}
      <section aria-labelledby="pl-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.plan} title={c.plan.heading} light />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.plan.items.map((it) => (
              <li key={it.t} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <p className="font-bold text-brass">{it.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{it.text}</p>
              </li>
            ))}
          </ul>
          <a href={c.plan.source.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
            {ar ? c.plan.source.ar : c.plan.source.en} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Road */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="rd-h" kicker={u.k.road} title={c.road.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.road.text}</p>
          </div>
          <Pic p={P.wadi} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
        </div>
      </section>

      <RouteVehicleFares slug="madinah-to-alula" path={path} locale={locale} schema={ar} />

      {/* Checklist + related */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 space-y-3">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex cursor-pointer gap-3 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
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
                  <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand">
                    {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <p className="grid size-9 place-items-center rounded-full bg-sand text-sm font-bold text-midnight">{i + 1}</p>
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

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
