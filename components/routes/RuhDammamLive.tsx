"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Droplets, Eye, Flag, Moon, PlaneLanding, Sunset, TriangleAlert, Wind } from "lucide-react";
import { clock, clockOnly, codeKey, computeRoadPlan, duration, fill, PRAYER_KEYS, roadAdvice, useLandingInputs, useRoadWeather, type PlanCfg } from "@/components/routes/road-live";
import { isRamadan, prayerTimes, saudiNow } from "@/components/city-transfer/CityToday";
import { RDM_DROPS, RDM_KM, RDM_POINTS, type RdmDropId, type RdmLiveText } from "@/data/riyadh-airport-to-dammam-route";

/**
 * Live parts of /routes/riyadh-airport-to-dammam (EN + AR), 21 Dec 2026. The sums are shared with
 * /routes/dammam-airport-to-riyadh in road-live.ts; this file is this page's own interface.
 *
 * JourneyTrack: inputs across the top, then the trip drawn as a horizontal track (a vertical list on phones) with each
 *   milestone placed by time, and the prayers, sunset and notes for the trip underneath. Worked out in the browser from
 *   the distances and minutes measured for the page (data/riyadh-airport-to-dammam-route.ts). Nothing is sent.
 * TwoClocks: today's Umm al-Qura prayer times in Riyadh and Dammam side by side, with the difference in minutes.
 * CoastWeather: Open-Meteo at RUH, the Ad-Dahna (km ≈155) and Dammam, drawn as a dry → humid strip.
 */

const PLAN_CFG: PlanCfg = {
  from: RDM_POINTS.ruh,
  to: RDM_POINTS.dammam,
  fullKm: RDM_KM.centre,
  stopKm: 200,
  edgeKm: RDM_KM.metro,
  milestones: [
    { key: "hw", km: RDM_KM.highway },
    { key: "dIn", km: RDM_KM.dahnaIn },
    { key: "dOut", km: RDM_KM.dahnaOut },
    { key: "metro", km: RDM_KM.metro },
  ],
};

