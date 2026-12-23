import Link from "next/link";
import { Inbox, Sparkles, CircleCheck, CircleX, CalendarClock, CalendarCheck } from "lucide-react";
import { TransfersTable } from "@/components/admin/TransfersTable";
import {
  listConfirmedTransfers,
  riyadhToday,
  upcomingWithin,
  type ConfirmedTransfer,
} from "@/lib/transfers";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  LEAD_STATUSES,
  getLeadStats,
  listLeads,
  type Lead,
  type LeadStats,
} from "@/lib/leads";

export const dynamic = "force-dynamic";

const emptyStats: LeadStats = {
  total: 0,
  today: 0,
  byStatus: LEAD_STATUSES.reduce(
    (acc, s) => ({ ...acc, [s]: 0 }),
    {} as LeadStats["byStatus"]
  ),
};

export default async function AdminDashboardPage() {
  const configured = isSupabaseConfigured();
  let stats = emptyStats;
  let recent: Lead[] = [];
  let confirmed: ConfirmedTransfer[] = [];
  const today = riyadhToday();
  let error: string | null = null;

  if (configured) {
    try {
      [stats, recent, confirmed] = await Promise.all([
        getLeadStats(),
        listLeads(),
        listConfirmedTransfers(),
      ]);
      recent = recent.slice(0, 8);
    } catch (e) {
      error = e instanceof Error ? e.message : "Failed to load leads.";
    }
  }

  const upcoming = upcomingWithin(confirmed, 7, today);
  const confirmedAhead = confirmed.filter((t) => !t.isoDate || t.isoDate >= today).length;

  const cards = [
    { label: "Total leads", value: stats.total, icon: Inbox },
    { label: "New leads", value: stats.byStatus.New, icon: Sparkles },
    { label: "Confirmed transfers", value: confirmedAhead, icon: CircleCheck, href: "/admin/transfers" },
    { label: "Next 7 days", value: upcoming.length, icon: CalendarCheck, href: "/admin/transfers" },
    { label: "Cancelled", value: stats.byStatus.Cancelled, icon: CircleX },
    { label: "Leads today", value: stats.today, icon: CalendarClock },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
        <p className="text-sm text-ink-muted">Upcoming transfers and your latest leads.</p>
      </div>

      {!configured && (
        <AdminNotice title="Supabase is not configured">
          Set <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in your
          environment and run <code>supabase/schema.sql</code> to start storing leads.
        </AdminNotice>
      )}
      {error && <AdminNotice title="Could not load leads">{error}</AdminNotice>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {cards.map((c) => {
          const Icon = c.icon;
          const body = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-muted">{c.label}</span>
                <Icon className="size-4 text-brass" />
              </div>
              <p className="mt-2 text-3xl font-bold text-ink">{c.value}</p>
            </>
          );
          return c.href ? (
            <Link key={c.label} href={c.href} className="rounded-xl border border-hairline bg-white p-5 transition-colors hover:border-brass">
              {body}
            </Link>
          ) : (
            <div key={c.label} className="rounded-xl border border-hairline bg-white p-5">
              {body}
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-hairline bg-white">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div>
            <h2 className="font-semibold text-ink">Upcoming transfers</h2>
            <p className="text-xs text-ink-muted">Confirmed transfers from today through the next 7 days</p>
          </div>
          <Link href="/admin/transfers" className="text-sm font-semibold text-ink-soft hover:text-brass">
            All confirmed →
          </Link>
        </div>
        <TransfersTable
          transfers={upcoming}
          empty="No confirmed transfers in the next 7 days."
          today={today}
        />
      </div>

      <div className="rounded-xl border border-hairline bg-white">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <h2 className="font-semibold text-ink">Recent leads</h2>
          <Link href="/admin/leads" className="text-sm font-semibold text-ink-soft hover:text-brass">
            View all →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">No leads yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-hairline text-left text-ink-muted">
                  <th className="px-5 py-3 font-medium">Client</th>
                  <th className="px-5 py-3 font-medium">Trip</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((lead) => (
                  <tr key={lead.id} className="border-b border-hairline last:border-0 hover:bg-sand/30">
                    <td className="px-5 py-3">
                      <Link href={`/admin/leads/${lead.id}`} className="font-semibold text-ink hover:text-brass">
                        {lead.fullName || "—"}
                      </Link>
                      <div className="text-xs text-ink-muted">{lead.phone}</div>
                    </td>
                    <td className="px-5 py-3 text-ink-soft">
                      {lead.pickupLocation || "—"} → {lead.dropoffLocation || "—"}
                    </td>
                    <td className="px-5 py-3 text-ink-soft">
                      {lead.date || "—"} {lead.time || ""}
                    </td>
                    <td className="px-5 py-3"><StatusBadge status={lead.status} /></td>
                    <td className="px-5 py-3 text-ink-muted">
                      {new Date(lead.createdAt).toLocaleDateString("en-GB")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
