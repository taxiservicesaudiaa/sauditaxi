"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CornerDownLeft, MapPin, Plus, Route } from "lucide-react";

/**
 * Makkah / Madinah loop tabs for /ziyarat-taxi-service (EN + AR, 26 Dec 2026). Both panels are rendered into the
 * HTML (the inactive one is hidden), so every stop, distance and link is in the page source.
 */

export type LoopStop = { name: string; leg: string; href: string; text: string; tag: string };
export type LoopCity = {
  id: string;
  city: string;
  start: string;
  stops: LoopStop[];
  back: string;
  total: string;
  drive: string;
  extras: { name: string; km: string; href?: string }[];
  more: { href: string; label: string };
  photos: { src: string; alt: string; caption: string }[];
};
export type LoopUi = { tabs: string; from: string; total: string; extras: string; details: string };

export function ZiyaratLoops({ cities, ui }: { cities: LoopCity[]; ui: LoopUi }) {
  const [active, setActive] = useState(cities[0]?.id);

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={ui.tabs} className="inline-flex rounded-full bg-white p-1 ring-1 ring-hairline">
        {cities.map((c) => {
          const on = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`zl-tab-${c.id}`}
              aria-selected={on}
              aria-controls={`zl-panel-${c.id}`}
              onClick={() => setActive(c.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${on ? "bg-midnight text-brass shadow" : "text-ink hover:text-brass"}`}
            >
              {c.city}
            </button>
          );
        })}
      </div>

      {cities.map((c) => (
        <div key={c.id} role="tabpanel" id={`zl-panel-${c.id}`} aria-labelledby={`zl-tab-${c.id}`} hidden={c.id !== active} className="mt-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <ol className="min-w-0">
              <li className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-midnight text-brass" aria-hidden="true">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-ink-muted rtl:tracking-normal">{ui.from}</span>
                  <span className="block font-bold text-ink">{c.start}</span>
                </span>
              </li>
              {c.stops.map((s, i) => (
                <li key={s.name} className="relative ps-[3.25rem]">
                  <span className="absolute bottom-0 start-5 top-0 w-px bg-brass/50" aria-hidden="true" />
                  <span className="relative my-2 inline-flex items-center rounded-full bg-sand px-2.5 py-0.5 text-xs font-bold text-ink">{s.leg}</span>
                  <div className="relative rounded-2xl bg-white p-5 ring-1 ring-hairline">
                    <span className="absolute -start-12 top-5 flex size-8 items-center justify-center rounded-full border-2 border-brass bg-white text-sm font-black text-ink" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-ink">{s.name}</h3>
                      <span className="rounded-full bg-offwhite px-2.5 py-0.5 text-xs font-semibold text-ink-soft ring-1 ring-hairline">{s.tag}</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
                    <Link href={s.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
                      {ui.details}: {s.name} <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
              <li className="relative flex items-center gap-3 pt-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-midnight text-brass" aria-hidden="true">
                  <CornerDownLeft className="size-5 rtl:-scale-x-100" />
                </span>
                <span className="font-semibold text-ink">{c.back}</span>
              </li>
            </ol>

            <aside className="min-w-0 space-y-4 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-midnight p-6 text-white">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass rtl:tracking-normal">
                  <Route className="size-4" aria-hidden="true" /> {ui.total}
                </p>
                <p className="mt-2 text-4xl font-black tabular-nums">{c.total}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{c.drive}</p>
                {c.extras.length ? (
                  <>
                    <p className="mt-5 text-xs font-bold uppercase tracking-wider text-white/55 rtl:tracking-normal">{ui.extras}</p>
                    <ul className="mt-2 space-y-2">
                      {c.extras.map((e) => (
                        <li key={e.name} className="flex items-start gap-2 text-sm">
                          <Plus className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                          <span>
                            {e.href ? (
                              <Link href={e.href} className="font-semibold underline decoration-brass/60 underline-offset-4 hover:text-brass">{e.name}</Link>
                            ) : (
                              <span className="font-semibold">{e.name}</span>
                            )}
                            <span className="text-white/60"> · {e.km}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <Link href={c.more.href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-midnight transition hover:bg-white">
                  {c.more.label} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {c.photos.map((p) => (
                  <figure key={p.src} className="min-w-0">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 15rem, 50vw" className="object-cover" />
                    </span>
                    <figcaption className="mt-1.5 text-xs text-ink-muted">{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </aside>
          </div>
        </div>
      ))}
    </div>
  );
}
