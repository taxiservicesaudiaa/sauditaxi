import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, MessageCircle, Users } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { FaqList, QuotePanel, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";
import { QuoteForm } from "@/components/QuoteForm";
import { SchemaScript } from "@/components/seo/SchemaScript";
import {
  FLEET_CATEGORIES, FLEET_GROUP_GUIDE, FLEET_HUB, FLEET_PATH, FLEET_UI, fleetCategoryPath, type FleetCategory, type FleetClass,
} from "@/data/fleet";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/**
 * Fleet pages (new, 31 Dec 2026): FleetHubView for /fleet and FleetCategoryView for /fleet/{category}, both reused
 * for the Arabic pages. No prices (owner: quoted per trip). Copy and photos: data/fleet.ts.
 * Brand palette only (midnight, brass, sand, offwhite, white; WhatsApp green on WhatsApp buttons).
 */

type L = "en" | "ar";
const MID = "#0b1726";
const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

const loc = (ar: boolean, h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
const alt = (k: FleetClass, ar: boolean) => (ar ? k.altAr : k.photo.alt);
const lead = (c: FleetCategory) => c.classes.find((k) => k.tag) ?? c.classes[0];

function Kicker({ children, ar, light = false }: { children: React.ReactNode; ar: boolean; light?: boolean }) {
  return <p className={`text-xs font-bold uppercase ${ar ? "" : "tracking-[0.18em]"} ${light ? "text-brass" : "text-brass"}`}>{children}</p>;
}

function Schemas({ crumbs, path, name, description, ar, classes, faqs }: { crumbs: Crumb[]; path: string; name: string; description: string; ar: boolean; classes: FleetClass[]; faqs: { question: string; answer: string }[] }) {
  const url = absoluteUrl(path);
  return (
    <>
      <SchemaScript schema={breadcrumbSchema(crumbs)} />
      <SchemaScript
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name,
          description,
          inLanguage: ar ? "ar" : "en",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            name,
            numberOfItems: classes.length,
            itemListElement: classes.map((k, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: ar ? k.name.ar : k.name.en,
              description: `${k.models.join(", ")} (${ar ? k.seats.ar : k.seats.en})`,
              image: absoluteUrl(k.photo.src),
            })),
          },
        }}
      />
      <SchemaScript schema={faqSchema(faqs)} />
    </>
  );
}

