"use client";

import { useEffect, useState } from "react";
import { ChevronDown, CloudSun, Droplets, MoonStar, Thermometer, Wind } from "lucide-react";
import { PRAYERS, fix, isRamadan, prayerTimes, saudiNow } from "@/components/city-transfer/CityToday";
import { codeKey, fill } from "@/components/routes/road-live";
import type { DmcTodayText } from "@/data/dammam-city-page";

/**
 * "Dammam today" (22 Dec 2026) for /taxi-service/dammam (EN + AR).
 * Prayer times are calculated in the browser for central Dammam with the shared Umm al-Qura routine in CityToday.tsx
 * (no network call) and drawn on a 24-hour strip, with the next prayer and a countdown. Weather comes from Open-Meteo
 * (no key, no cookies). Everything is computed after mount, so the page never shows a stale build-time day.
 */

type Key = (typeof PRAYERS)[number]["key"];
type Wx = { temp: number; feels: number; hum: number; wind: number; code: number; days: { date: string; max: number; min: number; code: number }[] };

function fmt(h: number, ar: boolean) {
  const m = Math.round(fix(h, 24) * 60) % 1440;
  const H = Math.floor(m / 60);
  const h12 = H % 12 === 0 ? 12 : H % 12;
  return `${h12}:${String(m % 60).padStart(2, "0")} ${ar ? (H < 12 ? "ص" : "م") : H < 12 ? "AM" : "PM"}`;
}

