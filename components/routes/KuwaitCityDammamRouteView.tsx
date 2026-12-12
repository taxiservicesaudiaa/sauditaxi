import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, Check, ExternalLink, MapPin, MessageCircle, Quote, ShieldCheck, Stamp } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KCD, KCD_AR, KCD_PHOTOS, KCD_PHOTOS_AR, KCD_UI, KCD_UI_AR } from "@/data/kuwait-city-to-dammam-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/kuwait-city-to-dammam and its Arabic page (rebuilt 12 Dec 2026). "Road-trip postcards" layout: a full-bleed
 * Kuwait Towers hero with a facts dashboard; the day told as a story beside the form; a dark band of postcards that
 * drift from Kuwait to the Eastern Province with a car driving underneath; pickups across Kuwait; drop-off photo
 * cards; the two border posts face to face; fares and inclusions; a tick-box checklist; a bento of connecting trips;
 * booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function KuwaitCityDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/kuwait-city-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KCD_AR : KCD;
  const u = ar ? KCD_UI_AR : KCD_UI;
  const P = ar ? KCD_PHOTOS_AR : KCD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  const postcards = (hidden: boolean) =>
    c.journey.items.map((x, i) => {
      const p = x.photo ? P[x.photo] : null;
      return (
        <li key={`${hidden ? "b" : "a"}-${i}`} aria-hidden={hidden || undefined} className="relative w-64 shrink-0 sm:w-72">
          {p ? (
            <div className="overflow-hidden rounded-2xl bg-white p-2 pb-4 text-ink shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={p.src} alt={hidden ? "" : p.alt} fill sizes="288px" className="object-cover" />
              </div>
              <div className="px-2 pt-3">
                <p className="text-lg font-bold">{x.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.text}</p>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-dashed border-brass/70 bg-midnight-soft p-5 text-white shadow-xl">
              <Stamp className="size-10 text-brass" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold">{x.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{x.text}</p>
              </div>
            </div>
          )}
          <span className="absolute -top-3 end-3 rotate-3 rounded-md border border-dashed border-midnight/40 bg-brass px-2.5 py-1 text-xs font-bold text-midnight shadow">{x.km}</span>
        </li>
      );
    });

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/70 to-midnight/30" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-44">
          <Breadcrumbs items={crumbs} onDark />
          <p className={`mt-16 text-xs font-bold uppercase text-brass sm:mt-24 ${track}`}>{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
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
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 backdrop-blur lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-midnight/70 p-4 sm:p-5">
                <dt className="text-xs font-semibold text-brass">{f.k}</dt>
                <dd className="mt-1 text-xl font-bold">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-white/70">{f.s}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/55">{P.hero.caption}</p>
        </div>
      </section>

      {/* Story + form */}
      <section aria-labelledby="st-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <Head id="st-h" kicker={u.k.story} title={c.story.heading} />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">{c.summary}</p>
            {c.story.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 text-[17px] leading-relaxed text-ink-soft">{t}</p>
            ))}
            <blockquote className="mt-8 flex gap-4 rounded-3xl bg-sand p-6">
              <Quote className="size-8 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
              <p className="text-xl font-semibold leading-snug text-ink">{c.story.quote}</p>
            </blockquote>
          </div>
          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-hairline sm:p-6">
              <h2 className="text-lg font-bold tracking-tight text-ink">{c.formTitle}</h2>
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

      {/* Moving postcards */}
      <section aria-labelledby="jr-h" className="overflow-hidden py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="jr-h" kicker={u.k.journey} title={c.journey.heading} intro={c.journey.intro} light />
        </div>
        <div className="route-marquee-wrap mt-10 pt-4" role="region" tabIndex={0} aria-label={u.pause}>
          <ul className="route-marquee flex w-max items-stretch gap-6 px-6">
            {postcards(false)}
            {postcards(true)}
          </ul>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
          <div className="flex items-center justify-between text-xs font-bold text-brass">
            <span>{c.journey.items[0].title}</span>
            <span>{c.journey.items[4].title}</span>
          </div>
          <div className="relative mt-2 h-10">
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/15" />
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t-2 border-dashed border-brass/60" />
            <span className="route-drive absolute top-0 grid size-10 place-items-center rounded-full bg-brass text-midnight shadow-lg">
              <Car className="size-5 rtl:-scale-x-100" />
            </span>
          </div>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[26rem] text-[15px]">
                <thead className="bg-offwhite text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.area}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.km}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.time}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {c.pickups.rows.map((r) => (
                    <tr key={r.area}>
                      <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{r.area}</th>
                      <td className="px-4 py-3 font-bold text-midnight">{r.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-soft">{c.pickups.note}</p>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-4 self-center">
            {c.pickups.photos.map((k, i) => (
              <div key={k} className={i === 0 ? "col-span-2" : ""}>
                <Pic p={P[k]} ratio={i === 0 ? "aspect-[16/9]" : "aspect-square"} sizes="(min-width: 1024px) 40vw, 100vw" caption />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {c.dropoffs.cards.map((d) => {
              const p = P[d.photo];
              return (
                <li key={d.name} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline sm:flex-row">
                  <div className="relative aspect-[16/10] sm:aspect-auto sm:w-2/5">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 20vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-lg font-bold text-ink">{d.name}</span>
                      <span className="rounded-full bg-midnight px-3 py-0.5 text-sm font-bold text-brass">{d.km}</span>
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                    <Link href={href(d.link.href)} className={`mt-4 ${LINK}`}>
                      {d.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {c.dropoffs.more.map((m) => (
              <li key={m.name} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-hairline">
                <MapPin className="size-4 text-brass" aria-hidden="true" />
                <span className="font-semibold text-ink">{m.name}</span>
                <span className="text-ink-soft">{m.km}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Border */}
      <section aria-labelledby="bd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bd-h" kicker={u.k.border} title={c.border.heading} intro={c.border.intro} center />
          <div className="mt-10 grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            {c.border.posts.map((b, i) => (
              <div key={b.name} className={`min-w-0 rounded-3xl p-6 ${i === 0 ? "bg-offwhite ring-1 ring-hairline md:order-1" : "bg-midnight text-white md:order-3"}`}>
                <p className={`text-xs font-bold uppercase ${track} text-brass`}>{b.side}</p>
                <p className="mt-2 text-2xl font-bold">{b.name}</p>
                <p className={`mt-3 leading-relaxed ${i === 0 ? "text-ink-soft" : "text-white/85"}`}>{b.text}</p>
              </div>
            ))}
            <div className="grid place-items-center md:order-2" aria-hidden="true">
              <span className="grid size-12 place-items-center rounded-full bg-brass text-midnight">
                <ArrowRight className="size-5 rotate-90 md:rotate-0 rtl:md:-scale-x-100" />
              </span>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl bg-sand p-6">
            <p className="flex items-center gap-2 font-bold text-ink">
              <ShieldCheck className="size-5 text-brass" aria-hidden="true" /> {c.border.driverTitle}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {c.border.driver.map((d) => (
                <li key={d} className="flex gap-2 text-ink-soft">
                  <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">{c.border.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="kuwait-city-to-dammam" path={path} locale={locale} schema={ar} />

      {/* Included */}
      <section aria-labelledby="in-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="in-h" kicker={u.k.included} title={c.included.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.included.items.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-semibold text-ink">{c.included.pay}</p>
        </div>
      </section>

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} light />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {c.checklist.groups.map((g) => (
              <fieldset key={g.title} className="min-w-0 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <legend className="sr-only">{g.title}</legend>
                <p aria-hidden="true" className="text-lg font-bold text-brass">{g.title}</p>
                <ul className="mt-4 space-y-3">
                  {g.items.map((t) => (
                    <li key={t}>
                      <label className="flex cursor-pointer gap-3">
                        <input type="checkbox" className="peer mt-1 size-5 shrink-0 accent-brass" />
                        <span className="leading-relaxed text-white/90 peer-checked:text-white/45 peer-checked:line-through">{t}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {c.checklist.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
                  {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/65">{c.checklist.note}</p>
        </div>
      </section>

      {/* Connections bento */}
      <section aria-labelledby="cn-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cn-h" kicker={u.k.connections} title={c.connections.heading} intro={c.connections.intro} />
          <div className="mt-10 grid gap-5 lg:grid-cols-4 lg:grid-rows-2">
            <Link href={href(c.connections.feature.href)} className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white lg:col-span-2 lg:row-span-2">
              <Image src={P[c.connections.feature.photo].src} alt={P[c.connections.feature.photo].alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" aria-hidden="true" />
              <span className="w-fit rounded-full bg-brass px-3 py-1 text-xs font-bold text-midnight">{c.connections.feature.tag}</span>
              <span className="mt-3 flex items-center gap-2 text-2xl font-bold">
                {c.connections.feature.title} <ArrowRight className="size-5 transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-2 max-w-md text-white/85">{c.connections.feature.text}</span>
            </Link>
            {c.connections.cards.map((x, i) => {
              const p = P[x.photo];
              return (
                <Link key={x.href} href={href(x.href)} className={`group relative isolate flex min-h-[12rem] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white ${i === 2 ? "lg:col-span-2" : ""}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 100vw" className="-z-10 object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/55 to-transparent" aria-hidden="true" />
                  <span className="text-xs font-bold text-brass">{x.tag}</span>
                  <span className="mt-1 text-lg font-bold">{x.title}</span>
                  <span className="mt-1 text-sm text-white/85">{x.text}</span>
                </Link>
              );
            })}
          </div>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.connections.tickets.map((t) => (
              <li key={t.href}>
                <Link href={href(t.href)} className="group flex h-full flex-col rounded-2xl border border-dashed border-brass bg-offwhite p-4 transition hover:bg-sand">
                  <span className="flex items-center gap-2 text-sm font-bold text-ink">
                    {t.from} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" /> {t.to}
                  </span>
                  <span className="mt-1 text-sm text-ink-soft">{t.text}</span>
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
                <p className="grid size-9 place-items-center rounded-full bg-midnight text-sm font-bold text-brass">{i + 1}</p>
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
