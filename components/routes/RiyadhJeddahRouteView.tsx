import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Baby, ExternalLink, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RJD, RJD_AR, RJD_PHOTOS, RJD_PHOTOS_AR, RJD_UI, RJD_UI_AR } from "@/data/riyadh-to-jeddah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/riyadh-to-jeddah and its Arabic page (rebuilt 11 Dec 2026). "Big number" layout: Riyadh skyline hero
 * with the ≈950 km figure and the form; four quick answers overlapping the hero; vehicle fares; a per-seat cost
 * table; Highway 40 as a to-scale strip on a dark band with three road photos; Umrah on the way (miqat photo,
 * Nusuk link, WhatsApp); Riyadh pickups; Jeddah drop-offs; planning notes; related trips in sentences; booking;
 * FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function RiyadhJeddahRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-jeddah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RJD_AR : RJD;
  const u = ar ? RJD_UI_AR : RJD_UI;
  const P = ar ? RJD_PHOTOS_AR : RJD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const total = c.road.stops[c.road.stops.length - 1].km;
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/30 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
                <span className="text-6xl font-bold leading-none text-brass sm:text-7xl">{c.big}</span>
                <span className="text-lg text-white/80">{c.bigUnit}</span>
              </p>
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
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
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

      {/* Quick answers */}
      <section aria-labelledby="qa-h" className="relative bg-offwhite pb-16">
        <div className="mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="qa-h" className="sr-only">{c.answers.heading}</h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.answers.items.map((x) => (
              <div key={x.q} className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-hairline">
                <dt className="text-sm font-bold text-brass">{x.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink">{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-jeddah" path={path} locale={locale} schema={ar} />

      {/* Per seat */}
      <section aria-labelledby="split-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="split-h" kicker={u.k.split} title={c.split.heading} intro={c.split.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[34rem] text-start text-[15px]">
              <thead className="text-white" style={{ background: MID }}>
                <tr>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.car}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.seats}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.fare}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold text-brass">{u.th.each}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {c.split.rows.map((r) => (
                  <tr key={r.car} className="odd:bg-offwhite">
                    <th scope="row" className="px-4 py-3 text-start font-semibold text-ink">{r.car}</th>
                    <td className="px-4 py-3 text-ink-soft">{r.seats}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.fare}</td>
                    <td className="px-4 py-3 font-bold text-ink">{r.each}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{c.split.note}</p>
        </div>
      </section>

      {/* Highway 40 strip */}
      <section aria-labelledby="road-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="road-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} light />
          {/* Desktop: to scale */}
          <div className="relative mt-14 hidden h-48 lg:block" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-brass/40 via-brass to-brass/40" />
            {c.road.stops.map((s, i) => {
              const pos = `${(s.km / total) * 100}%`;
              const up = i % 2 === 0;
              const edge = i === 0 ? "" : i === c.road.stops.length - 1 ? "-translate-x-full rtl:translate-x-full" : "-translate-x-1/2 rtl:translate-x-1/2";
              return (
                <div key={s.label} className="absolute top-0 h-full" style={{ insetInlineStart: pos }}>
                  <span className={`absolute top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-midnight ${s.km === 789 ? "bg-white" : "bg-brass"} -translate-x-1/2 rtl:translate-x-1/2`} />
                  <div className={`absolute w-28 ${edge} ${i === 0 ? "text-start" : i === c.road.stops.length - 1 ? "text-end" : "text-center"} ${up ? "bottom-[60%]" : "top-[60%]"}`}>
                    <p className="text-xs font-bold text-brass">{s.km} {u.km}</p>
                    <p className="font-bold leading-tight">{s.label}</p>
                    <p className="text-xs text-white/65">{s.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Every width: list (visible on mobile, screen-reader text on desktop) */}
          <ol className="mt-8 space-y-3 lg:sr-only">
            {c.road.stops.map((s) => (
              <li key={s.label} className="flex gap-4 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <span className="w-20 shrink-0 font-bold text-brass">{s.km} {u.km}</span>
                <span className="min-w-0">
                  <span className="block font-bold">{s.label}</span>
                  <span className="text-sm text-white/70">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {c.road.photos.map((k) => (
              <Pic key={k} p={P[k]} ratio="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" caption light />
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70">{c.road.tolls} {c.road.makkahNote}</p>
        </div>
      </section>

      {/* Umrah */}
      <section aria-labelledby="um-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P.miqat} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="um-h" kicker={u.k.umrah} title={c.umrah.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.umrah.text}</p>
            <p className="mt-4 text-sm text-ink-muted">
              {c.umrah.permit}{" "}
              <a href={c.umrah.source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.umrah.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </p>
            <a href={whatsappLink(u.waUmrah)} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {c.umrah.waLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.pickups.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[16/10]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-bold text-brass">{x.km}</p>
                    <h3 className="mt-1 font-bold text-ink">{x.name}</h3>
                    {"link" in x && x.link ? (
                      <Link href={href(x.link.href)} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {x.link.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.pickups.more}</p>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {c.drops.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent p-4 pt-16 text-white">
                    <h3 className="font-bold leading-tight">{x.name}</h3>
                    <p className="mt-1 text-sm font-bold text-brass">{x.km}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.drops.more}</p>
          <a href={wa} className={`mt-6 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Plan */}
      <section aria-labelledby="pl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.plan} title={c.plan.heading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.plan.items.map((x, i) => (
              <li key={x.title} className="flex gap-4">
                <span className="text-4xl font-bold leading-none text-brass/70">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0 border-s-2 border-hairline ps-4">
                  <h3 className="font-bold text-ink">{x.title}</h3>
                  <p className="mt-1 text-ink-soft">{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-offwhite py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={u.relatedTitle} />
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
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
