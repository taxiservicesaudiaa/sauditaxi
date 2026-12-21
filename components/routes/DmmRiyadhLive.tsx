"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, CloudSun, Droplets, Eye, MapPin, Moon, PlaneLanding, Sunset, TriangleAlert, Wind } from "lucide-react";
import { clock, clockOnly, codeKey, computeRoadPlan, duration, fill, roadAdvice, useLandingInputs, useRoadWeather, type PlanCfg } from "@/components/routes/road-live";
import { DMR_DROPS, DMR_KM, DMR_POINTS, type DmrDropId, type DmrLiveText } from "@/data/dammam-airport-to-riyadh-route";

/**
 * Live parts of /routes/dammam-airport-to-riyadh (EN + AR), added 21 Dec 2026. The sums are in road-live.ts
 * (shared with /routes/riyadh-airport-to-dammam); this file is this page's interface.
 *
 * ArrivalPlanner: the traveller types a landing date and time, how long the terminal takes, where in Riyadh they're
 *   going and any stops. Everything is worked out in the browser from the distances and minutes measured for the page
 *   (data/dammam-airport-to-riyadh-route.ts): when the car leaves, reaches Highway 40, enters and leaves the Ad-Dahna,
 *   reaches Riyadh's ring road and the door. Prayer times (Umm al-Qura, the same code as the city pages) are worked
 *   out for where the car is at that minute, by interpolating between the airport and Riyadh. Nothing is sent.
 * RoadWeather: Open-Meteo (no key, no cookies), three points in one request: the airport, the Ad-Dahna at km ≈250 and
 *   central Riyadh. If it fails, the page's static seasonal notes still show.
 */

const PLAN_CFG: PlanCfg = {
  from: DMR_POINTS.dmm,
  to: DMR_POINTS.riyadh,
  fullKm: DMR_KM.centre,
  stopKm: 200,
  edgeKm: DMR_KM.riyadhEdge,
  milestones: [
    { key: "hw", km: DMR_KM.highway },
    { key: "dIn", km: DMR_KM.dahnaIn },
    { key: "dOut", km: DMR_KM.dahnaOut },
    { key: "edge", km: DMR_KM.riyadhEdge },
  ],
};