export function JourneyTrack({ t, ar = false }: { t: RdmLiveText; ar?: boolean }) {
  const { date, setDate, time, setTime } = useLandingInputs();
  const [exit, setExit] = useState(60);
  const [stop, setStop] = useState(20);
  const [dest, setDest] = useState<RdmDropId>("centre");

  const plan = useMemo(() => {
    const drop = RDM_DROPS.find((x) => x.id === dest) ?? RDM_DROPS[0];
    return computeRoadPlan(PLAN_CFG, { date, time, exit, stop, drop });
  }, [date, time, exit, stop, dest]);

  const ck = (mins: number) => clock(mins, ar, t.nextDay);
  const field = "mt-1 w-full rounded-xl border border-hairline bg-white px-3 py-2.5 text-base text-ink focus:border-brass focus:outline-none";
  const label = "block text-xs font-bold text-ink-muted";
  const pct = (tm: number) => (plan ? ((tm - plan.land) / Math.max(1, plan.total)) * 100 : 0);

  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-hairline">
      <form className="grid grid-cols-2 gap-3 border-b border-hairline bg-offwhite p-5 sm:p-6 lg:grid-cols-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block min-w-0">
          <span className={label}>{t.landDate}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </label>
        <label className="block min-w-0">
          <span className={label}>{t.landTime}</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
        </label>
        <label className="block min-w-0">
          <span className={label}>{t.exit}</span>
          <select value={exit} onChange={(e) => setExit(Number(e.target.value))} className={field}>
            {t.exits.map((o) => (
              <option key={o.v} value={o.v}>{o.l}</option>
            ))}
          </select>
        </label>
        <label className="block min-w-0">
          <span className={label}>{t.dest}</span>
          <select value={dest} onChange={(e) => setDest(e.target.value as RdmDropId)} className={field}>
            {RDM_DROPS.map((o) => (
              <option key={o.id} value={o.id}>{t.drops[o.id]}</option>
            ))}
          </select>
        </label>
        <label className="col-span-2 block min-w-0 lg:col-span-1">
          <span className={label}>{t.stops}</span>
          <select value={stop} onChange={(e) => setStop(Number(e.target.value))} className={field}>
            {t.stopOpts.map((o) => (
              <option key={o.v} value={o.v}>{o.l}</option>
            ))}
          </select>
        </label>
      </form>

      <div className="p-5 sm:p-7" aria-live="polite">
        {plan ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                {fill(t.summary, { land: ck(plan.land), arrive: ck(plan.arrive) })}
              </p>
              <p className="rounded-full bg-midnight px-4 py-1.5 text-sm font-bold text-brass">{fill(t.total, { h: duration(plan.total, ar) })}</p>
            </div>

            {/* Horizontal track (tablet and up) */}
            <div className="relative mt-12 hidden h-40 md:block">
              <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-midnight via-brass to-midnight rtl:bg-gradient-to-l" aria-hidden="true" />
              {plan.steps.map((s, i) => {
                const up = i % 2 === 0;
                const edge = s.key === "land" ? "start" : s.key === "arrive" ? "end" : "mid";
                return (
                  <div key={s.key} className="absolute top-1/2" style={{ insetInlineStart: `${pct(s.tm)}%` }}>
                    <span className={`absolute top-0 flex size-7 -translate-y-1/2 items-center justify-center rounded-full ring-4 ring-white ${s.key === "arrive" ? "bg-brass" : s.key === "land" ? "bg-midnight" : "bg-sand"} ${edge === "start" ? "start-0" : edge === "end" ? "end-0" : "-start-3.5"}`} aria-hidden="true">
                      {s.key === "land" ? <PlaneLanding className="size-3.5 text-brass rtl:-scale-x-100" /> : s.key === "arrive" ? <Flag className="size-3.5 text-midnight rtl:-scale-x-100" /> : null}
                    </span>
                    <span className={`absolute w-32 ${up ? "bottom-6" : "top-6"} ${edge === "start" ? "start-0 text-start" : edge === "end" ? "end-0 text-end" : "-start-16 text-center"}`}>
                      <span className="block text-sm font-bold tabular-nums text-midnight">
                        {clockOnly(s.tm, ar)}
                        {s.tm >= 1440 ? <sup className="ms-0.5 text-[10px] font-semibold text-ink-muted" dir="ltr">+1</sup> : null}
                      </span>
                      <span className="block text-xs leading-tight text-ink-soft">{t.steps[s.key as keyof typeof t.steps]}</span>
                      {s.km !== null && s.km > 0 ? <span className="block text-[11px] text-ink-muted">{t.km} {Math.round(s.km)}</span> : null}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Vertical list (phones) */}
            <ol className="mt-6 space-y-3 md:hidden">
              {plan.steps.map((s) => (
                <li key={s.key} className="flex items-baseline justify-between gap-3 border-b border-dashed border-hairline pb-2">
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{t.steps[s.key as keyof typeof t.steps]}</span>
                    {s.km !== null && s.km > 0 ? <span className="text-xs text-ink-muted">{t.km} {Math.round(s.km)}</span> : null}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-bold tabular-nums text-midnight">
                    {clockOnly(s.tm, ar)}
                    {s.tm >= 1440 ? <span className="ms-1.5 rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-ink-soft" dir="ltr">+1<span className="sr-only"> {t.nextDay}</span></span> : null}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-hairline pt-6">
              <p className="text-xs font-bold text-ink-muted">{t.onTheWay}</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {plan.events.length ? (
                  plan.events.map((e) => (
                    <li key={`${e.k}-${e.tm}`} className="flex gap-3 rounded-2xl bg-sand p-4 text-sm">
                      <Moon className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                      <span>
                        <span className="block font-bold text-ink">{fill(t.prayerAt, { p: e.friday ? t.prayers.jumuah : t.prayers[e.k], t: ck(e.tm) })}</span>
                        <span className="block text-ink-soft">
                          {e.km <= 0 ? t.prayerWhere.airport : e.km >= RDM_KM.metro ? t.prayerWhere.city : fill(t.prayerWhere.road, { km: Math.round(e.km / 10) * 10 })}
                        </span>
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="rounded-2xl bg-offwhite p-4 text-sm text-ink-soft">{t.nothing}</li>
                )}
                {plan.sunset ? (
                  <li className="flex gap-3 rounded-2xl bg-offwhite p-4 text-sm text-ink-soft">
                    <Sunset className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {fill(t.sunset, { t: ck(plan.sunset.tm) })}
                  </li>
                ) : null}
                {[plan.rush && t.rush, plan.friday && t.friday, plan.ram && t.ramadan, plan.night && t.night].filter(Boolean).map((n) => (
                  <li key={n as string} className="flex gap-3 rounded-2xl bg-midnight p-4 text-sm text-white/85">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {n}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-ink-muted">{t.disclaimer}</p>
            </div>
          </>
        ) : (
          <div className="h-40" />
        )}
      </div>
    </div>
  );
}

/* ── Two cities, two clocks ───────────────────────────────────────────────────────────────────── */

export function TwoClocks({ t, ar = false }: { t: RdmLiveText; ar?: boolean }) {
  const [day, setDay] = useState<{ y: number; m: number; d: number } | null>(null);
  useEffect(() => {
    // Client-only on purpose: "today" in Saudi time must come from the browser, not the build.
    const n = saudiNow();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDay({ y: n.y, m: n.m, d: n.d });
  }, []);

  const rows = useMemo(() => {
    if (!day) return null;
    const ram = isRamadan(day.y, day.m, day.d);
    const r = prayerTimes(RDM_POINTS.riyadh.lat, RDM_POINTS.riyadh.lon, day.y, day.m, day.d, ram) as Record<string, number>;
    const d = prayerTimes(RDM_POINTS.dammam.lat, RDM_POINTS.dammam.lon, day.y, day.m, day.d, ram) as Record<string, number>;
    return PRAYER_KEYS.map((k) => ({ k, r: r[k] * 60, d: d[k] * 60, diff: Math.round((r[k] - d[k]) * 60) }));
  }, [day]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
      {PRAYER_KEYS.map((k, i) => {
        const row = rows?.[i];
        return (
          <div key={k} className="min-w-0 rounded-3xl bg-white/10 p-5 text-center ring-1 ring-white/15 backdrop-blur-md">
            <p className="text-lg font-bold text-brass">{t.prayers[k]}</p>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-[11px] font-bold uppercase text-white/55 rtl:normal-case">{t.clocks.riyadh}</dt>
                <dd className="text-xl font-bold tabular-nums text-white">{row ? clockOnly(row.r, ar) : "–"}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase text-white/55 rtl:normal-case">{t.clocks.dammam}</dt>
                <dd className="text-xl font-bold tabular-nums text-white">{row ? clockOnly(row.d, ar) : "–"}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-full bg-brass px-3 py-1 text-sm font-black tabular-nums text-midnight">{row ? `${row.diff} ${t.clocks.min}` : "–"}</p>
            <p className="mt-1 text-[11px] text-white/60">{t.clocks.diff}</p>
          </div>
        );
      })}
      <p className="col-span-2 text-xs text-white/55 sm:col-span-5">{t.clocks.note}</p>
    </div>
  );
}

/* ── Weather: dry Riyadh to the humid coast ───────────────────────────────────────────────────── */

export function CoastWeather({ t }: { t: RdmLiveText }) {
  const pts = [RDM_POINTS.ruh, RDM_POINTS.dahna, RDM_POINTS.dammam];
  const names = [t.wx.points.ruh, t.wx.points.dahna, t.wx.points.dammam];
  const kms = [0, RDM_POINTS.dahna.km, RDM_KM.centre];
  const { wx, failed } = useRoadWeather(pts);
  const advice = wx ? roadAdvice(wx, t.wx, 2) : [];

  return (
    <div>
      <div className="rounded-3xl bg-white p-5 ring-1 ring-hairline sm:p-6">
        <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
          <span>{t.wx.dry}</span>
          <Droplets className="size-4 text-brass" aria-hidden="true" />
          <span>{t.wx.humid}</span>
        </div>
        <div className="mt-2 h-3 rounded-full bg-gradient-to-r from-sand via-brass/60 to-midnight rtl:bg-gradient-to-l" aria-hidden="true" />
        <ul className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-hairline sm:rtl:divide-x-reverse">
          {pts.map((p, i) => {
            const w = wx?.[i];
            return (
              <li key={names[i]} className="min-w-0 sm:px-5 sm:first:ps-0 sm:last:pe-0">
                <p className="font-bold text-ink">{names[i]}</p>
                <p className="text-xs text-ink-muted">
                  {t.km} {kms[i]} · {t.wx.elev} {p.elev} {t.wx.m}
                </p>
                {w ? (
                  <>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <span className="text-5xl font-black tabular-nums text-midnight">{Math.round(w.temp)}°</span>
                      <span className="text-end">
                        <span className="block text-3xl font-black tabular-nums text-brass">{Math.round(w.hum)}%</span>
                        <span className="block text-xs text-ink-muted">{t.wx.hum}</span>
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-soft">
                      {t.wx.codes[codeKey(w.code) as keyof typeof t.wx.codes]} · {t.wx.feels} {Math.round(w.feels)}°
                    </p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-offwhite" aria-hidden="true">
                      <span className="block h-full rounded-full bg-brass" style={{ width: `${Math.min(100, Math.max(4, w.hum))}%` }} />
                    </div>
                    <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
                      <div className="flex items-center gap-1"><Wind className="size-3.5 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.gusts}</dt><dd>{t.wx.gusts} {Math.round(w.gust)} {t.wx.kmh}</dd></div>
                      <div className="flex items-center gap-1"><Eye className="size-3.5 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.vis}</dt><dd>{t.wx.vis} {w.vis >= 10000 ? "10+" : (w.vis / 1000).toFixed(1)} {t.km}</dd></div>
                    </dl>
                    <ul className="mt-3 flex gap-2 text-center text-xs">
                      {w.days.slice(0, 3).map((d, j) => (
                        <li key={j} className="min-w-0 flex-1 rounded-xl bg-offwhite px-1 py-1.5">
                          <span className="block text-ink-muted">{t.wx.days[j]}</span>
                          <span className="block font-bold tabular-nums text-ink">{Math.round(d.max)}° / {Math.round(d.min)}°</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-4 text-sm text-ink-muted">{failed ? t.wx.failed : t.wx.loading}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {wx ? (
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {advice.map((a) => (
            <li key={a} className="flex gap-2 rounded-2xl bg-midnight p-3 text-sm text-white">
              {a === t.wx.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#25D366]" aria-hidden="true" /> : <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />} {a}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-xs text-ink-muted">{t.wx.source}</p>
    </div>
  );
}
