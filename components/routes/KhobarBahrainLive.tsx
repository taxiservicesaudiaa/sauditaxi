"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Flag, Landmark, Plane, TriangleAlert, Wind } from "lucide-react";
import { clockOnly, codeKey, fill, pad, roadAdvice, type Wx } from "@/components/routes/road-live";
import { saudiNow } from "@/components/city-transfer/CityToday";
import { KB_DESTS, KB_KM, KB_PICKUPS, KB_POINTS, type KbDestId, type KbLiveText, type KbPickupId } from "@/data/khobar-to-bahrain-route";

/**
 * Live parts of /routes/khobar-to-bahrain (EN + AR), 22 Dec 2026.
 *
 * ArriveByPlanner: the traveller says when they need to be in Bahrain, where they start and where they're going, and
 *   chooses a border allowance (we don't promise a crossing time). The plan works backwards from the arrival time using
 *   the distances and minutes measured for the page (data/khobar-to-bahrain-route.ts): pickup → Saudi shore (≈7 min
 *   from the Corniche), shore → Passport Island 9 min, border allowance, Passport Island → Al Jasra 10 min, Al Jasra →
 *   destination. Both countries use UTC+3, so one clock covers the trip.
 * TripWeather: Open-Meteo (no key, no cookies), current weather in Khobar, at Passport Island and in Manama, plus five
 *   days of forecast for Manama, in one request. Nothing is sent anywhere else.
 */

const CORNICHE_TO_MANAMA = 41; // min, Khobar Corniche → central Manama, light traffic
const CORNICHE_TO_SHORE = 7;
const SHORE_TO_PASSPORT = 9;
const PASSPORT_TO_JASRA = 10;
const CORNICHE_TO_JASRA = CORNICHE_TO_SHORE + SHORE_TO_PASSPORT + PASSPORT_TO_JASRA; // 26

