"use client";

import { Children, cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Passenger filter for the fares band (RouteVehicleFares). The cards are rendered on the server and passed in as
 * children; `seats[i]` is the highest passenger count card i allows. Only group sizes that actually narrow the list
 * get a button, so a route whose cars all take the same group shows no filter at all.
 */

const GROUPS = [
  { need: 4, label: "4–5" },
  { need: 6, label: "6–7" },
  { need: 8, label: "8+" },
];

export function FareGrid({ seats, locale = "en", className, children }: { seats: number[]; locale?: "en" | "ar"; className?: string; children: ReactNode }) {
  const ar = locale === "ar";
  const [need, setNeed] = useState(0);
  // A group button shows only if some car takes it and at least one car doesn't (otherwise it filters nothing).
  const options = GROUPS.filter((g) => {
    const fits = seats.filter((s) => s >= g.need).length;
    return fits > 0 && fits < seats.length;
  });
  const items = Children.toArray(children);

  return (
    <>
      {options.length ? (
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={ar ? "عدد الركاب" : "Number of passengers"}>
          <span className="me-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
            <Users className="size-4 text-brass" aria-hidden="true" /> {ar ? "كم عددكم؟" : "How many of you?"}
          </span>
          {[{ need: 0, label: ar ? "الكل" : "All" }, ...options.map((o) => ({ need: o.need, label: o.label }))].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={need === o.need}
              onClick={() => setNeed(o.need)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold ring-1 transition",
                need === o.need ? "bg-midnight text-white ring-midnight" : "bg-white text-ink ring-hairline hover:ring-brass",
              )}
            >
              <bdi dir="ltr">{o.label}</bdi>
            </button>
          ))}
        </div>
      ) : null}
      <ul className={className}>
        {items.map((child, i) =>
          isValidElement(child) ? cloneElement(child as ReactElement<{ hidden?: boolean }>, { hidden: (seats[i] ?? 99) < need }) : child,
        )}
      </ul>
    </>
  );
}
