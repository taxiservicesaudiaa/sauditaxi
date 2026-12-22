"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Droplets, Eye, Flag, Landmark, TriangleAlert, Wind } from "lucide-react";
import { clockOnly, codeKey, fill, pad, roadAdvice, useRoadWeather } from "@/components/routes/road-live";
import { saudiNow } from "@/components/city-transfer/CityToday";
import { BKH_DROPS, BKH_KM, BKH_PICKUPS, BKH_POINTS, type BkhDropId, type BkhLiveText, type BkhPickupId } from "@/data/bahrain-to-khobar-route";

/**
 * Live parts of /routes/bahrain-to-khobar (EN + AR), 22 Dec 2026.
 *
 * CrossingPlanner: pickup time, pickup area in Bahrain, Khobar/Dhahran destination and a border allowance the traveller
 *   chooses (we don't promise a crossing time). The drive is split at Al Jasra (km 16 from Manama), Passport Island
 *   (km 28) and the Saudi shore (km 40) using the distances and minutes measured for the page
 *   (data/bahrain-to-khobar-route.ts). Bahrain and Saudi Arabia share UTC+3, so one clock covers the whole trip.
 * CausewayWeather: Open-Meteo (no key, no cookies) in Manama, at Passport Island and in Khobar, in one request.
 * Nothing is sent anywhere.
 */

const MIN_PER_KM = 38 / 48; // Manama → Khobar Corniche, light traffic

