import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Baby, Car, Check, ExternalLink, MessageCircle, Plane, Square, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { MJA, MJA_AR, MJA_PHOTOS, MJA_PHOTOS_AR, MJA_UI, MJA_UI_AR } from "@/data/madinah-to-jeddah-airport-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/madinah-to-jeddah-airport and its Arabic page (rebuilt 11 Dec 2026). "Departure board" layout: Prophet's
 * Mosque hero with the form and a board of four facts; a count-back bar (stop, road, airport → departure) with an
 * example departures table; terminals on sand with two photos; vehicle fares; Madinah pickups as photo rows; three
 * ways to reach the flight (car, train, fly from Madinah); a checklist; related trips; booking; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const OPT_ICONS = { car: Car, train: TrainFront, fly: Plane } as const;
/** Count-back segments in time order (stop, road, airport) with their share of the bar. */
const SEG = [
  { i: 2, grow: 1.4, cls: "bg-sand text-ink" },
  { i: 1, grow: 4.5, cls: "text-white" },
  { i: 0, grow: 3, cls: "bg-brass text-midnight" },
];

export function MadinahJedRouteView({ faqs, crumbs, locale = "en", path = "/routes/madinah-to-jeddah-airport" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? MJA_AR : MJA;
  const u = ar ? MJA_UI_AR : MJA_UI;
  const P = ar ? MJA_PHOTOS_AR : MJA_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const mono = ar ? "" : "font-mono";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight via-midnight/75 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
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
              {/* Departure board */}
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15">
                {c.facts.map((f) => (
                  <div key={f.k} className="bg-midnight/90 px-4 py-4">
                    <dt className="text-xs text-white/65">{f.k}</dt>
                    <dd className="mt-1 text-xl font-bold text-brass sm:text-2xl">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-white/55">{P.hero.caption}</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Count back from the flight */}
      <section aria-labelledby="cb-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cb-h" kicker={u.k.when} title={c.countBack.heading} intro={c.countBack.intro} />
          <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
            {SEG.map((s, n) => {
              const b = c.countBack.blocks[s.i];
              return (
                <div
                  key={b.label}
                  className={`min-w-0 rounded-2xl p-5 lg:rounded-none ${n === 0 ? "lg:rounded-s-2xl" : ""} ${s.cls}`}
                  style={{ flexGrow: s.grow, flexBasis: 0, ...(s.i === 1 ? { background: MID } : {}) }}
                >
                  <p className="text-sm font-semibold opacity-80">{b.label}</p>
                  <p className="mt-1 text-3xl font-bold">{b.value}</p>
                  <p className="mt-2 text-sm leading-relaxed opacity-90">{b.note}</p>
                </div>
              );
            })}
            <div className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brass px-5 py-4 font-bold text-ink lg:rounded-none lg:rounded-e-2xl lg:border-s-0">
              <Plane className="size-5 text-brass rtl:-scale-x-100" aria-hidden="true" /> {u.departs}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[26rem_1fr] lg:items-start">
            <div className="overflow-hidden rounded-2xl ring-1 ring-hairline">
              <table className="w-full text-start text-[15px]">
                <caption className="px-4 pt-4 text-start text-sm font-bold text-ink">{c.countBack.exampleTitle}</caption>
                <thead>
                  <tr className="border-b border-hairline text-ink-muted">
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{c.countBack.th.flight}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{c.countBack.th.leave}</th>
                  </tr>
                </thead>
                <tbody className="text-white" style={{ background: MID }}>
                  {c.countBack.examples.map((r) => (
                    <tr key={r.flight} className="border-b border-white/10 last:border-0">
                      <th scope="row" className={`px-4 py-3 text-start text-lg font-bold text-brass ${mono}`}>{r.flight}</th>
                      <td className="px-4 py-3">{r.leave}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-ink-soft lg:pt-4">{c.countBack.note}</p>
          </div>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="tm-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div className="min-w-0">
              <Head id="tm-h" kicker={u.k.terminals} title={c.terminals.heading} />
              <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.terminals.text}</p>
              <a href={c.terminals.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                {c.terminals.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {c.terminals.items.map((t) => (
                <figure key={t.name} className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={P[t.photo].src} alt={P[t.photo].alt} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 font-bold text-ink">{t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="madinah-to-jeddah-airport" path={path} locale={locale} schema={ar} />

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-8 space-y-4">
            {c.pickups.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="flex items-stretch gap-4 overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative w-28 shrink-0 sm:w-44">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 11rem, 7rem" className="object-cover" />
                  </div>
                  <div className="min-w-0 py-4 pe-4">
                    <p className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-bold text-ink">{x.name}</span>
                      <span className="font-bold text-brass">{x.km}</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.pickups.more}</p>
        </div>
      </section>

      {/* Options */}
      <section aria-labelledby="op-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="op-h" kicker={u.k.options} title={c.options.heading} intro={c.options.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.options.items.map((o, i) => {
              const Icon = OPT_ICONS[o.key as keyof typeof OPT_ICONS];
              const dark = i === 0;
              const ext = o.link?.href.startsWith("http");
              return (
                <li key={o.key} className={`flex flex-col rounded-3xl p-6 ${dark ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={dark ? { background: MID } : undefined}>
                  <Icon className={`size-7 ${dark ? "text-brass" : "text-midnight"} ${o.key === "fly" ? "rtl:-scale-x-100" : ""}`} aria-hidden="true" />
                  <h3 className={`mt-4 text-lg font-bold ${dark ? "" : "text-ink"}`}>{o.title}</h3>
                  <ul className="mt-3 flex-1 space-y-2">
                    {o.points.map((t) => (
                      <li key={t} className={`flex gap-2 text-[15px] ${dark ? "text-white/85" : "text-ink-soft"}`}>
                        <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {t}
                      </li>
                    ))}
                  </ul>
                  {o.link ? (
                    ext ? (
                      <a href={o.link.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {o.link.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={href(o.link.href)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                        {o.link.label} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    )
                  ) : (
                    <a href={wa} className={`mt-5 ${WA_BTN}`}>
                      <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} />
            <ul className="mt-6 space-y-3">
              {c.checklist.items.map((t) => (
                <li key={t} className="flex gap-3 rounded-xl bg-offwhite px-4 py-3 text-ink ring-1 ring-hairline">
                  <Square className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <Pic p={P.station} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-offwhite py-14">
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
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl p-5 text-white" style={{ background: MID }}>
                <span className={`text-3xl font-bold text-brass ${mono}`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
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
