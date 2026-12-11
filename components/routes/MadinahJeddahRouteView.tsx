import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Baby, Car, Check, Clock, ExternalLink, Luggage, MapPin, MessageCircle, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MDJ, MDJ_AR, MDJ_PHOTOS, MDJ_PHOTOS_AR, MDJ_UI, MDJ_UI_AR } from "@/data/madinah-to-jeddah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/madinah-to-jeddah and its Arabic page (rebuilt 11 Dec 2026). "Two cities" layout: dark title band with
 * the form; a diptych of the Prophet's Mosque and the Jeddah waterfront joined by the distance; three possible
 * destinations (Jeddah, Jeddah Airport, Makkah) with links; vehicle fares; Madinah pickups with distances; the Dhul
 * Hulaifah miqat on a dark band; the road south as a vertical timeline; car vs Haramain train; Jeddah drop-offs
 * north to south; planning cards; related trips; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const PLAN_ICONS = [Luggage, Car, Clock, MapPin];

export function MadinahJeddahRouteView({ faqs, crumbs, locale = "en", path = "/routes/madinah-to-jeddah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MDJ_AR : MDJ;
  const u = ar ? MDJ_UI_AR : MDJ_UI;
  const P = ar ? MDJ_PHOTOS_AR : MDJ_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Title band + form */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0 lg:pt-6">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{c.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="rounded-2xl border border-brass/60 px-5 py-3">
                  <span className="text-sm text-white/80">{c.price.label} </span>
                  <span className="text-2xl font-bold text-brass">{c.price.value}</span>
                  <span className="block text-xs text-white/70">{c.price.note}</span>
                </p>
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
              </div>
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

      {/* Diptych: Madinah ↔ Jeddah */}
      <section aria-label={`${c.bridge.from} – ${c.bridge.to}`} className="relative" style={{ background: MID }}>
        <div className="grid grid-cols-2">
          {[P.hero, P.coast].map((p, i) => (
            <figure key={p.src} className="relative m-0 h-48 sm:h-72 lg:h-80">
              <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="50vw" className="object-cover" />
              <div className="absolute inset-0 bg-midnight/35" aria-hidden="true" />
              <figcaption className={`absolute bottom-3 ${i === 0 ? "start-3" : "end-3"} rounded-full bg-midnight/70 px-3 py-1 text-xs font-semibold text-white`}>
                {i === 0 ? c.bridge.from : c.bridge.to}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <p className="rounded-2xl bg-brass px-5 py-3 text-center text-midnight shadow-2xl sm:px-7 sm:py-4">
            <span className="flex items-center justify-center gap-2 text-2xl font-bold sm:text-4xl">
              {c.bridge.km} <ArrowRight className="size-6 rtl:-scale-x-100" aria-hidden="true" />
            </span>
            <span className="block text-xs font-semibold sm:text-sm">{c.bridge.time}</span>
          </p>
        </div>
      </section>

      {/* Where does your trip end? */}
      <section aria-labelledby="end-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="end-h" kicker={u.k.ends} title={c.ends.heading} intro={c.ends.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.ends.items.map((x, i) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ${i === 0 ? "ring-2 ring-brass" : "ring-hairline"}`}>
                  <div className="relative aspect-[16/10]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    <span className="absolute start-3 top-3 rounded-full bg-midnight/80 px-3 py-1 text-sm font-bold text-brass">{x.km}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold text-ink">{x.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{x.text}</p>
                    {x.link ? (
                      <Link href={href(x.link.href)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {x.link.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : (
                      <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass">
                        <Check className="size-4" aria-hidden="true" /> {u.thisPage}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="madinah-to-jeddah" path={path} locale={locale} schema={ar} />

      {/* Pickups in Madinah */}
      <section aria-labelledby="lv-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="min-w-0 max-w-4xl">
            <Head id="lv-h" kicker={u.k.leave} title={c.leave.heading} intro={c.leave.intro} />
            <dl className="mt-8 divide-y divide-hairline rounded-2xl ring-1 ring-hairline">
              {c.leave.rows.map((r) => (
                <div key={r.place} className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_8rem] sm:gap-4">
                  <dt className="min-w-0">
                    <span className="block font-bold text-ink">{r.place}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{r.note}</span>
                  </dt>
                  <dd className="text-lg font-bold text-brass sm:text-end">
                    <span className="sr-only">{u.th.km}: </span>
                    {r.km}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
            {c.leave.photos.map((k) => (
              <Pic key={k} p={P[k]} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 24rem, 33vw" rounded="rounded-2xl" caption />
            ))}
          </div>
        </div>
      </section>

      {/* Miqat */}
      <section aria-labelledby="mq-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="mq-h" kicker={u.k.miqat} title={c.miqat.heading} light />
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{c.miqat.text}</p>
            <p className="mt-4 text-sm text-white/65">
              {c.miqat.permit}{" "}
              <a href={c.miqat.source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brass underline decoration-brass/50 underline-offset-4">
                {c.miqat.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </p>
            <a href={whatsappLink(u.waMiqat)} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {c.miqat.waLabel}
            </a>
          </div>
          <Pic p={P.dhul} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption light />
        </div>
      </section>

      {/* Road south: vertical timeline */}
      <section aria-labelledby="rd-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[20rem_1fr] lg:px-8">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
            <p className="mt-5 text-sm text-ink-soft">{c.road.tolls}</p>
          </div>
          <ol className="relative min-w-0 border-s-2 border-brass/50 ps-8">
            {c.road.legs.map((x, i) => (
              <li key={x.title} className={i ? "mt-8" : ""}>
                <span className={`absolute -start-[9px] mt-1.5 size-4 rounded-full border-2 border-sand ${i === 1 ? "bg-midnight" : "bg-brass"}`} aria-hidden="true" />
                <p className="text-sm font-bold text-brass">{x.km} {ar ? "كم" : "km"}</p>
                <h3 className="text-lg font-bold text-ink">{x.title}</h3>
                <p className="mt-1 text-ink-soft">{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Car or train */}
      <section aria-labelledby="tr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker={u.k.train} title={c.train.heading} intro={c.train.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border-t-4 border-brass bg-offwhite p-6 ring-1 ring-hairline">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <Car className="size-5 text-brass" aria-hidden="true" /> {u.carTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.train.car.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
              <div className="relative aspect-[16/7]">
                <Image src={P.train.src} alt={P.train.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                  <TrainFront className="size-5 text-midnight" aria-hidden="true" /> {u.trainTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {c.train.train.map((t) => (
                    <li key={t} className="flex gap-3 text-ink-soft">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-midnight" aria-hidden="true" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-ink-muted">
            {c.train.note}{" "}
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      {/* Drop-offs in Jeddah, north to south */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
          <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.drops.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="min-w-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3 border-b-2 border-brass/40 pb-2">
                    <h3 className="font-bold text-ink">{x.name}</h3>
                    <span className="shrink-0 font-bold text-brass">{x.km}</span>
                  </div>
                </li>
              );
            })}
          </ol>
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
            {c.plan.items.map((x, i) => {
              const Icon = PLAN_ICONS[i % PLAN_ICONS.length];
              return (
                <li key={x.title} className="flex gap-4 rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl text-brass" style={{ background: MID }}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink">{x.title}</h3>
                    <p className="mt-1 text-ink-soft">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-sand py-14">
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
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative border-t-2 border-hairline pt-5">
                <span className="absolute -top-[13px] start-0 flex size-6 items-center justify-center rounded-full bg-midnight text-xs font-bold text-brass">{i + 1}</span>
                <h3 className="font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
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
