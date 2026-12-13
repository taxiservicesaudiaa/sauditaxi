import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Clock, ExternalLink, MapPin, MessageCircle, RotateCcw, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KHD, KHD_AR, KHD_PHOTOS, KHD_PHOTOS_AR, KHD_UI, KHD_UI_AR } from "@/data/khobar-to-dammam-route";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/khobar-to-dammam and its Arabic page (rebuilt 13 Dec 2026). "Up the coast" layout: a Marjan Island hero with
 * the price and WhatsApp beside the form; Dammam destinations as ticket stubs with measured distances; a pickup photo
 * strip across Khobar and Dhahran; a train section for Dammam station; fares; checklist beside the ride back; round
 * photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

export function KhobarDammamRouteView({ faqs, crumbs, locale = "en", path = "/routes/khobar-to-dammam" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KHD_AR : KHD;
  const u = ar ? KHD_UI_AR : KHD_UI;
  const P = ar ? KHD_PHOTOS_AR : KHD_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marjan.src} alt={P.marjan.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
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
              <p className="mt-5 text-xs text-white/55">{P.marjan.caption}</p>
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

      {/* Destination tickets */}
      <section aria-labelledby="tk-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tk-h" kicker={u.k.tickets} title={c.tickets.heading} intro={c.tickets.intro} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {c.tickets.items.map((t) => (
              <li key={t.place} className="flex min-w-0 overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                <div className="flex w-28 shrink-0 flex-col items-center justify-center bg-midnight px-3 py-5 text-center text-white sm:w-32">
                  <span className="text-2xl font-bold text-brass">{t.km}</span>
                  <span className="mt-1 text-xs text-white/75">{t.time}</span>
                </div>
                <div className="min-w-0 border-s-2 border-dashed border-hairline p-5">
                  <p className="text-[11px] font-bold uppercase text-ink-muted">{c.tickets.from}</p>
                  <h3 className="mt-1 flex items-start gap-2 text-lg font-bold text-ink">
                    <MapPin className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {t.place}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{t.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {c.tickets.timing}
          </p>
        </div>
      </section>

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {c.pickups.items.map((p) => {
              const ph = P[p.photo];
              return (
                <li key={p.title} className="relative isolate aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[3/4]">
                  <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/75 to-transparent p-5 pt-20 text-white">
                    <h3 className="text-lg font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm text-white/85">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Train */}
      <section aria-labelledby="tr-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <TrainFront className="size-4" aria-hidden="true" /> {u.k.train}
            </p>
            <h2 id="tr-h" className="mt-2 text-3xl font-bold">{c.train.heading}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/85">{c.train.text}</p>
            <a href={c.train.source.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass underline underline-offset-4">
              {c.train.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="min-w-0 rounded-3xl bg-white/5 p-6 ring-1 ring-white/15">
            <p className="font-bold text-white">{c.train.alt.text}</p>
            <ul className="mt-4 space-y-3">
              {c.train.alt.links.map((l) => (
                <li key={l.href}>
                  <Link href={href(l.href)} className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-white/15">
                    {l.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="khobar-to-dammam" path={path} locale={locale} schema={ar} />

      {/* Checklist + ride back */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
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
          <div className="min-w-0 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline lg:self-start">
            <div className="relative aspect-[16/9]">
              <Image src={P.lawns.src} alt={P.lawns.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <RotateCcw className="size-4" aria-hidden="true" /> {u.k.back}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">{c.back.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.back.text}</p>
              <Link href={href(c.back.link.href)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-midnight/90">
                {c.back.link.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <p className="mt-4 text-xs text-ink-muted">{P.lawns.caption}</p>
            </div>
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
