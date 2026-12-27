import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeftRight, Baby, Car, Check, Clock, ExternalLink, MessageCircle, Moon, Repeat, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { Q2K, Q2K_AR, Q2K_BORDER, Q2K_DROPS, Q2K_PATH, Q2K_PHOTOS, Q2K_PHOTOS_AR, Q2K_PICKUPS, Q2K_SEGMENTS, Q2K_TOTAL, Q2K_UI, Q2K_UI_AR } from "@/data/doha-to-al-khobar-route";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/doha-to-al-khobar and its Arabic page (rebuilt 27 Dec 2026). "One road, two ways to ride it": a Khobar
 * Corniche hero with the two options and the form; five quick facts; the 331 km drawn as a ruler with two tracks (car
 * change at the border vs one car all the way); Doha pickups and Eastern Province drop-offs with measured distances;
 * fares; the Abu Samra–Salwa crossing and documents; Qatar vs Saudi Arabia at a glance; on the day; return and related;
 * booking; FAQs; quote panel. Copy: data/doha-to-al-khobar-route.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const SEG_SHADE: Record<string, string> = { qatar: "bg-sand", border: "bg-brass", coast: "bg-sand/60", khobar: "bg-midnight" };
const DAY_ICONS = [Clock, Moon, Repeat, Users];
const pct = (km: number) => `${(km / Q2K_TOTAL) * 100}%`;