export function CrossingPlanner({ t, ar = false }: { t: BkhLiveText; ar?: boolean }) {
  const [time, setTime] = useState("09:00");
  const [from, setFrom] = useState<BkhPickupId>("manama");
  const [to, setTo] = useState<BkhDropId>("corniche");
  const [border, setBorder] = useState(60);

  useEffect(() => {
    // Client-only on purpose: "now" must come from the browser, not the build.
    const n = saudiNow();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(`${pad((Math.floor(n.hours) + 1) % 24)}:00`);
  }, []);

  const plan = useMemo(() => {
    const [hh, mm] = time.split(":").map(Number);
    if (Number.isNaN(hh)) return null;
    const p = BKH_PICKUPS.find((x) => x.id === from) ?? BKH_PICKUPS[0];
    const d = BKH_DROPS.find((x) => x.id === to) ?? BKH_DROPS[0];
    const corniche = BKH_KM.corniche;
    // Bahrain leg: pickup → Al Jasra; causeway: Al Jasra → Saudi shore; Saudi leg: shore → destination.
    const bhKm = Math.max(4, p.km - (corniche - BKH_KM.jasra));
    const bhMin = Math.max(5, p.min - (corniche - BKH_KM.jasra) * MIN_PER_KM);
    const toPassport = (BKH_KM.passport - BKH_KM.jasra) * MIN_PER_KM;
    const passportToShore = (BKH_KM.shore - BKH_KM.passport) * MIN_PER_KM;
    const saKm = Math.max(3, d.km - BKH_KM.shore);
    const saMin = Math.max(4, d.min - BKH_KM.shore * MIN_PER_KM);
    const start = hh * 60 + mm;
    const jasra = start + bhMin;
    const passport = jasra + toPassport;
    const cleared = passport + border;
    const shore = cleared + passportToShore;
    const arrive = shore + saMin;
    const driving = Math.round(arrive - start - border);
    const kmTotal = Math.round(bhKm + (BKH_KM.shore - BKH_KM.jasra) + saKm);
    return {
      kmTotal,
      driving,
      steps: [
        { key: "pickup", tm: start, km: 0, zone: "bh" },
        { key: "jasra", tm: jasra, km: bhKm, zone: "bh" },
        { key: "passport", tm: passport, km: bhKm + (BKH_KM.passport - BKH_KM.jasra), zone: "border" },
        { key: "cleared", tm: cleared, km: bhKm + (BKH_KM.passport - BKH_KM.jasra), zone: "border" },
        { key: "shore", tm: shore, km: bhKm + (BKH_KM.shore - BKH_KM.jasra), zone: "sa" },
        { key: "arrive", tm: arrive, km: kmTotal, zone: "sa" },
      ] as const,
      arrive,
      start,
    };
  }, [time, from, to, border]);

  const mins = (m: number) => (ar ? `${Math.round(m)} د` : `${Math.round(m)} min`);
  const field = "mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-base text-white focus:border-brass focus:outline-none [color-scheme:dark]";
  const label = "block text-xs font-bold text-white/70";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[20rem_1fr]">
      <form className="min-w-0 space-y-4 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className={label}>{t.start}</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.from}</span>
          <select value={from} onChange={(e) => setFrom(e.target.value as BkhPickupId)} className={field}>
            {BKH_PICKUPS.map((o) => (
              <option key={o.id} value={o.id} className="text-ink">{t.pickups[o.id]}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>{t.to}</span>
          <select value={to} onChange={(e) => setTo(e.target.value as BkhDropId)} className={field}>
            {BKH_DROPS.map((o) => (
              <option key={o.id} value={o.id} className="text-ink">{t.drops[o.id]}</option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className={label}>{t.border}</legend>
          <div className="mt-1.5 grid grid-cols-4 gap-1.5">
            {t.borderOpts.map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setBorder(o.v)}
                aria-pressed={border === o.v}
                className={`rounded-xl px-1 py-2 text-xs font-bold transition ${border === o.v ? "bg-brass text-midnight" : "bg-white/10 text-white hover:bg-white/20"}`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-xs leading-relaxed text-white/50">{t.disclaimer}</p>
      </form>

      <div className="min-w-0 rounded-3xl bg-white p-5 text-ink sm:p-7 lg:self-start" aria-live="polite">
        {plan ? (
          <>
            <p className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              {fill(t.summary, { start: clockOnly(plan.start, ar), arrive: clockOnly(plan.arrive, ar) })}
              {plan.arrive >= 1440 ? <span className="ms-2 rounded-full bg-sand px-2 py-0.5 align-middle text-xs font-semibold text-ink-soft" dir="ltr">+1<span className="sr-only"> {t.nextDay}</span></span> : null}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {fill(t.total, { d: mins(plan.driving), b: mins(border) })} · {plan.kmTotal} {t.wx.km}
            </p>
            <ol className="mt-6 grid gap-2 sm:grid-cols-6 sm:gap-0">
              {plan.steps.map((s, i) => (
                <li key={s.key} className={`relative flex items-center gap-3 rounded-2xl p-3 sm:block sm:rounded-none sm:p-3 sm:text-center ${s.zone === "border" ? "bg-midnight text-white" : s.zone === "bh" ? "bg-offwhite" : "bg-sand"} ${i === 0 ? "sm:rounded-s-2xl" : ""} ${i === 5 ? "sm:rounded-e-2xl" : ""}`}>
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full sm:mx-auto ${s.zone === "border" ? "bg-brass text-midnight" : "bg-white text-midnight ring-1 ring-hairline"}`} aria-hidden="true">
                    {s.key === "arrive" ? <Flag className="size-4 rtl:-scale-x-100" /> : s.zone === "border" ? <Landmark className="size-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </span>
                  <span className="min-w-0 sm:mt-2 sm:block">
                    <span className={`block text-lg font-black tabular-nums ${s.zone === "border" ? "text-brass" : "text-midnight"}`}>
                      {clockOnly(s.tm, ar)}
                    </span>
                    <span className={`block text-xs leading-snug ${s.zone === "border" ? "text-white/80" : "text-ink-soft"}`}>{t.steps[s.key]}</span>
                    {s.km > 0 ? <span className={`block text-[11px] ${s.zone === "border" ? "text-white/50" : "text-ink-muted"}`}>{t.wx.km} {Math.round(s.km)}</span> : null}
                  </span>
                </li>
              ))}
            </ol>
          </>
        ) : null}
      </div>
    </div>
  );
}

/* ── Weather on the causeway ───────────────────────────────────────────────────────────────────── */

export function CausewayWeather({ t }: { t: BkhLiveText }) {
  const pts = [BKH_POINTS.manama, BKH_POINTS.passport, BKH_POINTS.khobar];
  const names = [t.wx.points.manama, t.wx.points.passport, t.wx.points.khobar];
  const { wx, failed } = useRoadWeather(pts);
  const advice = wx ? roadAdvice(wx, t.wx, 1) : [];

  return (
    <div>
      <ul className="grid gap-4 md:grid-cols-3">
        {pts.map((p, i) => {
          const w = wx?.[i];
          return (
            <li key={names[i]} className={`min-w-0 rounded-3xl p-5 ${i === 1 ? "bg-brass text-midnight" : "bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md"}`}>
              <p className="font-bold">{names[i]}</p>
              {w ? (
                <>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <span className="text-5xl font-black tabular-nums">{Math.round(w.temp)}°</span>
                    <span className="text-end">
                      <span className="flex items-center justify-end gap-1 text-2xl font-black tabular-nums">
                        <Wind className="size-5" aria-hidden="true" /> {Math.round(w.gust)}
                      </span>
                      <span className={`block text-xs ${i === 1 ? "text-midnight/70" : "text-white/60"}`}>{t.wx.gusts}, {t.kmh}</span>
                    </span>
                  </div>
                  <p className={`mt-1 text-sm ${i === 1 ? "text-midnight/80" : "text-white/75"}`}>
                    {t.wx.codes[codeKey(w.code) as keyof typeof t.wx.codes]} · {t.wx.feels} {Math.round(w.feels)}°
                  </p>
                  <dl className={`mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs ${i === 1 ? "text-midnight/80" : "text-white/70"}`}>
                    <div className="flex items-center gap-1"><Eye className="size-3.5" aria-hidden="true" /><dt className="sr-only">{t.wx.vis}</dt><dd>{t.wx.vis} {w.vis >= 10000 ? "10+" : (w.vis / 1000).toFixed(1)} {t.wx.km}</dd></div>
                    <div className="flex items-center gap-1"><Droplets className="size-3.5" aria-hidden="true" /><dt className="sr-only">{t.wx.hum}</dt><dd>{t.wx.hum} {Math.round(w.hum)}%</dd></div>
                  </dl>
                  <ul className={`mt-3 grid grid-cols-3 gap-2 border-t pt-3 text-center text-xs ${i === 1 ? "border-midnight/15" : "border-white/10"}`}>
                    {w.days.slice(0, 3).map((d, j) => (
                      <li key={j} className="min-w-0">
                        <span className={`block ${i === 1 ? "text-midnight/60" : "text-white/55"}`}>{t.wx.days[j]}</span>
                        <span className="block font-bold tabular-nums">{Math.round(d.max)}° / {Math.round(d.min)}°</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className={`mt-4 text-sm ${i === 1 ? "text-midnight/70" : "text-white/60"}`}>{failed ? t.wx.failed : t.wx.loading}</p>
              )}
            </li>
          );
        })}
      </ul>
      {wx ? (
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {advice.map((a) => (
            <li key={a} className="flex gap-2 rounded-2xl bg-white p-3 text-sm text-ink">
              {a === t.wx.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#128C7E]" aria-hidden="true" /> : <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />} {a}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-xs text-white/50">{t.wx.source}</p>
    </div>
  );
}