export function DammamToday({ t, lat, lon, ar = false }: { t: DmcTodayText; lat: number; lon: number; ar?: boolean }) {
  const [p, setP] = useState<{ date: string; times: Record<Key, number>; now: number; next: Key; ramadan: boolean } | null>(null);
  const [week, setWeek] = useState<{ label: string; times: Record<Key, number> }[]>([]);
  const [wx, setWx] = useState<Wx | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const n = saudiNow();
    const ramadan = isRamadan(n.y, n.m, n.d);
    const times = prayerTimes(lat, lon, n.y, n.m, n.d, ramadan) as Record<Key, number>;
    const next = (PRAYERS.find((x) => x.key !== "sunrise" && times[x.key] > n.hours)?.key ?? "fajr") as Key;
    const date = new Intl.DateTimeFormat(t.locale, { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long" }).format(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setP({ date, times, now: n.hours, next, ramadan });
    const rows = [];
    for (let i = 1; i <= 7; i++) {
      const dt = new Date(Date.UTC(n.y, n.m - 1, n.d + i, 12));
      const [y, m, d] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
      const label = i === 1 ? t.tomorrow : new Intl.DateTimeFormat(t.locale, { timeZone: "UTC", weekday: "short", day: "numeric" }).format(dt);
      rows.push({ label, times: prayerTimes(lat, lon, y, m, d, isRamadan(y, m, d)) as Record<Key, number> });
    }
    setWeek(rows);

    const ctl = new AbortController();
    const q = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code",
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
      timezone: "Asia/Riyadh",
      forecast_days: "4",
    });
    fetch(`https://api.open-meteo.com/v1/forecast?${q}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) =>
        setWx({
          temp: j.current.temperature_2m,
          feels: j.current.apparent_temperature,
          hum: j.current.relative_humidity_2m,
          wind: j.current.wind_speed_10m,
          code: j.current.weather_code,
          days: (j.daily.time as string[]).slice(1, 4).map((d, i) => ({ date: d, max: j.daily.temperature_2m_max[i + 1], min: j.daily.temperature_2m_min[i + 1], code: j.daily.weather_code[i + 1] })),
        }),
      )
      .catch(() => {
        if (!ctl.signal.aborted) setFailed(true);
      });
    return () => ctl.abort();
  }, [lat, lon, t.locale, t.tomorrow]);

  const left = p ? fix(p.times[p.next] - p.now, 24) : 0;
  const countdown = `${Math.floor(left) > 0 ? `${Math.floor(left)} ${t.h} ` : ""}${Math.round((left % 1) * 60)} ${t.m}`;
  const pos = (h: number) => `${(fix(h, 24) / 24) * 100}%`;
  const wday = (iso: string) => new Intl.DateTimeFormat(t.locale, { weekday: "short", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
  const code = (c: number) => t.codes[codeKey(c) as keyof typeof t.codes];

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <article aria-labelledby="pr-h" className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-hairline sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 id="pr-h" className="flex items-center gap-2 text-xl font-bold text-ink">
            <MoonStar className="size-5 text-brass" aria-hidden="true" /> {t.prayers}
          </h3>
          <p className="text-sm text-ink-muted">{p?.date ?? ""}</p>
        </div>

        {/* 24-hour strip: night in midnight, daylight (sunrise → Maghrib) in brass, prayers as ticks */}
        <div className="relative mt-10 mb-10 h-3 rounded-full bg-midnight" aria-hidden="true">
          {p ? (
            <>
              <span
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-brass/60 via-brass to-brass/60"
                style={{ insetInlineStart: pos(p.times.sunrise), width: `${((p.times.maghrib - p.times.sunrise) / 24) * 100}%` }}
              />
              {PRAYERS.map((x, i) => (
                <span key={x.key} className="absolute top-1/2 -translate-y-1/2" style={{ insetInlineStart: pos(p.times[x.key]) }}>
                  <span className={`absolute start-0 block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white rtl:translate-x-1/2 ${p.next === x.key ? "bg-brass" : "bg-ink"}`} style={{ top: 0 }} />
                  <span className={`absolute start-0 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold rtl:translate-x-1/2 sm:text-[11px] ${i % 2 === 0 ? "bottom-3" : "top-3"} ${p.next === x.key ? "text-brass" : "text-ink-muted"}`}>
                    {t.names[x.key]}
                  </span>
                </span>
              ))}
              <span className="absolute -inset-y-2 w-0.5 bg-[#25D366]" style={{ insetInlineStart: pos(p.now) }} />
            </>
          ) : null}
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {PRAYERS.map((x) => {
            const next = p?.next === x.key;
            return (
              <li key={x.key} className={`rounded-2xl px-4 py-3 ${next ? "bg-midnight text-white" : "bg-offwhite text-ink"}`}>
                <span className={`flex items-center justify-between gap-2 text-xs font-semibold ${next ? "text-brass" : "text-ink-muted"}`}>
                  {t.names[x.key]}
                  {next ? <span className="rounded-full bg-brass px-2 py-0.5 text-[10px] text-midnight">{t.next}</span> : null}
                </span>
                <span className="mt-1 block text-xl font-bold tabular-nums">{p ? fmt(p.times[x.key], ar) : "--:--"}</span>
                {next ? <span className="block text-xs text-white/60">{fill(t.inT, { t: countdown })}</span> : null}
              </li>
            );
          })}
        </ul>

        <details className="group mt-5 rounded-2xl bg-offwhite ring-1 ring-hairline">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-ink marker:hidden">
            {t.week}
            <ChevronDown className="size-4 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="overflow-x-auto px-2 pb-3">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="text-[11px] text-ink-muted">
                  <th scope="col" className="px-2 py-2 text-start font-semibold">{t.day}</th>
                  {PRAYERS.filter((x) => x.key !== "sunrise").map((x) => (
                    <th key={x.key} scope="col" className="px-1.5 py-2 text-end font-semibold sm:px-2">{t.names[x.key]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {week.map((r) => (
                  <tr key={r.label} className="border-t border-hairline">
                    <th scope="row" className="whitespace-nowrap px-1.5 py-2 text-start font-semibold text-ink sm:px-2">{r.label}</th>
                    {PRAYERS.filter((x) => x.key !== "sunrise").map((x) => (
                      <td key={x.key} className="whitespace-nowrap px-1.5 py-2 text-end tabular-nums text-ink-soft sm:px-2">{fmt(r.times[x.key], ar).replace(/ (AM|PM|ص|م)$/, "")}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className="mt-5 text-xs leading-relaxed text-ink-muted">
          {t.method}
          {p?.ramadan ? ` ${t.ramadan}` : ""}
        </p>
      </article>

      <article aria-labelledby="dwx-h" className="min-w-0 rounded-3xl bg-midnight p-6 text-white sm:p-8">
        <h3 id="dwx-h" className="flex items-center gap-2 text-xl font-bold">
          <CloudSun className="size-5 text-brass" aria-hidden="true" /> {t.weather}
        </h3>
        {wx ? (
          <>
            <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-1">
              <p className="text-6xl font-black tabular-nums text-brass">{Math.round(wx.temp)}°</p>
              <p className="pb-2 text-lg font-semibold">{code(wx.code)}</p>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
              {[
                { I: Thermometer, k: t.feels, v: `${Math.round(wx.feels)}°` },
                { I: Droplets, k: t.hum, v: `${Math.round(wx.hum)}%` },
                { I: Wind, k: t.wind, v: `${Math.round(wx.wind)} ${t.kmh}` },
              ].map(({ I, k, v }) => (
                <div key={k} className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <dt className="flex items-center gap-1 text-[11px] text-white/60"><I className="size-3.5 text-brass" aria-hidden="true" /> {k}</dt>
                  <dd className="mt-1 font-bold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {wx.days.map((d) => (
                <li key={d.date} className="rounded-2xl bg-white/5 p-3 text-center ring-1 ring-white/10">
                  <span className="block text-xs font-semibold text-white/60">{wday(d.date)}</span>
                  <span className="mt-1 block text-lg font-bold tabular-nums">{Math.round(d.max)}° <span className="text-sm font-normal text-white/55">{Math.round(d.min)}°</span></span>
                  <span className="block truncate text-[11px] text-white/60">{code(d.code)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-6 text-sm text-white/70">{failed ? t.failed : t.loading}</p>
        )}
        <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
          {t.climate}
          {wx ? ` ${t.source}` : ""}
        </p>
      </article>
    </div>
  );
}
