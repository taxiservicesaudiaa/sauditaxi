import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, CalendarClock, MessageCircle, PlaneLanding, RotateCcw, ShieldCheck, Signpost } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { TAM, TAM_AR, TAM_PHOTOS, TAM_PHOTOS_AR, TAM_UI, TAM_UI_AR } from "@/data/taif-airport-to-makkah-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/taif-airport-to-makkah and its Arabic page (rebuilt 17 Dec 2026). "Arrivals board" layout: a hero with a
 * departures-style board (miqat, Aziziyah, Haram, station), price and WhatsApp beside the form; TIF vs JED cards with
 * the night-from-space photo; gate-to-Haram steps beside the Qarn al-Manazil photo; Makkah drop-offs as scaled bars;
 * fares; three notes; carry-on checklist with the trip back up; related; booking; FAQs; quote panel. Brand palette.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const NOTE_ICONS = [ShieldCheck, Signpost, CalendarClock];

export function TifMakkahRouteView({ faqs, crumbs, locale = "en", path = "/routes/taif-airport-to-makkah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? TAM_AR : TAM;
  const u = ar ? TAM_UI_AR : TAM_UI;
  const P = ar ? TAM_PHOTOS_AR : TAM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const kms = c.dropoffs.items.map((d) => d.km);
  const lo = Math.min(...kms) - 4;
  const hi = Math.max(...kms);

  return (
    <>
      {/* Hero with arrivals board */}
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

              <div className="mt-8 overflow-hidden rounded-2xl bg-black/35 ring-1 ring-white/15">
                <p className={`border-b border-white/10 px-5 py-3 text-xs font-bold uppercase text-brass ${track}`}>{c.board.title}</p>
                <table className="w-full table-fixed text-start">
                  <caption className="sr-only">{c.board.title}</caption>
                  <colgroup>
                    <col />
                    <col className="w-16 sm:w-20" />
                    <col className={ar ? "w-28 sm:w-32" : "w-24 sm:w-28"} />
                  </colgroup>
                  <thead>
                    <tr className="text-[11px] uppercase text-white/50">
                      <th scope="col" className="px-5 pb-1 pt-3 text-start font-semibold">{c.board.head.to}</th>
                      <th scope="col" className="px-2 pb-1 pt-3 text-end font-semibold">{c.board.head.km}</th>
                      <th scope="col" className="px-5 pb-1 pt-3 text-end font-semibold">{c.board.head.time}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.board.rows.map((r) => (
                      <tr key={r.to} className="border-t border-white/10">
                        <td className="px-5 py-3 align-middle">
                          <span className="font-semibold">{r.to}</span>
                          {"tag" in r && r.tag ? <span className="ms-2 inline-block rounded bg-brass px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase text-midnight">{r.tag}</span> : null}
                        </td>
                        <td className="px-2 py-3 text-end align-middle font-mono text-lg font-bold tabular-nums text-brass">{r.km}</td>
                        <td className="px-5 py-3 text-end align-middle text-sm leading-snug tabular-nums text-white/80">{r.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-white/5 px-5 py-4">
                  <p>
                    <span className="text-sm text-white/70">{c.board.priceLabel} </span>
                    <span className="text-2xl font-black text-brass">{c.board.price}</span>
                    <span className="block text-xs text-white/60">{c.board.priceNote}</span>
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

      {/* Two airports */}
      <section aria-labelledby="gw-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gw-h" kicker={u.k.gateways} title={c.gateways.heading} intro={c.gateways.intro} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {c.gateways.items.map((g) => {
              const here = "here" in g && g.here;
              return (
                <article key={g.code} className={`flex min-w-0 flex-col rounded-3xl p-6 sm:p-8 ${here ? "text-white" : "bg-offwhite ring-1 ring-hairline"}`} style={here ? { background: MID } : undefined}>
                  <div className="flex items-start justify-between gap-3">
                    <p className={`font-mono text-4xl font-black ${here ? "text-brass" : "text-midnight"}`} dir="ltr">{g.code}</p>
                    {here ? <span className="rounded-full bg-brass px-3 py-1 text-xs font-bold text-midnight">{u.youAreHere}</span> : null}
                  </div>
                  <p className={`mt-1 text-sm ${here ? "text-white/75" : "text-ink-soft"}`}>{g.name}</p>
                  <dl className="mt-6 flex-1 space-y-3">
                    {g.rows.map((r) => (
                      <div key={r.k} className={`flex flex-wrap justify-between gap-x-4 gap-y-1 border-b pb-3 ${here ? "border-white/10" : "border-hairline"}`}>
                        <dt className={`text-sm ${here ? "text-white/60" : "text-ink-muted"}`}>{r.k}</dt>
                        <dd className="font-semibold">{r.v}</dd>
                      </div>
                    ))}
                  </dl>
                  {"link" in g && g.link ? (
                    <Link href={href(g.link.href)} className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                      {g.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
          <figure className="m-0 mt-6">
            <div className="relative aspect-[21/9] overflow-hidden rounded-3xl">
              <Image src={P[c.gateways.photo].src} alt={P[c.gateways.photo].alt} fill sizes="(min-width: 1152px) 72rem, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P[c.gateways.photo].caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Journey */}
      <section aria-labelledby="jr-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <figure className="m-0 min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-square">
              <Image src={P[c.journey.photo].src} alt={P[c.journey.photo].alt} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted">{P[c.journey.photo].caption}</figcaption>
          </figure>
          <div className="min-w-0">
            <Head id="jr-h" kicker={u.k.journey} title={c.journey.heading} />
            <ol className="mt-8">
              {c.journey.steps.map((s, i) => {
                const miqat = "miqat" in s && s.miqat;
                const last = i === c.journey.steps.length - 1;
                return (
                  <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
                    {!last ? <span className="absolute start-[1.1rem] top-10 h-[calc(100%-2.5rem)] w-0.5 bg-midnight/20" aria-hidden="true" /> : null}
                    <span className={`relative flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${miqat ? "bg-brass text-midnight" : "bg-midnight text-brass"}`} aria-hidden="true">{i + 1}</span>
                    <span className={`min-w-0 flex-1 ${miqat ? "rounded-2xl bg-white p-4 ring-2 ring-brass" : "pt-1.5"}`}>
                      <span className="flex flex-wrap items-center gap-2 font-bold text-ink">
                        {s.title}
                        {miqat ? <span className="rounded-full bg-midnight px-2 py-0.5 text-[11px] font-bold uppercase text-brass">{u.miqatTag}</span> : null}
                      </span>
                      <span className="mt-1 block leading-relaxed text-ink-soft">{s.text}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Drop-offs as bars */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} light />
            <ul className="mt-8 space-y-4">
              {c.dropoffs.items.map((d) => (
                <li key={d.place} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0 font-semibold">{d.place}</span>
                    <span className="shrink-0 text-white/60">{d.time}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <span className="block h-2.5 rounded-full bg-brass" style={{ width: `${30 + ((d.km - lo) / (hi - lo)) * 60}%` }} aria-hidden="true" />
                    <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-brass">
                      <bdi>{d.km}</bdi> {c.dropoffs.unit}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col justify-end gap-4">
            <figure className="m-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={P[c.dropoffs.photo].src} alt={P[c.dropoffs.photo].alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-white/60">{P[c.dropoffs.photo].caption}</figcaption>
            </figure>
            <p className="rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">{c.dropoffs.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="taif-airport-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Notes */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notesHeading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.notes.map((n, i) => {
              const Icon = NOTE_ICONS[i] ?? ShieldCheck;
              return (
                <li key={n.title} className="min-w-0 rounded-3xl bg-offwhite p-6 ring-1 ring-hairline">
                  <Icon className="size-6 text-brass" aria-hidden="true" />
                  <span className="mt-4 block text-lg font-bold text-ink">{n.title}</span>
                  <span className="mt-2 block leading-relaxed text-ink-soft">{n.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Checklist + flying home */}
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
              <Image src={P.abraj.src} alt={P.abraj.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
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
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href} className="min-w-0">
                  <Link href={href(s.href)} className="group block h-full overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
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
