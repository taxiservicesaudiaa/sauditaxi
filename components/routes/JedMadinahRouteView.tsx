import Image from "next/image";
import { Baby, Check, ExternalLink, MessageCircle, PlaneLanding } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JAM, JAM_AR, JAM_PHOTOS, JAM_PHOTOS_AR, JAM_UI, JAM_UI_AR } from "@/data/jeddah-airport-to-madinah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/jeddah-airport-to-madinah and its Arabic page (rebuilt 11 Dec 2026). "Arrivals" layout: Terminal 1 hero with
 * the Umrah parking chip and the form; a fare table with and without the SAR 90 parking; six steps from the plane to
 * the hotel on a dark band; arrival terminals on sand; vehicle fares; Madinah drop-offs; the airport train vs a car;
 * tips after a long flight; related trips; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function JedMadinahRouteView({ faqs, crumbs, locale = "en", path = "/routes/jeddah-airport-to-madinah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JAM_AR : JAM;
  const u = ar ? JAM_UI_AR : JAM_UI;
  const P = ar ? JAM_PHOTOS_AR : JAM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/50 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneLanding className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {c.kicker}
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
              <p className="mt-5 inline-flex rounded-full border border-brass/60 px-4 py-1.5 text-sm font-semibold text-brass">{c.umrahChip}</p>
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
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

      {/* Fare table with / without parking */}
      <section aria-labelledby="ft-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="ft-h" kicker={u.k.fares} title={c.fareTable.heading} intro={c.fareTable.intro} />
          <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
            <table className="w-full min-w-[32rem] text-start text-[15px]">
              <thead className="bg-offwhite text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.fareTable.th.car}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.fareTable.th.seats}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{c.fareTable.th.fare}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold text-brass" style={{ background: MID }}>{c.fareTable.th.umrah}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {c.fareTable.rows.map((r) => (
                  <tr key={r.car}>
                    <th scope="row" className="px-4 py-3 text-start font-semibold text-ink">{r.car}</th>
                    <td className="px-4 py-3 text-ink-soft">{r.seats}</td>
                    <td className="px-4 py-3 font-bold text-ink">{r.fare}</td>
                    <td className="bg-sand/60 px-4 py-3 font-bold text-ink">{r.umrah}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{c.fareTable.note}</p>
        </div>
      </section>

      {/* From the plane to the hotel */}
      <section aria-labelledby="ld-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ld-h" kicker={u.k.landing} title={c.landing.heading} light />
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.landing.items.map((s, i) => (
              <li key={s.title} className="relative ps-14">
                <span className="absolute start-0 top-0 flex size-10 items-center justify-center rounded-full border-2 border-brass text-sm font-bold text-brass">{i + 1}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <a href={wa} className={`mt-10 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Terminals */}
      <section aria-labelledby="tm-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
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
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image src={P[t.photo].src} alt={P[t.photo].alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-bold text-ink">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-airport-to-madinah" path={path} locale={locale} schema={ar} />

      {/* Madinah drop-off */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {c.arrive.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/80 to-transparent p-5 pt-20 text-white">
                    <p className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-lg font-bold">{x.name}</span>
                      {x.km ? <span className="font-bold text-brass">{x.km}</span> : null}
                    </p>
                    <p className="mt-1 text-sm text-white/85">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Train or car */}
      <section aria-labelledby="tr-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P.station} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="tr-h" kicker={u.k.train} title={c.train.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* After a long flight */}
      <section aria-labelledby="ti-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="ti-h" kicker={u.k.tired} title={c.tired.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.tired.items.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
              </li>
            ))}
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
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border-s-4 border-brass bg-offwhite p-5">
                <p className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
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
