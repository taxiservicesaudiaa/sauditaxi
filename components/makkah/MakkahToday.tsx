"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Droplets, MoonStar, Sun, Thermometer, Umbrella, Wind } from "lucide-react";
import { PRAYERS, hhmm, isRamadan, prayerTimes, saudiNow, short, wmo } from "@/components/city-transfer/CityToday";

/**
 * Makkah-specific "today" sections for /taxi-service/makkah (added 20 Dec 2026). Same maths and data source as
 * components/city-transfer/CityToday.tsx, different content and layout:
 *
 * MakkahPrayerDay: the day at the Haram as a timeline (prayer markers on a 24-hour line with a "now" marker), six
 *   tiles, Jumu'ah in place of Dhuhr on Fridays, a 7-day table, and advice on getting to and from the Haram around
 *   prayers. Calculated for Al-Masjid al-Haram (21.4225, 39.8262) with the Umm al-Qura method (checked against
 *   Aladhan method 4). Updates itself every day in the visitor's browser.
 * MakkahHeat: live weather from Open-Meteo with "feels like", today's UV index (WHO scale) and a 7-day forecast,
 *   plus heat advice for the walk to the Haram. Climate line from Wikipedia "Mecca" climate table (July mean high
 *   ≈44 °C, January ≈31 °C).
 */

const LAT = 21.4225;
const LON = 39.8262;
const MID = "#0b1726";

type Day = { date: string; friday: boolean; ramadan: boolean; times: Record<string, number>; nowH: number; next: string };
type Row = { label: string; friday: boolean; times: Record<string, number> };

function weekdayRiyadh(d: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", weekday: "long" }).format(d);
}

