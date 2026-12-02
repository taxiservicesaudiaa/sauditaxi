"use client";

import { useId, useMemo, useState } from "react";
import { Clock, Send } from "lucide-react";

type Opt = { label: string; min: number };
type District = { name: string; min: string; max: number };

/**
 * Leave-time planner for /routes/riyadh-to-riyadh-airport (report 105). Works backwards from the flight time:
 * pickup = flight − time at the airport − drive (upper light-traffic estimate) − traffic margin.
 * Purely a client-side calculation; nothing is sent anywhere.
 */
export function LeaveTimePlanner({ districts, buffers, margins, note }: { districts: District[]; buffers: Opt[]; margins: Opt[]; note: string }) {
  const id = useId();
  const [flight, setFlight] = useState("14:00");
  const [kind, setKind] = useState<"domestic" | "international">("domestic");
  const [district, setDistrict] = useState(districts.find((d) => d.name.startsWith("Olaya"))?.name ?? districts[0].name);
  const [buffer, setBuffer] = useState(120);
  const [margin, setMargin] = useState(30);

  const d = districts.find((x) => x.name === district) ?? districts[0];
  const result = useMemo(() => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(flight);
    if (!m) return null;
    let t = +m[1] * 60 + +m[2] - buffer - d.max - margin;
    const dayBefore = t < 0;
    if (dayBefore) t += 1440;
    const hh = String(Math.floor(t / 60)).padStart(2, "0");
    const mm = String(t % 60).padStart(2, "0");
    return { time: `${hh}:${mm}`, dayBefore };
  }, [flight, buffer, d.max, margin]);

  const pickKind = (k: "domestic" | "international") => {
    setKind(k);
    setBuffer(k === "domestic" ? 120 : 180);
  };

  const field = "mt-1 w-full rounded-lg border border-hairline bg-white px-3 py-2.5 text-[15px] text-ink focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/30";
  const label = "text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted";

  return (
    <div className="grid gap-0 overflow-hidden rounded-3xl bg-white text-ink shadow-2xl ring-1 ring-black/5 md:grid-cols-[1.35fr_1fr]">
      <form className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Leave-time planner">
        <div>
          <label htmlFor={`${id}-f`} className={label}>Flight departs</label>
          <input id={`${id}-f`} type="time" value={flight} onChange={(e) => setFlight(e.target.value)} className={field} />
        </div>
        <fieldset>
          <legend className={label}>Flight type</legend>
          <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg bg-offwhite p-1">
            {(["domestic", "international"] as const).map((k) => (
              <button key={k} type="button" onClick={() => pickKind(k)} aria-pressed={kind === k} className={`rounded-md px-2 py-2 text-sm font-semibold capitalize transition ${kind === k ? "bg-midnight text-white" : "text-ink-soft hover:text-ink"}`}>
                {k}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-d`} className={label}>Leaving from</label>
          <select id={`${id}-d`} value={district} onChange={(e) => setDistrict(e.target.value)} className={field}>
            {districts.map((x) => (
              <option key={x.name} value={x.name}>{x.name} ({x.min})</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-b`} className={label}>At the airport before</label>
          <select id={`${id}-b`} value={buffer} onChange={(e) => setBuffer(+e.target.value)} className={field}>
            {buffers.map((b) => <option key={b.min} value={b.min}>{b.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-m`} className={label}>Traffic margin</label>
          <select id={`${id}-m`} value={margin} onChange={(e) => setMargin(+e.target.value)} className={field}>
            {margins.map((b) => <option key={b.min} value={b.min}>{b.label}</option>)}
          </select>
        </div>
      </form>
      <div className="relative flex flex-col justify-between bg-midnight p-6 text-white sm:p-8">
        <span className="absolute -left-3 top-1/2 hidden size-6 -translate-y-1/2 rounded-full bg-white md:block" aria-hidden="true" />
        <span className="absolute -top-3 left-1/2 size-6 -translate-x-1/2 rounded-full bg-white md:hidden" aria-hidden="true" />
        <div aria-live="polite">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brass"><Clock className="size-4" aria-hidden="true" /> Be ready for pickup</p>
          <p className="mt-2 font-serif text-[56px] leading-none tracking-tight">{result ? result.time : "--:--"}</p>
          {result?.dayBefore ? <p className="mt-2 text-sm text-brass">The evening before your flight</p> : null}
          <dl className="mt-5 space-y-1.5 border-t border-white/15 pt-4 text-sm text-white/75">
            <div className="flex justify-between gap-4"><dt>Flight</dt><dd className="font-semibold text-white">{flight}</dd></div>
            <div className="flex justify-between gap-4"><dt>At the airport</dt><dd>− {buffer} min</dd></div>
            <div className="flex justify-between gap-4"><dt>Drive (up to)</dt><dd>− {d.max} min</dd></div>
            <div className="flex justify-between gap-4"><dt>Traffic margin</dt><dd>− {margin} min</dd></div>
          </dl>
        </div>
        <div>
          <a href="#quote" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brass px-5 py-3 text-sm font-bold text-midnight transition hover:bg-white">
            <Send className="size-4" aria-hidden="true" /> Request this pickup
          </a>
          <p className="mt-3 text-xs leading-relaxed text-white/55">{note}</p>
        </div>
      </div>
    </div>
  );
}
