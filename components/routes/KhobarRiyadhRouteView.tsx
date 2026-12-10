import Image from "next/image";
import { Baby, Clock, MessageCircle, Plane, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { KHR, KHR_AR, KHR_PHOTOS, KHR_PHOTOS_AR, KHR_UI, KHR_UI_AR } from "@/data/khobar-to-riyadh-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/khobar-to-riyadh and its Arabic page (rebuilt 10 Dec 2026). "Planner" layout: a dark hero
 * over the Kingdom Centre with a "when to leave Khobar" card, the vehicle fares, the early-start
 * story beside At-Turaif, Riyadh destinations as an arrivals table, the airport section, other
 * Eastern Province pickups and events (in-sentence links), booking, FAQs and the quote panel.
 * Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";

export function KhobarRiyadhRouteView({ faqs, crumbs, locale = "en", path = "/routes/khobar-to-riyadh" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? KHR_AR : KHR;
  const u = ar ? KHR_UI_AR : KHR_UI;
  const P = ar ? KHR_PHOTOS_AR : KHR_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";

  return (
    <>
      {/* Hero with leave-by planner */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.kingdom.src} alt={P.kingdom.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className={`absolute inset-0 -z-10 ${ar ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-midnight via-midnight/85 to-midnight/50`} aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8 lg:pt-40">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} onDark />
            <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#fares" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
                <Send className="size-4" aria-hidden="true" /> {u.seePrices}
              </a>
              <a href={whatsappLink(u.wa)} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:border-brass hover:text-brass">
                <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
              </a>
            </div>
            <p className="mt-6 text-xs text-white/55">{P.kingdom.caption}</p>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-6 text-ink shadow-xl sm:p-7">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Clock className="size-4" aria-hidden="true" /> {u.k.planner}
            </p>
            <h2 className="mt-2 text-xl font-bold tracking-tight">{c.planner.title}</h2>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="text-xs text-ink-muted">
                  <th scope="col" className="pb-2 text-start font-semibold">{u.need}</th>
                  <th scope="col" className="pb-2 text-end font-semibold">{u.leave}</th>
                </tr>
              </thead>
              <tbody>
                {c.planner.rows.map((r) => (
                  <tr key={r.need} className="border-t border-hairline">
                    <td className="py-3 pe-3">{r.need}</td>
                    <td className="py-3 text-end font-bold text-midnight">
                      <bdi>{r.leave}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-ink-muted">{c.planner.note}</p>
          </div>
        </div>
      </section>

      <RouteVehicleFares slug="khobar-to-riyadh" path={path} locale={locale} schema={ar} />

      {/* The early start */}
      <section aria-labelledby="open-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <Pic p={P.turaif} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption />
          <div className="min-w-0">
            <Head id="open-h" kicker={u.k.open} title={c.open.heading} />
            {c.open.paras.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                <InlineLinks text={p} ar={ar} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Arrivals table */}
      <section aria-labelledby="arr-h" className="bg-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="arr-h" kicker={u.k.drop} title={c.riyadh.heading} intro={c.riyadh.intro} />
          <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
            <table className="w-full text-start text-sm sm:text-base">
              <caption className="sr-only">{c.riyadh.heading}</caption>
              <tbody>
                {c.riyadh.items.map((d, i) => (
                  <tr key={d.name} className={i ? "border-t border-hairline" : ""}>
                    <th scope="row" className="p-4 text-start align-top sm:px-6">
                      <span className="block font-bold text-ink">{d.name}</span>
                      <span className="text-xs font-normal text-ink-muted">{d.note}</span>
                    </th>
                    <td className="whitespace-nowrap p-4 text-end align-top font-bold text-midnight sm:px-6">{d.km}</td>
                    <td className="whitespace-nowrap p-4 text-end align-top text-ink-soft sm:px-6">{d.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Flying out of Riyadh */}
      <section aria-labelledby="fly-h" className="py-16 text-white" style={{ background: MID }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="min-w-0">
            <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
              <Plane className="size-4" aria-hidden="true" /> {u.k.flight}
            </p>
            <h2 id="fly-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.flight.heading}</h2>
            {c.flight.paras.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4 leading-relaxed text-white/85">
                <InlineLinks text={p} ar={ar} light />
              </p>
            ))}
          </div>
          <Pic p={P.airport} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" caption light />
        </div>
      </section>

      {/* Other pickups + events */}
      <section aria-label={u.k.pickups} className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[c.pickups, c.events].map((x, i) => (
            <div key={x.heading} className={`min-w-0 rounded-3xl p-6 sm:p-8 ${i ? "bg-offwhite ring-1 ring-hairline" : "bg-sand"}`}>
              <p className={`text-xs font-bold uppercase text-brass ${track}`}>{i ? u.k.events : u.k.pickups}</p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">{x.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                <InlineLinks text={x.text} ar={ar} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section aria-labelledby="how-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="how-h" kicker={u.k.booking} title={u.stepsTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-s-4 border-brass bg-white p-5">
                <span className="text-sm font-bold text-brass">0{i + 1}</span>
                <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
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
