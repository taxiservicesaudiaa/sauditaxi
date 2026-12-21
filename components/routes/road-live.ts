"use client";

import { useEffect, useState } from "react";
import { fix, isRamadan, prayerTimes, saudiNow } from "@/components/city-transfer/CityToday";

/**
 * Shared engine for the live road tools on the Highway 40 airport pages (21 Dec 2026):
 * /routes/dammam-airport-to-riyadh (components/routes/DmmRiyadhLive.tsx) and /routes/riyadh-airport-to-dammam
 * (components/routes/RuhDammamLive.tsx). Each page draws its own interface; this file only does the sums.
 *
 * computeRoadPlan: from a landing date and time, the minutes to get out of the terminal, a measured drop-off
 *   (km + light-traffic minutes) and optional stop minutes, works out the time at each road milestone and which prayers
 *   fall during the trip. Prayer times (Umm al-Qura, components/city-transfer/CityToday.tsx) are worked out for where
 *   the car is at that minute, interpolating between the two ends of the road. Nothing is sent anywhere.
 * useRoadWeather: Open-Meteo (no key, no cookies), several points in one request.
 */

export const PRAYER_KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export type PK = (typeof PRAYER_KEYS)[number];

export const pad = (n: number) => String(n).padStart(2, "0");

export function fill(t: string, v: Record<string, string | number>) {
  return t.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
}

export function clockOnly(mins: number, ar: boolean) {
  const m = Math.round(fix(mins, 1440)) % 1440;
  const H = Math.floor(m / 60);
  const h12 = H % 12 === 0 ? 12 : H % 12;
  return `${h12}:${pad(m % 60)} ${ar ? (H < 12 ? "ص" : "م") : H < 12 ? "AM" : "PM"}`;
}

export function clock(mins: number, ar: boolean, next: string) {
  const s = clockOnly(mins, ar);
  return Math.floor(mins / 1440) > 0 ? `${s} (${next})` : s;
}

export function duration(mins: number, ar: boolean) {
  return ar ? `${Math.floor(mins / 60)} س ${pad(Math.round(mins % 60))} د` : `${Math.floor(mins / 60)} h ${pad(Math.round(mins % 60))} min`;
}

type Pt = { lat: number; lon: number };
export type PlanCfg = {
  /** where the car starts and the far end of the road (for prayer-time interpolation) */
  from: Pt;
  to: Pt;
  /** full road length used for the interpolation */
  fullKm: number;
  /** km at which an optional stop is taken */
  stopKm: number;
  /** km after which the car is "in the destination city" */
  edgeKm: number;
  milestones: readonly { key: string; km: number }[];
};
export type PlanIn = { date: string; time: string; exit: number; stop: number; drop: { km: number; min: number } };
export type PlanEvent = { k: PK; tm: number; km: number; friday: boolean };

export function computeRoadPlan(cfg: PlanCfg, i: PlanIn) {
  if (!i.date) return null;
  const [y, m, d] = i.date.split("-").map(Number);
  const [hh, mm] = i.time.split(":").map(Number);
  if (!y || Number.isNaN(hh)) return null;
  const { drop, stop } = i;
  const land = hh * 60 + mm;
  const leave = land + i.exit;
  const at = (km: number) => leave + (km / drop.km) * drop.min + (km > cfg.stopKm ? stop : 0);
  const arrive = leave + drop.min + stop;

  const pos = (tm: number) => {
    if (tm <= leave) return 0;
    const stopStart = leave + (cfg.stopKm / drop.km) * drop.min;
    let el = tm - leave;
    if (stop && tm > stopStart) el = tm < stopStart + stop ? (cfg.stopKm / drop.km) * drop.min : el - stop;
    return Math.min(drop.km, (el / drop.min) * drop.km);
  };

  const days = [0, 1].map((off) => {
    const dt = new Date(Date.UTC(y, m - 1, d + off, 12));
    const [yy, mo, dd] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
    const ram = isRamadan(yy, mo, dd);
    return {
      a: prayerTimes(cfg.from.lat, cfg.from.lon, yy, mo, dd, ram) as Record<string, number>,
      b: prayerTimes(cfg.to.lat, cfg.to.lon, yy, mo, dd, ram) as Record<string, number>,
      friday: dt.getUTCDay() === 5,
      ram,
    };
  });
  const prayerAt = (k: PK, off: number, km: number) => {
    const f = Math.min(1, km / cfg.fullKm);
    const T = days[off];
    return off * 1440 + (T.a[k] + f * (T.b[k] - T.a[k])) * 60;
  };

  // A prayer "happens" in the minute where (prayer time at the car's position) − (clock) turns from positive to ≤ 0.
  // Heading east, the local prayer time moves earlier as the car drives, so a fixed one-minute window could be stepped
  // over; tracking the sign change per prayer catches it in either direction.
  const events: PlanEvent[] = [];
  const prev: Record<string, number> = {};
  for (let tm = land; tm <= arrive; tm++) {
    const off = Math.floor(tm / 1440);
    if (off > 1) break;
    const km = pos(tm);
    for (const k of PRAYER_KEYS) {
      const id = `${k}${off}`;
      const dd = prayerAt(k, off, km) - tm;
      const was = prev[id] ?? dd + 1;
      if (was > 0 && dd <= 0) events.push({ k, tm, km, friday: days[off].friday && k === "dhuhr" });
      prev[id] = dd;
    }
  }

  const arrH = fix(arrive / 60, 24);
  const arrDow = new Date(Date.UTC(y, m - 1, d + Math.floor(arrive / 1440), 12)).getUTCDay();
  const steps = [
    { key: "land", tm: land, km: null as number | null },
    { key: "leave", tm: leave, km: 0 as number | null },
    ...cfg.milestones.filter((s) => s.km < drop.km - 2).map((s) => ({ key: s.key, tm: at(s.km), km: s.km as number | null })),
    { key: "arrive", tm: arrive, km: drop.km as number | null },
  ];

  return {
    land,
    leave,
    arrive,
    steps,
    events,
    total: arrive - land,
    rush: arrDow <= 4 && ((arrH >= 6.5 && arrH < 9.5) || (arrH >= 15 && arrH < 19.5)),
    night: arrH >= 0 && arrH < 5,
    sunset: events.find((e) => e.k === "maghrib" && e.km > 0),
    friday: events.some((e) => e.friday),
    ram: days[0].ram || days[1].ram,
  };
}
export type RoadPlan = NonNullable<ReturnType<typeof computeRoadPlan>>;

