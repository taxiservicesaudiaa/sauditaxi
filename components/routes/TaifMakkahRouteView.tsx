import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, MapPin, MessageCircle, RotateCcw } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { TFM, TFM_AR, TFM_PHOTOS, TFM_PHOTOS_AR, TFM_UI, TFM_UI_AR } from "@/data/taif-to-makkah-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/taif-to-makkah and its Arabic page (rebuilt 17 Dec 2026). "Miqat morning" layout: a hero with four
 * at-a-glance figures, WhatsApp and the form; an arched Al Hada road photo beside an example morning with clock times; the
 * two roads as a comparison table; Taif pickups as photo cards; Makkah drop-offs as a dotted list; fares; three
 * numbered notes; ihram checklist with the ride back; related; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function TaifMakkahRouteView({ faqs, crumbs, locale = "en", path = "/routes/taif-to-makkah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? TFM_AR : TFM;
  const u = ar ? TFM_UI_AR : TFM_UI;
  const P = ar ? TFM_PHOTOS_AR : TFM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-y-5 sm:grid-cols-4">
                {c.glance.map((g, i) => (
                  <div key={g.k} className="min-w-0 border-s-2 border-brass/50 pe-2 ps-4">
                    <dt className="text-[11px] font-bold uppercase text-white/60">{g.k}</dt>
                    <dd className={`mt-1 text-xl font-bold ${i === 3 ? "text-brass" : ""}`}>{g.v}</dd>
                  </div>
                ))}
              </dl>
              <a href={wa} className={`mt-8 ${WA_BTN}`}>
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

      {/* Example morning */}
      <section aria-labelledby="mo-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[22rem_1fr] lg:px-8">
          <figure className="m-0 mx-auto w-full max-w-sm">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl ring-4 ring-white">
              <Image src={P.hada.src} alt={P.hada.alt} fill sizes="(min-width: 1024px) 22rem, 90vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-center text-xs text-ink-muted">{P.hada.caption}</figcaption>
          </figure>
          <div className="min-w-0">
            <Head id="mo-h" kicker={u.k.morning} title={c.morning.heading} intro={c.morning.intro} />
            <ol className="mt-8 space-y-3">
              {c.morning.items.map((m) => {
                const miqat = "miqat" in m && m.miqat;
                return (
                  <li key={m.time} className={`grid grid-cols-[4.5rem_1fr] gap-4 rounded-2xl p-4 sm:grid-cols-[6rem_1fr] ${miqat ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={miqat ? { background: MID } : undefined}>
                    <span className={`text-2xl font-black tabular-nums sm:text-3xl ${miqat ? "text-brass" : "text-midnight"}`}>
                      <bdi>{m.time}</bdi>
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2 font-bold">
                        {m.title}
                        {miqat ? <span className="rounded-full bg-brass px-2 py-0.5 text-[11px] font-bold uppercase text-midnight">{u.miqatTag}</span> : null}
                      </span>
                      <span className={`mt-0.5 block text-sm leading-relaxed ${miqat ? "text-white/80" : "text-ink-soft"}`}>{m.text}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 flex gap-3 text-sm leading-relaxed text-ink-soft">
              <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.morning.note}
            </p>
          </div>
        </div>
      </section>

      {/* Two roads */}
      <section aria-labelledby="rd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.roads} title={c.roads.heading} intro={c.roads.intro} />
          <div className="mt-10 overflow-hidden rounded-3xl ring-1 ring-hairline">
            <table className="w-full table-fixed border-collapse text-start">
              <caption className="sr-only">{c.roads.heading}</caption>
              <colgroup>
                <col className="w-[28%] sm:w-[24%]" />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <td className="bg-offwhite" />
                  {c.roads.cols.map((col, i) => (
                    <th key={col.name} scope="col" className={`p-2 align-top sm:p-4 ${i === 0 ? "bg-sand" : "bg-offwhite"}`}>
                      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl">
                        <Image src={P[col.photo].src} alt={P[col.photo].alt} fill sizes="(min-width: 1024px) 26rem, 36vw" className="object-cover" />
                      </span>
                      <span className="mt-3 block text-start text-base font-bold text-ink sm:text-lg">{col.name}</span>
                      <span className="block text-start text-xs font-semibold text-brass">{col.tag}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.roads.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline">
                    <th scope="row" className="bg-offwhite p-3 text-start align-top text-xs font-bold uppercase text-ink-muted sm:p-4">{r.k}</th>
                    {r.v.map((v, i) => (
                      <td key={i} className={`p-3 align-top text-sm text-ink sm:p-4 sm:text-base ${i === 0 ? "bg-sand/40" : ""}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Taif pickups */}
      <section aria-labelledby="pk-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.pickups.items.map((p) => (
              <li key={p.place} className="min-w-0 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <span className="relative block aspect-[4/3]">
                  <Image src={P[p.photo].src} alt={P[p.photo].alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </span>
                <span className="block p-5">
                  <span className="block text-lg font-bold text-ink">{p.place}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{p.text}</span>
                  <span className="mt-4 flex items-baseline justify-between gap-2 border-t border-hairline pt-3 tabular-nums">
                    <span className="text-2xl font-bold text-midnight">{p.km}</span>
                    <span className="text-sm font-semibold text-brass">{p.time}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
            <p className="flex gap-3 rounded-2xl bg-sand p-4 text-sm text-ink">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.pickups.hadaNote}
            </p>
            <p className="flex flex-col justify-center gap-1 rounded-2xl bg-white p-4 text-sm ring-1 ring-hairline">
              <span className="text-ink-soft">{c.pickups.airport.text}</span>
              <Link href={href(c.pickups.airport.link.href)} className="inline-flex items-center gap-2 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.pickups.airport.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Makkah drop-offs */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} light />
            <figure className="m-0 mt-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image src={P.makkahAerial.src} alt={P.makkahAerial.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-white/60">{P.makkahAerial.caption}</figcaption>
            </figure>
          </div>
          <div className="flex min-w-0 flex-col justify-center">
            <ul>
              {c.dropoffs.items.map((d) => (
                <li key={d.place} className="flex items-baseline gap-3 border-b border-white/10 py-4">
                  <span className="min-w-0 font-semibold">{d.place}</span>
                  <span className="mb-1 min-w-4 flex-1 border-b border-dotted border-white/30" aria-hidden="true" />
                  <span className="shrink-0 tabular-nums">
                    <span className="font-bold text-brass">{d.km}</span>
                    <span className="text-sm text-white/60"> · {d.time}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">{c.dropoffs.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="taif-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Notes */}
      <section aria-labelledby="nt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="nt-h" kicker={u.k.notes} title={c.notesHeading} />
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {c.notes.map((n, i) => (
              <li key={n.title} className="min-w-0 border-t-4 border-brass pt-5">
                <span className="text-sm font-black tabular-nums text-brass" aria-hidden="true">0{i + 1}</span>
                <span className="mt-1 block text-lg font-bold text-ink">{n.title}</span>
                <span className="mt-2 block leading-relaxed text-ink-soft">{n.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Checklist + return */}
      <section aria-labelledby="ck-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.checklist.items.map((t) => (
                <li key={t}>
                  <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                    <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                    <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col justify-center rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.back.text}</p>
            <Link href={href(c.back.link.href)} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:brightness-95">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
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
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-sand p-4 text-ink">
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
