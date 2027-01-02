import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Briefcase, Car, Check, MessageCircle, PlaneTakeoff, Users, X } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { FaqList, Head, QuotePanel } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { FC_AR, FC_EN, FC_GROUPS, FC_PATH } from "@/data/flight-cancelled";
import { FARE_VEHICLES, bagsText, type VehicleId } from "@/data/route-vehicle-fares";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/** /flight-cancelled-transfers (EN + AR, new 2 Jan 2027). Content and owner notes: data/flight-cancelled.ts. */

const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";
const CARS: VehicleId[] = ["camry", "fortuner", "yukon", "staria", "hiace"];
/** Rows on the hero board: one cancelled departure and the drive that replaces it. */
const BOARD: [string, string, string][] = [
  ["riyadh", "riyadh-airport-to-dammam", "riyadh-to-bahrain"],
  ["dammam", "dammam-airport-to-bahrain", "dammam-airport-to-doha"],
  ["jeddah", "jeddah-airport-to-taif", "jeddah-airport-to-madinah"],
];

export function FlightCancelledView({ crumbs, locale = "en", path = FC_PATH }: { crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? FC_AR : FC_EN;
  const href = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const wa = whatsappLink(c.waMessage);
  const url = absoluteUrl(path);
  const track = ar ? "" : "tracking-[0.18em]";
  const groups = FC_GROUPS;
  const alt = (gid: string, slug: string) => groups.find((g) => g.id === gid)?.alts.find((x) => x.slug === slug);

  return (
    <>
      <SchemaScript schema={breadcrumbSchema(crumbs)} />
      <SchemaScript
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: c.h1,
          description: c.metaDescription,
          inLanguage: ar ? "ar" : "en",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
          dateModified: "2027-01-02",
        }}
      />
      <SchemaScript
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: c.h1,
          serviceType: ar ? "نقل خاص إلى مطار بديل" : "Private transfer to an alternative airport",
          description: c.metaDescription,
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: ["Saudi Arabia", "Bahrain", "Qatar", "United Arab Emirates", "Kuwait"].map((name) => ({ "@type": "Country", name })),
          availableChannel: { "@type": "ServiceChannel", serviceUrl: url },
        }}
      />
      <SchemaScript schema={faqSchema(c.faqs)} />

      {/* Hero: departures board + form */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="pointer-events-none absolute -end-40 -top-40 -z-10 size-[34rem] rounded-full border border-brass/15" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <p className={`flex items-center gap-2 text-xs font-bold uppercase text-brass ${track}`}>
                <PlaneTakeoff className="size-4" aria-hidden="true" /> {c.kicker}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsapp}
                </a>
                <a href="#alternatives" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  {c.altBtn} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-10 max-w-xl overflow-hidden rounded-2xl bg-black/30 ring-1 ring-white/10">
                <p className={`border-b border-white/10 px-4 py-2.5 text-xs font-bold uppercase text-brass ${track}`}>{c.board.title}</p>
                <ul className={`divide-y divide-white/10 text-sm ${ar ? "" : "font-mono"}`}>
                  {BOARD.map(([gid, s1, s2]) => {
                    const g = groups.find((x) => x.id === gid)!;
                    return [s1, s2].map((s) => {
                      const x = alt(gid, s)!;
                      return (
                        <li key={s} className="grid grid-cols-[3.2rem_1fr_auto] items-center gap-3 px-4 py-2.5">
                          <span className="font-mono font-bold text-white">{g.code}</span>
                          <span className="min-w-0 truncate">
                            <span className="text-white/45 line-through decoration-brass/70">{c.board.cancelled}</span>
                            <span className="mx-2 text-brass" aria-hidden="true">{ar ? "←" : "→"}</span>
                            <span className="font-mono font-bold text-white">{x.code}</span>
                            <span className="text-white/60"> {ar ? x.toAr : x.to}</span>
                          </span>
                          <span className="text-end text-xs text-white/70">
                            <Car className="me-1 inline size-3.5 text-brass" aria-hidden="true" />
                            {ar ? x.timeAr : x.time}
                          </span>
                        </li>
                      );
                    });
                  })}
                </ul>
                <p className="border-t border-white/10 px-4 py-2 text-[11px] text-white/50">{c.board.note}</p>
              </div>
            </div>

            <div id="quote" className="min-w-0 scroll-mt-28 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
              <h2 className="text-lg font-bold tracking-tight">{c.formTitle}</h2>
              <p className="mt-1 text-sm text-ink-muted">{c.formNote}</p>
              <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
                <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {c.whatsapp}
              </a>
              <div className="mt-4">
                <QuoteForm serviceType={c.form.serviceType} messagePlaceholder={c.form.message} flightField="always" twoColumn={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="border-b border-hairline bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-hairline sm:grid-cols-4">
          {c.facts.map((f) => (
            <li key={f.k} className="bg-white px-4 py-5 sm:px-6">
              <span className="block text-xs text-ink-muted">{f.k}</span>
              <span className="mt-1 block text-lg font-bold text-ink">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="steps-h" kicker={ar ? "خطوة بخطوة" : "Step by step"} title={c.steps.heading} intro={c.steps.intro} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((s, i) => (
              <li key={s.t} className="relative rounded-2xl bg-white p-6 ring-1 ring-hairline">
                <span className="flex size-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-brass">{i + 1}</span>
                <h3 className="mt-4 font-bold text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Alternative airports */}
      <section id="alternatives" aria-labelledby="alt-h" className="scroll-mt-28 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="alt-h" kicker={ar ? "المطارات البديلة" : "Alternative airports"} title={c.alts.heading} intro={c.alts.intro} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {groups.map((g) => (
              <article key={g.id} className="overflow-hidden rounded-2xl ring-1 ring-hairline">
                <header className="flex items-center justify-between gap-3 bg-midnight px-5 py-4 text-white">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="rounded-md bg-brass px-2 py-1 font-mono text-xs font-bold text-midnight">{g.code}</span>
                    <h3 className="min-w-0 font-bold">{ar ? g.fromAr : g.from}</h3>
                  </div>
                  {g.airportPath ? (
                    <Link href={href(g.airportPath)} className="shrink-0 text-xs font-semibold text-white/70 underline decoration-brass underline-offset-2 hover:text-brass">
                      {c.alts.airportPage}
                    </Link>
                  ) : null}
                </header>
                <table className="w-full text-sm">
                  <thead className="bg-sand/40 text-xs text-ink-muted">
                    <tr>
                      <th scope="col" className="px-5 py-2 text-start font-semibold">{c.alts.to}</th>
                      <th scope="col" className="hidden px-3 py-2 text-start font-semibold sm:table-cell">{c.alts.distance}</th>
                      <th scope="col" className="px-5 py-2 text-end font-semibold">{c.alts.time}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {g.alts.map((x) => (
                      <tr key={x.slug}>
                        <td className="px-5 py-3">
                          <Link href={href(`/routes/${x.slug}`)} className="group inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brass">
                            <span className="font-mono text-xs text-brass">{x.code}</span> {ar ? x.toAr : x.to}
                            <ArrowRight className="size-3.5 text-brass opacity-0 transition group-hover:opacity-100 rtl:-scale-x-100" aria-hidden="true" />
                          </Link>
                          <span className="block text-xs text-ink-muted sm:hidden">{ar ? x.kmAr : x.km}</span>
                        </td>
                        <td className="hidden px-3 py-3 text-ink-soft sm:table-cell">{ar ? x.kmAr : x.km}</td>
                        <td className="px-5 py-3 text-end text-ink-soft">{ar ? x.timeAr : x.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Borders */}
      <section aria-labelledby="bord-h" className="bg-sand/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="bord-h" kicker={ar ? "عبر الحدود" : "Cross-border"} title={c.borders.heading} intro={c.borders.intro} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.borders.yes.map((b) => (
              <Link key={b.t} href={href(b.href)} className="group rounded-2xl bg-white p-5 ring-1 ring-hairline transition hover:ring-brass">
                <span className="flex size-8 items-center justify-center rounded-full bg-brass/15 text-brass">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-bold text-ink group-hover:text-brass">{b.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{b.d}</p>
              </Link>
            ))}
            <div className="rounded-2xl border border-dashed border-ink/25 p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-ink/10 text-ink-soft">
                <X className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-bold text-ink">{c.borders.no.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{c.borders.no.d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stop for the night: two cars */}
      <section aria-labelledby="split-h" className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8">
          <div>
            <Head id="split-h" kicker={ar ? "الرحلات الطويلة" : "Long drives"} title={c.split.heading} intro={c.split.intro} />
            <ul className="mt-6 space-y-3">
              {c.split.points.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <a href="#quote" className="mt-7 inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-bold text-white transition hover:bg-midnight/90">
              <BedDouble className="size-4 text-brass" aria-hidden="true" /> {c.split.cta}
            </a>
          </div>
          <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            <p className={`text-xs font-bold uppercase text-brass ${track}`}>{c.split.example.title}</p>
            <ol className="mt-6 space-y-0">
              {c.split.example.legs.map((l, i) => (
                <li key={l.t} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < c.split.example.legs.length - 1 ? <span className="absolute start-[15px] top-8 h-[calc(100%-2rem)] w-px bg-brass/40" aria-hidden="true" /> : null}
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${i === 1 ? "bg-white/10 text-brass" : "bg-brass text-midnight"}`}>
                    {i === 1 ? <BedDouble className="size-4" aria-hidden="true" /> : <Car className="size-4" aria-hidden="true" />}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{l.t}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/75">{l.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/70">{c.split.example.note}</p>
          </div>
        </div>
      </section>

      {/* Cars + pricing */}
      <section aria-labelledby="cars-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="cars-h" kicker={ar ? "السيارات" : "Vehicles"} title={c.cars.heading} intro={c.cars.intro} />
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CARS.map((id) => {
              const v = FARE_VEHICLES[id];
              return (
                <li key={id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-hairline">
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={v.photo.src} alt={ar ? v.altAr : v.photo.alt} fill sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase text-ink-muted">{ar ? v.kindAr : v.kind}</p>
                    <h3 className="mt-1 font-bold text-ink">{ar ? v.nameAr : v.name}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Users className="size-4 text-brass" aria-hidden="true" /> {c.cars.seats(String(v.seats))}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                      <Briefcase className="size-4 text-brass" aria-hidden="true" /> {bagsText(id, ar)}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-ink">{c.cars.quoted}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-6 rounded-2xl bg-white p-6 ring-1 ring-hairline sm:p-8 lg:grid-cols-[16rem_1fr]">
            <h3 className="text-xl font-bold text-ink">{c.price.heading}</h3>
            <ul className="space-y-2.5">
              {c.price.points.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {p}
                </li>
              ))}
              <li>
                <Link href={href("/fleet")} className="inline-flex items-center gap-1.5 text-sm font-bold text-ink underline decoration-brass underline-offset-2 hover:text-brass">
                  {c.cars.fleet} <ArrowRight className="size-3.5 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FaqList faqs={c.faqs} title={c.faqTitle} kicker={ar ? "أسئلة" : "Questions"} />

      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={c.cta.heading} text={c.cta.text} bg={MID} wa={c.waMessage} waLabel={c.cta.waLabel} form={{ serviceType: c.form.serviceType, messagePlaceholder: c.form.message, flight: "always" }} />
        </div>
      </section>
    </>
  );
}
