import Link from "next/link";
import { ArrowRight, Baby, ExternalLink, MessageCircle, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { Q2R, Q2R_AR, Q2R_PHOTOS, Q2R_PHOTOS_AR, Q2R_UI, Q2R_UI_AR } from "@/data/doha-to-riyadh-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, LIGHT_HERO_PAD, lightHeroBg, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/doha-to-riyadh and its Arabic page (rebuilt 10 Dec 2026). "Comparison" layout: a light
 * split hero with a framed Riyadh photo and an in-short strip, the two options as a comparison
 * table, vehicle fares, a kilometre ladder from Doha, Riyadh drop-off cards beside KAFD, Doha
 * pickup, Abu Samra / Salwa and documents, day tips and return, booking, FAQs and the quote panel.
 * Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";

export function DohaRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/doha-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? Q2R_AR : Q2R;
  const u = ar ? Q2R_UI_AR : Q2R_UI;
  const P = ar ? Q2R_PHOTOS_AR : Q2R_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";

  return (
    <>
      {/* Light split hero */}
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--sand)")}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{c.intro}</p>
            <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-hairline">
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{u.inShort}</p>
              <dl className="mt-2 grid grid-cols-3 gap-3">
                {c.short.map((x) => (
                  <div key={x.k} className="min-w-0">
                    <dt className="text-xs text-ink-muted">{x.k}</dt>
                    <dd className="mt-0.5 text-sm font-bold text-ink">{x.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#compare" className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight">
                <Send className="size-4" aria-hidden="true" /> {u.options}
              </a>
              <a href={whatsappLink(u.wa)} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:brightness-95">
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
          </div>
          <Pic p={P.skyline} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" priority caption />
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" aria-labelledby="cmp-h" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="cmp-h" kicker={u.k.compare} title={c.compare.heading} intro={c.compare.intro} />
          <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-hairline">
            <table className="w-full table-fixed text-sm sm:text-base">
              <caption className="sr-only">{c.compare.heading}</caption>
              <thead>
                <tr>
                  <td className="w-[28%] bg-offwhite sm:w-1/4" />
                  {c.compare.cols.map((col, i) => (
                    <th key={col.tag} scope="col" className={`p-4 text-start align-top sm:p-5 ${i === 1 ? "text-white" : "bg-sand text-ink"}`} style={i === 1 ? { background: MID } : undefined}>
                      <span className={`block text-xs font-bold uppercase text-brass ${track}`}>{col.tag}</span>
                      <span className="mt-1 block font-bold leading-snug">{col.title}</span>
                      <span className="mt-2 block">
                        <span className={`text-xs font-semibold ${i === 1 ? "text-white/70" : "text-ink-soft"}`}>{u.from} </span>
                        <span className="text-2xl font-bold sm:text-3xl">{col.price}</span>
                        <span className="text-xs font-semibold"> {u.sar}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((r) => (
                  <tr key={r.k} className="border-t border-hairline">
                    <th scope="row" className="bg-offwhite p-4 text-start align-top text-xs font-semibold text-ink-muted sm:p-5 sm:text-sm">{r.k}</th>
                    <td className="p-4 align-top text-ink sm:p-5">{r.a}</td>
                    <td className="border-s border-hairline p-4 align-top text-ink sm:p-5">{r.b}</td>
                  </tr>
                ))}
                <tr className="border-t border-hairline">
                  <td className="bg-offwhite" />
                  {c.compare.cols.map((col) => (
                    <td key={col.tag} className="p-4 sm:p-5">
                      <a href={whatsappLink(`${u.wa} ${col.title}`)} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:brightness-95 sm:text-sm">
                        <MessageCircle className="size-4" aria-hidden="true" /> {u.book}
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{c.compare.note}</p>
        </div>
      </section>

      <RouteVehicleFares slug="doha-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* Kilometre ladder */}
      <section aria-labelledby="km-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="km-h" kicker={u.k.road} title={c.milestones.heading} intro={c.milestones.intro} />
            <ol className="mt-8 space-y-3">
              {c.milestones.items.map((m, i) => (
                <li key={m.title} className="grid grid-cols-[5.5rem_1fr] items-start gap-4 rounded-2xl bg-offwhite p-4">
                  <span className={`rounded-xl px-2 py-2 text-center text-lg font-bold ${i === 1 || i === 2 ? "bg-brass text-midnight" : "text-white"}`} style={i === 1 || i === 2 ? undefined : { background: MID }}>
                    <bdi dir="ltr">{m.km}</bdi>
                    <span className="block text-[11px] font-semibold opacity-80">{ar ? "كم" : "km"}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink">{m.title}</h3>
                    <p className="text-sm text-ink-soft">{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 space-y-6 lg:pt-20">
            <Pic p={P.doha} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <div className="rounded-3xl bg-sand p-6">
              <h2 className="text-xl font-bold tracking-tight text-ink">{c.pickup.heading}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{c.pickup.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Riyadh drop-offs */}
      <section aria-labelledby="ryd-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8">
          <div className="min-w-0">
            <Head id="ryd-h" kicker={u.k.drop} title={c.riyadh.heading} intro={c.riyadh.intro} light />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {c.riyadh.items.map((d) => (
                <li key={d.name} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="font-semibold">{d.name}</p>
                  <p className="text-xs text-white/60">{d.note}</p>
                  <p className="mt-2 text-sm">
                    <span className="font-bold text-brass">{d.km}</span> <span className="text-white/75">· {d.time}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <Pic p={P.kafd} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
        </div>
      </section>

      {/* Border + documents */}
      <section aria-labelledby="bord-h" className="bg-offwhite py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="bord-h" kicker={u.k.border} title={c.border.heading} />
            {c.border.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-soft">{p}</p>
            ))}
            <div className="mt-6">
              <Pic p={P.gulf} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
            </div>
          </div>
          <div className="min-w-0 self-start rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{c.documents.heading}</h2>
            <ul className="mt-4 space-y-3">
              {c.documents.items.map((d) => (
                <li key={d} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {c.documents.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">
                    {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">{c.documents.note}</p>
          </div>
        </div>
      </section>

      {/* Tips + return */}
      <section aria-labelledby="tips-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="tips-h" kicker={u.k.tips} title={ar ? "قبل أن تنطلق" : "Before you set off"} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.tips.map((t) => (
              <li key={t.title} className="border-s-4 border-brass ps-4">
                <h3 className="font-bold text-ink">{t.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-sand p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-ink">{c.ret.heading}</h2>
              <p className="mt-1 text-ink-soft">{c.ret.text}</p>
            </div>
            <Link href={L(c.ret.href)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-sm font-bold text-white hover:bg-brass hover:text-midnight">
              {c.ret.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: MID }}>{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {u.chips.map((l) => (
              <Chip key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-white" />

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={u.wa}
            waLabel={u.waLabel}
            form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message }}
          />
        </div>
      </section>
    </>
  );
}
