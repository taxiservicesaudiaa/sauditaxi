"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { QuoteStepTwo, readTrip, type QuickTrip } from "@/components/quote/QuoteStepTwo";

const BOX = "mt-10 rounded-2xl bg-white p-4 text-ink shadow-xl";

/**
 * Dammam Airport hero quick bar (moved out of DammamAirportView unchanged). Step 1: destination, arrival date and
 * passengers; step 2 (contact details, plus anything step 1 did not collect) opens in the same card:
 * components/quote/QuoteStepTwo.tsx → /api/leads.
 */
export function DammamQuickBar({ airport, title, text, destinations }: { airport: string; title: string; text: string; destinations: string[] }) {
  const [trip, setTrip] = useState<QuickTrip | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTrip(readTrip(e.currentTarget, { pickup: airport }));
  }

  return (
    <>
      <form hidden={!!trip} onSubmit={handleSubmit} aria-label="Quick quote form" className={`${BOX} grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr_auto] lg:items-end`}>
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-bold">{title}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{text}</p>
        </div>
        <label className="block text-xs font-semibold text-ink-soft">
          Destination
          <select name="dropoff" className="mt-1 block h-11 w-full rounded-lg border border-hairline bg-white px-3 text-sm text-ink" defaultValue="Al Khobar">
            {destinations.map((d) => (
              <option key={d} value={d === "Other" ? "" : d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold text-ink-soft">
          Arrival date
          <input type="date" name="date" className="mt-1 block h-11 w-full rounded-lg border border-hairline bg-white px-3 text-sm text-ink" />
        </label>
        <label className="block text-xs font-semibold text-ink-soft">
          Passengers
          <select name="passengers" className="mt-1 block h-11 w-full rounded-lg border border-hairline bg-white px-3 text-sm text-ink" defaultValue="2">
            {["1", "2", "3", "4", "5", "6", "7+"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-midnight px-5 text-sm font-bold text-white transition hover:bg-brass hover:text-midnight sm:col-span-2 lg:col-span-1">
          Continue <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </form>
      {trip && (
        <QuoteStepTwo
          trip={trip}
          onBack={() => setTrip(null)}
          layout="bar"
          messagePlaceholder="Flight number and landing time, child seats, extra stops"
          className={BOX}
        />
      )}
    </>
  );
}
