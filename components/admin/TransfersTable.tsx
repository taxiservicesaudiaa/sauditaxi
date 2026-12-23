import Link from "next/link";
import {
  formatTripDate,
  relativeDay,
  type ConfirmedTransfer,
} from "@/lib/transfers";

export function TransfersTable({
  transfers,
  empty,
  today,
}: {
  transfers: ConfirmedTransfer[];
  empty: string;
  today: string;
}) {
  if (transfers.length === 0) {
    return <p className="px-5 py-10 text-center text-sm text-ink-muted">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-sm">
        <thead>
          <tr className="border-b border-hairline text-left text-ink-muted">
            <th className="px-5 py-3 font-medium">Date</th>
            <th className="px-5 py-3 font-medium">Time</th>
            <th className="px-5 py-3 font-medium">Client</th>
            <th className="px-5 py-3 font-medium">Trip</th>
            <th className="px-5 py-3 font-medium">Vehicle</th>
            <th className="px-5 py-3 font-medium">Amount</th>
            <th className="px-5 py-3 font-medium">Record</th>
          </tr>
        </thead>
        <tbody>
          {transfers.map((t) => {
            const rel = t.isoDate ? relativeDay(t.isoDate, today) : null;
            const soon = rel === "Today" || rel === "Tomorrow";
            return (
              <tr key={t.key} className="border-b border-hairline last:border-0 align-top hover:bg-sand/30">
                <td className="whitespace-nowrap px-5 py-3">
                  {t.isoDate ? (
                    <>
                      <div className="font-semibold text-ink">{formatTripDate(t.isoDate)}</div>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                          soon ? "bg-brass text-midnight" : "bg-sand/60 text-ink-soft"
                        }`}
                      >
                        {rel}
                      </span>
                    </>
                  ) : (
                    <span className="text-ink-muted">{t.date || "Date not set"}</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-5 py-3 text-ink-soft">{t.time || "—"}</td>
                <td className="px-5 py-3">
                  <Link href={t.href} className="font-semibold text-ink hover:text-brass">
                    {t.clientName || "—"}
                  </Link>
                  <div className="text-xs text-ink-muted">{t.phone}</div>
                </td>
                <td className="px-5 py-3 text-ink-soft">
                  {t.pickup || "—"} → {t.dropoff || "—"}
                </td>
                <td className="px-5 py-3 text-ink-soft">{t.vehicle || "—"}</td>
                <td className="whitespace-nowrap px-5 py-3 text-ink-soft">
                  {t.amount ? `${t.currency ?? "SAR"} ${t.amount.toLocaleString("en-US")}` : "—"}
                </td>
                <td className="px-5 py-3">
                  <Link href={t.href} className="text-xs font-semibold text-ink-soft hover:text-brass">
                    {t.source === "quotation" ? t.reference : "Lead"} →
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