export function MakkahPrayerDay() {
  const [day, setDay] = useState<Day | null>(null);
  const [week, setWeek] = useState<Row[]>([]);

  useEffect(() => {
    const now = new Date();
    const n = saudiNow();
    const ramadan = isRamadan(n.y, n.m, n.d);
    const times = prayerTimes(LAT, LON, n.y, n.m, n.d, ramadan) as Record<string, number>;
    const next = PRAYERS.find((p) => p.key !== "sunrise" && times[p.key] > n.hours)?.key ?? "fajr";
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
    setDay({ date, friday: weekdayRiyadh(now) === "Friday", ramadan, times, nowH: n.hours, next });
    const rows: Row[] = [];
    for (let i = 1; i <= 7; i++) {
      const dt = new Date(Date.UTC(n.y, n.m - 1, n.d + i, 12));
      const [y, m, d] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
      const wd = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long" }).format(dt);
      const label = i === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(dt);
      rows.push({ label, friday: wd === "Friday", times: prayerTimes(LAT, LON, y, m, d, isRamadan(y, m, d)) as Record<string, number> });
    }
    setWeek(rows);
  }, []);

  const name = (key: string, friday: boolean) => (key === "dhuhr" && friday ? "Jumu'ah" : PRAYERS.find((p) => p.key === key)!.name);
  const salah = PRAYERS.filter((p) => p.key !== "sunrise");

  return (
    <section aria-labelledby="mkday-h" className="py-16 text-white" style={{ background: MID }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <header className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Prayer times at the Haram</p>
            <h2 id="mkday-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">The day in Makkah, prayer by prayer</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-white/80">
              Everything around the Haram moves with the five prayers. Use today&apos;s times to plan when to go, when to be picked up, and when the streets will be full.
            </p>
          </header>
          <p className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/85">
            <MoonStar className="size-4 text-brass" aria-hidden="true" /> {day ? day.date : "Today"}
            {day?.friday ? <span className="rounded-full bg-brass px-2 py-0.5 text-[11px] font-bold text-midnight">Friday</span> : null}
          </p>
        </div>

        {/* Day timeline */}
        <div className="mt-10 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 sm:p-7">
          <div className="relative h-[76px]" aria-hidden="true">
            <span className="absolute inset-x-0 top-[36px] h-1 rounded-full bg-gradient-to-r from-white/10 via-brass/70 to-white/10" />
            {day
              ? PRAYERS.map((p, i) => {
                  const left = `${(day.times[p.key] / 24) * 100}%`;
                  const next = p.key === day.next;
                  const sunrise = p.key === "sunrise";
                  return (
                    <span key={p.key}>
                      <span className={`absolute -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase sm:text-xs ${i % 2 ? "top-[52px]" : "top-[8px]"} ${next ? "text-brass" : sunrise ? "text-white/40" : "text-white/70"}`} style={{ left }}>
                        {name(p.key, day.friday)}
                      </span>
                      <span className={`absolute top-[38px] -translate-x-1/2 -translate-y-1/2 rounded-full ${sunrise ? "size-2.5 bg-white/40" : next ? "size-4 bg-brass ring-4 ring-brass/30" : "size-3 bg-white"}`} style={{ left }} />
                    </span>
                  );
                })
              : null}
            {day ? <span className="absolute top-[28px] h-5 w-0.5 -translate-x-1/2 bg-[#25D366]" style={{ left: `${(day.nowH / 24) * 100}%` }} /> : null}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-white/40 sm:text-xs" aria-hidden="true">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-white/60">
            <span className="inline-block h-3 w-0.5 bg-[#25D366]" aria-hidden="true" /> Now in Makkah
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRAYERS.map((p) => {
            const next = day?.next === p.key;
            return (
              <li key={p.key} className={`rounded-2xl p-4 ${next ? "bg-brass text-midnight" : "bg-white/5 ring-1 ring-white/10"}`}>
                <span className={`flex items-center justify-between gap-2 text-xs font-bold uppercase ${next ? "text-midnight/70" : "text-white/60"}`}>
                  {day ? name(p.key, day.friday) : p.name}
                  {next ? <span className="rounded-full bg-midnight px-2 py-0.5 text-[10px] text-brass">Next</span> : null}
                </span>
                <span className="mt-1 block text-xl font-bold tabular-nums">{day ? hhmm(day.times[p.key]) : "--:--"}</span>
                <span lang="ar" className={`block text-xs ${next ? "text-midnight/60" : "text-white/50"}`}>{p.key === "dhuhr" && day?.friday ? "الجمعة" : p.ar}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <ul className="space-y-3 text-[15px] leading-relaxed text-white/85">
            <li className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <span className="font-bold text-white">Going to the Haram for a prayer?</span> Leave well before the adhan. The streets around the mosque fill with people walking in, and some roads close to cars.
            </li>
            <li className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <span className="font-bold text-white">Being picked up?</span> Right after a prayer, crowds and traffic leave the Haram together. Tell us your prayer and we&apos;ll plan the pickup time and the nearest point open to cars.
            </li>
            <li className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <span className="font-bold text-white">Fridays.</span> Jumu&apos;ah is the busiest prayer of the week around the Haram. Plan to arrive early, and allow extra time for the trip back.
              {day?.ramadan ? " In Ramadan, Isha is 2 hours after Maghrib and Taraweeh follows it." : ""}
            </li>
          </ul>
          <details className="group h-fit rounded-2xl bg-white text-ink">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold marker:hidden">
              Tomorrow and the next 7 days
              <ChevronDown className="size-4 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-3 pb-4">
              <table className="w-full text-xs sm:text-sm">
                <caption className="sr-only">Prayer times in Makkah for the next 7 days</caption>
                <thead>
                  <tr className="text-[11px] uppercase text-ink-muted">
                    <th scope="col" className="px-1.5 py-2 text-start font-semibold sm:px-2">Day</th>
                    {salah.map((p) => (
                      <th key={p.key} scope="col" className="px-1.5 py-2 text-end font-semibold sm:px-2">{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {week.map((r) => (
                    <tr key={r.label} className="border-t border-hairline">
                      <th scope="row" className="whitespace-nowrap px-1.5 py-2 text-start font-semibold sm:px-2">
                        {r.label}
                        {r.friday ? <span className="ms-1 text-[10px] font-bold uppercase text-brass">Jumu&apos;ah</span> : null}
                      </th>
                      {salah.map((p) => (
                        <td key={p.key} className="px-1.5 py-2 text-end tabular-nums text-ink-soft sm:px-2">{short(r.times[p.key])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-white/55">
          Calculated for Al-Masjid al-Haram with the Umm al-Qura method used in Saudi Arabia. The times change automatically every day; the adhan at the Haram may differ by a minute or two.
        </p>
      </div>
    </section>
  );
}

type Wx = {
  now: { temp: number; feels: number; hum: number; wind: number; code: number };
  uv: number;
  days: { date: string; max: number; min: number; code: number }[];
};

function uvLabel(uv: number) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}

export function MakkahHeat() {
  const [wx, setWx] = useState<Wx | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ctl = new AbortController();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code,uv_index_max&timezone=Asia%2FRiyadh&forecast_days=8`;
    fetch(url, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) =>
        setWx({
          now: { temp: j.current.temperature_2m, feels: j.current.apparent_temperature, hum: j.current.relative_humidity_2m, wind: j.current.wind_speed_10m, code: j.current.weather_code },
          uv: j.daily.uv_index_max[0],
          days: (j.daily.time as string[]).slice(1, 8).map((t, i) => ({ date: t, max: j.daily.temperature_2m_max[i + 1], min: j.daily.temperature_2m_min[i + 1], code: j.daily.weather_code[i + 1] })),
        }),
      )
      .catch(() => {
        if (!ctl.signal.aborted) setFailed(true);
      });
    return () => ctl.abort();
  }, []);

  const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

  return (
    <section aria-labelledby="heat-h" className="bg-offwhite py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Weather in Makkah</p>
          <h2 id="heat-h" className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">The heat on the walk to the Haram</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
            Makkah is hot all year. Summer days are often well above 40°C and even winter afternoons are around 30°C. Here is the weather right now and for the week ahead.
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl p-6 text-white sm:p-8" style={{ background: MID }}>
            {wx ? (
              <>
                <p className="text-sm text-white/60">Right now · {wmo(wx.now.code)}</p>
                <p className="mt-2 text-6xl font-black tabular-nums text-brass">{Math.round(wx.now.temp)}°C</p>
                <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                    <dt className="flex items-center gap-1.5 text-white/60"><Thermometer className="size-4 text-brass" aria-hidden="true" /> Feels like</dt>
                    <dd className="mt-1 text-lg font-bold tabular-nums">{Math.round(wx.now.feels)}°C</dd>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                    <dt className="flex items-center gap-1.5 text-white/60"><Sun className="size-4 text-brass" aria-hidden="true" /> UV today</dt>
                    <dd className="mt-1 text-lg font-bold tabular-nums">{Math.round(wx.uv)} <span className="text-sm font-semibold text-white/70">{uvLabel(wx.uv)}</span></dd>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                    <dt className="flex items-center gap-1.5 text-white/60"><Droplets className="size-4 text-brass" aria-hidden="true" /> Humidity</dt>
                    <dd className="mt-1 text-lg font-bold tabular-nums">{Math.round(wx.now.hum)}%</dd>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                    <dt className="flex items-center gap-1.5 text-white/60"><Wind className="size-4 text-brass" aria-hidden="true" /> Wind</dt>
                    <dd className="mt-1 text-lg font-bold tabular-nums">{Math.round(wx.now.wind)} km/h</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="text-sm text-white/70">{failed ? "Live weather isn't available right now." : "Loading the latest weather…"}</p>
            )}
            <p className="mt-6 text-xs text-white/50">{wx ? "Live data: Open-Meteo. Updated each time you open the page." : ""}</p>
          </div>

          <div className="min-w-0">
            {wx ? (
              <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {wx.days.map((d) => (
                  <li key={d.date} className="flex flex-col items-center rounded-2xl bg-white p-3 text-center ring-1 ring-hairline">
                    <span className="text-xs font-semibold uppercase text-ink-muted">{day(d.date)}</span>
                    <span className="mt-1 text-lg font-bold tabular-nums text-ink">{Math.round(d.max)}°</span>
                    <span className="text-xs tabular-nums text-ink-muted">{Math.round(d.min)}°</span>
                    <span className="mt-1 text-[10px] leading-tight text-ink-muted">{wmo(d.code)}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <ul className="mt-5 space-y-3">
              {[
                { icon: Droplets, t: "Carry water", d: "Zamzam is available inside the Haram, but take a bottle for the walk there and back." },
                { icon: Umbrella, t: "Shade for the walk", d: "An umbrella and light-coloured clothes help on open plazas in the midday sun." },
                { icon: MoonStar, t: "Choose cooler hours", d: "Many pilgrims do tawaf and sa'i late at night or after Fajr, when it is cooler." },
              ].map((x) => (
                <li key={x.t} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-hairline">
                  <x.icon className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <span className="block font-bold text-ink">{x.t}</span>
                    <span className="block text-sm leading-relaxed text-ink-soft">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
