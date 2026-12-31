"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight, CalendarCheck, Car, Landmark, ChevronDown, Globe2, Mail, MessageCircle, Plane, Receipt, Route, Search, Undo2, X,
} from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { HELP_AR, HELP_EN, type HelpTopic, type HelpTopicId } from "@/data/help-centre";

/**
 * /help-centre and its Arabic page (new, 31 Dec 2026). A search-first help desk: the hero holds a live search box,
 * eight topic tiles jump to their sections, and each section is a list of collapsible answers with its related
 * pages. While a search is active the sections give way to a flat list of matching answers. Links arrive already
 * localised from the server page. Copy: data/help-centre.ts. Brand palette only (WhatsApp green on WhatsApp buttons).
 */

const ICONS: Record<HelpTopicId, typeof Search> = {
  booking: CalendarCheck,
  prices: Receipt,
  airports: Plane,
  umrah: Landmark,
  border: Globe2,
  cars: Car,
  road: Route,
  changes: Undo2,
};

const WA_BTN = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:brightness-95";

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function Qa({ q, a, open }: { q: string; a: string; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-hairline last:border-b-0">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-start font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
        <span>{q}</span>
        <ChevronDown className="mt-0.5 size-5 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <p className="pb-5 text-ink-soft leading-relaxed">{a}</p>
    </details>
  );
}

export function HelpCentreView({
  topics,
  crumbs,
  wa,
  email,
  quoteHref,
  locale = "en",
}: {
  topics: HelpTopic[];
  crumbs: Crumb[];
  wa: string;
  email: string;
  quoteHref: string;
  locale?: "en" | "ar";
}) {
  const ar = locale === "ar";
  const c = ar ? HELP_AR : HELP_EN;
  const track = ar ? "" : "tracking-[0.18em]";
  const [query, setQuery] = useState("");
  const term = norm(query.trim());

  const hits = useMemo(() => {
    if (!term) return [];
    const words = term.split(/\s+/).filter(Boolean);
    return topics.flatMap((t) =>
      t.qas
        .filter((x) => {
          const hay = norm(`${x.q} ${x.a} ${t.title}`);
          return words.every((w) => hay.includes(w));
        })
        .map((x) => ({ ...x, topic: t })),
    );
  }, [term, topics]);

  return (
    <>
      {/* Hero: the search box is the main action */}
      <section className="relative isolate overflow-hidden bg-midnight text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -end-32 top-24 hidden lg:block size-[28rem] rounded-full border border-brass/20" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-12 top-44 hidden lg:block size-[18rem] rounded-full border border-brass/10" />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pt-40">
          <Breadcrumbs items={crumbs} onDark />
          <p className={`mt-8 text-xs font-bold uppercase text-brass ${track}`}>{c.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{c.intro}</p>

          <div className="mt-8 max-w-2xl">
            <label htmlFor="help-search" className="sr-only">{c.searchLabel}</label>
            <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-brass">
              <Search className="size-5 shrink-0 text-brass" aria-hidden="true" />
              <input
                id="help-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={c.searchPlaceholder}
                autoComplete="off"
                className="w-full bg-transparent text-base outline-none placeholder:text-ink-muted [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="rounded-full p-1 text-ink-muted hover:text-ink" aria-label={ar ? "مسح البحث" : "Clear search"}>
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className={WA_BTN}>
              <MessageCircle className="size-4" aria-hidden="true" />
              {c.waLabel}
            </a>
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              {c.quick.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-white/60">{f.label}</dt>
                  <dd className="font-bold text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {term ? (
        /* Search results */
        <section aria-live="polite" className="bg-offwhite py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-ink-muted">{c.results(hits.length)}</p>
            {hits.length ? (
              <div className="mt-4 rounded-3xl bg-white px-6 ring-1 ring-hairline">
                {hits.map((h) => (
                  <div key={h.q} className="border-b border-hairline py-5 last:border-b-0">
                    <p className={`text-[11px] font-bold uppercase text-brass ${track}`}>{h.topic.title}</p>
                    <p className="mt-1 font-semibold text-ink">{h.q}</p>
                    <p className="mt-2 leading-relaxed text-ink-soft">{h.a}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-hairline">
                <p className="text-ink-soft">{c.noResults}</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`${WA_BTN} mt-4`}>
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {c.waLabel}
                </a>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Topic tiles */}
          <section aria-labelledby="topics-h" className="bg-offwhite py-14">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 id="topics-h" className="text-2xl font-bold tracking-tight text-ink">{c.topicsHeading}</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {topics.map((t) => {
                  const Icon = ICONS[t.id];
                  return (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="group flex h-full flex-col rounded-2xl bg-white p-4 ring-1 sm:p-5 ring-hairline transition hover:ring-brass">
                        <span className="grid size-10 place-items-center rounded-xl bg-midnight text-brass">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="mt-4 font-bold text-ink">{t.title}</span>
                        <span className="mt-1 hidden text-sm text-ink-muted sm:block">{t.blurb}</span>
                        <span className="mt-auto pt-4 text-xs font-semibold text-brass">{c.questions(t.qas.length)}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Topic sections */}
          <div className="bg-white py-6">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              {topics.map((t, i) => {
                const Icon = ICONS[t.id];
                return (
                  <section key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="scroll-mt-28 grid gap-6 border-b border-hairline py-12 last:border-b-0 lg:grid-cols-[17rem_1fr] lg:gap-12">
                    <div>
                      <span className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-sand text-midnight">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-bold tabular-nums text-brass">{String(i + 1).padStart(2, "0")}</span>
                      </span>
                      <h2 id={`${t.id}-h`} className="mt-4 text-2xl font-bold tracking-tight text-ink">{t.title}</h2>
                      <p className="mt-2 text-ink-muted">{t.blurb}</p>
                      <div className="mt-6">
                        <p className={`text-[11px] font-bold uppercase text-ink-muted ${track}`}>{c.relatedLabel}</p>
                        <ul className="mt-3 space-y-2">
                          {t.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brass">
                                {l.label}
                                <ArrowRight className="size-3.5 text-brass transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="self-start rounded-3xl bg-offwhite px-6 ring-1 ring-hairline">
                      {t.qas.map((x, j) => (
                        <Qa key={x.q} q={x.q} a={x.a} open={i === 0 && j === 0} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Still need help */}
      <section aria-labelledby="still-h" className="bg-sand/40 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-3xl bg-midnight p-8 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 id="still-h" className="text-2xl font-bold tracking-tight sm:text-3xl">{c.stillHeading}</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-white/80">{c.stillText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={wa} target="_blank" rel="noopener noreferrer" className={WA_BTN}>
                <MessageCircle className="size-4" aria-hidden="true" />
                {c.waLabel}
              </a>
              <a href={`mailto:${email}`} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
                <Mail className="size-4" aria-hidden="true" />
                {c.emailLabel}
              </a>
              <Link href={quoteHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-midnight transition hover:brightness-105">
                {c.quoteLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
