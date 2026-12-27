"use client";

import { useState } from "react";

/**
 * Departure planner for /routes/al-khobar-to-doha (EN + AR): the traveller picks a start time and sees clock times at
 * each point on the road. Driving time only; points after the border are marked "+ border time".
 * Data: K2Q_STOPS in data/al-khobar-to-doha-route.ts.
 */

type Stop = { id: string; km: number; min: number; border: boolean; name: string; text: string };

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (start: number, add: number) => {
  const t = (start + add) % (24 * 60);
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
};

export function KhobarDohaPlanner({ stops, label, plusBorder, kmUnit }: { stops: Stop[]; label: string; plusBorder: string; kmUnit: string }) {
  const [start, setStart] = useState(6 * 60);
  const options = Array.from({ length: 48 }, (_, i) => i * 30);

  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-hairline sm:p-7">
      <label className="flex flex-wrap items-center gap-3 text-sm font-semibold text-ink">
        {label}
        <select
          value={start}
          onChange={(e) => setStart(Number(e.target.value))}
          className="rounded-xl border border-hairline bg-offwhite px-4 py-2 text-lg font-black tabular-nums text-ink focus:border-brass focus:outline-none"
          dir="ltr"
        >
          {options.map((m) => (
            <option key={m} value={m}>
              {clock(m, 0)}
            </option>
          ))}
        </select>
      </label>

      <ol className="relative mt-6 space-y-0 border-s-2 border-sand ps-6" aria-live="polite">
        {stops.map((s, i) => {
          const border = s.border;
          const last = i === stops.length - 1;
          return (
            <li key={s.id} className={`relative pb-6 ${last ? "pb-0" : ""}`}>
              <span
                className={`absolute -start-[33px] top-1 flex size-4 items-center justify-center rounded-full ring-4 ring-white ${last ? "bg-midnight" : s.id === "salwa" || s.id === "abusamra" ? "bg-brass" : "bg-sand"}`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="font-bold text-ink">{s.name}</span>
                <span className="flex items-baseline gap-2 tabular-nums">
                  <span dir="ltr" className="text-xl font-black text-ink">{clock(start, s.min)}</span>
                  {border ? <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-semibold text-ink">{plusBorder}</span> : null}
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-soft">
                <span className="font-semibold text-ink-muted tabular-nums">
                  {s.km} {kmUnit}
                </span>{" "}
                · {s.text}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
