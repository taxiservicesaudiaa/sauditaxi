import Image from "next/image";
import { Baby, MessageCircle, Send } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import type { Faq } from "@/data/faqs";
import { RKH, RKH_AR, RKH_PHOTOS, RKH_PHOTOS_AR, RKH_UI, RKH_UI_AR } from "@/data/riyadh-to-khobar-route";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { Chip, FaqList, Head, Pic, QuotePanel } from "@/components/makkah/kit";
import { InlineLinks } from "@/components/routes/InlineLinks";
import { RouteVehicleFares } from "@/components/routes/RouteVehicleFares";
import { whatsappLink } from "@/lib/site";

/**
 * /routes/riyadh-to-khobar and its Arabic page (rebuilt 10 Dec 2026). "Story" layout: a full-bleed
 * Corniche hero with three stat chips, the vehicle fares, the journey told in three numbered chapters
 * with in-sentence links (an editorial column beside a sticky photo), Khobar and Dhahran drop-offs as
 * a ruled list over the Water Tower, a "going further" note, who takes the trip, booking, FAQs and the
 * quote panel. Brand palette only; logical spacing for the Arabic page.
 */

const MID = "#0b1726";

export function RiyadhKhobarRouteView({ faqs, crumbs, locale = "en", path = "/routes/riyadh-to-khobar" }: { faqs: Faq[]; crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? RKH_AR : RKH;
  const u = ar ? RKH_UI_AR : RKH_UI;
  const P = ar ? RKH_PHOTOS_AR : RKH_PHOTOS;
  const L = (href: string) => (ar ? getArPathForEnPathLight(href) ?? href : href);
  const track = ar ? "" : "tracking-[0.18em]";

  return (
    <>
      {/* Full-bleed Corniche hero */}
      <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden text-white" style={{ background: MID }}>
        <Image src={P.lawns.src} alt={P.lawns.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/30" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-32 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} onDark />
          <p className={`mt-6 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{c.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {c.chips.map((x) => (
              <li key={x.k} className="rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/25 backdrop-blur">
                <span className="font-bold text-brass">{x.k}</span> <span className="text-white/85">{x.v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#fares" className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:bg-white">
              <Send className="size-4" aria-hidden="true" /> {u.seePrices}
            </a>
            <a href={whatsappLink(u.wa)} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:brightness-95">
              <MessageCircle className="size-4" aria-hidden="true" /> {u.whatsapp}
            </a>
          </div>
          <p className="mt-6 text-xs text-white/55">{P.lawns.caption}</p>
        </div>
      </section>

      <RouteVehicleFares slug="riyadh-to-khobar" path={path} locale={locale} schema={ar} />

      {/* The story in three chapters */}
      <section aria-labelledby="story-h" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div className="min-w-0">
            <Head id="story-h" kicker={u.k.story} title={u.storyTitle} />
            <div className="mt-10 space-y-12">
              {c.story.map((ch, i) => (
                <article key={ch.title} className="relative ps-16">
                  <span className="absolute start-0 top-0 flex size-11 items-center justify-center rounded-full text-lg font-bold text-midnight ring-2 ring-brass">{i + 1}</span>
                  <p className={`text-xs font-bold uppercase text-brass ${track}`}>{ch.kicker}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">{ch.title}</h3>
                  {ch.paras.map((p) => (
                    <p key={p.slice(0, 30)} className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                      <InlineLinks text={p} ar={ar} />
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Pic p={P.ithra} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 35vw, 100vw" caption />
          </div>
        </div>
      </section>

      {/* Drop-offs over the Water Tower */}
      <section aria-labelledby="drop-h" className="relative isolate overflow-hidden py-16 text-white" style={{ background: MID }}>
        <Image src={P.tower.src} alt={P.tower.alt} fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="drop-h" kicker={u.k.drops} title={c.drops.heading} intro={c.drops.intro} light />
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {c.drops.items.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-lg font-semibold">{d.name}</span>
                <span className="shrink-0 text-end">
                  <span className="font-bold text-brass">{d.km}</span>
                  <span className="ms-3 text-sm text-white/70">{d.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/50">{P.tower.caption}</p>
        </div>
      </section>

      {/* Going further */}
      <section aria-labelledby="fur-h" className="bg-sand py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Head id="fur-h" kicker={u.k.further} title={c.further.heading} />
          {c.further.paras.map((p) => (
            <p key={p.slice(0, 30)} className="mt-5 text-[17px] leading-relaxed text-ink-soft">
              <InlineLinks text={p} ar={ar} />
            </p>
          ))}
        </div>
      </section>

      {/* Who takes the trip */}
      <section aria-labelledby="who-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="who-h" kicker={u.k.who} title={c.who.heading} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.who.items.map((w, i) => (
              <li key={w.title} className={`rounded-3xl p-6 ${i % 2 ? "text-white" : "bg-offwhite text-ink ring-1 ring-hairline"}`} style={i % 2 ? { background: MID } : undefined}>
                <h3 className="font-bold">{w.title}</h3>
                <p className={`mt-2 text-sm ${i % 2 ? "text-white/80" : "text-ink-soft"}`}>{w.text}</p>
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
                <span className="text-3xl font-bold text-brass">{i + 1}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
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
