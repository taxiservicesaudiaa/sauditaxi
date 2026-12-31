"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageSquareQuote, Tag } from "lucide-react";
import { FARE_VEHICLES, findFare } from "@/data/fare-lookup";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { placeAr } from "@/data/route-vehicle-fares";

/**
 * Instant price under the pickup / drop-off fields of the quote forms (31 Dec 2026). Shows the published starting
 * prices when the trip matches a priced route (data/fare-lookup.ts), otherwise says we'll quote it. Prices are
 * always "from" (owner rule). Inclusions are owner-confirmed (31 Dec 2026): fuel, tolls and airport parking are
 * included in the quoted price, with no hidden fees.
 */

const num = (n: number) => n.toLocaleString("en-US");

export function InstantPrice({ pickup, dropoff, locale = "en" }: { pickup: string; dropoff: string; locale?: "en" | "ar" }) {
  const ar = locale === "ar";
  const pathname = usePathname();
  if (pickup.trim().length < 3 || dropoff.trim().length < 3) return null;
  const m = findFare(pickup, dropoff);

  if (!m) {
    return (
      <div aria-live="polite" className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm text-ink-soft ring-1 ring-hairline">
        <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
        <p>{ar ? "سنرسل لك عرض سعر لهذه الرحلة. أكمل النموذج وأرسله، ونرد عليك بالسعر." : "We'll quote this trip for you. Fill in the form and send it, and we'll reply with your price."}</p>
      </div>
    );
  }

  const fares = [...m.fares].sort((a, b) => a.from - b.from).slice(0, 4);
  const route = ar ? `${placeAr(m.from)} إلى ${placeAr(m.to)}` : `${m.from} to ${m.to}`;
  // Owner rule: Umrah travellers collected at Jeddah Airport add 90 SAR for parking, so don't say parking is included there.
  const parkingExtra = !!m.note && /parking/i.test(m.note.en);
  const href = ar ? getArPathForEnPathLight(m.href) ?? m.href : m.href;

  return (
    <div aria-live="polite" className="rounded-xl bg-brass/10 px-4 py-3 ring-1 ring-brass/40">
      <p className="flex items-center gap-2 text-sm font-bold text-ink">
        <Tag className="size-4 text-brass" aria-hidden="true" /> {ar ? `أسعار رحلة ${route}، تبدأ من:` : `Starting prices: ${route}`}
      </p>
      <ul className="mt-2 space-y-1 text-sm">
        {fares.map((x) => {
          const v = FARE_VEHICLES[x.vehicle];
          const cur = x.currency === "KWD" ? (ar ? "دينار" : "KWD") : ar ? "ريال" : "SAR";
          return (
            <li key={`${x.vehicle}-${x.from}`} className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 text-ink-soft">
                {ar ? v.kindAr : v.kind}
                {x.option ? <span className="text-xs text-ink-muted"> · {ar ? x.option.ar : x.option.en}</span> : null}
              </span>
              <span className="shrink-0 text-ink">
                <span className="text-xs text-ink-muted">{ar ? "من " : "from "}</span>
                <bdi dir="ltr" className="font-bold tabular-nums">{num(x.from)}</bdi> <span className="text-xs">{cur}</span>
              </span>
            </li>
          );
        })}
      </ul>
      {m.note ? <p className="mt-2 text-xs font-semibold leading-relaxed text-ink">{ar ? m.note.ar : m.note.en}</p> : null}
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {ar
          ? parkingExtra
            ? "السعر للسيارة كاملة في اتجاه واحد، ويشمل الوقود والرسوم، بلا رسوم مخفية. نؤكد سعرك في عرض السعر."
            : "السعر للسيارة كاملة في اتجاه واحد، ويشمل الوقود والرسوم ومواقف المطار، بلا رسوم مخفية. نؤكد سعرك في عرض السعر."
          : parkingExtra
            ? "For the whole car, one way. Fuel and tolls are included, with no hidden fees. We confirm your price in the quotation."
            : "For the whole car, one way. Fuel, tolls and airport parking are included, with no hidden fees. We confirm your price in the quotation."}
      </p>
      {decodeURI(pathname) === decodeURI(href) ? null : (
      <Link href={href} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-ink underline decoration-brass underline-offset-2 hover:text-brass">
        {ar ? "شاهد السيارات والأسعار" : "See the cars and prices"} <ArrowRight className="size-3.5 text-brass rtl:-scale-x-100" aria-hidden="true" />
      </Link>
      )}
    </div>
  );
}