export function ArrivalPlanner({ t, ar = false }: { t: DmrLiveText; ar?: boolean }) {
  const { date, setDate, time, setTime } = useLandingInputs();
  const [exit, setExit] = useState(60);
  const [stop, setStop] = useState(20);
  const [dest, setDest] = useState<DmrDropId>("centre");

  const plan = useMemo(() => {
    const drop = DMR_DROPS.find((x) => x.id === dest) ?? DMR_DROPS[0];
    return computeRoadPlan(PLAN_CFG, { date, time, exit, stop, drop });
  }, [date, time, exit, stop, dest]);

  const ck = (mins: number) => clock(mins, ar, t.nextDay);
  const dur = (mins: number) => duration(mins, ar);
  const field = "mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-base text-white focus:border-brass focus:outline-none [color-scheme:dark]";
  const label = "block text-xs font-bold text-white/70";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[22rem_1fr]">
      <form className="min-w-0 space-y-4 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <p className={label}>{t.landing}</p>
        <div className="grid grid-cols-2 gap-3">
          <label className="block min-w-0">
            <span className="sr-only">{t.landDate}</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </label>
          <label className="block min-w-0">
            <span className="sr-only">{t.landTime}</span>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
          </label>
        </div>
        <label className="block">
          <span className={label}>{t.exit}</span>
          <select value={exit} onChange={(e) => setExit(Number(e.target.value))} className={field}>
            {t.exits.map((o) => (
              <option key={o.v} value={o.v} className="text-ink">{o.l}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>{t.dest}</span>
          <select value={dest} onChange={(e) => setDest(e.target.value as DmrDropId)} className={field}>
            {DMR_DROPS.map((o) => (
              <option key={o.id} value={o.id} className="text-ink">{t.drops[o.id]}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>{t.stops}</span>
          <select value={stop} onChange={(e) => setStop(Number(e.target.value))} className={field}>
            {t.stopOpts.map((o) => (
              <option key={o.v} value={o.v} className="text-ink">{o.l}</option>
            ))}
          </select>
        </label>
        <p className="text-xs leading-relaxed text-white/50">{t.disclaimer}</p>
      </form>

      <div className="min-w-0 rounded-3xl bg-white p-5 text-ink sm:p-7" aria-live="polite">
        {plan ? (
          <>
            <p className="text-xs font-bold text-brass">{t.when}</p>
            <p className="mt-1 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              {fill(t.summary, { land: ck(plan.land), arrive: ck(plan.arrive) })}
            </p>
            <p className="mt-1 text-sm text-ink-muted">{fill(t.total, { h: dur(plan.total) })}</p>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_17rem]">
              <ol className="relative min-w-0 space-y-4 ps-8">
                <span className="absolute bottom-2 start-[11px] top-2 w-0.5 bg-gradient-to-b from-midnight via-brass to-midnight" aria-hidden="true" />
                {plan.steps.map((s) => (
                  <li key={s.key} className="relative">
                    <span className={`absolute -start-8 top-0.5 flex size-6 items-center justify-center rounded-full ring-4 ring-white ${s.key === "arrive" ? "bg-brass" : s.key === "land" ? "bg-midnight" : "bg-sand"}`} aria-hidden="true">
                      {s.key === "land" ? <PlaneLanding className="size-3.5 text-brass rtl:-scale-x-100" /> : s.key === "arrive" ? <MapPin className="size-3.5 text-midnight" /> : null}
                    </span>
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="min-w-0 font-semibold">{t.steps[s.key as keyof typeof t.steps]}</span>
                      <span className="shrink-0 whitespace-nowrap text-end font-bold tabular-nums text-midnight">
                        {clockOnly(s.tm, ar)}
                        {s.tm >= 1440 ? <span className="ms-1.5 rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-ink-soft" dir="ltr" title={t.nextDay}>+1<span className="sr-only"> {t.nextDay}</span></span> : null}
                      </span>
                    </span>
                    {s.km !== null && s.km > 0 ? <span className="text-xs text-ink-muted">{t.km} {Math.round(s.km)}</span> : null}
                  </li>
                ))}
              </ol>
              <div className="min-w-0 space-y-3">
                <p className="text-xs font-bold text-ink-muted">{t.onTheWay}</p>
                {plan.events.length ? (
                  <ul className="space-y-2">
                    {plan.events.map((e) => (
                      <li key={`${e.k}-${e.tm}`} className="rounded-2xl bg-sand p-3 text-sm">
                        <span className="flex items-center gap-2 font-bold">
                          <Moon className="size-4 text-brass" aria-hidden="true" />
                          {fill(t.prayerAt, { p: e.friday ? t.prayers.jumuah : t.prayers[e.k], t: ck(e.tm) })}
                        </span>
                        <span className="mt-0.5 block text-ink-soft">
                          {e.km <= 0 ? t.prayerWhere.airport : e.km >= DMR_KM.riyadhEdge ? t.prayerWhere.city : fill(t.prayerWhere.road, { km: Math.round(e.km / 10) * 10 })}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-2xl bg-offwhite p-3 text-sm text-ink-soft">{t.nothing}</p>
                )}
                {plan.sunset ? (
                  <p className="flex gap-2 rounded-2xl bg-offwhite p-3 text-sm text-ink-soft">
                    <Sunset className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {fill(t.sunset, { t: ck(plan.sunset.tm) })}
                  </p>
                ) : null}
                {plan.rush ? <Note text={t.rush} /> : null}
                {plan.friday ? <Note text={t.friday} /> : null}
                {plan.ram ? <Note text={t.ramadan} /> : null}
                {plan.night ? <Note text={t.night} /> : null}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

function Note({ text }: { text: string }) {
  return (
    <p className="flex gap-2 rounded-2xl bg-midnight p-3 text-sm text-white/85">
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" /> {text}
    </p>
  );
}

/* ── Weather at three points ──────────────────────────────────────────────────────────────────── */

export function RoadWeather({ t }: { t: DmrLiveText }) {
  const pts = [DMR_POINTS.dmm, DMR_POINTS.dahna, DMR_POINTS.riyadh];
  const names = [t.wx.points.dmm, t.wx.points.dahna, t.wx.points.riyadh];
  const { wx, failed } = useRoadWeather(pts);
  const advice = wx ? roadAdvice(wx, t.wx) : [];

  return (
    <div>
      <div className="relative hidden h-8 sm:block" aria-hidden="true">
        <span className="absolute inset-x-[16%] top-1/2 border-t-2 border-dashed border-brass/60" />
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass rtl:translate-x-1/2" style={{ insetInlineStart: `${16.66 + i * 33.33}%` }} />
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {pts.map((p, i) => {
          const w = wx?.[i];
          return (
            <li key={names[i]} className="min-w-0 rounded-3xl bg-[#0b1726]/70 p-5 text-white ring-1 ring-white/15 backdrop-blur-md">
              <p className="font-bold">{names[i]}</p>
              <p className="text-xs text-white/55">{t.wx.elev} {p.elev} {t.wx.m} · {t.km} {i === 0 ? 0 : i === 1 ? 250 : 397}</p>
              {w ? (
                <>
                  <p className="mt-4 flex items-end gap-3">
                    <span className="text-5xl font-black tabular-nums text-brass">{Math.round(w.temp)}°</span>
                    <span className="pb-1.5 text-sm text-white/80">{t.wx.codes[codeKey(w.code) as keyof typeof t.wx.codes]}</span>
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                    <div className="flex items-center gap-1.5"><CloudSun className="size-4 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.feels}</dt><dd>{t.wx.feels} {Math.round(w.feels)}°</dd></div>
                    <div className="flex items-center gap-1.5"><Wind className="size-4 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.gusts}</dt><dd>{t.wx.gusts} {Math.round(w.gust)} {t.wx.kmh}</dd></div>
                    <div className="flex items-center gap-1.5"><Eye className="size-4 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.vis}</dt><dd>{t.wx.vis} {w.vis >= 10000 ? "10+" : (w.vis / 1000).toFixed(1)} {t.km}</dd></div>
                    <div className="flex items-center gap-1.5"><Droplets className="size-4 text-brass" aria-hidden="true" /><dt className="sr-only">{t.wx.hum}</dt><dd>{t.wx.hum} {Math.round(w.hum)}%</dd></div>
                  </dl>
                  <ul className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center text-xs">
                    {w.days.slice(0, 3).map((d, j) => (
                      <li key={j} className="min-w-0">
                        <span className="block text-white/55">{t.wx.days[j]}</span>
                        <span className="block font-bold tabular-nums">{Math.round(d.max)}° / {Math.round(d.min)}°</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-4 text-sm text-white/60">{failed ? t.wx.failed : t.wx.loading}</p>
              )}
            </li>
          );
        })}
      </ul>
      {wx ? (
        <ul className="mt-5 space-y-2">
          {advice.map((a) => (
            <li key={a} className="flex gap-2 rounded-2xl bg-white/90 p-3 text-sm text-ink">
              {a === t.wx.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#128C7E]" aria-hidden="true" /> : <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />} {a}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-xs text-white/50">{t.wx.source}</p>
    </div>
  );
}
