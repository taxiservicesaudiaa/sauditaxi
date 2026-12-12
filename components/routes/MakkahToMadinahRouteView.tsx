import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, Check, ExternalLink, MessageCircle, Quote, RefreshCw, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MKM, MKM_AR, MKM_PHOTOS, MKM_PHOTOS_AR, MKM_UI, MKM_UI_AR } from "@/data/makkah-to-madinah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/makkah-to-madinah and its Arabic page (rebuilt 12 Dec 2026). "Haram to Haram" layout: a boarding-pass hero
 * over the Grand Mosque courtyard; checkout day as a story beside the form; the road north as a film strip you scroll
 * sideways; Makkah pickups with distances; Madinah drop-off cards; car vs train side by side; fares; a tick-box
 * checklist; the Umrah circuit drawn as a loop of photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const SPROCKETS = "h-3 bg-[length:22px_12px] bg-repeat-x [background-image:radial-gradient(circle_at_center,#f3ede3_0_3.5px,transparent_4px)]";

export function MakkahToMadinahRouteView({ faqs, crumbs, locale = "en", path = "/routes/makkah-to-madinah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MKM_AR : MKM;
  const u = ar ? MKM_UI_AR : MKM_UI;
  const P = ar ? MKM_PHOTOS_AR : MKM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const n = c.loop.nodes.length;

  return (
    <>
      {/* Hero: boarding pass */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/80 via-midnight/60 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/90">{c.intro}</p>
          </div>
          <div className="mx-auto mt-10 flex max-w-4xl flex-col overflow-hidden rounded-3xl bg-offwhite text-ink shadow-2xl md:flex-row">
            <div className="min-w-0 flex-1 p-6 sm:p-8">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.pass.label}</p>
              <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="min-w-0">
                  <p className="text-2xl font-bold sm:text-3xl">{c.pass.from.city}</p>
                  <p className="text-sm text-ink-soft">{c.pass.from.place}</p>
                </div>
                <Car className="size-7 text-brass rtl:-scale-x-100" aria-hidden="true" />
                <div className="min-w-0 text-end">
                  <p className="text-2xl font-bold sm:text-3xl">{c.pass.to.city}</p>
                  <p className="text-sm text-ink-soft">{c.pass.to.place}</p>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-dashed border-hairline pt-5 sm:grid-cols-4">
                {c.pass.rows.map((r) => (
                  <div key={r.k} className="min-w-0">
                    <dt className="text-xs text-ink-soft">{r.k}</dt>
                    <dd className="mt-0.5 font-bold text-midnight">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative flex flex-col items-center justify-center gap-4 border-t-2 border-dashed border-hairline bg-sand p-6 md:w-64 md:border-s-2 md:border-t-0">
              <span className="absolute -start-3 top-1/2 hidden size-6 -translate-y-1/2 rounded-full md:block" style={{ background: MID }} aria-hidden="true" />
              <p className="text-center text-sm font-semibold text-ink">{c.pass.stub}</p>
              <a href={wa} className={WA_BTN}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      {/* Story + form */}
      <section aria-labelledby="st-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <Head id="st-h" kicker={u.k.story} title={c.story.heading} />
            <p className="mt-6 rounded-2xl bg-offwhite p-5 text-[17px] leading-relaxed text-ink ring-1 ring-hairline">{c.summary}</p>
            {c.story.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 text-[17px] leading-relaxed text-ink-soft">{t}</p>
            ))}
            <blockquote className="mt-8 flex gap-4 border-s-4 border-brass ps-5">
              <Quote className="size-7 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
              <p className="text-xl font-semibold leading-snug text-ink">{c.story.quote}</p>
            </blockquote>
          </div>
          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6">
              <h2 className="text-lg font-bold tracking-tight text-ink">{c.formTitle}</h2>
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

      {/* Film strip */}
      <section aria-labelledby="fs-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Head id="fs-h" kicker={u.k.strip} title={c.strip.heading} intro={c.strip.intro} light />
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-brass">
              {u.scroll} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </p>
          </div>
        </div>
        <div className="mt-10 bg-midnight-soft py-2">
          <div className={SPROCKETS} aria-hidden="true" />
          <ol className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-3 sm:px-6 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]" tabIndex={0} aria-label={c.strip.heading}>
            {c.strip.frames.map((f, i) => {
              const p = f.photo ? P[f.photo] : null;
              return (
                <li key={f.title} className="relative w-64 shrink-0 snap-start overflow-hidden rounded-md bg-midnight-soft sm:w-72">
                  <div className="relative aspect-[4/3]">
                    {p ? (
                      <Image src={p.src} alt={p.alt} fill sizes="288px" className="object-cover" />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-midnight-soft to-midnight">
                        <span className="text-5xl font-bold text-brass/80">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                    )}
                    <span className="absolute start-2 top-2 rounded bg-brass px-2 py-0.5 text-xs font-bold text-midnight">{f.km}</span>
                  </div>
                  <div className="p-4">
                    <p className="font-bold">{f.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{f.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className={SPROCKETS} aria-hidden="true" />
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
              <table className="w-full min-w-[26rem] text-[15px]">
                <thead className="bg-sand text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.area}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.km}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.time}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {c.pickups.rows.map((r) => (
                    <tr key={r.area}>
                      <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{r.area}</th>
                      <td className="px-4 py-3 font-bold text-midnight">{r.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-soft">{c.pickups.note}</p>
          </div>
          <div className="grid min-w-0 gap-4">
            <Pic p={P.night} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <Pic p={P.abraj} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.dropoffs.cards.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.name} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-3 start-3 rounded-full bg-midnight px-3 py-1 text-sm font-bold text-brass">{d.km}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-lg font-bold text-ink">{d.name}</p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                    {d.link ? (
                      <Link href={href(d.link.href)} className={`mt-4 ${LINK}`}>
                        {d.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Car vs train */}
      <section aria-labelledby="cm-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cm-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-midnight p-6 text-white">
              <p className="flex items-center gap-2 text-lg font-bold text-brass">
                <Car className="size-5 rtl:-scale-x-100" aria-hidden="true" /> {c.compare.carLabel}
              </p>
              <dl className="mt-5 space-y-4">
                {c.compare.rows.map((r) => (
                  <div key={r.item}>
                    <dt className="text-xs font-semibold text-white/60">{r.item}</dt>
                    <dd className="mt-0.5 flex gap-2 font-semibold">
                      <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {r.car}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-hairline">
              <p className="flex items-center gap-2 text-lg font-bold text-ink">
                <TrainFront className="size-5 text-brass" aria-hidden="true" /> {c.compare.trainLabel}
              </p>
              <dl className="mt-5 space-y-4">
                {c.compare.rows.map((r) => (
                  <div key={r.item}>
                    <dt className="text-xs font-semibold text-ink-soft">{r.item}</dt>
                    <dd className="mt-0.5 text-ink">{r.train}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <a href={c.compare.source.href} target="_blank" rel="noopener noreferrer" className={`mt-6 ${LINK}`}>
            {c.compare.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <RouteVehicleFares slug="makkah-to-madinah" path={path} locale={locale} schema={ar} />

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <Pic p={P.gate} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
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
        </div>
      </section>

      {/* Umrah loop */}
      <section aria-labelledby="lp-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="lp-h" kicker={u.k.loop} title={c.loop.heading} intro={c.loop.intro} center />
          <div className="relative mx-auto mt-12 hidden aspect-square max-w-xl lg:block" dir="ltr">
            <svg viewBox="0 0 100 100" className="absolute inset-[12%] size-[76%]" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#c8a96b" strokeWidth="0.6" strokeDasharray="2 2" />
            </svg>
            <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
              <span className="grid size-20 place-items-center rounded-full bg-sand">
                <RefreshCw className="size-8 text-brass" />
              </span>
            </div>
            {c.loop.nodes.map((nd, i) => {
              const a = (-90 + (360 / n) * i) * (Math.PI / 180);
              const here = i === 1;
              const p = P[nd.photo];
              return (
                <Link
                  key={nd.href}
                  href={href(nd.href)}
                  aria-current={here ? "page" : undefined}
                  dir={ar ? "rtl" : "ltr"}
                  className="group absolute flex w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
                  style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }}
                >
                  <span className={`relative size-24 overflow-hidden rounded-full ring-4 transition group-hover:scale-105 ${here ? "ring-brass" : "ring-white shadow-lg"}`}>
                    <Image src={p.src} alt={p.alt} fill sizes="96px" className="object-cover" />
                  </span>
                  <span className="mt-2 rounded-lg bg-white px-2 py-1 shadow-sm ring-1 ring-hairline">
                    <span className="block text-xs font-bold text-brass">{here ? c.loop.here : nd.step}</span>
                    <span className="block text-sm font-bold leading-snug text-ink group-hover:text-brass">{nd.title}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <ol className="relative mx-auto mt-10 max-w-md space-y-4 border-s-2 border-dashed border-brass ps-6 lg:hidden">
            {c.loop.nodes.map((nd, i) => {
              const p = P[nd.photo];
              const here = i === 1;
              return (
                <li key={nd.href}>
                  <Link href={href(nd.href)} aria-current={here ? "page" : undefined} className={`flex items-center gap-4 rounded-2xl p-3 ${here ? "bg-sand" : "bg-offwhite ring-1 ring-hairline"}`}>
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-full">
                      <Image src={p.src} alt={p.alt} fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-brass">{here ? c.loop.here : nd.step}</span>
                      <span className="block font-bold text-ink">{nd.title}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {c.loop.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white transition hover:bg-midnight-soft">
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
                <p className="text-3xl font-bold text-brass/70">{i + 1}</p>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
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
