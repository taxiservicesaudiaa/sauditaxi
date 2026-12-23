import { listLeads, type Lead } from "@/lib/leads";
import { listQuotations, type Quotation } from "@/lib/quotations";

/**
 * Confirmed transfers = every accepted quotation, plus every lead marked
 * "Confirmed" that has no accepted quotation yet. Creating a quotation means
 * the client has already agreed, so an "Accepted" quotation is a booked job.
 */
export interface ConfirmedTransfer {
  key: string;
  source: "quotation" | "lead";
  href: string;
  clientName: string | null;
  phone: string | null;
  pickup: string | null;
  dropoff: string | null;
  /** The trip date as typed in the CRM. */
  date: string | null;
  /** The trip date as YYYY-MM-DD, or null when it cannot be read. */
  isoDate: string | null;
  time: string | null;
  vehicle: string | null;
  reference: string | null;
  amount: number | null;
  currency: string | null;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function iso(y: number, m: number, d: number): string | null {
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCMonth() !== m - 1) return null;
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** Read a trip date typed as 2026-08-01, 01/08/2026, 1-8-2026 or "1 Aug 2026". */
export function parseTripDate(raw: string | null | undefined): string | null {
  const s = raw?.trim();
  if (!s) return null;
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) return iso(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if (m) return iso(+m[3], +m[2], +m[1]); // day first, as used in Saudi Arabia
  m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3})[a-z]*\.?,?\s+(\d{4})/i);
  if (m) return iso(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]);
  m = s.match(/^([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/i);
  if (m) return iso(+m[3], MONTHS.indexOf(m[1].toLowerCase()) + 1, +m[2]);
  return null;
}

/** Today's date in Saudi Arabia as YYYY-MM-DD. */
export function riyadhToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

function fromQuotation(q: Quotation): ConfirmedTransfer {
  const vehicles = q.lineItems.map((li) => li.vehicleType).filter(Boolean);
  return {
    key: `q-${q.id}`,
    source: "quotation",
    href: `/admin/quotations/${q.id}`,
    clientName: q.clientName,
    phone: q.clientPhone,
    pickup: q.pickupLocation,
    dropoff: q.dropoffLocation,
    date: q.date,
    isoDate: parseTripDate(q.date),
    time: q.time,
    vehicle: vehicles.length ? [...new Set(vehicles)].join(", ") : null,
    reference: q.bookingReference || q.quoteNumber,
    amount: q.totalAmount,
    currency: q.currency,
  };
}

function fromLead(l: Lead): ConfirmedTransfer {
  return {
    key: `l-${l.id}`,
    source: "lead",
    href: `/admin/leads/${l.id}`,
    clientName: l.fullName,
    phone: l.phone,
    pickup: l.pickupLocation,
    dropoff: l.dropoffLocation,
    date: l.date,
    isoDate: parseTripDate(l.date),
    time: l.time,
    vehicle: l.vehicleType,
    reference: null,
    amount: null,
    currency: null,
  };
}

function sortKey(t: ConfirmedTransfer): string {
  return `${t.isoDate ?? "9999-99-99"} ${t.time ?? ""}`;
}

/** All confirmed transfers, earliest trip first; undated ones last. */
export async function listConfirmedTransfers(): Promise<ConfirmedTransfer[]> {
  const [accepted, leads] = await Promise.all([listQuotations("Accepted"), listLeads()]);
  const leadStatus = new Map(leads.map((l) => [l.id, l.status]));

  const out: ConfirmedTransfer[] = [];
  const covered = new Set<string>();
  for (const q of accepted) {
    if (q.leadId) {
      covered.add(q.leadId);
      // A transfer cancelled on its lead is no longer a confirmed job.
      if (leadStatus.get(q.leadId) === "Cancelled") continue;
    }
    out.push(fromQuotation(q));
  }
  for (const l of leads) {
    if (l.status === "Confirmed" && !covered.has(l.id)) out.push(fromLead(l));
  }
  return out.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}

/** Transfers from today through the next `days` days. */
export function upcomingWithin(
  transfers: ConfirmedTransfer[],
  days = 7,
  today = riyadhToday()
): ConfirmedTransfer[] {
  return transfers.filter((t) => {
    if (!t.isoDate) return false;
    const d = daysBetween(today, t.isoDate);
    return d >= 0 && d <= days;
  });
}

/** "Today", "Tomorrow", "In 3 days" or "2 days ago". */
export function relativeDay(isoDate: string, today = riyadhToday()): string {
  const d = daysBetween(today, isoDate);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  if (d === -1) return "Yesterday";
  return d > 0 ? `In ${d} days` : `${-d} days ago`;
}

/** "Wed 24 Dec 2026" for a YYYY-MM-DD date. */
export function formatTripDate(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
