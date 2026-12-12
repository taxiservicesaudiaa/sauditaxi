import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, ExternalLink, MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { JTM, JTM_AR, JTM_PHOTOS, JTM_PHOTOS_AR, JTM_UI, JTM_UI_AR } from "@/data/jeddah-to-makkah-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/jeddah-to-makkah and its Arabic page (rebuilt 12 Dec 2026). "The hour to the Haram" layout: a dark hero
 * with a clock-face dial of the drive in minutes; summary beside the form; pickups across Jeddah with a photo
 * column; the ihram question for people in Jeddah; four ways people use the trip; arriving at the Haram; fares; a
 * tick-box checklist; a rack of tilted postcard links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export function JeddahToMakkahRouteView({ faqs, crumbs, locale = "en", path = "/routes/jeddah-to-makkah" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? JTM_AR : JTM;
  const u = ar ? JTM_UI_AR : JTM_UI;
  const P = ar ? JTM_PHOTOS_AR : JTM_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const total = c.dial.marks[c.dial.marks.length - 1].min;
  const R = 80;
  const circ = 2 * Math.PI * R;

  return (
    <>
      {/* Hero with dial */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/90 to-midnight/60 rtl:bg-gradient-to-l" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_26rem]">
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
              <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
            </div>
            <figure className="mx-auto w-full max-w-sm" aria-labelledby="dial-cap">
              <div className="relative">
                <svg viewBox="0 0 200 200" className="w-full" aria-hidden="true">
                  <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
                  <circle cx="100" cy="100" r={R} fill="none" stroke="#c8a96b" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${circ * 0.9} ${circ}`} transform="rotate(-90 100 100)" />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const a = (i / 12) * 2 * Math.PI - Math.PI / 2;
                    return <line key={i} x1={100 + 94 * Math.cos(a)} y1={100 + 94 * Math.sin(a)} x2={100 + 98 * Math.cos(a)} y2={100 + 98 * Math.sin(a)} stroke="rgba(255,255,255,0.35)" strokeWidth="1" />;
                  })}
                  {c.dial.marks.map((mk, i) => {
                    const a = (mk.min / total) * 2 * Math.PI * 0.9 - Math.PI / 2;
                    return (
                      <g key={mk.label}>
                        <circle cx={100 + R * Math.cos(a)} cy={100 + R * Math.sin(a)} r="9" fill={i === c.dial.marks.length - 1 ? "#ffffff" : MID} stroke="#c8a96b" strokeWidth="2" />
                        <text x={100 + R * Math.cos(a)} y={100 + R * Math.sin(a) + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill={i === c.dial.marks.length - 1 ? MID : "#c8a96b"}>{i + 1}</text>
                      </g>
                    );
                  })}
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <p>
                    <span className="block text-4xl font-bold">{c.dial.center.v}</span>
                    <span className="text-sm text-white/70">{c.dial.center.s}</span>
                  </p>
                </div>
              </div>
              <figcaption id="dial-cap" className="mt-2 text-center text-sm font-semibold text-brass">{c.dial.heading}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dial legend + form */}
      <section aria-labelledby="dl-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
          <div className="min-w-0">
            <Head id="dl-h" kicker={u.k.dial} title={c.dial.heading} intro={c.dial.intro} />
            <ol className="mt-8 space-y-3">
              {c.dial.marks.map((mk, i) => (
                <li key={mk.label} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${i === c.dial.marks.length - 1 ? "bg-brass text-midnight" : "bg-midnight text-brass"}`}>{i + 1}</span>
                  <div className="min-w-0">
                    <p className="font-bold text-ink">
                      {mk.label} <span className="ms-2 text-sm font-semibold text-brass">{i === 0 ? "0" : `≈${mk.min}`} {u.min}</span>
                    </p>
                    <p className="mt-0.5 text-sm text-ink-soft">{mk.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">{c.summary}</p>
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

      {/* Pickups */}
      <section aria-labelledby="pk-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="pk-h" kicker={u.k.pickups} title={c.pickups.heading} intro={c.pickups.intro} />
            <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-hairline">
              <table className="w-full min-w-[26rem] text-[15px]">
                <thead className="bg-sand text-ink">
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
          <div className="grid min-w-0 content-start gap-4">
            {c.pickups.photos.map((k) => (
              <Pic key={k} p={P[k]} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 38vw, 100vw" caption />
            ))}
          </div>
        </div>
      </section>

      {/* Ihram */}
      <section aria-labelledby="ih-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="ih-h" kicker={u.k.ihram} title={c.ihram.heading} light />
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{c.ihram.text}</p>
            <a href={c.ihram.source.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass underline decoration-brass/50 underline-offset-4">
              {c.ihram.source.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <ul className="grid gap-3">
            {c.ihram.items.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ways */}
      <section aria-labelledby="wy-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="wy-h" kicker={u.k.ways} title={c.ways.heading} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.ways.items.map((w, i) => (
              <li key={w.title} className="flex min-w-0 flex-col rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <p className="text-4xl font-bold text-brass/60">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-bold text-ink">{w.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{w.text}</p>
                {w.link ? (
                  <Link href={href(w.link.href)} className={`mt-4 ${LINK}`}>
                    {w.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Arriving */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Pic p={P[c.arrive.photo]} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{c.arrive.text}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="jeddah-to-makkah" path={path} locale={locale} schema={ar} />

      {/* Checklist */}
      <section aria-labelledby="ck-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="ck-h" kicker={u.k.checklist} title={c.checklist.heading} intro={c.checklist.intro} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {c.checklist.items.map((t) => (
              <li key={t}>
                <label className="flex h-full cursor-pointer gap-3 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <input type="checkbox" className="peer mt-0.5 size-5 shrink-0 accent-brass" />
                  <span className="text-ink peer-checked:text-ink-muted peer-checked:line-through">{t}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Postcard rack */}
      <section aria-labelledby="rk-h" className="overflow-hidden bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="rk-h" kicker={u.k.rack} title={c.rack.heading} intro={c.rack.intro} />
          <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {c.rack.cards.map((card, i) => {
              const p = P[card.photo];
              return (
                <li key={card.href} className={`${TILT[i % TILT.length]} transition hover:rotate-0`}>
                  <Link href={href(card.href)} className="group block rounded-2xl bg-white p-2 pb-4 shadow-lg ring-1 ring-hairline">
                    <span className="relative block aspect-[3/4] overflow-hidden rounded-xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    </span>
                    <span className="mt-3 block px-2 text-xs font-bold text-brass">{card.tag}</span>
                    <span className="flex items-center gap-1 px-2 font-bold text-ink group-hover:text-brass">
                      {card.title} <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap gap-3">
            {c.rack.chips.map((ch) => (
              <li key={ch.href}>
                <Link href={href(ch.href)} className="inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brass">
                  {ch.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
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
                <p className="grid size-9 place-items-center rounded-full border-2 border-brass text-sm font-bold text-midnight">{i + 1}</p>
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
