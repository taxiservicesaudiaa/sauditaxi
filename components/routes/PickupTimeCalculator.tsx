"use client";

import { useId, useState } from "react";
import { Clock } from "lucide-react";

/**
 * Rough pickup-time guide for airport drop-offs: departure − time at the airport (international or domestic)
 * − driving − time to leave the hotel area. Used on /routes/makkah-to-jeddah-airport (EN + AR). Labels come
 * from the page's data file; nothing is sent anywhere.
 */

export type PickupCalcLabels = {
  flightLabel: string;
  typeLabel: string;
  intl: string;
  dom: string;
  result: string;
  breakdown: { airport: string; drive: string; leave: string };
  intlH: string;
  domH: string;
  driveH: string;
  leaveH: string;
  note: string;
  prev: string;
};

const fmt = (m: number) => {
  const d = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(d / 60)).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`;
};

export function PickupTimeCalculator({ labels, airportMin = { intl: 180, dom: 120 }, driveMin = 80, leaveMin = 30 }: { labels: PickupCalcLabels; airportMin?: { intl: number; dom: number }; driveMin?: number; leaveMin?: number }) {
  const id = useId();
  const [time, setTime] = useState("14:00");
  const [type, setType] = useState<"intl" | "dom">("intl");
  const [h, m] = time.split(":").map(Number);
  const dep = (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
  const pickup = dep - (type === "intl" ? airportMin.intl : airportMin.dom) - driveMin - leaveMin;
  const prevDay = pickup < 0;
  const rows = [
    { k: labels.breakdown.airport, v: type === "intl" ? labels.intlH : labels.domH },
    { k: labels.breakdown.drive, v: labels.driveH },
    { k: labels.breakdown.leave, v: labels.leaveH },
  ];

  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-6">
      <div className="grid gap-4">
        <div>
          <label htmlFor={`${id}-t`} className="text-sm font-semibold">{labels.flightLabel}</label>
          <input
            id={`${id}-t`}
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-1 w-full rounded-xl border border-hairline bg-offwhite px-4 py-3 text-lg font-bold text-midnight focus:outline-none focus:ring-2 focus:ring-brass"
            dir="ltr"
          />
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">{labels.typeLabel}</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {(["intl", "dom"] as const).map((t) => (
              <label key={t} className={`cursor-pointer rounded-xl px-3 py-3 text-center text-sm font-bold ring-1 transition ${type === t ? "bg-midnight text-white ring-midnight" : "bg-offwhite text-ink ring-hairline"}`}>
                <input type="radio" name={`${id}-type`} value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                {t === "intl" ? labels.intl : labels.dom}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-brass p-4 text-midnight" aria-live="polite">
        <Clock className="size-8 shrink-0" aria-hidden="true" />
        <p>
          <span className="block text-sm font-semibold">{labels.result}</span>
          <span className="text-3xl font-bold" dir="ltr">{fmt(pickup)}</span>
          {prevDay ? <span className="ms-2 text-sm font-semibold">({labels.prev})</span> : null}
        </p>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map((r) => (
          <div key={r.k} className="flex justify-between gap-3 border-b border-dashed border-hairline pb-2">
            <dt className="text-ink-soft">{r.k}</dt>
            <dd className="shrink-0 font-semibold">− {r.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">{labels.note}</p>
    </div>
  );
}
