import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Baby, CloudRain, Eye, Landmark, MessageCircle, Waves } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { TJD, TJD_AR, TJD_PHOTOS, TJD_PHOTOS_AR, TJD_UI, TJD_UI_AR } from "@/data/taif-to-jeddah-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/taif-to-jeddah and its Arabic page (rebuilt 13 Dec 2026). "The descent" layout: Taif-at-dusk hero with the
 * price and WhatsApp beside the form; a falling elevation staircase from the plateau to the sea; three road notes
 * (Makkah, Al Hada closures, bends); a last-look stop at Al Hada; Jeddah drop-off photo tiles with measured distances;
 * fares; checklist beside the night-sky photo of the three cities; round photo links; booking; FAQs; quote panel.
 * Jeddah to Taif (the ascent) has its own layout. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const NOTE_ICONS = [Landmark, CloudRain, Waves];

export function TaifJeddahRouteView({ faqs, crumbs, locale = "en", path = "/routes/taif-to-jeddah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? TJD_AR : TJD;
  const u = ar ? TJD_UI_AR : TJD_UI;
  const P = ar ? TJD_PHOTOS_AR : TJD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const maxM = Math.max(...c.descent.steps.map((s) => s.m));
  const fmt = (n: number) => n.toLocaleString("en-US");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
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
              <p className="mt-5 text-xs text-white/55">{P.hero.caption}</p>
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

      {/* Descent staircase */}
      <section aria-labelledby="ds-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ds-h" kicker={u.k.descent} title={c.descent.heading} intro={c.descent.intro} />
          <ol className="mt-10 grid gap-4 rounded-3xl bg-midnight p-5 text-white sm:p-8 lg:grid-cols-5 lg:gap-5">
            {c.descent.steps.map((s, i) => {
              const pct = `${Math.max(3, Math.round((s.m / maxM) * 100))}%`;
              const top = s.m === maxM;
              return (
                <li key={s.place} className="flex min-w-0 flex-col gap-3">
                  <div className="flex h-4 items-center lg:h-52 lg:items-end" aria-hidden="true">
                    <div
                      className={`h-full w-[var(--p)] rounded-full lg:h-[var(--p)] lg:w-full lg:rounded-b-md lg:rounded-t-2xl ${top ? "bg-brass" : i === c.descent.steps.length - 1 ? "bg-white/70" : "bg-brass/60"}`}
                      style={{ "--p": pct } as CSSProperties}
                    />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-brass">
                      {fmt(s.m)} <span className="text-sm font-semibold text-white/70">{c.descent.unit}</span>
                    </p>
                    <p className="mt-1 font-bold">{s.place}</p>
                    <p className="text-xs font-semibold text-white/60">{s.km}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Notes + Al Hada stop */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notesHeading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.notes.map((n, i) => {
              const Icon = NOTE_ICONS[i] ?? Landmark;
              return (
                <li key={n.title} className={`rounded-3xl p-6 ring-1 ${i === 0 ? "bg-midnight text-white ring-midnight" : "bg-offwhite text-ink ring-hairline"}`}>
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-bold">{n.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/85" : "text-ink-soft"}`}>{n.text}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 grid overflow-hidden rounded-3xl bg-sand ring-1 ring-hairline md:grid-cols-2">
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[18rem]">
              <Image src={P.haze.src} alt={P.haze.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <Eye className="size-4" aria-hidden="true" /> {u.k.stop}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">{c.stop.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.stop.text}</p>
              <p className="mt-4 text-xs text-ink-muted">{P.haze.caption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Jeddah drop-offs */}
      <section aria-labelledby="dr-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.dropoffs.items.map((d) => {
              const p = d.photo ? P[d.photo] : null;
              return (
                <li key={d.place} className="relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl bg-midnight">
                  {p ? (
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover" />
                  ) : (
                    <Waves className="absolute end-6 top-6 size-24 text-brass/25" aria-hidden="true" />
                  )}
                  <span className="absolute start-4 top-4 rounded-full bg-midnight px-3 py-1 text-sm font-bold text-brass">{d.km}</span>
                  <div className="bg-gradient-to-t from-midnight via-midnight/75 to-transparent p-5 pt-16 text-white">
                    <h3 className="text-lg font-bold">{d.place}</h3>
                    {"href" in d && d.href ? (
                      <Link href={href(d.href)} className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brass underline underline-offset-4">
                        {d.linkLabel} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="taif-to-jeddah" path={path} locale={locale} schema={ar} />

      {/* Checklist + three cities at night */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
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
          <figure className="m-0 min-w-0 lg:self-center">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
              <Image src={P.space.src} alt={P.space.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P.space.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} center />
          <ul className="mt-10 flex flex-wrap justify-center gap-8">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href}>
                  <Link href={href(s.href)} className="group flex w-36 flex-col items-center text-center">
                    <span className="relative size-32 overflow-hidden rounded-full ring-4 ring-white transition group-hover:ring-brass">
                      <Image src={p.src} alt={p.alt} fill sizes="128px" className="object-cover" />
                    </span>
                    <span className="mt-3 font-bold text-ink group-hover:text-brass">{s.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {c.related.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-offwhite">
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
                <p className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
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
