import Link from "next/link";
import { ArrowRight, MessageCircle, PlaneTakeoff } from "lucide-react";
import { FC_BOX, FC_BOX_UI, FC_PATH } from "@/data/flight-cancelled";
import { getRoute } from "@/data/routes";
import { whatsappLink } from "@/lib/site";

/**
 * "Flight cancelled at X? We'll drive you to another airport" band on the English airport pages (2 Jan 2027).
 * Lists the nearest other airports by road (distance and time from data/routes.ts) and links to /flight-cancelled-transfers.
 */
export function FlightCancelledBox({ airport }: { airport: string }) {
  const box = FC_BOX[airport];
  if (!box) return null;
  const alts = box.alts.map((x) => ({ ...x, r: getRoute(x.slug) })).filter((x) => x.r);
  const u = FC_BOX_UI;
  return (
    <section aria-labelledby={`fc-${airport}`} className="border-y border-brass/30 bg-brass/10 py-10 sm:py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass">
            <PlaneTakeoff className="size-4" aria-hidden="true" /> {u.kicker}
          </p>
          <h2 id={`fc-${airport}`} className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{u.title(box.name)}</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{alts.length ? u.text : u.textNoAlts}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={whatsappLink(u.wa(box.name))} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5a]">
              <MessageCircle className="size-4" aria-hidden="true" /> {u.waLabel}
            </a>
            <Link href={FC_PATH} className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass">
              {u.more} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        {alts.length ? (
          <div className="rounded-2xl bg-white p-5 ring-1 ring-hairline sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">{u.altsLabel}</p>
            <ul className="mt-3 divide-y divide-hairline">
              {alts.map((x) => (
                <li key={x.slug}>
                  <Link href={`/routes/${x.slug}`} className="group flex items-center justify-between gap-4 py-3">
                    <span className="font-semibold text-ink group-hover:text-brass">{x.to}</span>
                    <span className="flex items-center gap-2 text-end text-sm text-ink-soft">
                      <span>
                        {x.r!.distance} · {x.r!.duration}
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-brass" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
