import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Car, Check, Clock, ExternalLink, MessageCircle, Moon, ShieldCheck, Table2 } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { M2D, M2D_AR, M2D_DESTS, M2D_MATRIX, M2D_PATH, M2D_PHOTOS, M2D_PHOTOS_AR, M2D_STRETCHES, M2D_TOTAL, M2D_UI, M2D_UI_AR } from "@/data/manama-to-dammam-route";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/manama-to-dammam and its Arabic page (rebuilt 27 Dec 2026). "70 km in four stretches": a Dammam Corniche
 * hero with the form and a stretch bar; five quick facts; the road in four stretches (photo, km range, real road
 * names); a pickup × destination distance table; fares; entering Saudi Arabia; arrival notes; one car door to door;
 * return and related; booking; FAQs; quote panel. Copy: data/manama-to-dammam-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
/** Stretch bar shades, darkest for the sea crossing. */
const SHADE: Record<string, string> = { manama: "bg-sand", causeway: "bg-brass", ring: "bg-sand", dammam: "bg-white" };
const ONE_CAR_ICONS = [Car, ShieldCheck, Moon, Clock];

export function ManamaDammamRouteView({ faqs, crumbs, locale = "en", path = M2D_PATH }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? M2D_AR : M2D;
  const u = ar ? M2D_UI_AR : M2D_UI;
  const P = ar ? M2D_PHOTOS_AR : M2D_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero: Dammam Corniche */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.marjan.src} alt={P.marjan.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/40 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#distances" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <Table2 className="size-4" aria-hidden="true" /> {u.table}
                </a>
              </div>

              {/* Stretch bar */}
              <div className="mt-10 max-w-xl">
                <p className={`text-xs font-bold uppercase text-white/60 ${track}`}>{c.strip.label}</p>
                <div className="mt-3 flex h-3 overflow-hidden rounded-full ring-1 ring-white/20" aria-hidden="true">
                  {M2D_STRETCHES.map((s) => (
                    <span key={s.id} className={`${SHADE[s.id]} ${s.id === "causeway" ? "" : "opacity-80"} border-e border-[#0b1726] last:border-e-0`} style={{ width: `${((s.to - s.from) / M2D_TOTAL) * 100}%` }} />
                  ))}
                </div>
                <ol className="mt-2 flex text-xs">
                  {M2D_STRETCHES.map((s) => (
                    <li key={s.id} className="min-w-0 pe-2" style={{ width: `${((s.to - s.from) / M2D_TOTAL) * 100}%` }}>
                      <span className={`block font-bold leading-tight ${s.id === "causeway" ? "text-brass" : "text-white"}`}>{c.stretches.items[s.id].name}</span>
                      <span className="mt-0.5 block text-white/60"><bdi dir="ltr">{s.from}–{s.to}</bdi></span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-4 text-xs text-white/50">{P.marjan.caption}</p>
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

      {/* Facts */}
      <section className="border-b border-hairline bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-hairline sm:grid-cols-5">
          {c.facts.map((f) => (
            <li key={f.k} className="bg-white px-4 py-5 sm:px-6">
              <span className="block text-xs text-ink-muted">{f.k}</span>
              <span className="mt-1 block text-lg font-black text-ink">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Four stretches */}
      <section aria-labelledby="st-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="st-h" kicker={u.k.stretches} title={c.stretches.heading} intro={c.stretches.intro} />
          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {M2D_STRETCHES.map((s, i) => {
              const it = c.stretches.items[s.id];
              const ph = P[s.photo];
              const sea = s.id === "causeway";
              return (
                <li key={s.id} className={`flex min-w-0 flex-col overflow-hidden rounded-3xl ring-1 ${sea ? "bg-midnight text-white ring-midnight" : "bg-white ring-hairline"}`}>
                  <figure className="relative aspect-[16/7] shrink-0">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 34rem, 100vw" className="object-cover" />
                    <span className="absolute start-4 top-4 flex size-10 items-center justify-center rounded-full bg-midnight text-lg font-black text-brass ring-2 ring-white/70" aria-hidden="true">{i + 1}</span>
                    <figcaption className="absolute bottom-0 end-0 rounded-ss-xl bg-black/55 px-2.5 py-1 text-[11px] text-white/85">{ph.caption}</figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className={`text-xl font-bold ${sea ? "text-white" : "text-ink"}`}>{it.name}</h3>
                      <span className={`rounded-full px-3 py-0.5 text-sm font-bold tabular-nums ${sea ? "bg-brass text-midnight" : "bg-sand text-ink"}`}>{u.kmRange(s.from, s.to)}</span>
                    </div>
                    <p className={`mt-2 text-sm font-semibold ${sea ? "text-brass" : "text-ink-muted"}`}>{it.roads}</p>
                    <p className={`mt-3 leading-relaxed ${sea ? "text-white/80" : "text-ink-soft"}`}>{it.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Distance table */}
      <section id="distances" aria-labelledby="mx-h" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="mx-h" kicker={u.k.matrix} title={c.matrix.heading} intro={c.matrix.intro} />
          <div className="mt-8 overflow-x-auto rounded-3xl ring-1 ring-hairline">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="bg-midnight text-white">
                  <th scope="col" className="px-4 py-3 text-start text-xs font-semibold text-white/60">{c.matrix.corner}</th>
                  {M2D_DESTS.map((d) => (
                    <th key={d} scope="col" className="px-4 py-3 text-start font-bold">{c.matrix.dests[d]}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {M2D_MATRIX.map((row, i) => (
                  <tr key={row.id} className={i === 0 ? "bg-sand/50" : "odd:bg-white even:bg-offwhite"}>
                    <th scope="row" className="px-4 py-3 text-start font-bold text-ink">{c.matrix.pickups[row.id as keyof typeof c.matrix.pickups]}</th>
                    {M2D_DESTS.map((d) => (
                      <td key={d} className="px-4 py-3 text-ink">
                        <span className="block font-bold tabular-nums">{u.km(row.cells[d][0])}</span>
                        <span className="block text-xs text-ink-muted tabular-nums">{u.min(row.cells[d][1])}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
            {c.matrix.note}
            <Link href={href(c.matrix.airport.href)} className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
              {c.matrix.airport.label} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Fares */}
      <div className="bg-sand/40">
        <RouteVehicleFares slug="manama-to-dammam" path={path} locale={locale} schema={ar} />
        <div className="mx-auto -mt-6 max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">{c.fares.note}</p>
        </div>
      </div>

      {/* Entering Saudi Arabia */}
      <section aria-labelledby="en-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
          <div className="min-w-0">
            <Head id="en-h" kicker={u.k.entry} title={c.entry.heading} intro={c.entry.intro} light />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {c.entry.items.map((it) => (
                <li key={it.title} className="flex gap-3 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <span className="block font-bold">{it.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{it.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/65">{c.entry.note}</p>
            <p className="mt-2 text-sm font-semibold text-brass">{c.entry.privacy}</p>
          </div>
          <aside className="min-w-0 space-y-4">
            <figure>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={P.satellite.src} alt={P.satellite.alt} fill sizes="(min-width: 1024px) 22rem, 100vw" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-white/50">{P.satellite.caption}</figcaption>
            </figure>
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-wider"}`}>{u.k.sources}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {c.entry.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-brass">
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Arrival + one car */}
      <section aria-labelledby="ar-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ar-h" kicker={u.k.arrive} title={c.arrive.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.arrive.items.map((a) => (
              <li key={a.k} className="rounded-2xl border-t-4 border-brass bg-offwhite p-5">
                <span className="block text-xs font-semibold text-ink-muted">{a.k}</span>
                <span className="mt-1 block text-2xl font-black text-ink">{a.v}</span>
                <span className="mt-2 block text-sm text-ink-soft">{a.d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <Head id="oc-h" kicker={u.k.oneCar} title={c.oneCar.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.oneCar.points.map((p, i) => {
                const Icon = ONE_CAR_ICONS[i];
                return (
                  <li key={p.title} className="rounded-2xl p-5 ring-1 ring-hairline">
                    <Icon className="size-6 text-brass" aria-hidden="true" />
                    <span className="mt-3 block font-bold text-ink">{p.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{p.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Return + related */}
      <section aria-labelledby="rl-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 rounded-3xl bg-midnight p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.k.back}</p>
              <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
              <p className="mt-2 max-w-2xl text-white/80">{c.back.text}</p>
            </div>
            <Link href={href(c.back.link.href)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              {c.back.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14">
            <Head id="rl-h" kicker={u.k.related} title={c.related.heading} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.related.items.map((r) => (
                <li key={r.href}>
                  <Link href={href(r.href)} className="group block h-full overflow-hidden rounded-2xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={P[r.photo].src} alt={P[r.photo].alt} fill sizes="(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {r.label} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.related.chips.map((ch) => (
                <li key={ch.href}>
                  <Link href={href(ch.href)} className="inline-flex items-center gap-1.5 rounded-full border border-brass bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand/50">
                    {ch.label} <ArrowRight className="size-3.5 text-brass rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="how-h" className="bg-sand py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-black text-brass" aria-hidden="true">{i + 1}</span>
                <span className="mt-3 block font-bold text-ink">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/70 p-4 text-ink">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {u.childSeats}
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={u.wa} waLabel={u.waLabel} form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message, flight: "airport" }} />
        </div>
      </section>
    </>
  );
}
