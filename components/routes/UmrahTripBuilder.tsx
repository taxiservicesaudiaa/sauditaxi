"use client";

import { useMemo, useState } from "react";
import { Check, MessageCircle, RotateCcw, X } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import type { UmrahLeg } from "@/data/umrah-taxi-service-page";

/**
 * Umrah trip builder for /umrah-taxi-service (EN + AR): tick rides, pick a car size, see a running "from" total and
 * send the plan as a prefilled WhatsApp message. Prices come from data/umrah-taxi-service-page.ts; nothing is stored.
 * The ride titles are also rendered as plain links on the page, so the content does not depend on this component.
 */

export type BuilderLabels = {
  sizeLabel: string;
  sedan: string;
  family: string;
  familyNote: string;
  totalLabel: string;
  askLabel: string;
  askNote: string;
  sendLabel: string;
  waIntro: string;
  waRides: string;
  waTotal: string;
  waEnd: string;
  currency: string;
  resetTypical: string;
  clear: string;
  foot: string;
};

const num = (n: number) => n.toLocaleString("en-US");

export function UmrahTripBuilder({ legs, labels }: { legs: UmrahLeg[]; labels: BuilderLabels }) {
  const typical = useMemo(() => legs.filter((l) => l.typical).map((l) => l.id), [legs]);
  const [picked, setPicked] = useState<string[]>(typical);
  const [size, setSize] = useState<"sedan" | "family">("sedan");

  const chosen = legs.filter((l) => picked.includes(l.id));
  const total = chosen.reduce((s, l) => s + (l[size] ?? 0), 0);
  const asks = chosen.filter((l) => l[size] === null).length;
  const sizeName = size === "sedan" ? labels.sedan : labels.family;
  const message = [
    `${labels.waIntro} ${sizeName}`,
    labels.waRides,
    ...chosen.map((l, i) => `${i + 1}. ${l.title}${l[size] !== null ? ` (${labels.currency} ${num(l[size] as number)})` : ` (${labels.askLabel})`}`),
    `${labels.waTotal} ${labels.currency} ${num(total)}`,
    labels.waEnd,
  ].join("\n");

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <fieldset className="min-w-0">
        <legend className="sr-only">{labels.sizeLabel}</legend>
        <ul className="grid gap-3 sm:grid-cols-2">
          {legs.map((l) => {
            const on = picked.includes(l.id);
            const price = l[size];
            return (
              <li key={l.id}>
                <label className={`flex h-full cursor-pointer gap-3 rounded-2xl p-4 ring-1 transition ${on ? "bg-midnight text-white ring-midnight" : "bg-white text-ink ring-hairline hover:ring-brass"}`}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(l.id)} />
                  <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 ${on ? "border-brass bg-brass text-midnight" : "border-hairline"}`} aria-hidden="true">
                    {on ? <Check className="size-3.5" strokeWidth={3} /> : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug">{l.title}</span>
                    <span className={`mt-1 block text-xs ${on ? "text-white/70" : "text-ink-soft"}`}>
                      {l.km} · {l.time}
                    </span>
                  </span>
                  <span className={`shrink-0 text-end text-sm font-bold ${on ? "text-brass" : "text-midnight"}`}>
                    {price !== null ? (
                      <>
                        {num(price)} <span className="text-[10px] font-semibold">{labels.currency}</span>
                      </>
                    ) : (
                      <span className="text-xs font-semibold">{labels.askLabel}</span>
                    )}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <aside className="min-w-0 rounded-3xl bg-midnight p-6 text-white lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <p className="text-sm font-semibold text-brass">{labels.sizeLabel}</p>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label={labels.sizeLabel}>
          {(["sedan", "family"] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(s)}
              className={`rounded-xl px-3 py-2.5 text-sm font-bold transition ${size === s ? "bg-brass text-midnight" : "bg-white/10 text-white hover:bg-white/20"}`}
            >
              {s === "sedan" ? labels.sedan : labels.family}
            </button>
          ))}
        </div>
        {size === "family" ? <p className="mt-2 text-xs text-white/65">{labels.familyNote}</p> : null}
        <p className="mt-6 text-sm text-white/70">{labels.totalLabel}</p>
        <p className="text-4xl font-bold text-brass">
          <span dir="ltr">{num(total)}</span> <span className="text-base font-semibold">{labels.currency}</span>
        </p>
        {asks ? <p className="mt-2 text-xs text-white/70">{labels.askNote}</p> : null}
        <a href={whatsappLink(message)} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:brightness-95">
          <MessageCircle className="size-4" aria-hidden="true" /> {labels.sendLabel}
        </a>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setPicked(typical)} className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/25 px-3 py-2 text-xs font-semibold hover:border-brass">
            <RotateCcw className="size-3.5" aria-hidden="true" /> {labels.resetTypical}
          </button>
          <button type="button" onClick={() => setPicked([])} className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/25 px-3 py-2 text-xs font-semibold hover:border-brass">
            <X className="size-3.5" aria-hidden="true" /> {labels.clear}
          </button>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/55">{labels.foot}</p>
      </aside>
    </div>
  );
}