function Specs({ k, ar, light = false }: { k: FleetClass; ar: boolean; light?: boolean }) {
  const tone = light ? "text-white/85" : "text-ink";
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold ${tone}`}>
      <li className="flex items-center gap-1.5">
        <Users className="size-4 text-brass" aria-hidden="true" /> {ar ? k.seats.ar : k.seats.en}
      </li>
      <li className="flex items-center gap-1.5">
        <Briefcase className="size-4 text-brass" aria-hidden="true" /> {ar ? k.bags.ar : k.bags.en}
      </li>
    </ul>
  );
}

function PriceBand({ ar, related }: { ar: boolean; related: { href: string; label: { en: string; ar: string } }[] }) {
  const u = ar ? FLEET_UI.ar : FLEET_UI.en;
  return (
    <section aria-labelledby="price-h" className="py-16 text-white" style={{ background: MID }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Kicker ar={ar}>{u.priceKicker}</Kicker>
          <h2 id="price-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{u.priceHeading}</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">{u.priceText}</p>
          <ul className="mt-6 space-y-2.5">
            {u.pricePoints.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-white/90">
                <Check className="size-4 shrink-0 text-brass" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
          <p className="text-sm font-semibold text-white/70">{u.routesLabel}</p>
          <ul className="mt-4 divide-y divide-white/10">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={loc(ar, r.href)} className="group flex items-center justify-between gap-3 py-3 font-semibold hover:text-brass">
                  {ar ? r.label.ar : r.label.en}
                  <ArrowRight className="size-4 text-brass transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function HeroForm({ ar, title, serviceType, wa, vehicle }: { ar: boolean; title: string; serviceType: string; wa: string; vehicle: string }) {
  const u = ar ? FLEET_UI.ar : FLEET_UI.en;
  return (
    <div className="min-w-0 rounded-3xl bg-white p-5 text-ink shadow-2xl ring-1 ring-hairline sm:p-6">
      <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      <a href={wa} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 px-4 py-2 text-sm font-bold text-ink ring-1 ring-[#25D366]/40">
        <MessageCircle className="size-4 text-[#128C7E]" aria-hidden="true" /> {u.waLabel}
      </a>
      <div className="mt-4">
        <QuoteForm serviceType={serviceType} flightField="airport" messagePlaceholder={vehicle} />
      </div>
    </div>
  );
}

/* ───────────────────────────── /fleet/{category} ───────────────────────────── */

export function FleetCategoryView({ cat, crumbs, locale = "en", path }: { cat: FleetCategory; crumbs: Crumb[]; locale?: L; path?: string }) {
  const ar = locale === "ar";
  const u = ar ? FLEET_UI.ar : FLEET_UI.en;
  const t = (x: { en: string; ar: string }) => (ar ? x.ar : x.en);
  const name = t(cat.name);
  const top = lead(cat);
  const wa = whatsappLink(u.wa(t(top.name)));
  const faqs = cat.faqs.map((f) => ({ question: t(f.q), answer: t(f.a) }));
  const others = FLEET_CATEGORIES.filter((c) => c.id !== cat.id);
  const formMsg = ar ? `الفئة التي تريدها، وعدد الركاب والحقائب، وأي توقفات` : `The class you'd like, how many passengers and bags, and any stops`;

  return (
    <>
      <Schemas crumbs={crumbs} path={path ?? fleetCategoryPath(cat.id)} name={t(cat.h1)} description={t(cat.metaDescription)} ar={ar} classes={cat.classes} faqs={faqs} />

      {/* Hero: light, the lead car under the text, form on the side */}
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("var(--offwhite)")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <Kicker ar={ar}>{name}</Kicker>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{t(cat.h1)}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{t(cat.intro)}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.waLabel}
                </a>
                <a href="#cars" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass">
                  {u.seeCars}
                </a>
              </div>
              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
                <Image src={top.photo.src} alt={alt(top, ar)} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-2 rounded-full bg-midnight/85 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Users className="size-3.5 text-brass" aria-hidden="true" /> {t(cat.seatsRange)}
                </span>
              </div>
            </div>
            <HeroForm ar={ar} title={u.formTitle} serviceType={ar ? `أسطول: ${name}` : `Fleet: ${name}`} wa={wa} vehicle={formMsg} />
          </div>
        </div>
      </section>

      {/* Compare (only when there's more than one class) */}
      {cat.classes.length > 1 ? (
        <section aria-labelledby="cmp-h" className="border-y border-hairline bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 id="cmp-h" className="sr-only">{u.classesHeading(cat.classes.length)}</h2>
            <ul className="grid gap-px overflow-hidden rounded-3xl bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-4">
              {cat.classes.map((k) => (
                <li key={k.id} className="bg-white">
                  <a href={`#${k.id}`} className="group flex h-full gap-4 p-5 transition hover:bg-offwhite">
                    <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-offwhite">
                      <Image src={k.photo.src} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink group-hover:text-brass">{t(k.name)}</span>
                      <span className="mt-1 block text-xs text-ink-muted">{t(k.seats)}</span>
                      <span className="block text-xs text-ink-muted">{t(k.bags)}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* The classes */}
      <section id="cars" aria-labelledby="cars-h" className="scroll-mt-24 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Kicker ar={ar}>{u.classesKicker}</Kicker>
          <h2 id="cars-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.classesHeading(cat.classes.length)}</h2>
          <div className="mt-10 space-y-8">
            {cat.classes.map((k, i) => (
              <article key={k.id} id={k.id} className="grid scroll-mt-28 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline lg:grid-cols-2">
                <div className={`relative aspect-[3/2] bg-white lg:aspect-auto lg:min-h-[22rem] ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={k.photo.src} alt={alt(k, ar)} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold tracking-tight text-ink">{t(k.name)}</h3>
                    {k.tag ? <span className="rounded-full bg-brass/15 px-3 py-1 text-xs font-bold text-ink">{t(k.tag)}</span> : null}
                  </div>
                  <div className="mt-3">
                    <Specs k={k} ar={ar} />
                  </div>
                  <p className="mt-6 text-xs font-semibold text-ink-muted">
                    {u.modelsLabel} <span className="font-normal">({u.orSimilar})</span>
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {k.models.map((m) => (
                      <li key={m} dir="ltr" className="rounded-full bg-offwhite px-3 py-1 text-sm font-semibold text-ink ring-1 ring-hairline">{m}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs font-semibold text-ink-muted">{u.goodForLabel}</p>
                  <ul className="mt-2 space-y-1.5">
                    {(ar ? k.goodFor.ar : k.goodFor.en).map((g) => (
                      <li key={g} className="flex items-start gap-2 text-ink-soft">
                        <Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden="true" /> {g}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a href={whatsappLink(u.wa(`${t(k.name)} (${k.models[0]} ${u.orSimilar})`))} className={WA_BTN}>
                      <MessageCircle className="size-4" aria-hidden="true" /> {u.askLabel}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PriceBand ar={ar} related={cat.related} />

      {/* Other categories */}
      <section aria-labelledby="other-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Kicker ar={ar}>{u.otherKicker}</Kicker>
          <h2 id="other-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.otherHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((oc) => {
              const k = lead(oc);
              return (
                <li key={oc.id}>
                  <Link href={loc(ar, fleetCategoryPath(oc.id))} className="group block h-full overflow-hidden rounded-2xl bg-offwhite ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={k.photo.src} alt="" fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="flex items-center justify-between gap-2 font-bold text-ink group-hover:text-brass">
                        {t(oc.name)}
                        <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm text-ink-muted">{t(oc.seatsRange)}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6">
            <Link href={loc(ar, FLEET_PATH)} className="inline-flex items-center gap-1.5 border-b border-brass pb-0.5 font-semibold text-ink hover:text-brass">
              {t(FLEET_HUB.h1)} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} title={u.faqTitle(name)} kicker={u.faqKicker} bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel
            title={u.quoteHeading()}
            text={u.quoteText}
            bg={MID}
            wa={u.wa(t(top.name))}
            waLabel={u.waLabel}
            form={{ serviceType: ar ? `أسطول: ${name}` : `Fleet: ${name}`, messagePlaceholder: formMsg }}
          />
        </div>
      </section>
    </>
  );
}

/* ───────────────────────────── /fleet ───────────────────────────── */

export function FleetHubView({ crumbs, locale = "en", path = FLEET_PATH }: { crumbs: Crumb[]; locale?: L; path?: string }) {
  const ar = locale === "ar";
  const u = ar ? FLEET_UI.ar : FLEET_UI.en;
  const t = (x: { en: string; ar: string }) => (ar ? x.ar : x.en);
  const all = FLEET_CATEGORIES.flatMap((c) => c.classes.map((k) => ({ k, c })));
  const wa = whatsappLink(u.wa(ar ? "سيارة مع سائق" : "car with a driver"));
  const faqs = FLEET_HUB.faqs.map((f) => ({ question: t(f.q), answer: t(f.a) }));
  const formMsg = ar ? "عدد الركاب والحقائب، ونوع السيارة الذي تفضّله" : "How many passengers and bags, and the type of car you'd like";
  const mosaic = FLEET_CATEGORIES.map((c) => lead(c));

  return (
    <>
      <Schemas crumbs={crumbs} path={path} name={t(FLEET_HUB.h1)} description={t(FLEET_HUB.metaDescription)} ar={ar} classes={all.map((x) => x.k)} faqs={faqs} />

      {/* Hero: midnight, the five categories as a mosaic */}
      <section className="relative isolate overflow-hidden text-white" style={{ background: MID }}>
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_27rem] lg:items-start">
            <div className="min-w-0">
              <Kicker ar={ar}>{t(FLEET_HUB.kicker)}</Kicker>
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{t(FLEET_HUB.h1)}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{t(FLEET_HUB.intro)}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={wa} className={WA_BTN}>
                  <MessageCircle className="size-4" aria-hidden="true" /> {u.waLabel}
                </a>
                <a href="#categories" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-brass hover:text-brass">
                  {u.seeCars}
                </a>
              </div>
              <ul className="mt-10 grid grid-cols-6 gap-2" aria-hidden="true">
                {mosaic.map((k, i) => (
                  <li key={k.id} className={`relative overflow-hidden rounded-2xl bg-white ${i < 2 ? "col-span-3 aspect-[16/10]" : "col-span-2 aspect-[4/3]"}`}>
                    <Image src={k.photo.src} alt="" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover" priority={i < 2} />
                  </li>
                ))}
              </ul>
            </div>
            <HeroForm ar={ar} title={u.formTitle} serviceType={ar ? "صفحة الأسطول" : "Fleet page"} wa={wa} vehicle={formMsg} />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" aria-labelledby="cat-h" className="scroll-mt-24 bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Kicker ar={ar}>{u.hubCategoriesKicker}</Kicker>
          <h2 id="cat-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.hubCategoriesHeading}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {FLEET_CATEGORIES.map((c, i) => {
              const k = lead(c);
              return (
                <li key={c.id} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <Link href={loc(ar, fleetCategoryPath(c.id))} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-hairline transition hover:ring-brass">
                    <span className="relative block aspect-[16/10]">
                      <Image src={k.photo.src} alt={alt(k, ar)} fill sizes="(min-width: 1024px) 540px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      <span className="absolute top-3 start-3 rounded-full bg-midnight/85 px-3 py-1 text-xs font-semibold text-white">{u.classesCount(c.classes.length)}</span>
                    </span>
                    <span className="flex flex-1 flex-col p-5">
                      <span className="flex items-center justify-between gap-2 text-xl font-bold text-ink group-hover:text-brass">
                        {t(c.name)}
                        <ArrowRight className="size-5 text-brass transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span className="mt-2 text-ink-soft">{t(c.blurb)}</span>
                      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-ink">
                        <Users className="size-4 text-brass" aria-hidden="true" /> {t(c.seatsRange)}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Group-size guide */}
      <section aria-labelledby="guide-h" className="bg-sand/40 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <Kicker ar={ar}>{u.guideKicker}</Kicker>
            <h2 id="guide-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.guideHeading}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t(FLEET_HUB.faqs[0].a)}</p>
          </div>
          <ol className="divide-y divide-hairline overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
            {FLEET_GROUP_GUIDE.map((g) => (
              <li key={g.size.en}>
                <Link href={loc(ar, fleetCategoryPath(g.category))} className="group flex items-center gap-5 px-5 py-4 transition hover:bg-offwhite">
                  <span className="flex w-24 shrink-0 items-center gap-2">
                    <Users className="size-4 text-brass" aria-hidden="true" />
                    <bdi dir="ltr" className="text-lg font-bold tabular-nums text-ink">{t(g.size)}</bdi>
                  </span>
                  <span className="flex-1 font-semibold text-ink group-hover:text-brass">{t(g.pick)}</span>
                  <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Every class */}
      <section aria-labelledby="all-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Kicker ar={ar}>{u.allKicker}</Kicker>
          <h2 id="all-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.allHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {all.map(({ k, c }) => (
              <li key={k.id}>
                <Link href={`${loc(ar, fleetCategoryPath(c.id))}#${k.id}`} className="group flex h-full gap-4 rounded-2xl bg-offwhite p-4 ring-1 ring-hairline transition hover:ring-brass">
                  <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image src={k.photo.src} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase text-brass">{t(c.name)}</span>
                    <span className="block font-bold text-ink group-hover:text-brass">{t(k.name)}</span>
                    <span dir="ltr" className="mt-0.5 block truncate text-xs text-ink-muted">{k.models.slice(0, 3).join(", ")}</span>
                    <span className="mt-1 block text-xs font-semibold text-ink">{t(k.seats)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PriceBand ar={ar} related={[
        { href: "/airport-transfers", label: { en: "Airport transfers", ar: "خدمات المطارات" } },
        { href: "/intercity-transfers", label: { en: "Intercity transfers", ar: "الرحلات بين المدن" } },
        { href: "/umrah-taxi-service", label: { en: "Umrah taxi service", ar: "تاكسي العمرة" } },
        { href: "/border-transfers", label: { en: "Border transfers", ar: "خدمات المنافذ الحدودية" } },
      ]} />

      <FaqList faqs={faqs} title={u.faqTitle(t(FLEET_HUB.crumb))} kicker={u.faqKicker} bg="bg-offwhite" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <QuotePanel title={u.quoteHeading()} text={u.quoteText} bg={MID} wa={u.wa(ar ? "سيارة مع سائق" : "car with a driver")} waLabel={u.waLabel} form={{ serviceType: ar ? "صفحة الأسطول" : "Fleet page", messagePlaceholder: formMsg }} />
        </div>
      </section>
    </>
  );
}
