import Image from "next/image";
import { Car, MessageCircle, Plane, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JRD, JRD_AR, JRD_PHOTOS, JRD_PHOTOS_AR, JRD_UI, JRD_UI_AR } from "@/data/jeddah-to-riyadh-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/jeddah-to-riyadh and its Arabic page (rebuilt 11 Dec 2026). Light "coast" layout, distinct from the
 * dark Riyadh → Jeddah page: sand hero with the Jeddah waterfront photo, facts and the form; three starting points
 * (Jeddah, Jeddah Airport with the Umrah parking note, Makkah) as tall cards; vehicle fares; a car chooser by group
 * size with a big-group WhatsApp button; the road as kilometre milestone cards; arrivals in Riyadh as photo tiles
 * with a flight note; planning notes; related trips in sentences; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function JeddahRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/jeddah-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JRD_AR : JRD;
  const u = ar ? JRD_UI_AR : JRD_UI;
  const P = ar ? JRD_PHOTOS_AR : JRD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const km = (x: string) => (ar ? x.replace("≈", "نحو ") : x);

  return (
    <>
      {/* Hero: dark title band (the site header is transparent at the top), then photo + form straddling into sand */}
      <section>
        <div className="pb-28 pt-28 text-white sm:pt-32 lg:pt-40" style={{ background: MID }}>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={crumbs} onDark />
            <div className="mt-6 max-w-3xl">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/85">{c.intro}</p>
              <a href={wa} className={`mt-6 ${WA_BTN}`}>
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
          </div>
        </div>
        <div className="bg-sand pb-16">
        <div className="mx-auto -mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl">
                <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                <p className="absolute bottom-4 start-4 rounded-2xl px-5 py-3 text-white shadow-xl" style={{ background: MID }}>
                  <span className="text-sm text-white/75">{c.price.label} </span>
                  <span className="text-2xl font-bold text-brass">{c.price.value}</span>
                  <span className="block text-xs text-white/75">{c.price.note}</span>
                </p>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {c.facts.map((f) => (
                  <div key={f.k} className="rounded-xl bg-white px-4 py-3 ring-1 ring-hairline">
                    <dt className="text-xs text-ink-muted">{f.k}</dt>
                    <dd className="font-bold text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-xl ring-1 ring-hairline sm:p-6">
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
        </div>
      </section>

      {/* Starting points */}
      <section aria-labelledby="st-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker={u.k.starts} title={c.starts.heading} intro={c.starts.intro} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.starts.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="flex flex-col overflow-hidden rounded-3xl ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm font-bold text-brass">{x.km}</p>
                    <h3 className="mt-1 text-lg font-bold text-ink">{x.name}</h3>
                    <p className="mt-2 text-ink-soft">{x.text}</p>
                    {x.tag ? <p className="mt-4 self-start rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink ring-1 ring-brass/50">{x.tag}</p> : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-ink-soft">
            <InlineLinks text={c.starts.links} ar={ar} />
          </p>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* Car by group size */}
      <section aria-labelledby="pick-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pick-h" kicker={u.k.pick} title={c.pick.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.pick.items.map((x) => (
              <li key={x.car} className="rounded-2xl border-t-4 border-brass bg-offwhite p-5 ring-1 ring-hairline">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Users className="size-4 text-brass" aria-hidden="true" /> {x.who}
                </p>
                <h3 className="mt-3 flex items-center gap-2 text-lg font-bold text-ink">
                  <Car className="size-5 shrink-0 text-midnight" aria-hidden="true" /> {x.car}
                </h3>
                <p className="mt-1 text-ink-soft">{x.text}</p>
                <p className="mt-4 text-sm text-ink-muted">
                  {u.from} <span className="text-xl font-bold text-ink">{x.from}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="text-ink-soft">{c.pick.note}</p>
            <a href={whatsappLink(u.waBig)} className={WA_BTN}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.waBigLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section aria-labelledby="ms-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ms-h" kicker={u.k.milestones} title={c.milestones.heading} intro={c.milestones.intro} light />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.milestones.items.map((x) => {
              const p = x.photo ? P[x.photo] : null;
              return (
                <li key={x.title} className="flex flex-col overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                  {p ? (
                    <div className="relative aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ) : null}
                  <div className="flex-1 p-5">
                    <p className="text-3xl font-bold leading-none text-brass">{km(x.km)}</p>
                    <p className="mt-1 text-[11px] text-white/55">{u.kmFrom}</p>
                    <h3 className="mt-3 font-bold">{x.title}</h3>
                    <p className="mt-1 text-sm text-white/70">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-sm text-white/70">{c.milestones.note}</p>
        </div>
      </section>

      {/* Arrivals */}
      <section aria-labelledby="ar-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} intro={c.arrive.intro} />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {c.arrive.items.map((x, i) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className={i === 4 ? "col-span-2 md:col-span-1" : ""}>
                  <div className={`relative overflow-hidden rounded-2xl ${i === 4 ? "aspect-[2/1] md:aspect-[3/4]" : "aspect-[3/4]"}`}>
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
                  </div>
                  <h3 className="mt-3 font-bold leading-tight text-ink">{x.name}</h3>
                  <p className="text-sm font-bold text-brass">{x.km}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{c.arrive.more}</p>
          <p className="mt-5 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Plane className="mt-0.5 size-5 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" /> {c.arrive.flight}
          </p>
        </div>
      </section>

      {/* Plan */}
      <section aria-labelledby="pl-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pl-h" kicker={u.k.plan} title={c.plan.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.plan.items.map((x) => (
              <li key={x.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <h3 className="font-bold text-ink">{x.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{x.text}</p>
              </li>
            ))}
          </ul>
          <a href={wa} className={`mt-8 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rel-h" className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="rel-h" kicker={u.k.related} title={u.relatedTitle} />
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
            <InlineLinks text={c.related} ar={ar} />
          </p>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="absolute end-4 top-3 text-4xl font-bold text-sand">{i + 1}</span>
                <h3 className="relative font-bold text-ink">{s.title}</h3>
                <p className="relative mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }} />
        </div>
      </section>
    </>
  );
}
