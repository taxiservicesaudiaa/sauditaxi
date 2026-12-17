import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, Droplets, Map, MessageCircle, Moon, PlaneLanding, RotateCcw, Signpost } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { UTB, UTB_AR, UTB_PHOTOS, UTB_PHOTOS_AR, UTB_UI, UTB_UI_AR } from "@/data/alula-airport-to-tabuk-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/alula-airport-to-tabuk and its Arabic page (rebuilt 17 Dec 2026). "Two roads north" layout: a hero with a
 * two-track road diagram (western road vs via Tayma), price and WhatsApp beside the form; the two roads as photo
 * cards; a drop-off table with both distances; three Tabuk cards; fares; four long-drive notes; checklist with the
 * trip back; related; booking; FAQs; quote panel. Brand palette.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const NOTE_ICONS = [Signpost, Droplets, Moon, Clock];

export function UlhTabukRouteView({ faqs, crumbs, locale = "en", path = "/routes/alula-airport-to-tabuk" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? UTB_AR : UTB;
  const u = ar ? UTB_UI_AR : UTB_UI;
  const P = ar ? UTB_PHOTOS_AR : UTB_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const r = c.roads;

  return (
    <>
      {/* Hero with the two-road diagram */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

              <div className="mt-8 rounded-2xl bg-black/35 p-5 ring-1 ring-white/15 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="min-w-0">
                    <span className="block font-mono text-2xl font-black text-brass" dir="ltr">{r.from.code}</span>
                    <span className="block text-xs text-white/70">{r.from.name}</span>
                  </p>
                  <p className="min-w-0 text-end">
                    <span className="block font-mono text-2xl font-black text-brass" dir="ltr">{r.to.code}</span>
                    <span className="block text-xs text-white/70">{r.to.name}</span>
                  </p>
                </div>
                <div className="mt-5 space-y-5" role="list">
                  <div role="listitem">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-semibold">{r.west.label}</span>
                      <span className="shrink-0 font-bold text-brass">{r.west.km}</span>
                    </div>
                    <div className="relative mt-2 h-2.5" aria-hidden="true">
                      <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-brass" />
                      <span className="absolute start-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brass ring-4 ring-[#0b1726]" />
                      <span className="absolute end-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brass ring-4 ring-[#0b1726]" />
                    </div>
                  </div>
                  <div role="listitem">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-semibold">{r.east.label}</span>
                      <span className="shrink-0 font-bold text-brass">{r.east.km}</span>
                    </div>
                    <div className="relative mt-2 h-2.5" aria-hidden="true">
                      <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/50" />
                      <span className="absolute start-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-white/70 ring-4 ring-[#0b1726]" />
                      <span className="absolute start-[43%] top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-white bg-[#0b1726]" />
                      <span className="absolute end-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-white/70 ring-4 ring-[#0b1726]" />
                    </div>
                    <p className="mt-2 ps-[calc(43%-1rem)] text-xs text-white/70">
                      {r.east.stop} · {r.east.stopKm}
                    </p>
                  </div>
                </div>
                <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-white/80">
                  <Clock className="size-4 shrink-0 text-brass" aria-hidden="true" /> {r.time}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white/5 px-4 py-4">
                  <p>
                    <span className="text-sm text-white/70">{r.priceLabel} </span>
                    <span className="text-2xl font-black text-brass">{r.price}</span>
                    <span className="block text-xs text-white/60">{r.priceNote}</span>
                  </p>
                  <a href={wa} className={WA_BTN}>
                    <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                  </a>
                </div>
              </div>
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

      {/* Two roads */}
      <section aria-labelledby="two-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="two-h" kicker={u.k.two} title={c.two.heading} intro={c.two.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {c.two.items.map((it, i) => {
              const p = P[it.photo];
              return (
                <article key={it.title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white">
                  <figure className="m-0">
                    <div className="relative aspect-[16/9]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 36rem, 100vw" className="object-cover" />
                      <span className="absolute start-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: MID }}>
                        {ar ? (i === 0 ? "أ" : "ب") : i === 0 ? "A" : "B"}
                      </span>
                    </div>
                    <figcaption className="px-6 pt-2 text-xs text-ink-muted">{p.caption}</figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-ink">{it.title}</h3>
                      <p className="text-lg font-black text-brass">{it.km}</p>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {it.rows.map((t) => (
                        <li key={t} className="flex gap-3 text-ink-soft">
                          <Map className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Drop-off table */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drop} title={c.drop.heading} intro={c.drop.intro} light />
          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-white/15">
            <table className="w-full text-start text-sm sm:text-base">
              <caption className="sr-only">{c.drop.heading}</caption>
              <thead className="bg-white/5 text-xs uppercase text-white/60">
                <tr>
                  <th scope="col" className="px-4 py-3 text-start font-semibold sm:px-6">{c.drop.head.place}</th>
                  <th scope="col" className="px-3 py-3 text-end font-semibold text-brass">{c.drop.head.west}</th>
                  <th scope="col" className="px-4 py-3 text-end font-semibold sm:px-6">{c.drop.head.east}</th>
                </tr>
              </thead>
              <tbody>
                {c.drop.rows.map((d) => (
                  <tr key={d.place} className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3.5 text-start font-semibold sm:px-6">{d.place}</th>
                    <td className="whitespace-nowrap px-3 py-3.5 text-end font-bold tabular-nums text-brass">{d.west}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-end tabular-nums text-white/75 sm:px-6">{d.east}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">{c.drop.note}</p>
        </div>
      </section>

      {/* Tabuk end */}
      <section aria-labelledby="tb-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tb-h" kicker={u.k.tabuk} title={c.tabuk.heading} intro={c.tabuk.intro} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {c.tabuk.items.map((t) => {
              const p = P[t.photo];
              return (
                <li key={t.title} className="flex min-w-0 flex-col">
                  <figure className="m-0">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-[10rem] md:aspect-[4/5] md:rounded-t-full">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-xs text-ink-muted">{p.caption}</figcaption>
                  </figure>
                  <span className="mt-4 block text-lg font-bold text-ink">{t.title}</span>
                  <span className="mt-1 block leading-relaxed text-ink-soft">{t.text}</span>
                  {"link" in t && t.link ? (
                    <Link href={href(t.link.href)} className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                      {t.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <RouteVehicleFares slug="alula-airport-to-tabuk" path={path} locale={locale} schema={ar} />

      {/* Notes */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notesHeading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.notes.map((n, i) => {
              const Icon = NOTE_ICONS[i] ?? Signpost;
              return (
                <li key={n.title} className="flex min-w-0 gap-4 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-brass" style={{ background: MID }}>
                    <Icon className="size-5" aria-hidden="true" />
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

      {/* Checklist + return */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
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
          <div className="min-w-0 self-start overflow-hidden rounded-3xl text-white" style={{ background: MID }}>
            <div className="relative aspect-[16/10]">
              <Image src={P.hegra.src} alt={P.hegra.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
              <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
                {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group block h-full overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-5">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {s.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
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
                <span className="font-mono text-sm font-bold text-brass" aria-hidden="true">0{i + 1}</span>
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

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
