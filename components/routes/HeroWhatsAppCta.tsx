import { MessageCircle } from "lucide-react";
import { lowestFare, currencyAr } from "@/data/route-vehicle-fares";
import { whatsappLink } from "@/lib/site";

/**
 * Hero call to action for the shared route templates (13 Dec 2026): a "from" price chip when the route has published
 * fares (data/route-vehicle-fares.ts) and a WhatsApp button whose message names the route. Used by RouteJourneyView,
 * AirportRouteView, CityAirportRouteView, GccRouteView, GccToSaudiRouteView, CityToBorderRouteView,
 * BorderToCityRouteView and SaudiJordanRouteView, and by the older rebuilt route views. Arabic is used when the
 * title is Arabic or locale is "ar".
 */
export function HeroWhatsAppCta({ title, fareSlug, locale, center = false }: { title: string; fareSlug?: string; locale?: "en" | "ar"; center?: boolean }) {
  const ar = locale === "ar" || /[؀-ۿ]/.test(title);
  const low = fareSlug ? lowestFare(fareSlug) : undefined;
  const msg = ar ? `مرحبًا، أرغب في معرفة سعر: ${title}. التاريخ وعدد الركاب:` : `Hello! I'd like a price for: ${title}. My date and number of passengers:`;
  const amount = low ? low.from.toLocaleString("en-US") : "";
  const cur = low ? (ar ? currencyAr(low.currency) : low.currency) : "";
  return (
    <div className={`mt-6 flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      {low ? (
        <p className="rounded-2xl bg-brass px-4 py-2 text-midnight">
          <span className="text-xs font-semibold">{ar ? "يبدأ من" : "From"} </span>
          <span className="text-xl font-bold">{ar ? `${amount} ${cur}` : `${cur} ${amount}`}</span>
          <span className="block text-[11px] font-semibold">{ar ? "للسيارة كاملة" : "whole car, one way"}</span>
        </p>
      ) : null}
      <a
        href={whatsappLink(msg)}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-95"
      >
        <MessageCircle className="size-4" aria-hidden="true" /> {ar ? "تحدث معنا عبر واتساب" : "Chat on WhatsApp"}
      </a>
    </div>
  );
}
