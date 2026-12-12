import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, MoveDown } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MDM, MDM_AR, MDM_PHOTOS, MDM_PHOTOS_AR, MDM_UI, MDM_UI_AR } from "@/data/madinah-to-makkah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/madinah-to-makkah and its Arabic page (rebuilt 12 Dec 2026). "Miqat arch" layout: a dark hero with the Dhul
 * Hulaifah mosque in an arch frame; summary and facts beside the form; the drive as four stages with the miqat as a
 * tall arch; a ribbon of example departure times; an arch-topped "ihram ready" tick list; Madinah pickups with arch
 * photos; arriving in Makkah; the train and the miqat; fares; arch link cards; booking; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function MadinahToMakkahRouteView({ faqs, crumbs, locale = "en", path = "/routes/madinah-to-makkah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MDM_AR : MDM;
  const u = ar ? MDM_UI_AR : MDM_UI;
  const P = ar ? MDM_PHOTOS_AR : MDM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const cols = [c.ribbon.cols.leave, c.ribbon.cols.miqat, c.ribbon.cols.go, c.ribbon.cols.arrive];

  return (
    <>
      {/* Hero with arch */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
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
            <figure className="mx-auto w-full max-w-sm">
              <div className="relative">
                <div className="absolute -inset-3 rounded-t-full border-2 border-brass/60" aria-hidden="true" />
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                  <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="(min-width: 1024px) 384px, 90vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="mt-5 text-center text-xs text-white/60">{P.hero.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Summary, facts, form */}
      <section className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <p className="text-[17px] leading-relaxed text-ink">{c.summary}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {c.facts.map((f) => (
                <div key={f.k} className="rounded-t-[2rem] rounded-b-2xl bg-white p-5 text-center ring-1 ring-hairline">
                  <dt className="text-xs font-semibold text-brass">{f.k}</dt>
                  <dd className="mt-1 text-2xl font-bold text-midnight">{f.v}</dd>
                  <dd className="text-sm text-ink-soft">{f.s}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6">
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

      {/* Four stages */}
      <section aria-labelledby="zn-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="zn-h" kicker={u.k.zones} title={c.zones.heading} intro={c.zones.intro} />
          <ol className="mt-10 grid items-end gap-5 md:grid-cols-2 lg:grid-cols-4">
            {c.zones.items.map((z, i) => {
              const p = z.photo ? P[z.photo] : null;
              return (
                <li key={z.title} className={`relative flex min-w-0 flex-col overflow-hidden ${z.gate ? "rounded-t-full rounded-b-3xl bg-midnight text-white shadow-xl lg:min-h-[34rem]" : "rounded-3xl bg-offwhite ring-1 ring-hairline"}`}>
                  {p ? (
                    <div className={`relative ${z.gate ? "mx-5 mt-5 aspect-[3/4] overflow-hidden rounded-t-full" : "aspect-[16/10]"}`}>
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="grid aspect-[16/10] place-items-center bg-sand">
                      <MoveDown className="size-10 text-brass" aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className={z.gate ? "text-brass" : "text-brass"}>
                        {String(i + 1).padStart(2, "0")} · {z.tag}
                      </span>
                      <span className={z.gate ? "text-white/70" : "text-ink-soft"}>{z.km}</span>
                    </p>
                    <h3 className={`mt-2 text-lg font-bold ${z.gate ? "text-white" : "text-ink"}`}>{z.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${z.gate ? "text-white/85" : "text-ink-soft"}`}>{z.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Ribbon of times */}
      <section aria-labelledby="rb-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="rb-h" kicker={u.k.ribbon} title={c.ribbon.heading} intro={c.ribbon.intro} light />
          <div className="mt-10 space-y-6">
            {c.ribbon.rows.map((r) => {
              const vals = [r.leave, r.miqat, r.go, r.arrive];
              return (
                <div key={r.name} className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
                  <p className="font-bold text-brass">{r.name}</p>
                  <ol className="relative mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <span className="absolute inset-x-[12%] top-4 hidden h-0.5 bg-brass/40 sm:block" aria-hidden="true" />
                    {vals.map((v, i) => (
                      <li key={cols[i]} className="relative flex flex-col items-center text-center">
                        <span className={`relative z-10 grid h-8 min-w-8 place-items-center rounded-full px-2 text-xs font-bold ${i === 1 ? "bg-brass text-midnight" : i === 3 ? "bg-white text-midnight" : "bg-midnight-soft text-white ring-1 ring-brass/50"}`}>{i + 1}</span>
                        <span className="mt-2 text-xl font-bold" dir="ltr">{v}</span>
                        <span className="mt-0.5 text-xs text-white/65">{cols[i]}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-white/75">{c.ribbon.note}</p>
        </div>
      </section>

      {/* Ihram ready */}
      <section aria-labelledby="rd-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.ready} title={c.ready.heading} intro={c.ready.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {c.ready.groups.map((g) => (
              <fieldset key={g.title} className="min-w-0 rounded-t-[4rem] rounded-b-3xl bg-white px-6 pb-6 pt-10 ring-1 ring-hairline">
                <legend className="sr-only">{g.title}</legend>
                <p aria-hidden="true" className="text-center text-lg font-bold text-ink">{g.title}</p>
                <ul className="mt-5 space-y-3">
                  {g.items.map((t) => (
                    <li key={t}>
                      <label className="flex cursor-pointer gap-3">
                        <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                        <span className="text-sm leading-relaxed text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
          <a href={c.ready.source.href} target="_blank" rel="noopener noreferrer" className={`mt-6 ${LINK}`}>
            {c.ready.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
            {c.pickups.photos.map((k) => (
              <li key={k} className="min-w-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                  <Image src={P[k].src} alt={P[k].alt} fill sizes="(min-width: 1024px) 30vw, 33vw" className="object-cover" />
                </div>
                <p className="mt-2 text-center text-xs text-ink-muted">{P[k].caption}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-8 max-w-3xl overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[24rem] text-[15px]">
              <thead className="bg-sand text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.pickups.th.area}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.pickups.th.miqat}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.pickups.th.km}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {c.pickups.rows.map((r) => (
                  <tr key={r.area}>
                    <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{r.area}</th>
                    <td className="px-4 py-3 text-ink-soft">{r.miqat}</td>
                    <td className="px-4 py-3 font-bold text-midnight">{r.km}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mx-auto mt-5 max-w-3xl rounded-2xl bg-offwhite p-4 ring-1 ring-hairline">
            <p className="text-ink">{c.pickups.airport}</p>
            <Link href={href(c.arches.chips[0].href)} className={`mt-2 ${LINK}`}>
              {c.arches.chips[0].label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Arriving in Makkah + train */}
      <section aria-labelledby="ar-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} />
            {c.arrive.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 text-[17px] leading-relaxed text-ink-soft">{t}</p>
            ))}
            <div className="mt-8 flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-hairline">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={P.train.src} alt={P.train.alt} fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.train}</p>
                <h3 className="mt-1 font-bold text-ink">{c.train.heading}</h3>
                <p className="mt-1 text-sm text-ink-soft">{c.train.text}</p>
                <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className={`mt-2 ${LINK}`}>
                  {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <Pic p={P[c.arrive.photo]} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 50vw, 100vw" rounded="rounded-t-full rounded-b-3xl" caption />
        </div>
      </section>

      <RouteVehicleFares slug="madinah-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Arch links */}
      <section aria-labelledby="ac-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ac-h" kicker={u.k.arches} title={c.arches.heading} intro={c.arches.intro} />
          <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {c.arches.items.map((a) => {
              const p = P[a.photo];
              return (
                <li key={a.href}>
                  <Link href={href(a.href)} className="group block">
                    <span className="relative block aspect-[3/4] overflow-hidden rounded-t-full ring-1 ring-hairline">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent p-4 pt-16 text-white">
                        <span className="block text-xs font-bold text-brass">{a.tag}</span>
                        <span className="mt-1 flex items-center gap-1 font-bold">
                          {a.title} <ArrowRight className="size-4 shrink-0 transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.arches.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full border border-brass px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand">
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
              <li key={s.title} className="rounded-t-[2.5rem] rounded-b-2xl bg-white p-5 pt-7 text-center ring-1 ring-hairline">
                <p className="mx-auto grid size-9 place-items-center rounded-full bg-midnight text-sm font-bold text-brass">{i + 1}</p>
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
