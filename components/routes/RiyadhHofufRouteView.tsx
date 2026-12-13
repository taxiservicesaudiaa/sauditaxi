import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RHF, RHF_AR, RHF_PHOTOS, RHF_PHOTOS_AR, RHF_UI, RHF_UI_AR } from "@/data/riyadh-to-hofuf-route";
import { FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { QuoteForm } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/site";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * /routes/riyadh-to-hofuf and its Arabic page (rebuilt 13 Dec 2026). "Into the oasis" layout: a palm-grove hero with
 * the price and WhatsApp beside the form; the drive as a to-scale bar of three stretches with photos; drop-offs across
 * Al-Ahsa and pickups across Riyadh; a photo wall of Hofuf's heritage sites; fares; car or train; a checklist; round
 * photo links; booking; FAQs; quote panel. Brand palette only.
 */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass";
const BAR_BG = ["bg-midnight text-white", "bg-brass text-midnight", "bg-sand text-ink ring-1 ring-hairline"];

export function RiyadhHofufRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-hofuf" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RHF_AR : RHF;
  const u = ar ? RHF_UI_AR : RHF_UI;
  const P = ar ? RHF_PHOTOS_AR : RHF_PHOTOS;
  const track = ar ? "" : "tracking-[0.18em]";
  const wa = whatsappLink(u.wa);
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const totalKm = c.bar.legs.reduce((s, l) => s + l.km, 0);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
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
              <p className="mt-5 text-xs text-white/55">{P.hero.caption}</p>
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

      {/* To-scale bar */}
      <section aria-labelledby="br-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Head id="br-h" kicker={u.k.bar} title={c.bar.heading} intro={c.bar.intro} />
            <p className="rounded-full bg-midnight px-4 py-2 text-sm font-bold text-brass">{c.bar.total}</p>
          </div>
          <div className="mt-10 flex h-16 w-full overflow-hidden rounded-2xl" aria-hidden="true">
            {c.bar.legs.map((l, i) => (
              <div key={l.label} className={`flex min-w-0 items-center justify-center px-2 text-center text-xs font-bold sm:text-sm ${BAR_BG[i]}`} style={{ width: `${(l.km / totalKm) * 100}%` }}>
                <span className="truncate">{l.km} {c.bar.unit}</span>
              </div>
            ))}
          </div>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {c.bar.legs.map((l, i) => {
              const p = l.photo ? P[l.photo] : null;
              return (
                <li key={l.label} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-offwhite ring-1 ring-hairline">
                  {p ? (
                    <div className="relative aspect-[16/10]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="grid aspect-[16/10] place-items-center bg-brass/90">
                      <span className="text-5xl font-bold text-midnight">{l.km}</span>
                    </div>
                  )}
                  <div className="p-5">
                    <p className="flex items-center gap-2 text-xs font-bold text-brass">
                      <span className={`inline-block size-3 rounded-sm ${BAR_BG[i]}`} aria-hidden="true" /> {String(i + 1).padStart(2, "0")} · {l.km} {c.bar.unit}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-ink">{l.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{l.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Drop-offs + from Riyadh */}
      <section aria-labelledby="dr-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="dr-h" kicker={u.k.dropoffs} title={c.dropoffs.heading} intro={c.dropoffs.intro} />
            <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-hairline">
              <table className="w-full min-w-[24rem] text-[15px]">
                <thead className="bg-offwhite text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.place}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.km}</th>
                    <th scope="col" className="px-4 py-3 text-start font-semibold">{u.th.time}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {c.dropoffs.rows.map((r) => (
                    <tr key={r.place}>
                      <th scope="row" className="px-4 py-3 text-start font-medium text-ink">{r.place}</th>
                      <td className="px-4 py-3 font-bold text-midnight">{r.km}</td>
                      <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-midnight p-6 text-white lg:self-start">
            <h3 className="text-lg font-bold text-brass">{c.dropoffs.from.heading}</h3>
            <ul className="mt-4 divide-y divide-white/10">
              {c.dropoffs.from.rows.map((r) => (
                <li key={r.place} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="text-white/85">{r.place}</span>
                  <span className="font-bold text-brass">{r.km}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Photo wall */}
      <section aria-labelledby="wl-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="wl-h" kicker={u.k.wall} title={c.wall.heading} intro={c.wall.intro} />
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {c.wall.items.map((w, i) => {
              const p = P[w.photo];
              return (
                <li key={w.title} className={`relative isolate overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto" : i === 3 ? "col-span-2 aspect-[16/7]" : "aspect-square"}`}>
                  <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="-z-10 object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent p-4 pt-14 text-white">
                    <p className="font-bold">{w.title}</p>
                    <p className="mt-1 text-xs text-white/85 sm:text-sm">{w.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link href={href(c.wall.link.href)} className={LINK}>
              {c.wall.link.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <p className="text-xs text-ink-muted">{c.wall.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-hofuf" path={path} locale={locale} schema={ar} />

      {/* Train + checklist */}
      <section aria-labelledby="tr-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline">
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
