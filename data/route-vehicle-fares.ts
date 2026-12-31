/**
 * Vehicle line-up and starting fares for route pages that did not show a price
 * before. Fares added 8 Dec 2026 on the owner's instruction. Every amount is a
 * STARTING price ("from") for the whole vehicle, one way (owner, 5 Dec 2026):
 * show it as "From X SAR", use minPrice in schema, never call it fixed, and
 * never put it in a page title.
 *
 * Rendered by components/routes/RouteVehicleFares.tsx. A route only shows the
 * section if its slug is listed in ROUTE_FARES below.
 */

const BYSA3 = { licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BYSA4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const BY4 = { licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

type PhotoId = "camry" | "fortuner" | "yukon" | "yukon-xl" | "tahoe" | "staria" | "hiace" | "s-class";
// "van" is the owner's standard van class (Staria or H1) and reuses the Staria photo.
export type VehicleId = PhotoId | "van";

export type VehiclePhoto = {
  src: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
  credit: { title: string; author: string; licence: string; licenceUrl?: string; source: string };
};

export type FareVehicle = {
  name: string;
  /** Short line under the name: what kind of car it is. */
  kind: string;
  /** Arabic name (model names stay in Latin script, as on the rest of the Arabic site) and kind. */
  nameAr: string;
  kindAr: string;
  /** Arabic alt text for the photo. */
  altAr: string;
  seats: number;
  /** Typical suitcases for the car (owner-approved fleet figures, 31 Dec 2026); null = "room for group luggage". */
  bags: number | null;
  photo: VehiclePhoto;
};

export const VEHICLE_PHOTOS: Record<PhotoId, VehiclePhoto> = {
  camry: {
    src: "/images/vehicles/toyota-camry.webp",
    alt: "A silver Toyota Camry saloon parked in a car park, seen from the front left",
    caption: "Toyota Camry",
    w: 1000, h: 442,
    credit: { title: "2022 Toyota Camry SE Standard Package in Celestial Silver Metallic, Front Left", author: "Elise240SX", ...BYSA4, source: commons("2022 Toyota Camry SE Standard Package in Celestial Silver Metallic, Front Left.jpg") },
  },
  fortuner: {
    src: "/images/vehicles/toyota-fortuner.webp",
    alt: "A white Toyota Fortuner SUV parked on a city street, seen from the front left",
    caption: "Toyota Fortuner",
    w: 1000, h: 666,
    credit: { title: "Toyota Fortuner GUN165 Legender 2.8 Q 4x2 Platinum White Pearl Mica", author: "Ethan Llamas", ...BYSA4, source: commons("Toyota Fortuner GUN165 Legender 2.8 Q 4x2 Platinum White Pearl Mica.jpg") },
  },
  yukon: {
    src: "/images/vehicles/gmc-yukon.webp",
    alt: "A dark grey GMC Yukon Denali SUV in a car park, seen from the front left",
    caption: "GMC Yukon",
    w: 1000, h: 644,
    credit: { title: "2021 GMC Yukon Denali in Hunter Metallic, front left", author: "Mr.choppers", ...BYSA3, source: commons("2021 GMC Yukon Denali in Hunter Metallic, front left.jpg") },
  },
  "yukon-xl": {
    src: "/images/vehicles/gmc-yukon-xl.webp",
    alt: "A long-wheelbase grey GMC Yukon XL Denali parked on a driveway, seen from the front left",
    caption: "GMC Yukon XL",
    w: 1000, h: 635,
    credit: { title: "2020 GMC Yukon XL Denali 4WD in Satin Steel Metallic, front left", author: "Mr.choppers", ...BYSA3, source: commons("2020 GMC Yukon XL Denali 4WD in Satin Steel Metallic, front left.jpg") },
  },
  tahoe: {
    src: "/images/vehicles/chevrolet-tahoe.webp",
    alt: "A white Chevrolet Tahoe High Country SUV in a car park, seen from the front",
    caption: "Chevrolet Tahoe",
    w: 1000, h: 592,
    credit: { title: "2021 Chevrolet Tahoe High Country, front 12.24.20", author: "Kevauto", ...BYSA4, source: commons("2021 Chevrolet Tahoe High Country, front 12.24.20.jpg") },
  },
  staria: {
    src: "/images/vehicles/hyundai-staria.webp",
    alt: "A silver Hyundai Staria people carrier parked in a city, seen from the side",
    caption: "Hyundai Staria",
    w: 1000, h: 563,
    credit: { title: "Hyundai Staria US4 Shimmering Silver Metallic (2) (cropped)", author: "Damian B Oh", ...BYSA4, source: commons("Hyundai Staria US4 Shimmering Silver Metallic (2) (cropped).jpg") },
  },
  hiace: {
    src: "/images/vehicles/toyota-hiace.webp",
    alt: "A silver Toyota HiAce passenger van parked on a street, seen from the front right",
    caption: "Toyota HiAce",
    w: 1000, h: 635,
    credit: { title: "2020 Toyota HiAce (front)", author: "User3204", ...BY4, source: commons("2020 Toyota HiAce (front).jpg") },
  },
  "s-class": {
    src: "/images/vehicles/mercedes-s-class.webp",
    alt: "A Mercedes-Benz S-Class saloon, seen from the front",
    caption: "Mercedes-Benz S-Class",
    w: 1000, h: 598,
    credit: { title: "Mercedes-Benz W223 1X7A7340", author: "Alexander-93", ...BYSA4, source: commons("Mercedes-Benz W223 1X7A7340.jpg") },
  },
};

export const FARE_VEHICLES: Record<VehicleId, FareVehicle> = {
  camry: { name: "Toyota Camry or similar", kind: "Sedan", nameAr: "Toyota Camry أو ما يماثلها", kindAr: "سيدان", altAr: "سيارة تويوتا كامري سيدان فضية متوقفة في موقف سيارات", seats: 3, bags: 3, photo: VEHICLE_PHOTOS.camry },
  fortuner: { name: "Toyota Fortuner", kind: "Mid-size SUV", nameAr: "Toyota Fortuner", kindAr: "دفع رباعي متوسط", altAr: "سيارة تويوتا فورتشنر بيضاء من نوع الدفع الرباعي متوقفة في شارع", seats: 5, bags: 4, photo: VEHICLE_PHOTOS.fortuner },
  yukon: { name: "GMC Yukon", kind: "Full-size SUV", nameAr: "GMC Yukon", kindAr: "دفع رباعي كبير", altAr: "سيارة جي إم سي يوكن دينالي رمادية داكنة متوقفة في موقف سيارات", seats: 7, bags: 5, photo: VEHICLE_PHOTOS.yukon },
  "yukon-xl": { name: "GMC Yukon XL", kind: "Long full-size SUV", nameAr: "GMC Yukon XL", kindAr: "دفع رباعي كبير بقاعدة طويلة", altAr: "سيارة جي إم سي يوكن إكس إل رمادية بقاعدة عجلات طويلة متوقفة أمام منزل", seats: 7, bags: 7, photo: VEHICLE_PHOTOS["yukon-xl"] },
  tahoe: { name: "GMC Yukon / Chevrolet Tahoe", kind: "Full-size SUV", nameAr: "GMC Yukon / Chevrolet Tahoe", kindAr: "دفع رباعي كبير", altAr: "سيارة شيفروليه تاهو بيضاء من نوع الدفع الرباعي متوقفة في موقف سيارات", seats: 7, bags: 5, photo: VEHICLE_PHOTOS.tahoe },
  staria: { name: "Hyundai Staria VIP", kind: "People carrier", nameAr: "Hyundai Staria VIP", kindAr: "فان عائلي", altAr: "سيارة هيونداي ستاريا فضية لنقل الركاب متوقفة في المدينة", seats: 7, bags: 5, photo: VEHICLE_PHOTOS.staria },
  van: { name: "Hyundai Staria or H1", kind: "Van", nameAr: "Hyundai Staria أو H1", kindAr: "فان", altAr: "سيارة هيونداي ستاريا فضية لنقل الركاب متوقفة في المدينة", seats: 7, bags: 6, photo: VEHICLE_PHOTOS.staria },
  hiace: { name: "Toyota HiAce", kind: "Passenger van", nameAr: "Toyota HiAce", kindAr: "فان ركاب", altAr: "حافلة تويوتا هايس فضية لنقل الركاب متوقفة في شارع", seats: 11, bags: null, photo: VEHICLE_PHOTOS.hiace },
  "s-class": { name: "Mercedes-Benz S-Class", kind: "Luxury sedan", nameAr: "Mercedes-Benz S-Class", kindAr: "سيدان فاخرة", altAr: "سيارة مرسيدس بنز الفئة S الفاخرة من الأمام", seats: 3, bags: 3, photo: VEHICLE_PHOTOS["s-class"] },
};

export type RouteFare = {
  vehicle: VehicleId;
  from: number;
  currency: "SAR" | "KWD";
  /** Passenger wording when the page already states its own (e.g. "3–4 passengers"); defaults to "Up to N passengers". */
  seats?: string;
  /** Service option this fare belongs to (e.g. car change at the border vs same car), shown on the card. */
  option?: { en: string; ar: string };
};
/** note: a condition the owner attached to this route's prices, shown under the cards. */
export type RouteFareSet = { from: string; to: string; fares: RouteFare[]; note?: { en: string; ar: string } };

const f = (vehicle: VehicleId, from: number, seats?: string): RouteFare => ({ vehicle, from, currency: "SAR", ...(seats ? { seats } : {}) });
const opt = (x: RouteFare, en: string, ar: string): RouteFare => ({ ...x, option: { en, ar } });
const SWITCH = ["Car change at the border", "تبديل السيارة عند الحدود"] as const;
const kwd = (vehicle: VehicleId, from: number): RouteFare => ({ vehicle, from, currency: "KWD" });

/** Luggage line for a fare card: "About 3 suitcases" / "نحو 3 حقائب". */
export function bagsText(vehicle: VehicleId, ar = false): string {
  const n = FARE_VEHICLES[vehicle].bags;
  if (n === null) return ar ? "مساحة لأمتعة المجموعة" : "Room for group luggage";
  return ar ? `نحو ${n} ${n <= 10 ? "حقائب" : "حقيبة"}` : `About ${n} suitcases`;
}

/** Highest passenger count a fare card allows (for the passenger filter). */
export function maxSeats(x: RouteFare): number {
  const nums = (x.seats ?? String(FARE_VEHICLES[x.vehicle].seats)).match(/\d+/g) ?? [];
  return Number(nums[nums.length - 1] ?? FARE_VEHICLES[x.vehicle].seats);
}

export function seatsText(x: RouteFare): string {
  return x.seats ?? `Up to ${FARE_VEHICLES[x.vehicle].seats} passengers`;
}

export const ROUTE_FARES: Record<string, RouteFareSet> = {
  // Owner price list, 10 Dec 2026 (docs/route-price-list). Airport = city price; Jeddah = Makkah; reverse direction = same
  // unless the owner priced both directions.
  // Extras (HiAce, S-Class) and the Kuwait KWD fares are from earlier owner approvals.
  "abha-airport-to-jeddah": { from: "Abha Airport", to: "Jeddah", fares: [f("camry", 1200)] },
  "abha-airport-to-riyadh": { from: "Abha Airport", to: "Riyadh", fares: [f("camry", 1500)] },
  "abha-to-jeddah": { from: "Abha", to: "Jeddah", fares: [f("camry", 1200)] },
  "abha-to-riyadh": { from: "Abha", to: "Riyadh", fares: [f("camry", 1500)] },
  "abqaiq-to-dammam": { from: "Abqaiq", to: "Dammam", fares: [f("camry", 350), f("fortuner", 600)] },
  "abqaiq-to-dammam-airport": { from: "Abqaiq", to: "Dammam Airport", fares: [f("camry", 350), f("fortuner", 600)] },
  "abu-dhabi-to-riyadh": { from: "Abu Dhabi", to: "Riyadh", fares: [opt(f("tahoe", 3700), "Same car to Riyadh", "السيارة نفسها حتى الرياض")] },
  // Owner, 27 Dec 2026: same two options as Doha → Al Khobar: change cars at the border (from 1,100) or the same car all the way (from 2,200).
  "al-khobar-to-doha": { from: "Al Khobar", to: "Doha", fares: [opt(f("fortuner", 1100), ...SWITCH), opt(f("yukon", 2200), "Same car to Doha", "السيارة نفسها حتى الدوحة")] },
  "alula-airport-to-jeddah": { from: "AlUla Airport", to: "Jeddah", fares: [f("camry", 1000)] },
  "alula-airport-to-madinah": { from: "AlUla Airport", to: "Madinah", fares: [f("camry", 800)] },
  "alula-airport-to-neom": { from: "AlUla Airport", to: "NEOM", fares: [f("camry", 500)] },
  "alula-airport-to-riyadh": { from: "AlUla Airport", to: "Riyadh", fares: [f("camry", 1700)] },
  "alula-airport-to-tabuk": { from: "AlUla Airport", to: "Tabuk", fares: [f("camry", 500)] },
  "alula-to-jeddah": { from: "AlUla", to: "Jeddah", fares: [f("camry", 1000)] },
  "alula-to-madinah": { from: "AlUla", to: "Madinah", fares: [f("camry", 800)] },
  "alula-to-neom": { from: "AlUla", to: "NEOM", fares: [f("camry", 500)] },
  "alula-to-riyadh": { from: "AlUla", to: "Riyadh", fares: [f("camry", 1700)] },
  "alula-to-tabuk": { from: "AlUla", to: "Tabuk", fares: [f("camry", 500)] },
  "amman-to-tabuk": { from: "Amman", to: "Tabuk", fares: [f("camry", 1200), f("yukon", 1500)], note: { en: "The sedan fare includes a change of car at the border. The GMC Yukon goes straight through in the same car.", ar: "سعر السيدان يشمل تبديل السيارة عند الحدود، أما GMC Yukon فتكمل الرحلة بالسيارة نفسها دون تبديل." } },
  "bahrain-airport-to-dammam": { from: "Bahrain Airport", to: "Dammam", fares: [f("camry", 500), f("yukon", 600)] },
  "bahrain-to-khobar": { from: "Bahrain", to: "Al Khobar", fares: [f("camry", 350)] },
  "bahrain-to-riyadh": { from: "Bahrain", to: "Riyadh", fares: [f("yukon", 2000)] },
  "dammam-airport-to-abqaiq": { from: "Dammam Airport", to: "Abqaiq", fares: [f("camry", 350), f("fortuner", 600)] },
  "dammam-airport-to-bahrain": { from: "Dammam Airport", to: "Bahrain", fares: [f("camry", 500), f("yukon", 600)] },
  "dammam-airport-to-doha": { from: "Dammam Airport", to: "Doha", fares: [f("fortuner", 1000), f("yukon", 2000)] },
  "dammam-airport-to-hofuf": { from: "Dammam Airport", to: "Hofuf", fares: [f("fortuner", 700)] },
  "dammam-airport-to-jubail": { from: "Dammam Airport", to: "Jubail", fares: [f("camry", 450), f("van", 700), f("fortuner", 800)] },
  "dammam-airport-to-khafji-border": { from: "Dammam Airport", to: "Khafji Border", fares: [f("camry", 500), f("yukon", 1000)] },
  "dammam-airport-to-khobar": { from: "Dammam Airport", to: "Al Khobar", fares: [f("camry", 200), f("fortuner", 250)] },
  "dammam-airport-to-riyadh": { from: "Dammam Airport", to: "Riyadh", fares: [f("camry", 550), f("fortuner", 700), f("van", 750), f("yukon", 1000)] },
  // 13 Dec 2026: partner sheet "Dammam → Riyadh" 550 / 700 / 1,000 / 750, confirmed for the page by the user.
  "dammam-to-riyadh": { from: "Dammam", to: "Riyadh", fares: [f("camry", 550), f("fortuner", 700), f("van", 750), f("yukon", 1000)] },
  "dammam-to-abqaiq": { from: "Dammam", to: "Abqaiq", fares: [f("camry", 350), f("fortuner", 600)] },
  "dammam-to-bahrain": { from: "Dammam", to: "Bahrain", fares: [f("camry", 500), f("yukon-xl", 600), f("s-class", 950)] },
  "dammam-to-bahrain-airport": { from: "Dammam", to: "Bahrain Airport", fares: [f("camry", 500), f("yukon", 600)] },
  "dammam-to-dubai": { from: "Dammam", to: "Dubai", fares: [f("tahoe", 4000)] },
  "dammam-to-hofuf": { from: "Dammam", to: "Hofuf", fares: [f("fortuner", 700)] },
  "dammam-to-jubail": { from: "Dammam", to: "Jubail", fares: [f("camry", 450), f("van", 700), f("fortuner", 800)] },
  "dammam-to-khafji-border": { from: "Dammam", to: "Khafji Border", fares: [f("camry", 500), f("yukon", 1000)] },
  "dammam-to-khobar": { from: "Dammam", to: "Al Khobar", fares: [f("camry", 200), f("fortuner", 250)] },
  "dammam-to-kuwait-airport": { from: "Dammam", to: "Kuwait Airport", fares: [opt(f("camry", 500), "Same car to KWI", "السيارة نفسها حتى المطار"), opt(f("yukon", 1200), "Same car to KWI", "السيارة نفسها حتى المطار")] },
  "dammam-to-kuwait-city": { from: "Dammam", to: "Kuwait City", fares: [opt(f("camry", 500), "Same car to Kuwait", "السيارة نفسها حتى الكويت"), opt(f("yukon", 1200), "Same car to Kuwait", "السيارة نفسها حتى الكويت")] },
  "dammam-to-qatar-border": { from: "Dammam", to: "Qatar Border", fares: [f("camry", 500), f("fortuner", 1000), f("yukon", 2000)] },
  // Owner, 27 Dec 2026: same two options as Doha–Riyadh: change cars at the Salwa border (from 1,100) or the same car all the way (from 2,200).
  "doha-to-al-khobar": { from: "Doha", to: "Al Khobar", fares: [opt(f("fortuner", 1100), ...SWITCH), opt(f("yukon", 2200), "Same car to Al Khobar", "السيارة نفسها حتى الخبر")] },
  "doha-to-dammam-airport": { from: "Doha", to: "Dammam Airport", fares: [f("fortuner", 1000), f("yukon", 2000)] },
  // Owner, 10 Dec 2026: two options both ways: change cars at the Salwa border (from 1,500) or the same car all the way (from 2,500).
  "doha-to-riyadh": { from: "Doha", to: "Riyadh", fares: [opt(f("fortuner", 1500), ...SWITCH), opt(f("yukon", 2500), "Same car to Riyadh", "السيارة نفسها حتى الرياض")] },
  "dubai-to-dammam": { from: "Dubai", to: "Dammam", fares: [f("tahoe", 4500)] },
  // Owner, 11 Dec 2026: same car and driver all the way, one long day; other vehicles priced on WhatsApp.
  "dubai-to-jeddah": { from: "Dubai", to: "Jeddah", fares: [opt(f("yukon", 8000), "Same car to Jeddah", "السيارة نفسها حتى جدة")] },
  "dubai-to-riyadh": { from: "Dubai", to: "Riyadh", fares: [f("camry", 3500, "3–4 passengers"), f("fortuner", 3800, "5–6 passengers"), f("tahoe", 4500, "6–7 passengers")] },
  "hail-to-riyadh": { from: "Hail", to: "Riyadh", fares: [f("camry", 1000)] },
  "hofuf-to-dammam": { from: "Hofuf", to: "Dammam", fares: [f("fortuner", 700)] },
  "hofuf-to-dammam-airport": { from: "Hofuf", to: "Dammam Airport", fares: [f("fortuner", 700)] },
  "hofuf-to-riyadh": { from: "Hofuf", to: "Riyadh", fares: [f("camry", 600), f("yukon", 1000)] },
  "jeddah-airport-to-madinah": { from: "Jeddah Airport", to: "Madinah", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("yukon", 1000)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-airport-to-riyadh": { from: "Jeddah Airport", to: "Riyadh", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon", 3000)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-airport-to-taif": { from: "Jeddah Airport", to: "Taif", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-airport-to-yanbu": { from: "Jeddah Airport", to: "Yanbu", fares: [f("camry", 550), f("fortuner", 1000)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-port-to-makkah": { from: "Jeddah Islamic Port", to: "Makkah", fares: [f("camry", 300), f("yukon", 600)] },
  "jeddah-to-abha": { from: "Jeddah", to: "Abha", fares: [f("camry", 1200)] },
  "jeddah-to-alula": { from: "Jeddah", to: "AlUla", fares: [f("camry", 1000)] },
  // Owner, 11 Dec 2026: same car and driver all the way, one long day; other vehicles priced on WhatsApp.
  "jeddah-to-dubai": { from: "Jeddah", to: "Dubai", fares: [opt(f("yukon", 8000), "Same car to Dubai", "السيارة نفسها حتى دبي")] },
  "jeddah-to-madinah": { from: "Jeddah", to: "Madinah", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("yukon", 1000)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-to-makkah": { from: "Jeddah", to: "Makkah", fares: [f("camry", 300), f("staria", 350), f("hiace", 500), f("yukon-xl", 600)] },
  // 12 Dec 2026: derived from jeddah-to-makkah by the owner's rules (reverse = same, airport = city); flagged for confirmation.
  "makkah-to-jeddah": { from: "Makkah", to: "Jeddah", fares: [f("camry", 300), f("staria", 350), f("hiace", 500), f("yukon-xl", 600)] },
  "makkah-to-jeddah-airport": { from: "Makkah", to: "Jeddah Airport", fares: [f("camry", 300), f("staria", 350), f("hiace", 500), f("yukon-xl", 600)] },
  // 13 Dec 2026: /makkah/jeddah-airport-to-makkah-umrah; airport = city (jeddah-to-makkah fares) plus the Umrah parking note.
  "jeddah-airport-to-makkah": { from: "Jeddah Airport", to: "Makkah", fares: [f("camry", 300), f("staria", 350), f("hiace", 500), f("yukon-xl", 600)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-to-riyadh": { from: "Jeddah", to: "Riyadh", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon-xl", 3000)], note: { en: "Umrah travellers collected at Jeddah Airport: add 90 SAR for airport parking. Other travellers pay the fare shown.", ar: "لمسافري العمرة الذين نستقبلهم في مطار جدة: يُضاف 90 ريالًا رسوم موقف المطار. باقي المسافرين يدفعون السعر الظاهر." } },
  "jeddah-to-taif": { from: "Jeddah", to: "Taif", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "jeddah-to-yanbu": { from: "Jeddah", to: "Yanbu", fares: [f("camry", 550), f("fortuner", 1000)] },
  "jizan-to-riyadh": { from: "Jizan", to: "Riyadh", fares: [f("camry", 2000), f("yukon", 3500)] },
  "jubail-to-dammam": { from: "Jubail", to: "Dammam", fares: [f("camry", 450), f("van", 700), f("fortuner", 800)] },
  "jubail-to-dammam-airport": { from: "Jubail", to: "Dammam Airport", fares: [f("camry", 450), f("van", 700), f("fortuner", 800)] },
  "jubail-to-riyadh": { from: "Jubail", to: "Riyadh", fares: [f("camry", 700), f("fortuner", 800), f("yukon", 1500)] },
  "khafji-border-to-dammam": { from: "Khafji Border", to: "Dammam", fares: [f("camry", 500), f("yukon", 1000)] },
  "khafji-border-to-dammam-airport": { from: "Khafji Border", to: "Dammam Airport", fares: [f("camry", 500), f("yukon", 1000)] },
  "khobar-to-bahrain": { from: "Al Khobar", to: "Bahrain", fares: [f("camry", 350)] },
  "khobar-to-dammam": { from: "Al Khobar", to: "Dammam", fares: [f("camry", 200), f("fortuner", 250)] },
  "khobar-to-dammam-airport": { from: "Al Khobar", to: "Dammam Airport", fares: [f("camry", 200), f("fortuner", 250)] },
  "khobar-to-riyadh": { from: "Khobar", to: "Riyadh", fares: [f("camry", 650), f("fortuner", 800), f("van", 800), f("yukon", 1200)] },
  "kuwait-airport-to-dammam": { from: "Kuwait Airport", to: "Dammam", fares: [f("camry", 500), f("yukon", 1200)] },
  "kuwait-city-to-dammam": { from: "Kuwait City", to: "Dammam", fares: [f("camry", 500), f("yukon", 1200)] },
  "kuwait-city-to-riyadh": { from: "Kuwait City", to: "Riyadh", fares: [kwd("tahoe", 300)] },
  "madinah-to-alula": { from: "Madinah", to: "AlUla", fares: [f("camry", 800)] },
  "madinah-to-jeddah": { from: "Madinah", to: "Jeddah", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("yukon", 1000)] },
  "madinah-to-jeddah-airport": { from: "Madinah", to: "Jeddah Airport", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("yukon", 1000)] },
  "madinah-to-makkah": { from: "Madinah", to: "Makkah", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("yukon", 1000)] },
  "makkah-to-abha": { from: "Makkah", to: "Abha", fares: [f("camry", 1200)] },
  "makkah-to-alula": { from: "Makkah", to: "AlUla", fares: [f("camry", 1000)] },
  "makkah-to-madinah": { from: "Makkah", to: "Madinah", fares: [f("camry", 350), f("van", 450), f("fortuner", 600), f("hiace", 800), f("yukon-xl", 1000)] },
  "makkah-to-riyadh": { from: "Makkah", to: "Riyadh", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon", 3000)] },
  "makkah-to-taif": { from: "Makkah", to: "Taif", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "makkah-to-yanbu": { from: "Makkah", to: "Yanbu", fares: [f("camry", 550), f("fortuner", 1000)] },
  "manama-to-dammam": { from: "Manama", to: "Dammam", fares: [f("camry", 500), f("yukon", 600)] },
  "neom-to-alula": { from: "NEOM", to: "AlUla", fares: [f("camry", 500)] },
  "neom-to-riyadh": { from: "NEOM", to: "Riyadh", fares: [f("camry", 2500), f("yukon", 5000)] },
  "qassim-to-riyadh": { from: "Qassim", to: "Riyadh", fares: [f("camry", 600), f("fortuner", 700), f("yukon", 1200)] },
  "riyadh-airport-to-jeddah": { from: "Riyadh Airport", to: "Jeddah", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon", 3000)] },
  // 21 Dec 2026: airport = city, same as Riyadh → Dammam.
  "riyadh-airport-to-dammam": { from: "Riyadh Airport", to: "Dammam", fares: [f("camry", 550), f("fortuner", 700), f("van", 750), f("yukon", 1000)] },
  "riyadh-airport-to-makkah": { from: "Riyadh Airport", to: "Makkah", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon", 3000)] },
  "riyadh-to-abha": { from: "Riyadh", to: "Abha", fares: [f("camry", 1500)] },
  // Owner, 11 Dec 2026: from SAR 3,700 for an SUV all the way; car change at the border (sedans) on request.
  "riyadh-to-abu-dhabi": { from: "Riyadh", to: "Abu Dhabi", fares: [opt(f("tahoe", 3700), "Same car to Abu Dhabi", "السيارة نفسها حتى أبوظبي")] },
  "riyadh-to-alula": { from: "Riyadh", to: "AlUla", fares: [f("camry", 1700)] },
  "riyadh-to-bahrain": { from: "Riyadh", to: "Bahrain", fares: [f("yukon", 2000)] },
  // Owner rule "reverse = same" (16 Dec 2026): matches dammam-to-riyadh.
  "riyadh-to-dammam": { from: "Riyadh", to: "Dammam", fares: [f("camry", 550), f("fortuner", 700), f("van", 750), f("yukon", 1000)] },
  "riyadh-to-doha": { from: "Riyadh", to: "Doha", fares: [opt(f("fortuner", 1500), ...SWITCH), opt(f("yukon", 2500), "Same car to Doha", "السيارة نفسها حتى الدوحة")] },
  "riyadh-to-dubai": { from: "Riyadh", to: "Dubai", fares: [f("camry", 3500, "3–4 passengers"), f("fortuner", 3800, "5–6 passengers"), f("tahoe", 4500, "6–7 passengers")] },
  "riyadh-to-hail": { from: "Riyadh", to: "Hail", fares: [f("camry", 1000)] },
  "riyadh-to-hofuf": { from: "Riyadh", to: "Hofuf", fares: [f("camry", 600), f("yukon", 1000)] },
  "riyadh-to-jeddah": { from: "Riyadh", to: "Jeddah", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon-xl", 3000)] },
  "riyadh-to-jizan": { from: "Riyadh", to: "Jizan", fares: [f("camry", 2000), f("yukon", 3500)] },
  "riyadh-to-jubail": { from: "Riyadh", to: "Jubail", fares: [f("camry", 700), f("fortuner", 800), f("yukon", 1500)] },
  "riyadh-to-khobar": { from: "Riyadh", to: "Khobar", fares: [f("camry", 650), f("fortuner", 800), f("van", 800), f("yukon", 1200)] },
  "riyadh-to-kuwait-city": { from: "Riyadh", to: "Kuwait City", fares: [kwd("tahoe", 300)] },
  "riyadh-to-makkah": { from: "Riyadh", to: "Makkah", fares: [f("camry", 1500), f("fortuner", 1700), f("van", 2500), f("yukon", 3000)] },
  "riyadh-to-neom": { from: "Riyadh", to: "NEOM", fares: [f("camry", 2500), f("yukon", 5000)] },
  "riyadh-to-qassim": { from: "Riyadh", to: "Qassim", fares: [f("camry", 600), f("fortuner", 700), f("yukon", 1200)] },
  "riyadh-to-tabuk": { from: "Riyadh", to: "Tabuk", fares: [f("camry", 1700), f("yukon", 3500)] },
  "riyadh-to-taif": { from: "Riyadh", to: "Taif", fares: [f("camry", 1200), f("yukon", 1500)] },
  "tabuk-to-alula": { from: "Tabuk", to: "AlUla", fares: [f("camry", 500)] },
  "tabuk-to-amman": { from: "Tabuk", to: "Amman", fares: [f("camry", 1200), f("yukon", 1500)], note: { en: "The sedan fare includes a change of car at the border. The GMC Yukon goes straight through in the same car.", ar: "سعر السيدان يشمل تبديل السيارة عند الحدود، أما GMC Yukon فتكمل الرحلة بالسيارة نفسها دون تبديل." } },
  "tabuk-to-riyadh": { from: "Tabuk", to: "Riyadh", fares: [f("camry", 1700), f("yukon", 3500)] },
  "taif-airport-to-makkah": { from: "Taif Airport", to: "Makkah", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "taif-to-jeddah": { from: "Taif", to: "Jeddah", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "taif-to-jeddah-airport": { from: "Taif", to: "Jeddah Airport", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "taif-to-makkah": { from: "Taif", to: "Makkah", fares: [f("camry", 500), f("van", 500), f("fortuner", 600)] },
  "taif-to-riyadh": { from: "Taif", to: "Riyadh", fares: [f("camry", 1200), f("yukon", 1500)] },
  "yanbu-to-jeddah": { from: "Yanbu", to: "Jeddah", fares: [f("camry", 550), f("fortuner", 1000)] },
  "yanbu-to-jeddah-airport": { from: "Yanbu", to: "Jeddah Airport", fares: [f("camry", 550), f("fortuner", 1000)] },
};

export function getRouteFares(slug: string): RouteFareSet | undefined {
  return ROUTE_FARES[slug];
}

/** Lowest starting fare on a route, for short "from X SAR" mentions. */
export function lowestFare(slug: string): RouteFare | undefined {
  const set = ROUTE_FARES[slug];
  return set ? set.fares.reduce((a, b) => (b.from < a.from ? b : a)) : undefined;
}

/** Offers for the long-route registry (data/long-route-pages.ts), same wording as the band's schema. */
export function fareOffers(slug: string): { price: string; priceCurrency: string; description: string }[] {
  const set = ROUTE_FARES[slug];
  if (!set) return [];
  return set.fares.map((x) => {
    const v = FARE_VEHICLES[x.vehicle];
    return {
      price: String(x.from),
      priceCurrency: x.currency,
      description: `Starting price: ${v.name}, ${set.from} to ${set.to}${x.option ? `, ${x.option.en.toLowerCase()}` : ""}, one way, for the whole vehicle (${seatsText(x).toLowerCase()})`,
    };
  });
}

/** Arabic place names for the fares band on /ar route pages. */
const PLACE_AR: Record<string, string> = {
  Jeddah: "جدة",
  "Jeddah Islamic Port": "ميناء جدة الإسلامي",
  Makkah: "مكة المكرمة",
  Madinah: "المدينة المنورة",
  Riyadh: "الرياض",
  Dammam: "الدمام",
  "Dammam Airport": "مطار الدمام",
  "Al Khobar": "الخبر",
  Bahrain: "البحرين",
  Doha: "الدوحة",
  Dubai: "دبي",
  "Abu Dhabi": "أبوظبي",
  "Kuwait City": "الكويت",
  "Kuwait Airport": "مطار الكويت",
  Abha: "أبها",
  "Abha Airport": "مطار أبها",
  Abqaiq: "بقيق",
  "AlUla": "العلا",
  "AlUla Airport": "مطار العلا",
  Amman: "عمّان",
  "Bahrain Airport": "مطار البحرين",
  Hail: "حائل",
  Hofuf: "الهفوف",
  "Jeddah Airport": "مطار جدة",
  Jizan: "جازان",
  Jubail: "الجبيل",
  "Khafji Border": "منفذ الخفجي",
  Khobar: "الخبر",
  Manama: "المنامة",
  NEOM: "نيوم",
  Qassim: "القصيم",
  "Qatar Border": "منفذ سلوى (الحدود القطرية)",
  "Riyadh Airport": "مطار الرياض",
  Tabuk: "تبوك",
  Taif: "الطائف",
  "Taif Airport": "مطار الطائف",
  Yanbu: "ينبع",
};

export function placeAr(name: string): string {
  return PLACE_AR[name] ?? name;
}

/** Arabic passenger wording: 3–10 take "ركاب", 11 and up take "راكبًا". */
export function seatsTextAr(x: RouteFare): string {
  const nums = (x.seats ?? String(FARE_VEHICLES[x.vehicle].seats)).match(/\d+/g) ?? [];
  const last = Number(nums[nums.length - 1] ?? FARE_VEHICLES[x.vehicle].seats);
  const noun = last >= 11 ? "راكبًا" : "ركاب";
  if (nums.length >= 2) return `${nums[0]}–${nums[1]} ${noun}`;
  return `حتى ${last} ${noun}`;
}

export function currencyAr(c: RouteFare["currency"]): string {
  return c === "KWD" ? "دينار كويتي" : "ريال سعودي";
}
