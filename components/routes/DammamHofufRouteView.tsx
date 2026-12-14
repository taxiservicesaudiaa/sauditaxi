import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, ExternalLink, MapPin, MessageCircle, Palmtree, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DHF, DHF_AR, DHF_PHOTOS, DHF_PHOTOS_AR, DHF_UI, DHF_UI_AR } from "@/data/dammam-to-hofuf-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/dammam-to-hofuf and its Arabic page (rebuilt 14 Dec 2026). "A day in the oasis" layout: a palm-grove hero
 * with the price and WhatsApp beside the form; the road as three points on a midnight band with starting distances
 * across the Dammam area; drop-offs in Al-Ahsa as photo rows; a day visit as three timed cards (two rides); fares with
 * an "ask us" note for other cars; car or train beside a checklist; round photo links; booking; FAQs; quote panel.
 * Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";

export function DammamHofufRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-to-hofuf" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DHF_AR : DHF;
  const u = ar ? DHF_UI_AR : DHF_UI;
  const P = ar ? DHF_PHOTOS_AR : DHF_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.palms.src} alt={P.palms.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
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
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75">{c.summary}</p>
              <p className="mt-5 text-xs text-white/55">{P.palms.caption}</p>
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

      {/* Road in three points */}
      <section aria-labelledby="rd-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rd-h" kicker={u.k.road} title={c.road.heading} intro={c.road.intro} />
          <div className="mt-10 rounded-3xl bg-midnight p-6 text-white sm:p-10">
            <ol className="relative grid gap-8 sm:grid-cols-3 sm:gap-4">
              <span className="absolute bottom-4 start-[15px] top-4 w-0.5 border-s-2 border-dashed border-brass/50 sm:bottom-auto sm:end-[16%] sm:start-[16%] sm:top-[15px] sm:h-0 sm:w-auto sm:border-s-0 sm:border-t-2" aria-hidden="true" />
              {c.road.points.map((p, i) => (
                <li key={p.place} className="relative flex gap-4 sm:flex-col sm:items-center sm:text-center">
                  <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ring-4 ring-midnight ${i === 1 ? "bg-white/20 text-white" : "bg-brass text-midnight"}`}>{i + 1}</span>
                  <div>
                    <p className="text-3xl font-bold text-brass">{p.km}</p>
                    <p className="mt-1 text-lg font-bold">{p.place}</p>
                    <p className="text-sm text-white/70">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="font-bold">{c.road.fromHeading} <span className="text-sm font-normal text-white/60">{c.road.fromNote}</span></p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {c.road.from.map((f) => (
                  <li key={f.place} className="rounded-full bg-white/10 px-4 py-2 text-sm">
                    {f.place} <span className="font-bold text-brass">{f.km}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Drop-offs */}
      <section aria-labelledby="dr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
          <ul className="mt-8 divide-y divide-hairline overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
            {c.dropoffs.rows.map((r) => {
              const p = r.photo ? P[r.photo] : null;
              return (
                <li key={r.place} className="flex items-center gap-4 p-4 sm:p-5">
                  {p ? (
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
                      <Image src={p.src} alt={p.alt} fill sizes="64px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-offwhite ring-1 ring-hairline">
                      <MapPin className="size-6 text-brass" aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-ink">{r.place}</p>
                    <p className="text-sm text-ink-soft">{r.time}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-midnight px-3 py-1 text-sm font-bold text-brass">{r.km}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* A day in the oasis */}
      <section aria-labelledby="dy-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dy-h" kicker={u.k.day} title={c.day.heading} intro={c.day.intro} />
          <ol className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.day.blocks.map((b, i) => {
              const p = P[b.photo];
              return (
                <li key={b.title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  <div className="relative aspect-[16/10]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-midnight px-3 py-1 text-xs font-bold text-brass">
                      {i === 1 ? <Palmtree className="size-3.5" aria-hidden="true" /> : <Car className="size-3.5" aria-hidden="true" />} {b.time}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{b.text}</p>
                    {"href" in b && b.href ? (
                      <Link href={href(b.href)} className={`mt-auto pt-3 ${LINK}`}>
                        {b.linkLabel} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-xs text-ink-muted">{c.day.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-to-hofuf" path={path} locale={locale} schema={ar} />
      <div className="bg-offwhite pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a href={wa} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline transition hover:ring-brass">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-[#128C7E]" aria-hidden="true" /> {c.askCars}
          </a>
        </div>
      </div>

      {/* Train + checklist */}
      <section aria-labelledby="tr-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline lg:self-start">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <TrainFront className="size-4" aria-hidden="true" /> {u.k.train}
            </p>
            <h2 id="tr-h" className="mt-2 text-2xl font-bold text-ink">{c.train.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className={`mt-4 ${LINK}`}>
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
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
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="rl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rl-h" kicker={u.k.related} title={c.related.heading} center />
          <ul className="mt-10 flex flex-wrap justify-center gap-8">
            {c.related.items.map((s) => {
              const p = P[s.photo];
              return (
                <li key={s.href}>
                  <Link href={href(s.href)} className="group flex w-36 flex-col items-center text-center">
                    <span className="relative size-32 overflow-hidden rounded-full ring-4 ring-sand transition group-hover:ring-brass">
                      <Image src={p.src} alt={p.alt} fill sizes="128px" className="object-cover" />
                    </span>
                    <span className="mt-3 font-bold text-ink group-hover:text-brass">{s.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {c.related.chips.map((ch) => (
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
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <p className="text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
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
