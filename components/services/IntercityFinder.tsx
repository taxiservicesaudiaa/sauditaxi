"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, Search } from "lucide-react";

/**
 * Route finder for /intercity-transfers and its Arabic page: pick a starting point, then a destination, and see the
 * "from" price and a link to the route page. Items are prebuilt on the server (labels and links already in the
 * page's language, from data/intercity-hub.ts FINDER_ROUTES); nothing is fetched.
 */

export type FinderItem = { slug: string; from: string; to: string; href: string; price: number; currency: string; curLabel: string; border: boolean };
export type FinderUi = { from: string; to: string; anywhere: string; swap: string; count: { one: string; two: string; few: string; many: string }; fromWord: string; border: string };

export function IntercityFinder({ items, initialFrom, ui, ar = false }: { items: FinderItem[]; initialFrom: string; ui: FinderUi; ar?: boolean }) {
  const origins = useMemo(() => [...new Set(items.map((r) => r.from))].sort((a, b) => a.localeCompare(b, ar ? "ar" : "en")), [items, ar]);
  const [from, setFrom] = useState(origins.includes(initialFrom) ? initialFrom : origins[0]);
  const [to, setTo] = useState("");

  const fromHere = useMemo(
    () => items.filter((r) => r.from === from).sort((a, b) => (a.currency === b.currency ? a.price - b.price : a.currency === "SAR" ? -1 : 1)),
    [items, from],
  );
  const shown = to ? fromHere.filter((r) => r.to === to) : fromHere;
  const swap = to ? items.find((r) => r.from === to && r.to === from) : undefined;
  const n = shown.length;
  const countText = (n === 1 ? ui.count.one : n === 2 ? ui.count.two : n <= 10 ? ui.count.few : ui.count.many).replace("{n}", String(n)).replace("{from}", from);

  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-xl ring-1 ring-hairline sm:p-7">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <label className="block min-w-0">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted rtl:tracking-normal">{ui.from}</span>
          <select
            value={from}
            onChange={(e) => {
              setFrom(e.target.value);
              setTo("");
            }}
            className="mt-1.5 w-full rounded-xl border border-hairline bg-offwhite px-3 py-3 text-base font-semibold focus:border-brass focus:outline-none"
          >
            {origins.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          disabled={!swap}
          onClick={() => {
            if (!swap) return;
            setFrom(swap.from);
            setTo(swap.to);
          }}
          className="hidden size-11 items-center justify-center rounded-full border border-hairline text-brass transition enabled:hover:border-brass disabled:opacity-30 sm:flex"
          aria-label={ui.swap}
        >
          <ArrowLeftRight className="size-4" aria-hidden="true" />
        </button>
        <label className="block min-w-0">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted rtl:tracking-normal">{ui.to}</span>
          <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-1.5 w-full rounded-xl border border-hairline bg-offwhite px-3 py-3 text-base font-semibold focus:border-brass focus:outline-none">
            <option value="">
              {ui.anywhere} ({fromHere.length})
            </option>
            {[...new Set(fromHere.map((r) => r.to))].sort((a, b) => a.localeCompare(b, ar ? "ar" : "en")).map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-5 flex items-center gap-2 text-sm text-ink-muted">
        <Search className="size-4 shrink-0 text-brass" aria-hidden="true" />
        <span>{countText}</span>
      </p>
      <ul className="mt-3 max-h-[22rem] divide-y divide-hairline overflow-y-auto rounded-2xl ring-1 ring-hairline">
        {shown.map((r) => (
          <li key={r.slug}>
            <Link href={r.href} className="group flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-offwhite">
              <span className="min-w-0">
                <span className="block font-semibold text-ink group-hover:text-brass">
                  {r.from} {ar ? "←" : "→"} {r.to}
                </span>
                {r.border ? <span className="text-xs text-ink-muted">{ui.border}</span> : null}
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="text-end">
                  <span className="block text-[11px] text-ink-muted">{ui.fromWord}</span>
                  <span className="block font-bold tabular-nums text-ink">
                    {ar ? `${r.price.toLocaleString("en-US")} ${r.curLabel}` : `${r.curLabel} ${r.price.toLocaleString("en-US")}`}
                  </span>
                </span>
                <ArrowRight className="size-4 text-brass rtl:-scale-x-100" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
