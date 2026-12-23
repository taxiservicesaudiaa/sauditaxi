"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, MapPin, Plane } from "lucide-react";

/**
 * Airport picker for /airport-transfers (EN + AR, 22 Dec 2026). Every airport's panel is rendered into the HTML (the
 * inactive ones are hidden), so all fares and links are in the page source; the tabs only switch which one shows.
 */

export type PickerRow = { to: string; href: string; price?: string; car?: string; same?: boolean };
export type PickerAirport = { code: string; city: string; name: string; dist?: string; page: string; umrah?: boolean; rows: PickerRow[] };
export type PickerUi = { page: string; onRequest: string; sameCar: string; umrah: string; reverse: string; cols: { to: string; from: string; car: string }; tabs: string };

export function AirportPicker({ airports, ui }: { airports: PickerAirport[]; ui: PickerUi }) {
  const [active, setActive] = useState(airports[0]?.code);

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={ui.tabs} className="flex flex-wrap gap-2">
        {airports.map((a) => {
          const on = a.code === active;
          return (
            <button
              key={a.code}
              type="button"
              role="tab"
              id={`tab-${a.code}`}
              aria-selected={on}
              aria-controls={`panel-${a.code}`}
              onClick={() => setActive(a.code)}
              className={`flex min-w-[5.5rem] flex-col items-start rounded-2xl px-4 py-2.5 text-start transition ${on ? "bg-midnight text-white shadow-lg" : "bg-white text-ink ring-1 ring-hairline hover:ring-brass"}`}
            >
              <span className={`text-lg font-black tracking-wider ${on ? "text-brass" : ""}`}>{a.code}</span>
              <span className={`text-xs ${on ? "text-white/70" : "text-ink-muted"}`}>{a.city}</span>
            </button>
          );
        })}
      </div>

      {airports.map((a) => (
        <div key={a.code} role="tabpanel" id={`panel-${a.code}`} aria-labelledby={`tab-${a.code}`} hidden={a.code !== active} className="mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-midnight px-5 py-5 text-white sm:px-7">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs font-bold text-brass">
                <Plane className="size-4 rtl:-scale-x-100" aria-hidden="true" /> {a.code}
              </p>
              <h3 className="mt-1 text-xl font-bold leading-snug">{a.name}</h3>
              {a.dist ? (
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                  <MapPin className="size-3.5 text-brass" aria-hidden="true" /> {a.dist}
                </p>
              ) : null}
            </div>
            <Link href={a.page} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold transition hover:border-brass hover:text-brass">
              {ui.page} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
          <table className="w-full text-sm">
            <thead className="sr-only sm:not-sr-only">
              <tr className="border-b border-hairline text-xs text-ink-muted">
                <th scope="col" className="px-5 py-3 text-start font-semibold sm:px-7">{ui.cols.to}</th>
                <th scope="col" className="hidden px-3 py-3 text-start font-semibold sm:table-cell">{ui.cols.car}</th>
                <th scope="col" className="px-5 py-3 text-end font-semibold sm:px-7">{ui.cols.from}</th>
              </tr>
            </thead>
            <tbody>
              {a.rows.map((r) => (
                <tr key={r.href} className="group border-b border-hairline last:border-0 hover:bg-offwhite">
                  <th scope="row" className="px-5 py-3.5 text-start font-normal sm:px-7">
                    <Link href={r.href} className="inline-flex items-center gap-2 font-bold text-ink group-hover:text-brass">
                      {r.to} <ArrowRight className="size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                    {r.same ? <span className="ms-2 rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-ink">{ui.sameCar}</span> : null}
                    {r.car ? <span className="block text-xs text-ink-muted sm:hidden">{r.car}</span> : null}
                  </th>
                  <td className="hidden px-3 py-3.5 text-ink-soft sm:table-cell">{r.car ?? ""}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-end sm:px-7">
                    {r.price ? <span className="text-lg font-black tabular-nums text-ink">{r.price}</span> : <span className="font-semibold text-ink-muted">{ui.onRequest}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="space-y-2 bg-offwhite px-5 py-4 text-sm text-ink-soft sm:px-7">
            {a.umrah ? (
              <p className="flex gap-2 font-semibold text-ink">
                <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {ui.umrah}
              </p>
            ) : null}
            <p className="flex gap-2">
              <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {ui.reverse}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
