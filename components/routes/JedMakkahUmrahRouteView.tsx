import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, ExternalLink, MessageCircle, PlaneLanding } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JAU, JAU_AR, JAU_PHOTOS, JAU_PHOTOS_AR, JAU_UI, JAU_UI_AR } from "@/data/jeddah-airport-to-makkah-umrah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /makkah/jeddah-airport-to-makkah-umrah and its Arabic page (rebuilt 13 Dec 2026). "First hours of Umrah" layout: a
 * Hajj-terminal hero with a receipt-style fare card (fare + SAR 90 parking = total); summary beside the form; a path
 * from the seatbelt sign to the first Tawaf whose line fills and steps light up as you scroll; ihram before landing;
 * terminals; hotel areas with distances; a tick list of what to send; vehicle fares; the rest of the Umrah as a
 * day-by-day ribbon of photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const ZIGZAG = "h-3 w-full bg-[length:16px_12px] bg-repeat-x [background-image:linear-gradient(135deg,#fff_50%,transparent_50%),linear-gradient(-135deg,#fff_50%,transparent_50%)]";

export function JedMakkahUmrahRouteView({ faqs, crumbs, locale = "en", path = "/makkah/jeddah-airport-to-makkah-umrah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JAU_AR : JAU;
  const u = ar ? JAU_UI_AR : JAU_UI;
  const P = ar ? JAU_PHOTOS_AR : JAU_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const r = c.receipt;

  return (
    <>
      {/* Hero + receipt */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/50 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_26rem] lg:items-start">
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
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
            </div>
            <figure className="min-w-0 drop-shadow-2xl" aria-labelledby="rc-h">
              <div className="rounded-t-2xl bg-white p-6 text-ink">
                <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.receipt}</p>
                <h2 id="rc-h" className="mt-1 text-xl font-bold">{r.heading}</h2>
                <p className="mt-2 text-sm text-ink-soft">{r.intro}</p>
                <table className="mt-5 w-full text-sm">
                  <thead>
                    <tr className="border-b border-dashed border-hairline text-xs text-ink-soft">
                      <th scope="col" className="pb-2 text-start font-semibold">{r.cols.car}</th>
                      <th scope="col" className="pb-2 text-end font-semibold">{r.cols.fare}</th>
                      <th scope="col" className="pb-2 text-end font-semibold">{r.cols.total}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((row) => (
                      <tr key={row.car} className="border-b border-dashed border-hairline">
                        <th scope="row" className="py-2.5 text-start font-medium">
                          {row.car}
                          <span className="block text-xs font-normal text-ink-soft">{row.seats}</span>
                        </th>
                        <td className="py-2.5 text-end text-ink-soft">
                          {row.fare}
                          <span className="block text-xs">+ {r.parking}</span>
                        </td>
                        <td className="py-2.5 text-end text-lg font-bold text-midnight">
                          {row.total} <span className="text-xs font-semibold">{r.currency}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <figcaption className="mt-3 text-xs text-ink-soft">{r.foot}</figcaption>
              </div>
              <div className={ZIGZAG} aria-hidden="true" />
            </figure>
          </div>
        </div>
      </section>

      {/* Summary + form */}
      <section className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <p className="text-[17px] leading-relaxed text-ink">{c.summary}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <Pic p={P.aquarium} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" caption />
              <Pic p={P.gate} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" caption />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6 lg:self-start">
            <h2 className="text-lg font-bold tracking-tight text-ink">{c.formTitle}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-lit path */}
      <section aria-labelledby="pt-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Head id="pt-h" kicker={u.k.path} title={c.path.heading} intro={c.path.intro} />
            <div className="mt-8 hidden lg:block">
              <Pic p={P.courtyard} ratio="aspect-[4/3]" sizes="40vw" caption />
            </div>
          </div>
          <ol className="relative min-w-0 ps-12">
            <span className="absolute bottom-6 start-[1.15rem] top-6 w-1 rounded-full bg-sand" aria-hidden="true" />
            <span className="route-scrollfill absolute bottom-6 start-[1.15rem] top-6 w-1 rounded-full bg-brass" aria-hidden="true" />
            {c.path.steps.map((s, i) => (
              <li key={s.t} className="relative pb-8 last:pb-0">
                <span className={`route-light absolute -start-12 top-0 grid size-10 place-items-center rounded-full text-sm font-bold ring-4 ring-white ${i === c.path.steps.length - 1 ? "bg-brass text-midnight" : "bg-midnight text-brass"}`}>{i + 1}</span>
                <div className="route-light rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                  <h3 className="font-bold text-ink">{s.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ihram */}
      <section aria-labelledby="ih-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ih-h" kicker={u.k.ihram} title={c.ihram.heading} light />
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{c.ihram.text}</p>
            <a href={c.ihram.source.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.ihram.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <ul className="grid gap-3">
            {c.ihram.items.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="tm-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tm-h" kicker={u.k.terminals} title={c.terminals.heading} intro={c.terminals.text} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {c.terminals.items.map((t) => {
              const p = P[t.photo];
              return (
                <li key={t.name} className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight to-transparent p-5 pt-16 text-lg font-bold text-white">{t.name}</span>
                </li>
              );
            })}
          </ul>
          <a href={c.terminals.source.href} target="_blank" rel="noopener noreferrer" className={`mt-6 ${LINK}`}>
            {c.terminals.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Areas + send list */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ar-h" kicker={u.k.areas} title={c.areas.heading} intro={c.areas.intro} />
            <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[24rem] text-[15px]">
                <thead className="bg-sand text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.area}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.km}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.time}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {c.areas.rows.map((row) => (
                    <tr key={row.area}>
                      <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{row.area}</th>
                      <td className="px-4 py-3 font-bold text-midnight">{row.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-soft">{c.areas.note}</p>
          </div>
          <div className="min-w-0 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline lg:self-start">
            <h2 className="text-xl font-bold text-ink">{c.send.heading}</h2>
            <p className="mt-1 text-sm text-ink-soft">{c.send.intro}</p>
            <ul className="mt-5 space-y-3">
              {c.send.items.map((t) => (
                <li key={t}>
                  <label className="flex cursor-pointer gap-3">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-airport-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Rest of the Umrah: day ribbon */}
      <section aria-labelledby="st-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker={u.k.stay} title={c.stay.heading} intro={c.stay.intro} />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {c.stay.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="relative min-w-0">
                  <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${s.here ? "bg-brass text-midnight" : "bg-midnight text-brass"}`}>{s.here ? c.stay.here : s.day}</span>
                  <Link href={href(s.href)} aria-current={s.here ? "page" : undefined} className={`group block overflow-hidden rounded-2xl bg-white ring-1 transition hover:-translate-y-1 hover:shadow-lg ${s.here ? "ring-2 ring-brass" : "ring-hairline"}`}>
                    <span className="relative block aspect-[4/3]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="flex items-center gap-1 font-bold text-ink group-hover:text-brass">
                        {s.title} <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.stay.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                  {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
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
                <p className="grid size-9 place-items-center rounded-full bg-brass text-sm font-bold text-midnight">{i + 1}</p>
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
