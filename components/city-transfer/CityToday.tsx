"use client";

import { useEffect, useState } from "react";
import { ChevronDown, CloudSun, Droplets, MoonStar, Sunrise, Wind } from "lucide-react";

/**
 * "City today" (added 17 Dec 2026): prayer times (today + the next 7 days) and the live weather for a Saudi city.
 * Used on /taxi-service/riyadh (24.7136, 46.6753) and /taxi-service/jeddah (21.5433, 39.1728).
 *
 * PRAYER TIMES are calculated in the browser for the given point (UTC+3 for all of Saudi Arabia, no daylight saving)
 * with the Umm al-Qura method used for Saudi Arabia's official calendar: Fajr at 18.5° below the horizon, Asr at
 * shadow length 1 (standard), Isha 90 minutes after Maghrib (120 in Ramadan). The astronomy follows the public
 * PrayTimes.org algorithm. No network call. Mosques may differ by a few minutes, and the page says so.
 *
 * WEATHER comes from Open-Meteo (api.open-meteo.com, free, no key, no cookies), fetched in the browser. If it fails,
 * only the static seasonal note shows.
 */

const TZ = 3;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
export const fix = (a: number, b: number) => {
  const x = a - b * Math.floor(a / b);
  return x < 0 ? x + b : x;
};

function julian(y: number, m: number, d: number) {
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function sun(jd: number) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360);
  const q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - RA };
}

/** Prayer times for a date at a point, as hours of Saudi local time. */
export function prayerTimes(LAT: number, LON: number, y: number, m: number, d: number, ramadan = false) {
  const jDate = julian(y, m, d) - LON / (15 * 24);
  const midDay = (t: number) => fix(12 - sun(jDate + t).eqt, 24);
  const angleTime = (angle: number, t: number, before: boolean) => {
    const { decl } = sun(jDate + t);
    const noon = midDay(t);
    const T = deg(Math.acos((-Math.sin(rad(angle)) - Math.sin(rad(decl)) * Math.sin(rad(LAT))) / (Math.cos(rad(decl)) * Math.cos(rad(LAT))))) / 15;
    return noon + (before ? -T : T);
  };
  const asrTime = (t: number) => {
    const { decl } = sun(jDate + t);
    const angle = -deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(LAT - decl))))));
    return angleTime(angle, t, false);
  };
  // first pass from rough guesses, then refine once with the results
  let fajr = 5, sunrise = 6, dhuhr = 12, asr = 13, maghrib = 18;
  for (let i = 0; i < 2; i++) {
    fajr = angleTime(18.5, fajr / 24, true);
    sunrise = angleTime(0.833, sunrise / 24, true);
    dhuhr = midDay(dhuhr / 24);
    asr = asrTime(asr / 24);
    maghrib = angleTime(0.833, maghrib / 24, false);
  }
  const adj = TZ - LON / 15;
  const out = { fajr: fajr + adj, sunrise: sunrise + adj, dhuhr: dhuhr + adj, asr: asr + adj, maghrib: maghrib + adj };
  return { ...out, isha: out.maghrib + (ramadan ? 2 : 1.5) };
}

export const PRAYERS = [
  { key: "fajr", name: "Fajr", ar: "الفجر" },
  { key: "sunrise", name: "Sunrise", ar: "الشروق" },
  { key: "dhuhr", name: "Dhuhr", ar: "الظهر" },
  { key: "asr", name: "Asr", ar: "العصر" },
  { key: "maghrib", name: "Maghrib", ar: "المغرب" },
  { key: "isha", name: "Isha", ar: "العشاء" },
] as const;

