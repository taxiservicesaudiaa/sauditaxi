import Image from "next/image";
import { Baby, Check, ExternalLink, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RAD, RAD_AR, RAD_PHOTOS, RAD_PHOTOS_AR, RAD_UI, RAD_UI_AR } from "@/data/riyadh-to-abu-dhabi-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/riyadh-to-abu-dhabi and its Arabic page (rebuilt 11 Dec 2026). "Capital to capital" layout:
 * Abu Dhabi skyline hero with a large starting-price badge, facts, WhatsApp and the quote form; the two
 * ways to cross with a WhatsApp button each; vehicle fares; the road as a numbered line beside the desert
 * photo; a three-photo arrival gallery; Abu Dhabi drop-offs with a WhatsApp band; Abu Dhabi vs Dubai as two
 * distance bars with in-sentence links; checklist; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function RiyadhAbuDhabiRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-abu-dhabi" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RAD_AR : RAD;
  const u = ar ? RAD_UI_AR : RAD_UI;
  const P = ar ? RAD_PHOTOS_AR : RAD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);

  return (
    <>
      {/* Hero: price badge, facts, WhatsApp, form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/85 via-midnight/55 to-midnight" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_27rem] lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex size-36 flex-col items-center justify-center rounded-full bg-brass text-center text-midnight shadow-xl">
                <span className="text-xs font-bold">{c.price.label}</span>
                <span className="mt-1 text-2xl font-bold leading-none">{c.price.value}</span>
                <span className="mt-1 px-3 text-[11px] font-semibold">{c.price.note}</span>
              </div>
              <dl className="grid gap-2">
                {c.facts.map((f) => (
                  <div key={f.k} className="flex gap-2 text-sm">
                    <dt className="text-white/60">{f.k}:</dt>
                    <dd className="font-bold">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a href={wa} className={`mt-8 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
            <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
            <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
              <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.whatsapp}
            </a>
            <div className="mt-4">
              <QuoteForm serviceType={u.form.serviceType} route={u.form.route} defaultPickup={u.form.pickup} defaultDropoff={u.form.dropoff} messagePlaceholder={u.form.message} flightField="airport" />
            </div>
          </div>
        </div>
      </section>

      {/* Two ways to cross */}
      <section aria-labelledby="opt-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="opt-h" kicker={u.k.options} title={c.options.heading} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.options.items.map((o) => (
              <article key={o.title} className={`flex flex-col rounded-3xl p-6 sm:p-8 ${o.dark ? "text-white" : "bg-sand text-ink"}`} style={o.dark ? { background: MID } : undefined}>
                <p className={`text-xs font-bold uppercase text-brass ${track}`}>{o.tag}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{o.title}</h3>
                <p className={`mt-2 text-xl font-bold ${o.dark ? "text-brass" : "text-midnight"}`}>{o.price}</p>
                <p className={`mt-3 flex-1 ${o.dark ? "text-white/85" : "text-ink-soft"}`}>{o.text}</p>
                <a href={whatsappLink(`${u.wa} ${o.title}`)} className={`mt-6 self-start ${WA_BTN}`}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.askOption}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-5 text-ink-soft">{c.options.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-abu-dhabi" path={path} locale={locale} schema={ar} />

      {/* The road */}
      <section aria-labelledby="road-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="road-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
            <ol className="relative mt-8 space-y-5 border-s-2 border-brass/40 ps-6">
              {c.road.items.map((r, i) => (
                <li key={r.title} className="relative">
                  <span className={`absolute -start-[2.15rem] top-0.5 flex size-6 items-center justify-center rounded-full text-[11px] font-bold ${i === 2 ? "bg-brass text-midnight" : "text-white"}`} style={i === 2 ? undefined : { background: MID }}>
                    {i + 1}
                  </span>
                  <p className="text-sm font-bold text-brass">
                    {ar ? r.km.replace("≈", "نحو ") : r.km} {ar ? "كم" : "km"}
                  </p>
                  <h3 className="font-bold text-ink">{r.title}</h3>
                  <p className="text-sm text-ink-soft">{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 space-y-6">
            <Pic p={P.riyadh} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            <Pic p={P.desert} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gal-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gal-h" kicker={u.k.gallery} title={c.gallery.heading} light />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.gallery.items.map((k, i) => {
              const p = P[k];
              return (
                <li key={k} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                  <figure className="m-0 h-full">
                    <div className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[26rem]" : "aspect-[4/3]"}`}>
                      <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-xs text-white/60">{p.caption}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="drop-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="drop-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.drops.items.map((d) => (
                <li key={d.name} className="flex items-baseline justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-hairline">
                  <span className="font-semibold text-ink">{d.name}</span>
                  <span className="shrink-0 text-sm font-bold text-midnight">{d.km}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.drops.alain}</p>
          </div>
          <div className="min-w-0 self-start rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className="text-sm text-white/70">{c.price.label}</p>
            <p className="text-3xl font-bold text-brass">{c.price.value}</p>
            <p className="text-sm text-white/70">{c.price.note}</p>
            <a href={wa} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Abu Dhabi or Dubai */}
      <section aria-labelledby="vs-h" className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="vs-h" kicker={u.k.vs} title={c.vs.heading} />
          <div className="mt-8 space-y-4" aria-hidden="true">
            {[
              { label: ar ? "أبوظبي" : "Abu Dhabi", km: 902, cls: "bg-brass" },
              { label: ar ? "دبي" : "Dubai", km: 995, cls: "bg-midnight" },
            ].map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-sm font-semibold text-ink">
                  <span>{b.label}</span>
                  <span>{ar ? `نحو ${b.km} كم` : `≈${b.km} km`}</span>
                </div>
                <div className="mt-1 h-3 rounded-full bg-offwhite">
                  <div className={`h-3 rounded-full ${b.cls}`} style={{ width: `${(b.km / 995) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.vs.text} ar={ar} />
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="chk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="chk-h" kicker={u.k.check} title={c.checklist.heading} />
          <ul className="mt-6 space-y-3">
            {c.checklist.items.map((x) => (
              <li key={x} className="flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {c.checklist.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-muted">{c.checklist.note}</p>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-brass text-sm font-bold text-midnight">{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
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