export function DohaKhobarRouteView({ faqs, crumbs, locale = "en", path = Q2K_PATH }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? Q2K_AR : Q2K;
  const u = ar ? Q2K_UI_AR : Q2K_UI;
  const P = ar ? Q2K_PHOTOS_AR : Q2K_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);

  return (
    <>
      {/* Hero: Khobar Corniche */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.lawns.src} alt={P.lawns.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1726] via-[#0b1726]/90 to-[#0b1726]/45 rtl:bg-gradient-to-l" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>

              {/* The two options */}
              <ul className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
                {c.options.map((o) => (
                  <li key={o.id} className={`rounded-2xl p-4 ring-1 ${o.id === "same" ? "bg-brass text-midnight ring-brass" : "bg-white/10 ring-white/25 backdrop-blur-sm"}`}>
                    <span className={`flex items-center gap-2 text-xs font-bold uppercase ${ar ? "" : "tracking-wider"} ${o.id === "same" ? "text-midnight/70" : "text-brass"}`}>
                      {o.id === "same" ? <Car className="size-4" aria-hidden="true" /> : <ArrowLeftRight className="size-4" aria-hidden="true" />} {o.tag}
                    </span>
                    <span className="mt-1 block font-bold leading-snug">{o.title}</span>
                    <span className={`mt-0.5 block text-xs ${o.id === "same" ? "text-midnight/70" : "text-white/65"}`}>{o.car}</span>
                    <span className="mt-2 block text-sm">
                      {u.from} <span className="text-2xl font-black tabular-nums">{o.price}</span> {u.sar}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
                </a>
                <a href="#options" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  <ArrowLeftRight className="size-4" aria-hidden="true" /> {u.compareBtn}
                </a>
              </div>
              <p className="mt-6 text-xs text-white/50">{P.lawns.caption}</p>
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
            <li key={f.k} className="bg-white px-4 py-5 last:col-span-2 sm:px-6 sm:last:col-span-1">
              <span className="block text-xs text-ink-muted">{f.k}</span>
              <span className="mt-1 block text-lg font-black text-ink">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Two tracks */}
      <section id="options" aria-labelledby="tr-h" className="scroll-mt-24 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tr-h" kicker={u.k.tracks} title={c.tracks.heading} intro={c.tracks.intro} />

          <div className="mt-10 rounded-3xl bg-white p-5 ring-1 ring-hairline sm:p-8">
            {/* Ruler */}
            <div className="flex h-4 overflow-hidden rounded-full" aria-hidden="true">
              {Q2K_SEGMENTS.map((s) => (
                <span key={s.id} className={`${SEG_SHADE[s.id]} border-e-2 border-white last:border-e-0`} style={{ width: pct(s.to - s.from) }} />
              ))}
            </div>
            <div className="relative mt-1 h-5 text-[11px] font-semibold text-ink-muted tabular-nums" aria-hidden="true">
              {[0, 98, 121, 284].map((k) => (
                <span key={k} className="absolute -translate-x-1/2 rtl:translate-x-1/2" style={{ insetInlineStart: pct(k) }}>
                  {k === 0 ? "" : k}
                </span>
              ))}
              <span className="absolute end-0">{Q2K_TOTAL}</span>
            </div>
            <p className="text-xs text-ink-muted">{c.tracks.scale}</p>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Q2K_SEGMENTS.map((s, i) => {
                const it = c.tracks.segments[s.id];
                return (
                  <li key={s.id} className="flex gap-3">
                    <span className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${s.id === "khobar" ? "bg-midnight text-brass" : s.id === "border" ? "bg-brass text-midnight" : "bg-sand text-ink"}`} aria-hidden="true">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink">{it.name}</span>
                      <span className="block text-xs font-semibold text-ink-muted tabular-nums"><bdi dir="ltr">{s.from}–{s.to}</bdi> {ar ? "كم" : "km"}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{it.text}</span>
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Tracks */}
            <div className="mt-10 space-y-8">
              {c.tracks.rows.map((r) => {
                const change = r.id === "change";
                return (
                  <div key={r.id} className={`rounded-2xl p-5 sm:p-6 ${change ? "bg-offwhite" : "bg-midnight text-white"}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className={`text-lg font-bold ${change ? "text-ink" : "text-white"}`}>{r.title}</h3>
                      <span className={`rounded-full px-3 py-0.5 text-sm font-bold ${change ? "bg-sand text-ink" : "bg-brass text-midnight"}`}>{r.price}</span>
                    </div>
                    <div className="relative mt-6 h-3" aria-hidden="true">
                      {change ? (
                        <>
                          <span className="absolute inset-y-0 start-0 rounded-s-full bg-brass" style={{ width: pct(Q2K_BORDER) }} />
                          <span className="absolute inset-y-0 end-0 rounded-e-full bg-midnight/80" style={{ insetInlineStart: pct(Q2K_BORDER) }} />
                          <span className="absolute -top-2 h-7 w-1 -translate-x-1/2 rounded bg-white ring-2 ring-ink rtl:translate-x-1/2" style={{ insetInlineStart: pct(Q2K_BORDER) }} />
                        </>
                      ) : (
                        <span className="absolute inset-0 rounded-full bg-brass" />
                      )}
                    </div>
                    {change ? (
                      <div className="mt-3 grid grid-cols-[30%_1fr] gap-3 text-sm">
                        <span className="font-semibold text-ink">{r.a}</span>
                        <span className="text-ink">
                          <span className="block text-xs font-bold uppercase text-brass">{r.mark}</span>
                          <span className="font-semibold">{r.b}</span>
                        </span>
                      </div>
                    ) : (
                      <p className="mt-3 text-sm font-semibold text-white">{r.a}</p>
                    )}
                    <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                      {r.points.map((pt) => (
                        <li key={pt} className={`flex gap-2 text-sm ${change ? "text-ink-soft" : "text-white/80"}`}>
                          <Check className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-ink-soft">{c.tracks.note}</p>
          </div>
        </div>
      </section>

      {/* Pickups and drop-offs */}
      <section aria-labelledby="pl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Head id="pl-h" kicker={u.k.places} title={c.places.heading} intro={c.places.intro} />
            <figure className="hidden lg:block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={P.doha.src} alt={P.doha.alt} fill sizes="20rem" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.doha.caption}</figcaption>
            </figure>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl p-6 text-white" style={{ background: MID }}>
              <h3 className="text-lg font-bold">{c.places.pickupTitle}</h3>
              <p className="text-xs text-white/60">{c.places.pickupNote}</p>
              <ul className="mt-4 divide-y divide-white/10">
                {Q2K_PICKUPS.map((p) => (
                  <li key={p.id} className="flex items-baseline justify-between gap-3 py-2.5">
                    <span className="font-semibold">{c.places.pickups[p.id]}</span>
                    <span className="shrink-0 text-sm tabular-nums">
                      <span className="font-bold text-brass">{u.km(p.km)}</span> <span className="text-white/60">· {u.time(p.min)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-offwhite p-6 ring-1 ring-hairline">
              <h3 className="text-lg font-bold text-ink">{c.places.dropTitle}</h3>
              <p className="text-xs text-ink-muted">{c.places.dropNote}</p>
              <ul className="mt-4 divide-y divide-hairline">
                {Q2K_DROPS.map((d) => (
                  <li key={d.id} className={`flex items-baseline justify-between gap-3 py-2.5 ${d.id === "corniche" ? "font-bold" : ""}`}>
                    <span className="font-semibold text-ink">{c.places.drops[d.id]}</span>
                    <span className="shrink-0 text-sm tabular-nums">
                      <span className="font-bold text-ink">{u.km(d.km)}</span> <span className="text-ink-muted">· {u.time(d.min)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-5 text-sm text-ink-soft">{c.places.tip}</p>
        </div>
      </section>

      {/* Fares */}
      <div className="bg-sand/40">
        <RouteVehicleFares slug="doha-to-al-khobar" path={path} locale={locale} schema={ar} />
        <div className="mx-auto -mt-6 max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">{c.fares.note}</p>
        </div>
      </div>

      {/* Border */}
      <section aria-labelledby="bd-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[22rem_1fr] lg:px-8">
          <aside className="min-w-0 space-y-4">
            <figure>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={P.gulf.src} alt={P.gulf.alt} fill sizes="(min-width: 1024px) 22rem, 100vw" className="object-cover" />
              </span>
              <figcaption className="mt-2 text-xs text-ink-muted">{P.gulf.caption}</figcaption>
            </figure>
            <div className="rounded-3xl bg-midnight p-5 text-white">
              <p className={`text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-wider"}`}>{u.k.sources}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {c.border.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-brass">
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="min-w-0">
            <Head id="bd-h" kicker={u.k.border} title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p} className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{p}</p>
            ))}
            <h3 className="mt-8 text-lg font-bold text-ink">{c.border.docsTitle}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.border.docs.map((d) => (
                <li key={d.title} className="flex gap-3 rounded-2xl border-s-4 border-brass bg-offwhite p-4">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <span className="block font-bold text-ink">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{d.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">{c.border.note}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{c.border.privacy}</p>
          </div>
        </div>
      </section>

      {/* At a glance + on the day */}
      <section aria-labelledby="gl-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Head id="gl-h" kicker={u.k.glance} title={c.compare.heading} light />
            <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-white/15">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/10">
                    {c.compare.cols.map((h, i) => (
                      <th key={i} scope="col" className="px-4 py-3 text-start font-bold text-brass">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {c.compare.rows.map((r) => (
                    <tr key={r.k}>
                      <th scope="row" className="px-4 py-3 text-start font-semibold text-white/70">{r.k}</th>
                      <td className="px-4 py-3">{r.a}</td>
                      <td className="px-4 py-3">{r.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="min-w-0">
            <Head id="dy-h" kicker={u.k.day} title={c.day.heading} light />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.day.items.map((d, i) => {
                const Icon = DAY_ICONS[i];
                return (
                  <li key={d.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                    <Icon className="size-5 text-brass" aria-hidden="true" />
                    <span className="mt-2 block font-bold">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{d.text}</span>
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
          <div className="flex flex-col gap-5 rounded-3xl bg-brass p-6 text-midnight sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="min-w-0">
              <p className={`text-xs font-bold uppercase text-midnight/70 ${track}`}>{u.k.back}</p>
              <h2 className="mt-2 text-2xl font-bold">{c.back.heading}</h2>
              <p className="mt-2 max-w-2xl text-midnight/80">{c.back.text}</p>
            </div>
            <Link href={href(c.back.link.href)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-midnight">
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
