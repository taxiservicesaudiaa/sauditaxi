import { Ambulance, Flame, MessageCircle, Phone, Route, ShieldAlert, Siren, TrafficCone } from "lucide-react";
import { whatsappLink } from "@/lib/site";

/**
 * Emergency numbers band (added 17 Dec 2026) for /taxi-service/riyadh and /taxi-service/jeddah.
 * Checked 17 Dec 2026: CST numbering plan (cst.gov.sa) for 999 police, 998 Civil Defense, 997 Saudi Red Crescent;
 * 993 traffic police and 996 road security; 911 is the unified emergency number in the Riyadh, Makkah (incl. Jeddah),
 * Madinah and Eastern Province regions. Numbers are tap-to-call (tel:); the business stays WhatsApp-only.
 */

export type EmergencyItem = { num: string; name: string; note?: string; icon: React.ComponentType<{ className?: string }>; main?: boolean };

const EMERGENCY: EmergencyItem[] = [
  { num: "911", name: "Unified emergency number", icon: Siren, main: true },
  { num: "999", name: "Police", icon: ShieldAlert },
  { num: "997", name: "Ambulance", note: "Saudi Red Crescent", icon: Ambulance },
  { num: "998", name: "Civil Defense", note: "Fire and rescue", icon: Flame },
  { num: "993", name: "Traffic police", icon: TrafficCone },
  { num: "996", name: "Road security", note: "Highways between cities", icon: Route },
];

export function CityEmergency({ city, dark, wa, Head, items = EMERGENCY, intro, footnote }: { city: string; dark: string; wa: string; Head: React.ReactNode; items?: EmergencyItem[]; intro?: string; footnote?: string }) {
  return (
    <section aria-labelledby="sos-h" className="bg-sand py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {Head}
        <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-ink-soft">
          {intro ?? `Free to call from any phone in Saudi Arabia. Tap a number to call it. In ${city}, 911 is the unified emergency number and connects you to police, ambulance or fire.`}
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((e) => {
            const note = e.note ?? (e.main ? `Police, ambulance and fire in ${city}` : "");
            return (
              <li key={e.num} className="min-w-0">
                <a href={`tel:${e.num}`} aria-label={`Call ${e.num}, ${e.name}`} className={`flex h-full items-center gap-4 rounded-2xl p-5 transition hover:ring-2 hover:ring-brass ${e.main ? "text-white" : "bg-white ring-1 ring-hairline"}`} style={e.main ? { background: dark } : undefined}>
                  <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${e.main ? "bg-brass text-midnight" : "bg-offwhite text-brass"}`}>
                    <e.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block font-mono text-3xl font-black tabular-nums ${e.main ? "text-brass" : "text-ink"}`}>{e.num}</span>
                    <span className={`block text-sm font-semibold ${e.main ? "text-white" : "text-ink"}`}>{e.name}</span>
                    {note ? <span className={`block text-xs ${e.main ? "text-white/70" : "text-ink-muted"}`}>{note}</span> : null}
                  </span>
                  <Phone className={`ms-auto size-5 shrink-0 ${e.main ? "text-brass" : "text-ink-muted"}`} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        {footnote ? <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft">{footnote}</p> : null}
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-white p-4 text-sm text-ink">
          <MessageCircle className="size-5 shrink-0 text-[#128C7E]" aria-hidden="true" />
          Something about your booking or your driver? Message us on WhatsApp, 24 hours a day.
          <a href={whatsappLink(wa)} className="font-bold text-midnight underline decoration-brass/60 underline-offset-4 hover:text-brass">Chat on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