/** Landing date and time inputs, defaulting to today and two hours from now (Saudi time). */
export function useLandingInputs() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("14:00");
  useEffect(() => {
    // Client-only on purpose: "today" in Saudi time must come from the browser, not the build.
    const n = saudiNow();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDate(`${n.y}-${pad(n.m)}-${pad(n.d)}`);
    setTime(`${pad((Math.floor(n.hours) + 2) % 24)}:00`);
  }, []);
  return { date, setDate, time, setTime };
}

/* ── Weather ───────────────────────────────────────────────────────────────────────────────────── */

export type Wx = {
  temp: number; feels: number; hum: number; gust: number; vis: number; code: number; day: boolean;
  days: { max: number; min: number; code: number }[];
};

export function codeKey(c: number) {
  if (c <= 1) return "clear";
  if (c === 2) return "partly";
  if (c === 3) return "cloudy";
  if (c === 45 || c === 48) return "fog";
  if (c >= 51 && c <= 57) return "drizzle";
  if (c >= 61 && c <= 67) return "rain";
  if (c >= 80 && c <= 82) return "showers";
  if (c >= 95) return "storm";
  return "other";
}

export function useRoadWeather(points: readonly Pt[]) {
  const [wx, setWx] = useState<Wx[] | null>(null);
  const [failed, setFailed] = useState(false);
  const key = points.map((p) => `${p.lat},${p.lon}`).join(";");
  useEffect(() => {
    const q = new URLSearchParams({
      latitude: points.map((p) => p.lat).join(","),
      longitude: points.map((p) => p.lon).join(","),
      current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_gusts_10m,weather_code,visibility,is_day",
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
      timezone: "Asia/Riyadh",
      forecast_days: "3",
    });
    let alive = true;
    fetch(`https://api.open-meteo.com/v1/forecast?${q}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: unknown) => {
        const arr = (Array.isArray(j) ? j : [j]) as {
          current: { temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; wind_gusts_10m: number; weather_code: number; visibility: number; is_day: number };
          daily: { temperature_2m_max: number[]; temperature_2m_min: number[]; weather_code: number[] };
        }[];
        if (!alive) return;
        setWx(
          arr.map((x) => ({
            temp: x.current.temperature_2m,
            feels: x.current.apparent_temperature,
            hum: x.current.relative_humidity_2m,
            gust: x.current.wind_gusts_10m,
            vis: x.current.visibility,
            code: x.current.weather_code,
            day: x.current.is_day === 1,
            days: x.daily.temperature_2m_max.map((mx, i) => ({ max: mx, min: x.daily.temperature_2m_min[i], code: x.daily.weather_code[i] })),
          })),
        );
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { wx, failed };
}

/** Advice lines for the road, from live readings (first point = the start of the road). */
export function roadAdvice(wx: Wx[], t: { dust: string; fog: string; haze: string; heat: string; rain: string; cold: string; ok: string }, fogIndex = 0) {
  const out: string[] = [];
  if (wx.some((w) => w.gust >= 45)) out.push(t.dust);
  if (wx[fogIndex] && (wx[fogIndex].code === 45 || wx[fogIndex].code === 48)) out.push(t.fog);
  else if (wx.some((w) => w.vis < 5000)) out.push(t.haze);
  if (wx.some((w) => w.feels >= 40)) out.push(t.heat);
  if (wx.some((w) => ["drizzle", "rain", "showers", "storm"].includes(codeKey(w.code)))) out.push(t.rain);
  if (wx.some((w) => w.temp <= 8 && !w.day)) out.push(t.cold);
  if (!out.length) out.push(t.ok);
  return out;
}
