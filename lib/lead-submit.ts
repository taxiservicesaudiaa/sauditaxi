import { siteConfig } from "@/lib/site";

/**
 * Shared client-side lead submission, used by the full QuoteForm and by the
 * second step of the hero quick forms (components/quote/QuoteStepTwo.tsx).
 * Both send exactly the same payload to the existing /api/leads endpoint; the
 * backend is unchanged.
 */

/** Field values as named in the forms (name, phone, pickup, dropoff, …). */
export type LeadFields = Partial<Record<"name" | "email" | "phone" | "pickup" | "dropoff" | "date" | "time" | "passengers" | "luggage" | "vehicle" | "flight" | "message", string>>;

export type LeadContext = { serviceType: string; city?: string; route?: string; pathname: string | null };

export type LeadResult = { ok: true } | { ok: false; error?: string; network?: boolean };

/** Store first-touch attribution once, on the visitor's first page view. */
export function rememberFirstTouch() {
  if (typeof window === "undefined") return;
  try {
    if (!localStorage.getItem("spt_first_touch")) {
      const params = new URLSearchParams(window.location.search);
      localStorage.setItem(
        "spt_first_touch",
        JSON.stringify({
          firstLandingPage: window.location.href,
          firstReferrer: document.referrer || undefined,
          firstUtmSource: params.get("utm_source") || undefined,
          firstUtmMedium: params.get("utm_medium") || undefined,
          firstUtmCampaign: params.get("utm_campaign") || undefined,
        })
      );
    }
  } catch {
    // Storage access blocked or restricted
  }
}

export async function submitLead(fields: LeadFields, ctx: LeadContext): Promise<LeadResult> {
  const get = (k: keyof LeadFields) => fields[k]?.trim() ?? "";

  let firstTouchData: Record<string, string | undefined> = {};
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("spt_first_touch");
      if (raw) firstTouchData = JSON.parse(raw);
    } catch {
      // Fallback
    }
  }

  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const { serviceType, city, route, pathname } = ctx;

  const payload = {
    fullName: get("name") || undefined,
    email: get("email") || undefined,
    phone: get("phone"),
    pickupLocation: get("pickup") || undefined,
    dropoffLocation: get("dropoff") || undefined,
    date: get("date") || undefined,
    time: get("time") || undefined,
    passengers: get("passengers") || undefined,
    luggage: get("luggage") || undefined,
    vehicleType: get("vehicle") || undefined,
    flightNumber: get("flight") || undefined,
    message: get("message") || undefined,
    serviceType: route ? `${serviceType} (Route: ${route})` : city ? `${serviceType} (City: ${city})` : serviceType,
    sourcePage: `${siteConfig.url}${pathname}`,

    // Multi-touch attribution fields
    firstLandingPage: firstTouchData.firstLandingPage || undefined,
    firstReferrer: firstTouchData.firstReferrer || undefined,
    firstUtmSource: firstTouchData.firstUtmSource || undefined,
    firstUtmMedium: firstTouchData.firstUtmMedium || undefined,
    firstUtmCampaign: firstTouchData.firstUtmCampaign || undefined,
    landingPage: typeof window !== "undefined" ? window.location.href : undefined,
    referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
    utmSource: searchParams?.get("utm_source") || undefined,
    utmMedium: searchParams?.get("utm_medium") || undefined,
    utmCampaign: searchParams?.get("utm_campaign") || undefined,
    gclid: searchParams?.get("gclid") || undefined,
    searchSource: typeof document !== "undefined" && document.referrer.includes("google.") ? "google_organic" : undefined,
  };

  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.ok) return { ok: true };
    return { ok: false, error: json?.error };
  } catch {
    return { ok: false, network: true };
  }
}
