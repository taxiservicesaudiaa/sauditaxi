import Image from "next/image";
import { Baby, Banknote, Check, ExternalLink, MessageCircle, ShieldCheck, User } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DKC, DKC_AR, DKC_PHOTOS, DKC_PHOTOS_AR, DKC_UI, DKC_UI_AR } from "@/data/dammam-to-kuwait-city-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-to-kuwait-city and its Arabic page (rebuilt 11 Dec 2026). "Up the coast" layout: Kuwait
 * skyline hero with fact chips, a price ribbon, WhatsApp, a strip of three Kuwait photos and the quote form;
 * vehicle fares; the journey as alternating photo rows (Dammam, Jubail, the border, Kuwait); districts as
 * photo cards plus a distance list; the border as "your driver / you" columns; what the fare covers with a
 * pay-on-arrival card; a four-photo first-evening gallery; related trips in sentences; booking; FAQs; quote
 * panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function DammamKuwaitCityRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-kuwait-city" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DKC_AR : DKC;
  const u = ar ? DKC_UI_AR : DKC_UI;
  const P = ar ? DKC_PHOTOS_AR : DKC_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const km = ar ? "كم" : "km";

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/90 via-midnight/60 to-midnight" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_26rem] lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.chips.map((x) => (
                <li key={x} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/20">
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-e-full border-s-4 border-brass bg-white/10 py-3 pe-6 ps-4">
              <span className="text-sm text-white/75">{c.price.label}</span>
              <span className="text-3xl font-bold text-brass">{c.price.value}</span>
              <span className="text-sm text-white/75">{c.price.note}</span>
            </div>
            <div className="mt-6">
              <a href={wa} className={WA_BTN}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
            <ul className="mt-8 hidden grid-cols-3 gap-3 sm:grid">
              {(["towers", "marina", "hamra"] as const).map((k) => (
                <li key={k} className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/20">
                  <Image src={P[k].src} alt={P[k].alt} fill sizes="(min-width: 1024px) 14vw, 30vw" className="object-cover" />
                </li>
              ))}
            </ul>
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

      <RouteVehicleFares slug="dammam-to-kuwait-city" path={path} locale={locale} schema={ar} />

      {/* Journey */}
      <section aria-labelledby="jr-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="jr-h" kicker={u.k.journey} title={c.journey.heading} intro={c.journey.intro} />
          <ol className="mt-10 space-y-8">
            {c.journey.items.map((it, i) => {
              const p = it.photo ? P[it.photo] : null;
              return (
                <li key={it.title} className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div className={`min-w-0 ${i % 2 ? "md:order-2" : ""}`}>
                    {p ? (
                      <figure className="m-0">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                        </div>
                        <figcaption className="mt-2 text-xs text-ink-muted">{p.caption}</figcaption>
                      </figure>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-3xl text-center text-white" style={{ background: MID }}>
                        <ShieldCheck className="size-10 text-brass" aria-hidden="true" />
                        <p className="text-2xl font-bold">{ar ? "الخفجي ← النويصيب" : "Al Khafji → Nuwaiseeb"}</p>
                        <p className="text-sm text-white/70">{ar ? "السعودية ← الكويت" : "Saudi Arabia → Kuwait"}</p>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-brass">
                      {i + 1} · {ar ? it.km.replace("≈", "نحو ") : it.km} {km}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">{it.title}</h3>
                    <p className="mt-2 text-ink-soft">{it.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="area-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="area-h" kicker={u.k.areas} title={c.areas.heading} intro={c.areas.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.areas.cards.map((a) => {
              const p = P[a.photo];
              return (
                <li key={a.name} className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-3 start-3 rounded-full bg-midnight/85 px-3 py-1 text-sm font-bold text-brass">{a.km}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink">{a.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{a.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <h3 className="mt-10 text-sm font-bold uppercase text-ink-muted">{u.more}</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {c.areas.more.map((m) => (
              <li key={m.name} className="flex items-baseline justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-hairline">
                <span className="font-semibold text-ink">{m.name}</span>
                <span className="shrink-0 text-sm font-bold text-midnight">{m.km}</span>
              </li>
            ))}
          </ul>
          <a href={wa} className={`mt-8 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Border */}
      <section aria-labelledby="bd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker={u.k.border} title={c.border.heading} intro={c.border.intro} light />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { b: c.border.driver, Icon: ShieldCheck },
              { b: c.border.you, Icon: User },
            ].map(({ b, Icon }) => (
              <div key={b.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <Icon className="size-5 text-brass" aria-hidden="true" /> {b.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {b.items.map((x) => (
                    <li key={x} className="flex gap-3 text-white/85">
                      <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {c.border.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-white underline decoration-brass/60 underline-offset-4 hover:text-brass">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-white/60">{c.border.note}</p>
        </div>
      </section>

      {/* Included */}
      <section aria-labelledby="inc-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="inc-h" kicker={u.k.included} title={c.included.heading} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.included.items.map((x) => (
                <li key={x} className="flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 self-end rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <Banknote className="size-8 text-brass" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-bold">{c.included.pay.title}</h3>
            <p className="mt-2 text-white/80">{c.included.pay.text}</p>
            <a href={wa} className={`mt-6 ${WA_BTN}`}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gal-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="gal-h" kicker={u.k.gallery} title={c.gallery.heading} />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {c.gallery.items.map((k, i) => {
              const p = P[k];
              return (
                <li key={k} className={i === 0 ? "col-span-2 md:row-span-2" : i === 3 ? "col-span-2" : ""}>
                  <figure className="m-0 h-full">
                    <div className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-[calc(100%-1.5rem)] md:min-h-[24rem]" : i === 3 ? "aspect-[16/10] md:aspect-[8/5]" : "aspect-[4/5]"}`}>
                      <Image src={p.src} alt={p.alt} fill sizes={i === 0 || i === 3 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-xs text-ink-muted">{p.caption}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-offwhite py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={ar ? "رحلات أخرى قد تحتاجها" : "Other trips you might need"} />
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
              <li key={s.title} className="rounded-2xl bg-offwhite p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-brass" style={{ background: MID }}>{i + 1}</span>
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