export function hhmm(h: number) {
  const mins = Math.round(fix(h, 24) * 60) % 1440;
  const H = Math.floor(mins / 60);
  const M = mins % 60;
  const h12 = H % 12 === 0 ? 12 : H % 12;
  return `${h12}:${String(M).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
}

export function saudiNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month"), d: get("day"), hours: get("hour") + get("minute") / 60 };
}

/** Is this Gregorian date (a Saudi calendar day) in Ramadan on the Umm al-Qura calendar? */
export function isRamadan(y: number, m: number, d: number) {
  const month = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { timeZone: "UTC", month: "numeric" }).format(new Date(Date.UTC(y, m - 1, d, 12)));
  return Number(month) === 9;
}

/** Short 12-hour time without AM/PM, for the weekly table. */
export function short(h: number) {
  const mins = Math.round(fix(h, 24) * 60) % 1440;
  const H = Math.floor(mins / 60);
  return `${H % 12 === 0 ? 12 : H % 12}:${String(mins % 60).padStart(2, "0")}`;
}

type WeekRow = { label: string; times: Record<string, number> };

const WMO: Record<number, string> = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Cloudy", 45: "Fog", 48: "Fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain",
  80: "Rain showers", 81: "Rain showers", 82: "Heavy showers", 95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail",
};
export const wmo = (c: number) => WMO[c] ?? (c >= 71 && c <= 77 ? "Snow" : "Mixed");

type Weather = {
  now: { temp: number; hum: number; wind: number; code: number };
  days: { date: string; max: number; min: number; code: number }[];
};

export function CityToday({ city, lat, lon, climate }: { city: string; lat: number; lon: number; climate: string }) {
  const [prayer, setPrayer] = useState<{ date: string; times: Record<string, number>; next: string; ramadan: boolean } | null>(null);
  const [week, setWeek] = useState<WeekRow[]>([]);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [wxFailed, setWxFailed] = useState(false);

  useEffect(() => {
    const n = saudiNow();
    const ramadan = isRamadan(n.y, n.m, n.d);
    const times = prayerTimes(lat, lon, n.y, n.m, n.d, ramadan) as Record<string, number>;
    const rows: WeekRow[] = [];
    for (let i = 1; i <= 7; i++) {
      const dt = new Date(Date.UTC(n.y, n.m - 1, n.d + i, 12));
      const [y, m, d] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
      const label = i === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(dt);
      rows.push({ label, times: prayerTimes(lat, lon, y, m, d, isRamadan(y, m, d)) as Record<string, number> });
    }
    setWeek(rows);
    const next = PRAYERS.find((p) => p.key !== "sunrise" && times[p.key] > n.hours)?.key ?? "fajr";
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
    setPrayer({ date, times, next, ramadan });

    const ctl = new AbortController();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=Asia%2FRiyadh&forecast_days=4`;
    fetch(url, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => {
        setWeather({
          now: { temp: j.current.temperature_2m, hum: j.current.relative_humidity_2m, wind: j.current.wind_speed_10m, code: j.current.weather_code },
          days: (j.daily.time as string[]).slice(1, 4).map((t, i) => ({ date: t, max: j.daily.temperature_2m_max[i + 1], min: j.daily.temperature_2m_min[i + 1], code: j.daily.weather_code[i + 1] })),
        });
      })
      .catch(() => {
        if (!ctl.signal.aborted) setWxFailed(true);
      });
    return () => ctl.abort();
  }, [lat, lon]);

  const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Prayer times */}
      <article aria-labelledby="prayer-h" className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 id="prayer-h" className="flex items-center gap-2 text-xl font-bold text-ink">
            <MoonStar className="size-5 text-brass" aria-hidden="true" /> Prayer times in {city}
          </h3>
          <p className="text-sm text-ink-muted">{prayer ? prayer.date : "Today"}</p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {PRAYERS.map((p) => {
            const next = prayer?.next === p.key;
            return (
              <li key={p.key} className={`rounded-2xl px-4 py-3 ${next ? "bg-midnight text-white" : "bg-offwhite text-ink"}`}>
                <span className={`flex items-center justify-between gap-2 text-xs font-semibold uppercase ${next ? "text-brass" : "text-ink-muted"}`}>
                  {p.name}
                  {p.key === "sunrise" ? <Sunrise className="size-3.5" aria-hidden="true" /> : null}
                  {next ? <span className="rounded-full bg-brass px-2 py-0.5 text-[10px] text-midnight">Next</span> : null}
                </span>
                <span className="mt-1 block text-xl font-bold tabular-nums" suppressHydrationWarning>
                  {prayer ? hhmm(prayer.times[p.key]) : "--:--"}
                </span>
                <span lang="ar" className={`block text-xs ${next ? "text-white/60" : "text-ink-muted"}`}>{p.ar}</span>
              </li>
            );
          })}
        </ul>
        <details className="group mt-5 rounded-2xl bg-offwhite ring-1 ring-hairline">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-ink marker:hidden">
            Tomorrow and the next 7 days
            <ChevronDown className="size-4 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="overflow-x-auto px-2 pb-3">
            <table className="w-full text-xs sm:text-sm">
              <caption className="sr-only">Prayer times in {city} for the next 7 days</caption>
              <thead>
                <tr className="text-[11px] uppercase text-ink-muted">
                  <th scope="col" className="px-2 py-2 text-start font-semibold">Day</th>
                  {PRAYERS.filter((p) => p.key !== "sunrise").map((p) => (
                    <th key={p.key} scope="col" className="px-1.5 py-2 text-end font-semibold sm:px-2">{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {week.map((r) => (
                  <tr key={r.label} className="border-t border-hairline">
                    <th scope="row" className="whitespace-nowrap px-1.5 py-2 text-start font-semibold text-ink sm:px-2">{r.label}</th>
                    {PRAYERS.filter((p) => p.key !== "sunrise").map((p) => (
                      <td key={p.key} className="px-1.5 py-2 text-end tabular-nums text-ink-soft sm:px-2">{short(r.times[p.key])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className="mt-5 text-xs leading-relaxed text-ink-muted">
          Calculated for central {city} with the Umm al-Qura method used in Saudi Arabia{prayer?.ramadan ? " (Isha 2 hours after Maghrib in Ramadan)" : ""}. The times change automatically every day. Your local mosque may differ by a few minutes. On a longer ride, the driver stops for prayer when you ask.
        </p>
      </article>

      {/* Weather */}
      <article aria-labelledby="wx-h" className="min-w-0 rounded-3xl p-6 text-white sm:p-8" style={{ background: "#0b1726" }}>
        <h3 id="wx-h" className="flex items-center gap-2 text-xl font-bold">
          <CloudSun className="size-5 text-brass" aria-hidden="true" /> {city} weather now
        </h3>
        {weather ? (
          <>
            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
              <p className="text-5xl font-black tabular-nums text-brass">{Math.round(weather.now.temp)}°C</p>
              <p className="pb-1 text-lg font-semibold">{wmo(weather.now.code)}</p>
            </div>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/75">
              <span className="inline-flex items-center gap-1.5"><Droplets className="size-4 text-brass" aria-hidden="true" /> Humidity {Math.round(weather.now.hum)}%</span>
              <span className="inline-flex items-center gap-1.5"><Wind className="size-4 text-brass" aria-hidden="true" /> Wind {Math.round(weather.now.wind)} km/h</span>
            </p>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {weather.days.map((d) => (
                <li key={d.date} className="rounded-2xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                  <span className="block text-xs font-semibold uppercase text-white/60">{day(d.date)}</span>
                  <span className="mt-1 block text-lg font-bold tabular-nums">{Math.round(d.max)}° <span className="text-sm font-normal text-white/55">{Math.round(d.min)}°</span></span>
                  <span className="block text-[11px] leading-tight text-white/60">{wmo(d.code)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-6 text-sm text-white/70">{wxFailed ? "Live weather isn't available right now." : "Loading the latest weather…"}</p>
        )}
        <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
          {climate}
          {weather ? " Live data: Open-Meteo." : ""}
        </p>
      </article>
    </div>
  );
}