export function ArriveByPlanner({ t, ar = false }: { t: KbLiveText; ar?: boolean }) {
  const [time, setTime] = useState("12:00");
  const [from, setFrom] = useState<KbPickupId>("corniche");
  const [to, setTo] = useState<KbDestId>("manama");
  const [border, setBorder] = useState(60);

  useEffect(() => {
    // Client-only on purpose: "now" must come from the browser, not the build.
    const n = saudiNow();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(`${pad((Math.floor(n.hours) + 3) % 24)}:00`);
  }, []);

  const plan = useMemo(() => {
    const [hh, mm] = time.split(":").map(Number);
    if (Number.isNaN(hh)) return null;
    const p = KB_PICKUPS.find((x) => x.id === from) ?? KB_PICKUPS[0];
    const d = KB_DESTS.find((x) => x.id === to) ?? KB_DESTS[0];
    const toShore = Math.max(5, p.min - (CORNICHE_TO_MANAMA - CORNICHE_TO_SHORE));
    const fromJasra = Math.max(6, d.min - CORNICHE_TO_JASRA);
    const arrive = hh * 60 + mm;
    const jasra = arrive - fromJasra;
    const cleared = jasra - PASSPORT_TO_JASRA;
    const passport = cleared - border;
    const shore = passport - SHORE_TO_PASSPORT;
    const leave = shore - toShore;
    const driving = toShore + SHORE_TO_PASSPORT + PASSPORT_TO_JASRA + fromJasra;
    const km = Math.round(p.km + d.km - KB_KM.manama);
    const pkToShore = Math.max(3, p.km - (KB_KM.manama - KB_KM.shore));
    return {
      km,
      driving,
      leave,
      arrive,
      steps: [
        { key: "pickup", tm: leave, km: 0, zone: "sa" },
        { key: "shore", tm: shore, km: pkToShore, zone: "sa" },
        { key: "passport", tm: passport, km: pkToShore + (KB_KM.passport - KB_KM.shore), zone: "border" },
        { key: "cleared", tm: cleared, km: pkToShore + (KB_KM.passport - KB_KM.shore), zone: "border" },
        { key: "jasra", tm: jasra, km: pkToShore + (KB_KM.jasra - KB_KM.shore), zone: "bh" },
        { key: "arrive", tm: arrive, km, zone: "bh" },
      ] as const,
    };
  }, [time, from, to, border]);

  const mins = (m: number) => (ar ? `${Math.round(m)} د` : `${Math.round(m)} min`);
  const field = "mt-1 w-full rounded-xl border border-hairline bg-white px-3 py-2.5 text-base text-ink focus:border-brass focus:outline-none";
  const label = "block text-xs font-bold text-ink-soft";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="order-2 min-w-0 rounded-3xl bg-midnight p-5 text-white sm:p-7 lg:order-1" aria-live="polite">
        {plan ? (
          <>
            <p className="text-sm font-semibold text-white/60">{fill(t.sub, { place: t.dests[to], arrive: clockOnly(plan.arrive, ar) })}</p>
            <p className="mt-1 text-3xl font-black tracking-tight text-brass sm:text-4xl">
              {fill(t.headline, { leave: clockOnly(plan.leave, ar) })}
              {plan.leave < 0 ? <span className="ms-3 rounded-full bg-white/10 px-3 py-1 align-middle text-xs font-semibold text-white/80">{t.dayBefore}</span> : null}
            </p>
            <p className="mt-2 text-sm text-white/70">{fill(t.total, { d: mins(plan.driving), b: mins(border), km: plan.km })}</p>
            <ol className="relative mt-6 space-y-0">
              {plan.steps.map((s, i) => (
                <li key={s.key} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < plan.steps.length - 1 ? <span className={`absolute start-[15px] top-8 h-[calc(100%-2rem)] w-0.5 ${s.zone === "border" ? "bg-brass" : "bg-white/20"}`} aria-hidden="true" /> : null}
                  <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ${s.zone === "border" ? "bg-brass text-midnight" : s.key === "arrive" ? "bg-white text-midnight" : "bg-white/10 text-white ring-1 ring-white/25"}`} aria-hidden="true">
                    {s.key === "arrive" ? <Flag className="size-4 rtl:-scale-x-100" /> : s.zone === "border" ? <Landmark className="size-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 border-b border-white/10 pb-3">
                    <span className="min-w-0">
                      <span className={`block font-bold ${s.zone === "border" ? "text-brass" : ""}`}>{t.steps[s.key]}</span>
                      {s.km > 0 ? <span className="block text-xs text-white/50">{Math.round(s.km)} {ar ? "كم" : "km"}</span> : null}
                    </span>
                    <span className="text-xl font-black tabular-nums">{clockOnly(s.tm, ar)}</span>
                  </span>
                </li>
              ))}
            </ol>
            {to === "airport" ? (
              <p className="mt-5 flex gap-2 rounded-2xl bg-white/10 p-3 text-sm text-white/85">
                <Plane className="mt-0.5 size-4 shrink-0 text-brass rtl:-scale-x-100" aria-hidden="true" /> {t.airportNote}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
      <form className="order-1 min-w-0 space-y-4 rounded-3xl bg-white p-5 ring-1 ring-hairline sm:p-6 lg:order-2" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className={label}>{t.arriveBy}</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.from}</span>
          <select value={from} onChange={(e) => setFrom(e.target.value as KbPickupId)} className={field}>
            {KB_PICKUPS.map((p) => (
              <option key={p.id} value={p.id}>{t.pickups[p.id]}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>{t.to}</span>
          <select value={to} onChange={(e) => setTo(e.target.value as KbDestId)} className={field}>
            {KB_DESTS.map((d) => (
              <option key={d.id} value={d.id}>{t.dests[d.id]}</option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className={label}>{t.border}</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {t.borderOpts.map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setBorder(o.v)}
                aria-pressed={border === o.v}
                className={`rounded-full px-2 py-2 text-xs font-bold transition ${border === o.v ? "bg-midnight text-brass" : "bg-offwhite text-ink hover:bg-sand"}`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-xs leading-relaxed text-ink-muted">{t.disclaimer}</p>
      </form>
    </div>
  );
}

/* ── Weather: Khobar now, causeway now, Manama five days ───────────────────────────────────────── */

type Day = { date: string; max: number; min: number; code: number };

function useTripWeather() {
  const [wx, setWx] = useState<{ now: Wx[]; days: Day[] } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const pts = [KB_POINTS.khobar, KB_POINTS.passport, KB_POINTS.manama];
    const q = new URLSearchParams({
      latitude: pts.map((p) => p.lat).join(","),
      longitude: pts.map((p) => p.lon).join(","),
      current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_gusts_10m,weather_code,visibility,is_day",
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
      timezone: "Asia/Riyadh",
      forecast_days: "5",
    });
    let alive = true;
    fetch(`https://api.open-meteo.com/v1/forecast?${q}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: unknown) => {
        const arr = (Array.isArray(j) ? j : [j]) as {
          current: { temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; wind_gusts_10m: number; weather_code: number; visibility: number; is_day: number };
          daily: { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; weather_code: number[] };
        }[];
        if (!alive) return;
        const now: Wx[] = arr.map((x) => ({
          temp: x.current.temperature_2m,
          feels: x.current.apparent_temperature,
          hum: x.current.relative_humidity_2m,
          gust: x.current.wind_gusts_10m,
          vis: x.current.visibility,
          code: x.current.weather_code,
          day: x.current.is_day === 1,
          days: [],
        }));
        const m = arr[2].daily;
        const days = m.time.map((date, i) => ({ date, max: m.temperature_2m_max[i], min: m.temperature_2m_min[i], code: m.weather_code[i] }));
        setWx({ now, days });
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);
  return { wx, failed };
}

export function TripWeather({ t }: { t: KbLiveText }) {
  const { wx, failed } = useTripWeather();
  const names = [t.wx.points.khobar, t.wx.points.passport, t.wx.points.manama];
  const advice = wx ? roadAdvice(wx.now, t.wx, 1) : [];
  const dayName = (d: string, i: number) =>
    i === 0 ? t.wx.now : new Intl.DateTimeFormat(t.wx.locale, { weekday: "short", day: "numeric", timeZone: "Asia/Riyadh" }).format(new Date(`${d}T12:00:00+03:00`));

  if (!wx) return <p className="rounded-3xl bg-white/10 p-6 text-sm text-white/70">{failed ? t.wx.failed : t.wx.loading}</p>;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <div className="min-w-0 rounded-3xl bg-white p-5 text-ink sm:p-6">
        <p className="text-sm font-bold text-ink-soft">{t.wx.forecast}</p>
        <ul className="mt-4 grid grid-cols-5 gap-2">
          {wx.days.map((d, i) => (
            <li key={d.date} className={`min-w-0 rounded-2xl p-2 text-center sm:p-3 ${i === 0 ? "bg-midnight text-white" : "bg-offwhite"}`}>
              <span className={`block truncate text-[11px] font-semibold sm:text-xs ${i === 0 ? "text-brass" : "text-ink-muted"}`}>{dayName(d.date, i)}</span>
              <span className="mt-1 block text-xl font-black tabular-nums sm:text-2xl">{Math.round(d.max)}°</span>
              <span className={`block text-xs tabular-nums ${i === 0 ? "text-white/60" : "text-ink-muted"}`}>{Math.round(d.min)}°</span>
              <span className={`mt-1 block truncate text-[10px] sm:text-[11px] ${i === 0 ? "text-white/70" : "text-ink-soft"}`}>{t.wx.codes[codeKey(d.code) as keyof typeof t.wx.codes]}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-4 space-y-2">
          {advice.map((a) => (
            <li key={a} className="flex gap-2 text-sm text-ink">
              {a === t.wx.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#128C7E]" aria-hidden="true" /> : <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />} {a}
            </li>
          ))}
        </ul>
      </div>
      <ul className="grid min-w-0 gap-3">
        {wx.now.map((w, i) => (
          <li key={names[i]} className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${i === 1 ? "bg-brass text-midnight" : "bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md"}`}>
            <span className="min-w-0">
              <span className="block font-bold">{names[i]}</span>
              <span className={`block text-xs ${i === 1 ? "text-midnight/75" : "text-white/65"}`}>
                {t.wx.codes[codeKey(w.code) as keyof typeof t.wx.codes]} · {t.wx.feels} {Math.round(w.feels)}° · {t.wx.hum} {Math.round(w.hum)}%
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-3">
              <span className="text-end">
                <span className="flex items-center justify-end gap-1 text-sm font-bold tabular-nums"><Wind className="size-4" aria-hidden="true" />{Math.round(w.gust)}</span>
                <span className={`block text-[10px] ${i === 1 ? "text-midnight/70" : "text-white/55"}`}>{t.wx.gusts}, {t.wx.kmh}</span>
              </span>
              <span className="text-3xl font-black tabular-nums">{Math.round(w.temp)}°</span>
            </span>
          </li>
        ))}
        <li className="text-xs text-white/50">{t.wx.source}</li>
      </ul>
    </div>
  );
}
