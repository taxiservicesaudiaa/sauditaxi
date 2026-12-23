/**
 * Ziyarat starting prices (added 22 Dec 2026), shown on /makkah/makkah-ziyarat-tour and /ziyarat-taxi-service
 * (EN + AR). Source: owner price list, docs/Saudi-Private-Transfers-Partner-Rates-December-2026.xlsx, sheet
 * "Umrah & Ziyarat": Makkah Ziyarat and Madinah Ziyarat have the same prices; car and driver for the time shown;
 * other vehicles (mid-size SUV, van) on request. All amounts are starting prices ("from") for the whole car.
 */

export const ZIYARAT_PRICE_TIERS = [
  { id: "short", en: "Up to 3 hours", ar: "حتى 3 ساعات", sedan: 250, suv: 400 },
  { id: "day", en: "Full day (6–8 hours)", ar: "يوم كامل (6–8 ساعات)", sedan: 600, suv: 1000 },
] as const;

export const ZIYARAT_PRICE_CARS = {
  sedan: { en: "Sedan", detail: "Toyota Camry or similar, up to 3 passengers", vehicle: "camry" as const },
  suv: { en: "Full-size SUV", detail: "GMC Yukon or similar, up to 7 passengers", vehicle: "yukon" as const },
};

export const ZIYARAT_FROM = 250;
/** dateModified for /ziyarat-taxi-service (its other service pages keep SVC_REVIEWED). */
export const ZIYARAT_PRICES_REVIEWED = "2026-12-22";
