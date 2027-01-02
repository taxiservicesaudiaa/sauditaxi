"use client";

import { NightStopFields, withNightStop } from "@/components/quote/NightStopFields";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Pencil, Send } from "lucide-react";
import { getDictionary, interpolate, localeFromPathname } from "@/lib/i18n";
import { rememberFirstTouch, submitLead } from "@/lib/lead-submit";

/** Step-1 values collected by a hero quick form. */
export type QuickTrip = { pickup: string; dropoff: string; date?: string; time?: string; passengers?: string };

const luggageOptions = ["0", "1", "2", "3", "4", "5+"];

/** Read step-1 values from a quick form submit; `extra` overrides (e.g. controlled From/To fields). */
export function readTrip(form: HTMLFormElement, extra: Partial<QuickTrip> = {}): QuickTrip {
  const data = new FormData(form);
  const get = (k: string) => ((data.get(k) as string | null) ?? "").trim();
  return { pickup: get("pickup"), dropoff: get("dropoff"), date: get("date"), time: get("time"), passengers: get("passengers"), ...extra };
}

const TONES = {
  light: {
    label: "text-xs font-semibold text-ink-soft",
    field: "mt-1.5 h-11 w-full rounded-lg border border-hairline bg-white px-3 text-sm text-ink placeholder:text-ink-muted outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/30",
    area: "mt-1.5 min-h-[5rem] w-full rounded-lg border border-hairline bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-muted outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/30",
    step: "text-brass",
    title: "text-ink",
    summary: "bg-sand/50 text-ink ring-1 ring-hairline",
    edit: "text-midnight hover:text-brass",
    muted: "text-ink-muted",
    submit: "bg-brass text-midnight hover:bg-brass-soft",
    error: "text-red-600",
    success: "border-green-200 bg-green-50 text-ink",
    successIcon: "text-green-600",
    again: "border-hairline text-ink hover:bg-offwhite",
  },
  dark: {
    label: "text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 rtl:tracking-normal",
    field: "mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-white/[0.07] px-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brass focus:bg-white/[0.12] focus:ring-2 focus:ring-brass/30 [color-scheme:dark]",
    area: "mt-1.5 min-h-[5rem] w-full rounded-lg border border-white/15 bg-white/[0.07] px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brass focus:bg-white/[0.12] focus:ring-2 focus:ring-brass/30",
    step: "text-brass",
    title: "text-white",
    summary: "bg-white/[0.06] text-white ring-1 ring-white/10",
    edit: "text-brass hover:text-white",
    muted: "text-white/55",
    submit: "bg-brass text-midnight hover:bg-brass-soft",
    error: "text-red-300",
    success: "border-white/15 bg-white/[0.06] text-white",
    successIcon: "text-brass",
    again: "border-white/20 text-white hover:bg-white/10",
  },
} as const;

/**
 * Step 2 of every hero quick form: contact details (name, phone, email,
 * luggage, message), shown in the same card after step 1 instead of sending
 * the visitor to /get-quote. Submits the trip and the details together through
 * lib/lead-submit.ts to the existing /api/leads endpoint (same payload as the
 * full QuoteForm).
 */
