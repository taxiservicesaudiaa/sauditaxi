import Image from "next/image";
import { Baby, Briefcase, Car, Check, Clock, ExternalLink, MessageCircle, Plane, Users, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JDX, JDX_AR, JDX_PHOTOS, JDX_PHOTOS_AR, JDX_UI, JDX_UI_AR } from "@/data/jeddah-to-dubai-route";
import { FARE_VEHICLES, bagsText } from "@/data/route-vehicle-fares";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/jeddah-to-dubai and its Arabic page (rebuilt 11 Dec 2026). "Coast to coast" layout: a split hero
 * (Jeddah | Dubai photos) with the distance between them, stats, price, WhatsApp and the quote form; "drive or
 * fly?" as two honest columns; the GMC Yukon fare plus other cars with "ask for a price" WhatsApp buttons; the
 * day as an hour-by-hour line with photos; included / not included; the UAE border; Jeddah and Makkah pickups;
 * Dubai drop-offs; related trips in sentences; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const OTHER_CARS = ["camry", "staria", "hiace", "s-class"] as const;

export function JeddahDubaiRouteView({ faqs, crumbs, locale = "en", path = "/routes/jeddah-to-dubai" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JDX_AR : JDX;
  const u = ar ? JDX_UI_AR : JDX_UI;
  const P = ar ? JDX_PHOTOS_AR : JDX_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const km = (x: string) => (ar ? x.replace("≈", "نحو ") : x);

  return (
    <>
      {/* Hero: Jeddah | Dubai */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="absolute inset-0 -z-10 grid grid-cols-2" aria-hidden="true">
          <div className="relative">
            <Image src={P.jeddah.src} alt="" fill priority sizes="50vw" className="object-cover opacity-45" />
          </div>
          <div className="relative">
            <Image src={P.dubai.src} alt="" fill priority sizes="50vw" className="object-cover opacity-45" />
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/85 via-midnight/60 to-midnight" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem]">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

              <div className="mt-8 flex max-w-xl items-center gap-3 text-sm font-bold" aria-hidden="true">
                <span>{ar ? "جدة" : "Jeddah"}</span>
                <span className="relative h-0.5 flex-1 bg-brass/60">
                  <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-brass px-3 py-0.5 text-xs text-midnight rtl:translate-x-1/2">{km(c.stats[0].v)}</span>
                </span>
                <span>{ar ? "دبي" : "Dubai"}</span>
              </div>

              <dl className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
                {c.stats.map((s) => (
                  <div key={s.k} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <dt className="sr-only">{s.k}</dt>
                    <dd>
                      <span className="block text-xl font-bold text-brass">{km(s.v)}</span>
                      <span className="mt-1 block text-xs text-white/75">{s.k}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <p className="rounded-2xl bg-brass px-5 py-3 text-midnight">
                  <span className="text-sm font-semibold">{c.price.label} </span>
                  <span className="text-2xl font-bold">{c.price.value}</span>
                  <span className="block text-xs font-semibold">{c.price.note}</span>
                </p>
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
              </div>
              <p className="mt-6 text-xs text-white/55">
                {P.jeddah.caption} · {P.dubai.caption}
              </p>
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
        </div>
      </section>

      {/* Drive or fly */}
      <section aria-labelledby="dec-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dec-h" kicker={u.k.decide} title={c.decide.heading} intro={c.decide.intro} />
          <div className="mt-8 grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
              <h3 className="flex items-center gap-2 text-xl font-bold">
                <Car className="size-5 text-brass" aria-hidden="true" /> {c.decide.road.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.decide.road.items.map((x) => (
                  <li key={x} className="flex gap-3 text-white/90">
                    <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-sand p-6 text-ink sm:p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold">
                <Plane className="size-5 text-midnight rtl:-scale-x-100" aria-hidden="true" /> {c.decide.fly.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.decide.fly.items.map((x) => (
                  <li key={x} className="flex gap-3 text-ink-soft">
                    <X className="mt-0.5 size-5 shrink-0 text-midnight/60" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="text-ink-soft">{c.decide.note}</p>
            <a href={wa} className={WA_BTN}>
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-dubai" path={path} locale={locale} schema={ar} />

      {/* Other cars: ask for a price */}
      <section aria-labelledby="oth-h" className="bg-offwhite pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="oth-h" kicker={u.k.others} title={c.others.heading} intro={c.others.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_CARS.map((id) => {
              const v = FARE_VEHICLES[id];
              const name = ar ? v.nameAr : v.name;
              return (
                <li key={id} className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/10] bg-offwhite">
                    <Image src={v.photo.src} alt={ar ? v.altAr : v.photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-bold uppercase text-ink-muted">{ar ? v.kindAr : v.kind}</p>
                    <h3 className="mt-1 font-bold text-ink">{name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Users className="size-4 text-brass" aria-hidden="true" /> {ar ? `حتى ${v.seats} ركاب` : `Up to ${v.seats} passengers`}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Briefcase className="size-4 text-brass" aria-hidden="true" /> {bagsText(id, ar)}
                    </p>
                    <a href={whatsappLink(`${u.waAsk} ${v.name}`)} className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-95">
                      <MessageCircle className="size-4" aria-hidden="true" /> {c.others.ask}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* The day */}
      <section aria-labelledby="day-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="day-h" kicker={u.k.day} title={c.day.heading} intro={c.day.intro} />
          <ol className="mt-10 space-y-0">
            {c.day.items.map((it, i) => {
              const p = it.photo ? P[it.photo] : null;
              const last = i === c.day.items.length - 1;
              return (
                <li key={it.title} className="grid grid-cols-[5.5rem_1fr] gap-4 sm:grid-cols-[7rem_1fr]">
                  <div className="flex flex-col items-center">
                    <span className={`flex min-h-12 w-full items-center justify-center rounded-xl px-1 text-center text-sm font-bold ${i === 5 ? "bg-brass text-midnight" : "text-brass"}`} style={i === 5 ? undefined : { background: MID }}>
                      <Clock className="me-1 size-3.5 shrink-0" aria-hidden="true" />
                      {it.h}
                    </span>
                    {!last ? <span className="w-0.5 flex-1 bg-brass/40" aria-hidden="true" /> : null}
                  </div>
                  <div className={`min-w-0 ${last ? "" : "pb-8"}`}>
                    <p className="text-sm font-bold text-brass">
                      {km(it.km)} {ar ? "كم" : "km"}
                    </p>
                    <h3 className="text-xl font-bold text-ink">{it.title}</h3>
                    <p className="mt-1 text-ink-soft">{it.text}</p>
                    {p ? (
                      <figure className="m-0 mt-4 max-w-md">
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 28rem, 80vw" className="object-cover" />
                        </div>
                        <figcaption className="mt-1.5 text-xs text-ink-muted">{p.caption}</figcaption>
                      </figure>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Included + border */}
      <section aria-labelledby="inc-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="inc-h" kicker={u.k.included} title={c.included.heading} />
            <ul className="mt-6 space-y-3">
              {c.included.items.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-sm font-bold uppercase text-ink-muted">{u.notTitle}</h3>
            <ul className="mt-2 space-y-2">
              {c.included.not.map((x) => (
                <li key={x} className="flex gap-3 text-sm text-ink-soft">
                  <X className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <Head id="bd-h" kicker={u.k.border} title={c.border.heading} intro={c.border.intro} light />
            <ul className="mt-6 space-y-3">
              {c.border.items.map((x) => (
                <li key={x} className="flex gap-3 text-white/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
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
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {c.pickups.items.map((x) => {
              const p = P[x.photo];
              return (
                <li key={x.name} className="overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-bold text-brass">{x.km}</p>
                    <h3 className="mt-1 font-bold text-ink">{x.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{x.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} light />
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {c.drops.cards.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.name} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent p-4 pt-12">
                    <h3 className="font-bold leading-snug">{d.name}</h3>
                    <p className="text-sm font-bold text-brass">{d.km}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <h3 className="mt-8 text-sm font-bold uppercase text-white/60">{u.more}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {c.drops.more.map((m) => (
              <li key={m.name} className="rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15">
                <span className="font-semibold">{m.name}</span> <span className="text-brass">{m.km}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/70">{c.drops.note}</p>
          <a href={wa} className={`mt-6 ${WA_BTN}`}>
            <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
          </a>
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
