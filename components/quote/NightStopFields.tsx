"use client";

import { useState } from "react";
import { BedDouble } from "lucide-react";

/**
 * Optional "stop for the night on the way" fields for long drives (owner, 2 Jan 2027): a night stop needs two cars,
 * one to the stop and a second for the rest of the way, so it is quoted separately. The answers travel in the lead's
 * message (see nightStopNote), so the lead API, CRM and emails need no new fields.
 */
export function NightStopFields({ locale = "en", idPrefix, inputClass, labelClass, dark = false }: { locale?: "en" | "ar"; idPrefix: string; inputClass: string; labelClass?: string; dark?: boolean }) {
  const ar = locale === "ar";
  const [on, setOn] = useState(false);
  return (
    <div className={`rounded-xl px-4 py-3 ring-1 ${dark ? "bg-white/[0.07] ring-white/15" : "bg-white ring-hairline"}`}>
      <label className={`flex cursor-pointer items-start gap-2.5 text-sm font-semibold ${dark ? "text-white" : "text-ink"}`}>
        <input type="checkbox" name="nightStop" value="yes" checked={on} onChange={(e) => setOn(e.target.checked)} className={`mt-0.5 size-4 shrink-0 ${dark ? "accent-[#c8a96b]" : "accent-[#0b1726]"}`} />
        <span>
          <span className="flex items-center gap-1.5">
            <BedDouble className="size-4 text-brass" aria-hidden="true" /> {ar ? "التوقف للمبيت في الطريق" : "Stop for the night on the way"}
          </span>
          <span className={`mt-0.5 block text-xs font-normal leading-relaxed ${dark ? "text-white/60" : "text-ink-muted"}`}>
            {ar
              ? "للرحلات الطويلة: سيارة توصلك إلى محطة التوقف، وسيارة ثانية تكمل بك الطريق. نرسل سعر الجزأين معًا."
              : "For long drives: one car to your stop, a second car for the rest of the way. We quote both parts together."}
          </span>
        </span>
      </label>
      <div hidden={!on} className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-stop-place`} className={labelClass ?? (dark ? "text-sm font-medium text-white" : "text-sm font-medium text-ink")}>
            {ar ? "أين تريد التوقف؟" : "Where do you want to stop?"}
          </label>
          <input id={`${idPrefix}-stop-place`} name="stopPlace" disabled={!on} placeholder={ar ? "مدينة أو فندق، مثل الأحساء" : "City or hotel, e.g. Al Ahsa"} className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-stop-date`} className={labelClass ?? (dark ? "text-sm font-medium text-white" : "text-sm font-medium text-ink")}>
            {ar ? "موعد إكمال الرحلة" : "Continue on"}
          </label>
          <input id={`${idPrefix}-stop-date`} name="stopDate" type="date" disabled={!on} className={inputClass} />
        </div>
      </div>
    </div>
  );
}

/** Builds the line added to the lead message when a night stop is ticked (English, for the team). */
export function nightStopNote(get: (name: string) => string): string {
  if (get("nightStop") !== "yes") return "";
  const place = get("stopPlace").trim();
  const date = get("stopDate").trim();
  return `Night stop requested (two cars, quote both parts): stop at ${place || "not given"}; continue on ${date || "not given"}.`;
}

/** Puts the night-stop note in front of the traveller's own message. */
export function withNightStop(message: string, get: (name: string) => string): string {
  const note = nightStopNote(get);
  return [note, message.trim()].filter(Boolean).join("\n\n");
}
