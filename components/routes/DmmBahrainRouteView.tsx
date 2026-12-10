import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, Clock, ExternalLink, MessageCircle, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { DMB, DMB_AR, DMB_PHOTOS, DMB_PHOTOS_AR, DMB_UI, DMB_UI_AR } from "@/data/dammam-airport-to-bahrain-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/dammam-airport-to-bahrain (rebuilt 10 Dec 2026). "Departures board" layout: the DMM
 * terminal hero with a board of Bahrain destinations, the vehicle fares, a landing-to-door
 * timeline beside the causeway photo, what to send and delay handling (DMM rules), the one-car
 * points, Passport Island and documents, city and return links, FAQs and the quote panel.
 */

const MID = "#0b1726";

export function DmmBahrainRouteView({ faqs, crumbs, locale = "en", path = "/routes/dammam-airport-to-bahrain" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? DMB_AR : DMB;
  const u = ar ? DMB_UI_AR : DMB_UI;
  const P = ar ? DMB_PHOTOS_AR : DMB_PHOTOS;
  const WA = u.wa;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";
  return (
    <>
      {/* Hero with departures board */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.hero.src} alt={P.hero.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className={`absolute inset-0 -z-10 ${ar ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-midnight via-midnight/80 to-midnight/40`} aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 flex items-center gap-2 text-xs font-bold uppercase text-brass ${ar ? "" : "tracking-[0.2em]"}`}>
              <Plane className="size-4" aria-hidden="true" /> {c.kicker}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#fares" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> {u.seePrices}
              </a>
              <a href={whatsappLink(WA)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> {u.waFlight}
              </a>
            </div>
            <p className="mt-6 text-xs text-white/55">{P.hero.caption}</p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl bg-black/70 ring-1 ring-white/15 backdrop-blur">
            <div className="flex items-center justify-between bg-brass px-5 py-3 text-midnight">
              <p className={`text-sm font-bold uppercase ${ar ? "" : "tracking-[0.2em]"}`}>{c.board.title}</p>
              <p className={`text-xs font-bold uppercase ${ar ? "" : "tracking-widest"}`}>{u.boardTo}</p>
            </div>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{u.boardCaption}</caption>
              <thead>
                <tr className={`text-[11px] uppercase text-white/50 ${ar ? "" : "tracking-widest"}`}>
                  <th scope="col" className="px-5 pb-1 pt-3 text-start font-semibold">{u.cols.to}</th>
                  <th scope="col" className="px-3 pb-1 pt-3 text-end font-semibold">{u.cols.road}</th>
                  <th scope="col" className="px-5 pb-1 pt-3 text-end font-semibold">{u.cols.drive}</th>
                </tr>
              </thead>
              <tbody className={ar ? "" : "font-mono"}>
                {c.board.rows.map((r) => (
                  <tr key={r.to} className="border-t border-white/10">
                    <th scope="row" className={`px-5 py-2.5 text-start font-bold uppercase text-white ${ar ? "" : "tracking-wide"}`}>{r.to}</th>
                    <td className="px-3 py-2.5 text-end text-brass">{r.km}</td>
                    <td className="px-5 py-2.5 text-end text-white/85">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-white/10 px-5 py-3 text-xs text-white/60">{c.board.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="dammam-airport-to-bahrain" path={path} locale={locale} schema={ar} />

      {/* Landing-to-door timeline */}
      <section aria-labelledby="tl-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="tl-h" kicker={u.k.journey} title={c.timeline.heading} intro={c.timeline.intro} />
            <ol className="mt-8 border-s-2 border-hairline">
              {c.timeline.items.map((s) => (
                <li key={s.title} className="relative pb-7 ps-7 last:pb-0">
                  <span className="absolute -start-[9px] top-1 size-4 rounded-full bg-brass ring-4 ring-white" aria-hidden="true" />
                  <p className={`text-xs font-bold uppercase text-brass ${track}`}>{s.km}</p>
                  <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                  <p className="text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 space-y-6 lg:pt-16">
            <Pic p={P.border} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            <Pic p={P.bay} ratio="aspect-[2/1]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* What to send + delays */}
      <section aria-labelledby="send-h" className="bg-sand py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
            <Head id="send-h" kicker={u.k.booking} title={c.send.heading} />
            <ul className="mt-5 space-y-3">
              {c.send.items.map((x) => (
                <li key={x} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <a href={whatsappLink(WA)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:brightness-95">
              <MessageCircle className="size-4" aria-hidden="true" /> {u.sendWa}
            </a>
          </div>
          <div className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Clock className="size-4" aria-hidden="true" /> {u.k.delays}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.delays.heading}</h2>
            <p className="mt-4 leading-relaxed text-white/85">{c.delays.text}</p>
          </div>
        </div>
      </section>

      {/* One car points */}
      <section aria-labelledby="why-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="why-h" kicker={u.k.why} title={u.whyTitle} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.map((p) => (
              <li key={p.title} className="border-t-2 border-brass pt-4">
                <h3 className="font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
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
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip href={L(u.chips.causeway.href)} label={u.chips.causeway.label} />
              <Chip href={L(u.chips.airport.href)} label={u.chips.airport.label} />
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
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

      {/* City + return */}
      <section aria-label={u.relatedLabel} className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[c.city, c.ret].map((x) => (
            <div key={x.href} className="min-w-0 rounded-3xl bg-sand p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{x.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{x.text}</p>
              <Link href={L(x.href)} className="mt-4 inline-flex items-center gap-1 font-semibold text-midnight hover:text-brass">
                {x.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="flex gap-3 rounded-2xl bg-offwhite p-4 text-ink ring-1 ring-hairline">
            <Baby className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" /> {c.childSeats}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {u.chips.related.map((l) => (
              <Chip key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle} kicker={u.k.faq} bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={c.cta.heading}
            text={c.cta.text}
            bg={MID}
            wa={WA}
            waLabel={u.waLabel}
            form={{ serviceType: u.form.serviceType, route: u.form.route, pickup: u.form.pickup, dropoff: u.form.dropoff, messagePlaceholder: u.form.message, flight: "always" }}
          />
        </div>
      </section>
    </>
  );
}
