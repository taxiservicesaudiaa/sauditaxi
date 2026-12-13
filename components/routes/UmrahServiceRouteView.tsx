import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { UTS, UTS_AR, UTS_PHOTOS, UTS_PHOTOS_AR, UTS_UI, UTS_UI_AR } from "@/data/umrah-taxi-service-page";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { UmrahTripBuilder } from "@/components/routes/UmrahTripBuilder";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /umrah-taxi-service and its Arabic page (rebuilt 13 Dec 2026). "Plan your Umrah" layout: a Kaaba-courtyard hero with
 * four price stats; the interactive trip builder (rides, car size, running total, WhatsApp send); summary beside the
 * form; the two usual orders side by side; every ride as a priced photo card linking to its page; a miqat-by-road
 * table; the Haram and families; Jeddah Airport fares; busy seasons and a checklist; more links; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function UmrahServiceRouteView({ faqs, crumbs, locale = "en", path = "/umrah-taxi-service" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? UTS_AR : UTS;
  const u = ar ? UTS_UI_AR : UTS_UI;
  const P = ar ? UTS_PHOTOS_AR : UTS_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const num = (n: number) => n.toLocaleString("en-US");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/80 via-midnight/70 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-8 max-w-3xl">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
            <p className="mt-6 text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <p className="rounded-2xl bg-brass px-5 py-3 text-midnight">
                <span className="text-sm">{c.price.label} </span>
                <span className="text-2xl font-bold">{c.price.value}</span>
                <span className="block text-xs font-semibold">{c.price.note}</span>
              </p>
              <a href={wa} className={WA_BTN}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 lg:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.s} className="bg-midnight/75 p-5">
                <dt className="sr-only">{s.s}</dt>
                <dd className="text-2xl font-bold text-brass">{s.v}</dd>
                <dd className="mt-1 text-xs text-white/75">{s.s}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      {/* Trip builder */}
      <section aria-labelledby="tb-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tb-h" kicker={u.k.builder} title={c.builder.heading} intro={c.builder.intro} />
          <div className="mt-8">
            <UmrahTripBuilder legs={c.builder.legs} labels={c.builder} />
          </div>
        </div>
      </section>

      {/* Summary + form */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <p className="text-[17px] leading-relaxed text-ink">{c.summary}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <Pic p={P.marwa} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" caption />
              <Pic p={P.nabawi} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" caption />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6 lg:self-start">
            <h2 className="text-lg font-bold tracking-tight text-ink">{c.cta.heading}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      {/* Two ways round */}
      <section aria-labelledby="or-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="or-h" kicker={u.k.orders} title={c.orders.heading} intro={c.orders.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[c.orders.a, c.orders.b].map((o, idx) => {
              const p = P[o.photo];
              const dark = idx === 0;
              return (
                <div key={o.name} className={`min-w-0 overflow-hidden rounded-3xl ${dark ? "bg-midnight text-white" : "bg-white text-ink ring-1 ring-hairline"}`}>
                  <div className="relative aspect-[16/7]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute start-4 top-4 rounded-full bg-brass px-3 py-1 text-sm font-bold text-midnight">{o.name}</span>
                  </div>
                  <ol className="relative space-y-3 p-6">
                    {o.steps.map((s, i) => (
                      <li key={s} className="flex items-start gap-3">
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${dark ? "bg-white/10 text-brass" : "bg-sand text-midnight"}`}>{i + 1}</span>
                        <span className={`pt-0.5 ${dark ? "text-white/90" : "text-ink"}`}>{s}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="px-6 pb-6">
                    <Link href={href(o.link.href)} className={`inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4 ${dark ? "text-brass decoration-brass/60" : "text-midnight decoration-brass/60 hover:text-brass"}`}>
                      {o.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Every ride */}
      <section aria-labelledby="lg-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lg-h" kicker={u.k.legs} title={c.legsSection.heading} intro={c.legsSection.intro} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.builder.legs.map((l) => {
              const p = P[l.photo];
              return (
                <li key={l.id}>
                  <Link href={href(l.href)} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="relative block aspect-[16/9]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="flex flex-1 flex-col p-5">
                      <span className="flex items-center gap-1 font-bold text-ink group-hover:text-brass">
                        {l.title} <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 text-xs text-ink-soft">{l.km} · {l.time}</span>
                      <span className="mt-3 flex-1 text-sm text-ink-soft">{l.note}</span>
                      <span className="mt-4 grid grid-cols-2 gap-2 text-center">
                        <span className="rounded-xl bg-white px-2 py-2 ring-1 ring-hairline">
                          <span className="block text-[11px] text-ink-soft">{c.legsSection.sedanLabel}</span>
                          <span className="font-bold text-midnight">{l.sedan !== null ? `${num(l.sedan)} ${c.builder.currency}` : c.legsSection.ask}</span>
                        </span>
                        <span className="rounded-xl bg-midnight px-2 py-2">
                          <span className="block text-[11px] text-white/70">{c.legsSection.familyLabel}</span>
                          <span className="font-bold text-brass">{l.family !== null ? `${num(l.family)} ${c.builder.currency}` : c.legsSection.ask}</span>
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Miqat */}
      <section aria-labelledby="mq-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="mq-h" kicker={u.k.miqat} title={c.miqat.heading} intro={c.miqat.intro} light />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {c.miqat.rows.map((m) => (
              <li key={m.from} className="flex min-w-0 flex-col rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <p className="text-xs font-bold text-brass">{m.from}</p>
                <p className="mt-2 text-lg font-bold">{m.miqat}</p>
                <p className="mt-2 flex-1 text-sm text-white/80">{m.text}</p>
                <Link href={href(m.href)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
                  {c.miqat.linkLabel} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <a href="https://www.nusuk.sa" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white/80 underline decoration-brass/50 underline-offset-4">
            Nusuk <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Haram + families */}
      <section aria-labelledby="hr-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="hr-h" kicker={u.k.haram} title={c.haram.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.haram.text}</p>
            <Link href={href(c.haram.link.href)} className={`mt-4 ${LINK}`}>
              {c.haram.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <div className="mt-8">
              <Pic p={P[c.haram.photo]} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
            </div>
          </div>
          <div className="min-w-0">
            <Head id="fm-h" kicker={u.k.families} title={c.families.heading} />
            <ul className="mt-6 grid gap-4">
              {c.families.items.map((f) => (
                <li key={f.t} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                  <p className="flex items-center gap-2 font-bold text-ink">
                    <Check className="size-5 text-brass" aria-hidden="true" /> {f.t}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-airport-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Seasons + checklist */}
      <section aria-labelledby="ss-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ss-h" kicker={u.k.seasons} title={c.seasons.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.seasons.text}</p>
            <p className={`mt-10 text-xs font-bold uppercase text-brass ${track}`}>{u.k.more}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {c.chips.map((ch) => (
                <li key={ch.href}>
                  <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass">
                    {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline">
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

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