export function QuoteStepTwo({
  trip,
  onBack,
  tone = "light",
  layout = "stack",
  serviceType,
  route,
  messagePlaceholder,
  className = "",
}: {
  trip: QuickTrip;
  onBack: () => void;
  tone?: keyof typeof TONES;
  layout?: "stack" | "bar";
  serviceType?: string;
  route?: string;
  /** Overrides the message placeholder (e.g. asking for the flight number on airport pages). */
  messagePlaceholder?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const dict = getDictionary(locale);
  const t = dict.quoteForm;
  const s = dict.quoteSteps;
  const c = TONES[tone];
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  rememberFirstTouch();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => (data.get(k) as string | null) ?? "";
    setStatus("submitting");
    setErrorMsg("");
    const filled = { dropoff: trip.dropoff || get("dropoff"), date: trip.date || get("date"), time: trip.time || get("time") };
    const result = await submitLead(
      { ...trip, ...filled, name: get("name"), phone: get("phone"), email: get("email"), luggage: get("luggage"), message: withNightStop(get("message"), get) },
      { serviceType: serviceType ?? (locale === "ar" ? "نموذج الحجز السريع" : "Hero quick quote"), route, pathname }
    );
    if (result.ok) setStatus("success");
    else {
      setStatus("error");
      setErrorMsg(result.network ? t.networkError : result.error ?? t.genericError);
    }
  }

  if (status === "success") {
    return (
      <div className={`rounded-2xl border p-6 text-center ${c.success} ${className}`} role="status" aria-live="polite">
        <CheckCircle2 className={`mx-auto size-10 ${c.successIcon}`} aria-hidden="true" />
        <p className="mt-3 text-lg font-bold">{t.successTitle}</p>
        <p className={`mx-auto mt-1 max-w-md text-sm ${c.muted}`}>{t.successBody}</p>
        <button type="button" onClick={onBack} className={`mt-5 inline-flex h-10 items-center rounded-lg border px-4 text-sm font-semibold transition ${c.again}`}>
          {t.sendAnother}
        </button>
      </div>
    );
  }

  const when = [trip.date, trip.time].filter(Boolean).join(" · ");
  // Ask here for anything step 1 did not collect, so every lead has a destination, date and time.
  const missing = { dropoff: !trip.dropoff, date: !trip.date, time: !trip.time };
  const submitting = status === "submitting";
  const bar = layout === "bar";

  return (
    <form onSubmit={handleSubmit} aria-label={t.ariaLabel} className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={`text-xs font-bold uppercase ${c.step}`}>{interpolate(s.step, { n: "2" })}</p>
        <button type="button" onClick={onBack} className={`inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 ${c.edit}`}>
          <Pencil className="size-3.5" aria-hidden="true" /> {s.edit}
        </button>
      </div>
      <p className={`mt-1 text-lg font-bold ${c.title}`}>{s.detailsTitle}</p>
      <p className={`mt-3 rounded-lg px-3 py-2 text-sm ${c.summary}`}>
        <span className="font-semibold">{trip.pickup}</span>
        {trip.dropoff && (
          <>
            {" "}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span> <span className="font-semibold">{trip.dropoff}</span>
          </>
        )}
        {when && <span className={c.muted}> · {when}</span>}
        {trip.passengers && <span className={c.muted}> · {trip.passengers} {s.passengers}</span>}
      </p>

      <div className={`mt-4 grid gap-3 ${bar ? "sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1.2fr_0.6fr]" : "sm:grid-cols-2"}`}>
        {missing.dropoff && (
          <div className={bar ? "" : "sm:col-span-2"}>
            <label htmlFor="s2-dropoff" className={c.label}>{t.dropoff}</label>
            <input id="s2-dropoff" name="dropoff" required placeholder={t.dropoffPlaceholder} className={c.field} />
          </div>
        )}
        {missing.date && (
          <div>
            <label htmlFor="s2-date" className={c.label}>{t.date}</label>
            <input id="s2-date" name="date" type="date" required className={c.field} />
          </div>
        )}
        {missing.time && (
          <div>
            <label htmlFor="s2-time" className={c.label}>{t.time}</label>
            <input id="s2-time" name="time" type="time" required className={c.field} />
          </div>
        )}
        <div>
          <label htmlFor="s2-name" className={c.label}>{t.fullName}</label>
          <input id="s2-name" name="name" autoComplete="name" required autoFocus placeholder={t.fullNamePlaceholder} className={c.field} />
        </div>
        <div>
          <label htmlFor="s2-phone" className={c.label}>{t.phone}</label>
          <input id="s2-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+966 5X XXX XXXX" className={c.field} dir="ltr" />
        </div>
        <div className={bar ? "" : "sm:col-span-2"}>
          <label htmlFor="s2-email" className={c.label}>
            {t.email} <span className="font-normal normal-case opacity-75">{t.optional}</span>
          </label>
          <input id="s2-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={c.field} dir="ltr" />
        </div>
        <div>
          <label htmlFor="s2-luggage" className={c.label}>{t.luggage}</label>
          <select id="s2-luggage" name="luggage" defaultValue="2" className={c.field}>
            {luggageOptions.map((o) => (
              <option key={o} value={o} className="text-ink">{o}</option>
            ))}
          </select>
        </div>
        <div className={bar ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-2"}>
          <NightStopFields locale={locale === "ar" ? "ar" : "en"} idPrefix="s2" inputClass={c.field} labelClass={c.label} dark={tone === "dark"} />
        </div>
        <div className={bar ? "sm:col-span-2 lg:col-span-4" : ""}>
          <label htmlFor="s2-message" className={c.label}>
            {t.message} <span className="font-normal normal-case opacity-75">{t.optional}</span>
          </label>
          <textarea id="s2-message" name="message" rows={bar ? 2 : 3} placeholder={messagePlaceholder ?? t.messagePlaceholder} className={c.area} />
        </div>
      </div>

      <button type="submit" disabled={submitting} className={`mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg px-6 text-sm font-bold transition-colors disabled:opacity-60 ${c.submit}`}>
        <Send className="size-4" aria-hidden="true" />
        {submitting ? t.sending : t.sendRequest}
      </button>
      <p className={`mt-3 text-center text-xs ${status === "error" ? c.error : c.muted}`} aria-live="polite">
        {status === "error" ? errorMsg : t.disclaimer}
      </p>
    </form>
  );
}
