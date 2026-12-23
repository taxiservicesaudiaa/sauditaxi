import { AdminNotice } from "@/components/admin/AdminNotice";
import { TransfersTable } from "@/components/admin/TransfersTable";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  daysBetween,
  listConfirmedTransfers,
  riyadhToday,
  type ConfirmedTransfer,
} from "@/lib/transfers";

export const dynamic = "force-dynamic";

function Section({
  title,
  note,
  transfers,
  empty,
  today,
}: {
  title: string;
  note?: string;
  transfers: ConfirmedTransfer[];
  empty: string;
  today: string;
}) {
  return (
    <section className="rounded-xl border border-hairline bg-white">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline px-5 py-4">
        <h2 className="font-semibold text-ink">
          {title} <span className="text-ink-muted">({transfers.length})</span>
        </h2>
        {note && <p className="text-xs text-ink-muted">{note}</p>}
      </div>
      <TransfersTable transfers={transfers} empty={empty} today={today} />
    </section>
  );
}

export default async function ConfirmedTransfersPage() {
  const configured = isSupabaseConfigured();
  const today = riyadhToday();
  let all: ConfirmedTransfer[] = [];
  let error: string | null = null;

  if (configured) {
    try {
      all = await listConfirmedTransfers();
    } catch (e) {
      error = e instanceof Error ? e.message : "Failed to load transfers.";
    }
  }

  const inDays = (t: ConfirmedTransfer) => (t.isoDate ? daysBetween(today, t.isoDate) : null);
  const week = all.filter((t) => {
    const d = inDays(t);
    return d !== null && d >= 0 && d <= 7;
  });
  const later = all.filter((t) => (inDays(t) ?? -1) > 7);
  const undated = all.filter((t) => !t.isoDate);
  const past = all.filter((t) => (inDays(t) ?? 0) < 0).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Confirmed Transfers</h1>
        <p className="text-sm text-ink-muted">
          Every accepted quotation and every lead marked Confirmed, by trip date (Saudi time).
        </p>
      </div>

      {!configured && (
        <AdminNotice title="Supabase is not configured">
          Set <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to load transfers.
        </AdminNotice>
      )}
      {error && <AdminNotice title="Could not load transfers">{error}</AdminNotice>}

      <Section
        title="Next 7 days"
        note="Today and the coming week"
        transfers={week}
        empty="No confirmed transfers in the next 7 days."
        today={today}
      />
      <Section title="Later" transfers={later} empty="Nothing booked further ahead yet." today={today} />
      {undated.length > 0 && (
        <Section
          title="Date not set"
          note="Add a trip date on the quotation so it shows in the right week"
          transfers={undated}
          empty=""
          today={today}
        />
      )}
      <Section title="Past" note="Most recent first" transfers={past} empty="No past transfers." today={today} />
    </div>
  );
}
