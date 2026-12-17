import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, CloudSun, MessageCircle, RotateCcw, Shirt, TriangleAlert, Waypoints } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MKT, MKT_AR, MKT_PHOTOS, MKT_PHOTOS_AR, MKT_UI, MKT_UI_AR } from "@/data/makkah-to-taif-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/makkah-to-taif and its Arabic page (rebuilt 17 Dec 2026). "Up to the cool air" layout: a hero with a
 * Makkah → Taif photo diptych, figures, WhatsApp and the form; a height chart of the climb with two road photos;
 * Taif destinations as tall photo cards; one way vs a day out; fares; four notes; checklist with the ride back down;
 * related; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const NOTE_ICONS = [Shirt, CloudSun, Waypoints, TriangleAlert];

export function MakkahTaifRouteView({ faqs, crumbs, locale = "en", path = "/routes/makkah-to-taif" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MKT_AR : MKT;
  const u = ar ? MKT_UI_AR : MKT_UI;
  const P = ar ? MKT_PHOTOS_AR : MKT_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const ends = [c.diptych.from, c.diptych.to];

  return (
    <>
      {/* Hero with diptych */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                {ends.map((e, i) => (
                  <figure key={e.place} className="relative m-0 aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3]">
                    <Image src={P[e.photo].src} alt={P[e.photo].alt} fill priority={i === 0} sizes="(min-width: 1024px) 18rem, 50vw" className="object-cover" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12">
                      <span className={`block text-[11px] font-bold uppercase ${i === 1 ? "text-brass" : "text-white/70"}`}>{e.label}</span>
                      <span className="block text-xl font-bold">{e.place}</span>
                      <span className="block text-xs text-white/75">{e.note}</span>
                    </figcaption>
                  </figure>
                ))}
                <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brass text-midnight shadow-lg ring-4" style={{ ["--tw-ring-color" as string]: MID }} aria-hidden="true">
                  <ArrowRight className="size-5 rtl:-scale-x-100" />
                </span>
              </div>

              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {c.diptych.stats.map((s, i) => (
                  <div key={s.k} className="min-w-0">
                    <dt className="text-[11px] font-bold uppercase text-white/60">{s.k}</dt>
                    <dd className={`text-xl font-bold ${i === 2 ? "text-brass" : ""}`}>{s.v}</dd>
                  </div>
                ))}
              </dl>
              <a href={wa} className={`mt-7 ${WA_BTN}`}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
              <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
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

      {/* Height chart */}
      <section aria-labelledby="cl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cl-h" kicker={u.k.climb} title={c.climb.heading} intro={c.climb.intro} />
          <ol className="mt-10 grid grid-cols-5 items-end gap-2 sm:gap-4">
            {c.climb.points.map((p) => {
              const top = p.m === Math.max(...c.climb.points.map((x) => x.m));
              return (
                <li key={p.place} className="flex min-w-0 flex-col items-center text-center">
                  <span className="text-xs font-bold tabular-nums text-midnight sm:text-lg">
                    <bdi>{p.m.toLocaleString("en-US")}</bdi> <span className="text-[10px] font-semibold text-ink-muted sm:text-xs">{c.climb.unit}</span>
                  </span>
                  <span className="mt-2 flex h-48 w-full items-end sm:h-64" aria-hidden="true">
                    <span className={`block w-full rounded-t-2xl ${top ? "bg-brass" : p.m >= 1600 ? "bg-midnight" : "bg-midnight/35"}`} style={{ height: `${Math.max(8, (p.m / c.climb.max) * 100)}%` }} />
                  </span>
                  <span className="mt-3 block w-full border-t-2 border-midnight pt-2 text-[11px] font-bold leading-tight text-ink sm:text-sm">{p.place}</span>
                  <span className="block text-[10px] text-ink-muted sm:text-xs">{p.km}</span>
                </li>
              );
            })}
          </ol>
          <div className="mt-10 grid gap-5 md:grid-cols-[1fr_1fr_1.1fr] md:items-center">
            {c.climb.photos.map((k) => (
              <figure key={k} className="m-0 min-w-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image src={P[k].src} alt={P[k].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-ink-muted">{P[k].caption}</figcaption>
              </figure>
            ))}
            <p className="rounded-2xl bg-sand p-5 leading-relaxed text-ink">{c.climb.note}</p>
          </div>
        </div>
      </section>

      {/* Taif destinations */}
      <section aria-labelledby="pl-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.places} title={c.places.heading} intro={c.places.intro} light />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.places.items.map((p) => (
              <li key={p.place} className="relative min-w-0 overflow-hidden rounded-3xl">
                <span className="relative block aspect-[4/3] sm:aspect-[3/4]">
                  <Image src={P[p.photo].src} alt={P[p.photo].alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </span>
                <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                  <span className="block text-2xl font-bold tabular-nums text-brass">{p.km}</span>
                  <span className="block text-xs font-semibold text-white/75">{p.time}</span>
                  <span className="mt-2 block font-bold leading-snug">{p.place}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-white/75">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">{c.places.hotels}</p>
        </div>
      </section>

      {/* One way or a day out */}
      <section aria-labelledby="pn-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pn-h" kicker={u.k.plans} title={c.plans.heading} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {c.plans.items.map((pl, i) => {
              const photo = "photo" in pl && pl.photo ? P[pl.photo] : null;
              return (
                <article key={pl.title} className={`flex min-w-0 flex-col overflow-hidden rounded-3xl ${i === 0 ? "bg-white ring-1 ring-hairline" : "text-white"}`} style={i === 1 ? { background: MID } : undefined}>
                  {photo ? (
                    <span className="relative block aspect-[16/7]">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </span>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-2xl font-bold">{pl.title}</h3>
                      <span className={`rounded-full px-3 py-1 text-sm font-bold ${i === 0 ? "bg-midnight text-brass" : "bg-brass text-midnight"}`}>{pl.price}</span>
                    </div>
                    <p className={`mt-4 leading-relaxed ${i === 0 ? "text-ink-soft" : "text-white/85"}`}>{pl.text}</p>
                    <ul className="mt-5 space-y-2">
                      {pl.points.map((pt) => (
                        <li key={pt} className="flex gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {pt}
                        </li>
                      ))}
                    </ul>
                    {"season" in pl && pl.season ? <p className="mt-6 border-t border-white/15 pt-4 text-sm text-white/70">{pl.season}</p> : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-taif" path={path} locale={locale} schema={ar} />

      {/* Notes */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notesHeading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {c.notes.map((n, i) => {
              const Icon = NOTE_ICONS[i] ?? Check;
              return (
                <li key={n.title} className="flex min-w-0 gap-4 rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-midnight text-brass" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold text-ink">{n.title}</span>
                    <span className="mt-1 block leading-relaxed text-ink-soft">{n.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Checklist + ride back */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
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
          <div className="min-w-0 overflow-hidden rounded-3xl bg-sand">
            <div className="relative aspect-[16/9]">
              <Image src={P.makkahNight.src} alt={P.makkahNight.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">{c.back.heading}</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-midnight/90">
                {c.back.link.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group flex items-stretch overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block w-28 shrink-0 sm:w-36">
                      <Image src={p.src} alt={p.alt} fill sizes="9rem" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col justify-center p-4">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{s.text}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.related.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                  {ch.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5">
                <span className="text-4xl font-black tabular-nums text-brass/70" aria-hidden="true">{i + 1}</span>
                <span className="mt-2 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-offwhite" />

      <section className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
