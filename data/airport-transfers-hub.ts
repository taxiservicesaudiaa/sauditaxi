import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";

/**
 * /airport-transfers and its Arabic page /ar/نقل-من-المطار: copy and data for
 * components/services/AirportHubView.tsx (rebuilt 22 Dec 2026). Replaces data/service-pages-v2/airport-transfers.ts +
 * components/services/AirportTransfersHub.tsx (kept, no longer routed).
 *
 * Intent: "airport transfers saudi arabia", "umrah airport transfer", "airport transfer for umrah", "airport taxi
 * service", "saudi airport transfers", "airport transfer riyadh": someone landing in Saudi Arabia who wants a private
 * car from the airport and wants the price. Angle: "pick your airport": a picker with every priced destination from
 * each airport; the Umrah arrival legs drawn on a map of the Hejaz; how airport prices work; what to send; every
 * airport we have a page for; FAQs. Distinct from /intercity-transfers (route finder + corridors + fleet).
 *
 * Removed from the old page: "where we follow your flight" (DMM, MED), "pay the driver directly", "four busiest
 * international gateways", and the claim that each trip is "not found on the day".
 *
 * PRICES: lowest "from" fare in data/route-vehicle-fares.ts (owner price list, 8–22 Dec 2026), whole car, one way.
 *   Owner rules: airport pickup = city price (so city fares apply from the city's airport); reverse direction = same
 *   price; Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking (note on the JED fare sets).
 *   Rides from an airport into its own city have no price list: "on request".
 * DISTANCES airport → centre from each rebuilt airport page: JED ≈20–29 km to central Jeddah
 *   (data/jeddah-airport-page.ts), MED ≈18–19 km to the Prophet's Mosque (data/madinah-airport-page.ts), RUH ≈35 km
 *   (data/riyadh-airport-page.ts), DMM 35–45 km (data/dammam-airport-page.ts), TIF ≈34 km (data/taif-airport-page.ts),
 *   TUU ≈12–14 km by road (data/tabuk-airport-page.ts). Umrah legs: JED→Haram ≈90–100 km, JED→Madinah ≈400 km,
 *   MED→Haram ≈460 km (456.5–461.3, data/madinah-airport-page.ts), TIF→Haram ≈111 km (data/taif-airport-page.ts).
 * MAP coordinates (Wikipedia / OpenStreetMap): JED 21.6796, 39.1565 · MED 24.5534, 39.7051 · TIF 21.4834, 40.5443 ·
 *   Masjid al-Haram 21.4225, 39.8262 · Prophet's Mosque 24.4672, 39.6111.
 * OWNER-CONFIRMED operations: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu; WhatsApp
 *   +966 53 901 3457. Bahrain: same car and driver across the causeway. NOT stated: flight tracking, name boards,
 *   free waiting, English-speaking drivers, "subject to availability".
 */

export const AT_PATH = "/airport-transfers";
export const AT_REVIEWED = "2026-12-22";

export const AT_PHOTOS = {
  hero: JED_PHOTOS.aerial,
  med: MED_AIRPORT_PHOTOS.terminal,
  haram: MP.plaza,
};
export const AT_PHOTOS_AR: typeof AT_PHOTOS = {
  hero: { ...AT_PHOTOS.hero, alt: "مطار الملك عبدالعزيز الدولي في جدة من نافذة طائرة، وتظهر المباني وساحات الطائرات ومواقف السيارات", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  med: { ...AT_PHOTOS.med, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلته البيضاء على شكل النخيل فوق واجهة زجاجية", caption: "مبنى مطار الأمير محمد بن عبدالعزيز الدولي (MED)" },
  haram: { ...AT_PHOTOS.haram, alt: "الساحة أمام المسجد الحرام في مكة المكرمة ومن خلفها برج الساعة والأبراج الفندقية", caption: "الساحة عند الحرم وبرج الساعة" },
};

/* ── Airport picker ─────────────────────────────────────────────────────────────────────────────── */

/** key: fare set in data/route-vehicle-fares.ts (none = priced on request). */
export type AtRow = { key?: string; to: string; toAr: string; href: string; same?: boolean };
export type AtAirport = {
  code: string;
  slug: string;
  city: string;
  cityAr: string;
  name: string;
  nameAr: string;
  dist?: { en: string; ar: string };
  umrah?: boolean;
  rows: AtRow[];
};

export const AT_AIRPORTS: AtAirport[] = [
  {
    code: "JED", slug: "jeddah-airport", city: "Jeddah", cityAr: "جدة",
    name: "King Abdulaziz International Airport", nameAr: "مطار الملك عبدالعزيز الدولي",
    dist: { en: "≈20–29 km to central Jeddah", ar: "نحو 20–29 كم إلى وسط جدة" }, umrah: true,
    rows: [
      { to: "Jeddah hotels and homes", toAr: "فنادق جدة ومنازلها", href: "/routes/jeddah-airport-to-jeddah" },
      { key: "jeddah-airport-to-makkah", to: "Makkah", toAr: "مكة المكرمة", href: "/makkah/jeddah-airport-to-makkah-umrah" },
      { key: "jeddah-airport-to-madinah", to: "Madinah", toAr: "المدينة المنورة", href: "/routes/jeddah-airport-to-madinah" },
      { key: "jeddah-airport-to-taif", to: "Taif", toAr: "الطائف", href: "/routes/jeddah-airport-to-taif" },
      { key: "jeddah-airport-to-yanbu", to: "Yanbu", toAr: "ينبع", href: "/routes/jeddah-airport-to-yanbu" },
      { key: "jeddah-to-alula", to: "AlUla", toAr: "العلا", href: "/routes/jeddah-to-alula" },
      { key: "jeddah-to-abha", to: "Abha", toAr: "أبها", href: "/routes/jeddah-to-abha" },
      { key: "jeddah-airport-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/jeddah-airport-to-riyadh" },
    ],
  },
  {
    code: "MED", slug: "madinah-airport", city: "Madinah", cityAr: "المدينة المنورة",
    name: "Prince Mohammad bin Abdulaziz International Airport", nameAr: "مطار الأمير محمد بن عبدالعزيز الدولي",
    dist: { en: "≈18–19 km to the Prophet's Mosque", ar: "نحو 18–19 كم إلى المسجد النبوي" },
    rows: [
      { to: "Madinah hotels near the Haram", toAr: "فنادق المدينة قرب الحرم", href: "/routes/madinah-airport-to-madinah" },
      { key: "madinah-to-makkah", to: "Makkah", toAr: "مكة المكرمة", href: "/routes/madinah-to-makkah" },
      { key: "madinah-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/madinah-to-jeddah" },
      { key: "madinah-to-jeddah-airport", to: "Jeddah Airport", toAr: "مطار جدة", href: "/routes/madinah-to-jeddah-airport" },
      { key: "madinah-to-alula", to: "AlUla", toAr: "العلا", href: "/routes/madinah-to-alula" },
    ],
  },
  {
    code: "RUH", slug: "riyadh-airport", city: "Riyadh", cityAr: "الرياض",
    name: "King Khalid International Airport", nameAr: "مطار الملك خالد الدولي",
    dist: { en: "≈35 km to central Riyadh", ar: "نحو 35 كم إلى وسط الرياض" },
    rows: [
      { to: "Riyadh hotels, homes and offices", toAr: "فنادق الرياض ومنازلها ومكاتبها", href: "/routes/riyadh-airport-to-riyadh" },
      { key: "riyadh-airport-to-dammam", to: "Dammam", toAr: "الدمام", href: "/routes/riyadh-airport-to-dammam" },
      { key: "riyadh-to-khobar", to: "Al Khobar", toAr: "الخبر", href: "/routes/riyadh-to-khobar" },
      { key: "riyadh-to-hofuf", to: "Hofuf", toAr: "الهفوف", href: "/routes/riyadh-to-hofuf" },
      { key: "riyadh-to-qassim", to: "Qassim", toAr: "القصيم", href: "/routes/riyadh-to-qassim" },
      { key: "riyadh-to-jubail", to: "Jubail", toAr: "الجبيل", href: "/routes/riyadh-to-jubail" },
      { key: "riyadh-to-hail", to: "Hail", toAr: "حائل", href: "/routes/riyadh-to-hail" },
      { key: "riyadh-to-taif", to: "Taif", toAr: "الطائف", href: "/routes/riyadh-to-taif" },
      { key: "riyadh-airport-to-makkah", to: "Makkah", toAr: "مكة المكرمة", href: "/routes/riyadh-airport-to-makkah" },
      { key: "riyadh-airport-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/riyadh-airport-to-jeddah" },
      { key: "riyadh-to-alula", to: "AlUla", toAr: "العلا", href: "/routes/riyadh-to-alula" },
    ],
  },
  {
    code: "DMM", slug: "dammam-airport", city: "Dammam", cityAr: "الدمام",
    name: "King Fahd International Airport", nameAr: "مطار الملك فهد الدولي",
    dist: { en: "35–45 km to central Dammam", ar: "35–45 كم إلى وسط الدمام" },
    rows: [
      { to: "Dammam city", toAr: "مدينة الدمام", href: "/dammam/dammam-airport-to-dammam-city" },
      { key: "dammam-airport-to-khobar", to: "Al Khobar", toAr: "الخبر", href: "/routes/dammam-airport-to-khobar" },
      { key: "dammam-airport-to-abqaiq", to: "Abqaiq", toAr: "بقيق", href: "/routes/dammam-airport-to-abqaiq" },
      { key: "dammam-airport-to-jubail", to: "Jubail", toAr: "الجبيل", href: "/routes/dammam-airport-to-jubail" },
      { key: "dammam-airport-to-bahrain", to: "Bahrain", toAr: "البحرين", href: "/routes/dammam-airport-to-bahrain", same: true },
      { key: "dammam-airport-to-khafji-border", to: "Khafji border", toAr: "منفذ الخفجي", href: "/routes/dammam-airport-to-khafji-border" },
      { key: "dammam-airport-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/dammam-airport-to-riyadh" },
      { key: "dammam-airport-to-hofuf", to: "Hofuf", toAr: "الهفوف", href: "/routes/dammam-airport-to-hofuf" },
    ],
  },
  {
    code: "TIF", slug: "taif-airport", city: "Taif", cityAr: "الطائف",
    name: "Taif International Airport", nameAr: "مطار الطائف الدولي",
    dist: { en: "≈34 km to Taif centre", ar: "نحو 34 كم إلى وسط الطائف" },
    rows: [
      { key: "taif-airport-to-makkah", to: "Makkah", toAr: "مكة المكرمة", href: "/routes/taif-airport-to-makkah" },
      { key: "taif-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/taif-to-jeddah" },
      { key: "taif-to-jeddah-airport", to: "Jeddah Airport", toAr: "مطار جدة", href: "/routes/taif-to-jeddah-airport" },
      { key: "taif-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/taif-to-riyadh" },
    ],
  },
  {
    code: "ULH", slug: "alula-airport", city: "AlUla", cityAr: "العلا",
    name: "Prince Abdul Majeed bin Abdulaziz Airport", nameAr: "مطار الأمير عبدالمجيد بن عبدالعزيز",
    rows: [
      { to: "AlUla hotels and resorts", toAr: "فنادق العلا ومنتجعاتها", href: "/routes/alula-airport-to-alula" },
      { key: "alula-airport-to-tabuk", to: "Tabuk", toAr: "تبوك", href: "/routes/alula-airport-to-tabuk" },
      { key: "alula-airport-to-neom", to: "NEOM", toAr: "نيوم", href: "/routes/alula-airport-to-neom" },
      { key: "alula-airport-to-madinah", to: "Madinah", toAr: "المدينة المنورة", href: "/routes/alula-airport-to-madinah" },
      { key: "alula-airport-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/alula-airport-to-jeddah" },
      { key: "alula-airport-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/alula-airport-to-riyadh" },
    ],
  },
  {
    code: "TUU", slug: "tabuk-airport", city: "Tabuk", cityAr: "تبوك",
    name: "Tabuk Regional Airport", nameAr: "مطار تبوك الإقليمي",
    dist: { en: "≈12–14 km to central Tabuk", ar: "نحو 12–14 كم إلى وسط تبوك" },
    rows: [
      { key: "tabuk-to-alula", to: "AlUla", toAr: "العلا", href: "/routes/tabuk-to-alula" },
      { key: "tabuk-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/tabuk-to-riyadh" },
    ],
  },
  {
    code: "AHB", slug: "abha-airport", city: "Abha", cityAr: "أبها",
    name: "Abha International Airport", nameAr: "مطار أبها الدولي",
    rows: [
      { key: "abha-airport-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/abha-airport-to-jeddah" },
      { key: "abha-airport-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/abha-airport-to-riyadh" },
    ],
  },
  {
    code: "YNB", slug: "yanbu-airport", city: "Yanbu", cityAr: "ينبع",
    name: "Yanbu Airport", nameAr: "مطار ينبع",
    rows: [
      { key: "yanbu-to-jeddah", to: "Jeddah", toAr: "جدة", href: "/routes/yanbu-to-jeddah" },
      { key: "yanbu-to-jeddah-airport", to: "Jeddah Airport", toAr: "مطار جدة", href: "/routes/yanbu-to-jeddah-airport" },
    ],
  },
  {
    code: "HAS", slug: "hail-airport", city: "Hail", cityAr: "حائل",
    name: "Hail Regional Airport", nameAr: "مطار حائل الإقليمي",
    rows: [{ key: "hail-to-riyadh", to: "Riyadh", toAr: "الرياض", href: "/routes/hail-to-riyadh" }],
  },
];

/** Airports with a page but no price list yet (directory only). */
export const AT_OTHER_AIRPORTS = [
  { code: "GIZ", slug: "jazan-airport", city: "Jazan", cityAr: "جازان", name: "Jazan Airport", nameAr: "مطار جازان" },
  { code: "RSI", slug: "red-sea-airport", city: "Red Sea", cityAr: "البحر الأحمر", name: "Red Sea International Airport", nameAr: "مطار البحر الأحمر الدولي" },
  { code: "NUM", slug: "neom-bay-airport", city: "NEOM", cityAr: "نيوم", name: "NEOM Bay Airport", nameAr: "مطار خليج نيوم" },
];

/** Hero strip: the four most-asked airport fares. */
export const AT_HEADLINE = [
  { key: "jeddah-airport-to-makkah", code: "JED", to: "Makkah", toAr: "مكة المكرمة" },
  { key: "madinah-to-makkah", code: "MED", to: "Makkah", toAr: "مكة المكرمة" },
  { key: "riyadh-airport-to-dammam", code: "RUH", to: "Dammam", toAr: "الدمام" },
  { key: "dammam-airport-to-khobar", code: "DMM", to: "Al Khobar", toAr: "الخبر" },
];

/** Umrah legs on the Hejaz map. Points: [lat, lon]. */
export const AT_MAP = {
  points: {
    jed: { lat: 21.6796, lon: 39.1565 },
    med: { lat: 24.5534, lon: 39.7051 },
    tif: { lat: 21.4834, lon: 40.5443 },
    makkah: { lat: 21.4225, lon: 39.8262 },
    madinah: { lat: 24.4672, lon: 39.6111 },
  },
  legs: [
    { id: "jm", from: "jed", to: "makkah", key: "jeddah-airport-to-makkah", km: "≈90–100 km", href: "/makkah/jeddah-airport-to-makkah-umrah" },
    { id: "jd", from: "jed", to: "madinah", key: "jeddah-airport-to-madinah", km: "≈400 km", href: "/routes/jeddah-airport-to-madinah" },
    { id: "mm", from: "med", to: "makkah", key: "madinah-to-makkah", km: "≈460 km", href: "/routes/madinah-to-makkah" },
    { id: "tm", from: "tif", to: "makkah", key: "taif-airport-to-makkah", km: "≈111 km", href: "/routes/taif-airport-to-makkah" },
  ],
} as const;
export type AtPoint = keyof typeof AT_MAP.points;
export type AtLegId = (typeof AT_MAP.legs)[number]["id"];

/* ── English ───────────────────────────────────────────────────────────────────────────────────── */

export const AT = {
  kicker: "Airport transfers · Saudi Arabia",
  h1: "Airport Transfers in Saudi Arabia: Private Car from the Airport",
  intro:
    "A private car and driver from Jeddah, Madinah, Riyadh, Dammam and other Saudi airports to your hotel, to Makkah or Madinah, or on to another city. Book on WhatsApp, 24 hours a day. Starting prices are for the whole car.",
  summary:
    "Our airport transfers are a private car with a driver, booked before you fly or on the day on WhatsApp, 24 hours a day. From Jeddah Airport, a sedan to Makkah starts at SAR 300 and to Madinah at SAR 350; from Madinah Airport to Makkah also SAR 350; from Riyadh Airport to Dammam SAR 550; and from Dammam Airport to Al Khobar SAR 200. Every price is a starting price for the whole car, one way. Pickup from the airport costs the same as from the city, and the drive back to the airport costs the same as the drive from it. Rides from an airport into its own city are priced on request.",
  formTitle: "Get your airport transfer price",
  headline: "Popular from the airport",
  picker: {
    heading: "Pick your airport",
    intro: "Starting fares from each airport for the whole car, one way. Choose your airport, then tap a destination for its full page.",
    page: "Airport page",
    onRequest: "On request",
    sameCar: "Same car across the border",
    umrah: "Umrah travellers collected at Jeddah Airport: add SAR 90 for airport parking. Other travellers pay the fare shown.",
    reverse: "Going to the airport? The same fares apply in the other direction.",
    cols: { to: "To", from: "From", car: "Car" },
  },
  map: {
    heading: "Landing for Umrah",
    intro: "Most pilgrims land at Jeddah or Madinah. These are the four airport drives we're asked for most, with starting prices for a sedan.",
    names: { jed: "Jeddah Airport (JED)", med: "Madinah Airport (MED)", tif: "Taif Airport (TIF)", makkah: "Makkah", madinah: "Madinah" },
    legs: { jm: "Jeddah Airport to Makkah", jd: "Jeddah Airport to Madinah", mm: "Madinah Airport to Makkah", tm: "Taif Airport to Makkah" },
    sea: "Red Sea",
    note: "The driver stops on the way when you ask, including at the miqat if you still need to enter ihram. Taif Airport to Makkah passes the Qarn al-Manazil miqat.",
    alt: "Map of the Hejaz showing Jeddah, Madinah and Taif airports with lines to Makkah and Madinah",
  },
  rules: {
    heading: "How airport prices work",
    items: [
      { title: "For the whole car", text: "Every price is for the car, not per seat, one way. It's a starting price: your quotation confirms the car and the final price." },
      { title: "Same as from the city", text: "A pickup at the airport costs the same as a pickup in that city. Jeddah Airport to Madinah costs the same as Jeddah to Madinah." },
      { title: "Same in both directions", text: "The drive to the airport for your flight home costs the same as the drive from it." },
      { title: "Umrah at Jeddah Airport", text: "Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking. Other travellers pay the fare shown." },
    ],
  },
  send: {
    heading: "What to send us",
    intro: "Your flight number matters most: we plan the pickup around your arrival time.",
    items: ["Arrival airport and flight number", "Date and arrival time", "Destination: hotel name or address", "Number of passengers", "Number of bags", "Child seats, with the children's ages", "Your WhatsApp number"],
    note: "Flight changed? Message us on WhatsApp. We answer 24 hours a day.",
  },
  service: [
    { k: "24/7", v: "Early flights and late arrivals" },
    { k: "Arabic and Urdu", v: "What our drivers speak" },
    { k: "Stops on request", v: "Prayer, food or the miqat" },
    { k: "Same-day trips", v: "No overnight stays" },
  ],
  directory: {
    heading: "Every airport we cover",
    intro: "Each airport has its own page with arrival information and its routes. For an airport not listed, send your flight and destination.",
    priced: "Starting fares listed",
    request: "Priced on request",
  },
  related: {
    heading: "More ways to travel",
    items: [
      { href: "/intercity-transfers", label: "Intercity transfers" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/border-transfers", label: "Border transfers" },
      { href: "/taxi-service/jeddah", label: "Taxi in Jeddah" },
      { href: "/taxi-service/riyadh", label: "Taxi in Riyadh" },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Airport, flight number, date, destination, passengers and bags, on WhatsApp or the form." },
    { title: "Get the price", text: "We reply with the car and the price before you travel." },
    { title: "Confirm", text: "Your transfer is booked once you confirm." },
    { title: "Ride", text: "Meet your driver at the meeting point confirmed when you booked." },
  ],
  cta: { heading: "Book Your Airport Transfer", text: "Send your airport, flight number, date and destination, and how many passengers and bags. We reply with your car and price, day or night." },
};

export const AT_FAQS: Faq[] = [
  { question: "How much is an airport transfer in Saudi Arabia?", answer: "It depends on the airport and where you're going. A sedan from Jeddah Airport costs from SAR 300 to Makkah and SAR 350 to Madinah; from Madinah Airport to Makkah from SAR 350; from Riyadh Airport to Dammam from SAR 550; and from Dammam Airport to Al Khobar from SAR 200. Prices are for the whole car, one way. Rides from an airport into its own city are priced on request." },
  { question: "How much is a taxi from Jeddah Airport to Makkah?", answer: "From SAR 300 for a sedan, SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, for the whole car. Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking. Other travellers pay the fare shown. Makkah is about 90–100 km from the airport." },
  { question: "How much is a taxi from Madinah Airport to Makkah?", answer: "From SAR 350 for a sedan, the same as from Madinah city: about 460 km to the Haram. The driver stops at the miqat on the way when you ask." },
  { question: "Is the price the same from the airport as from the city?", answer: "Yes. A pickup at the airport costs the same as a pickup in that city, and the drive back to the airport costs the same as the drive from it." },
  { question: "Is the price per person?", answer: "No. Every price is for the whole car, one way, however many passengers it carries up to its capacity." },
  { question: "Which airports do you cover?", answer: "Jeddah (JED), Madinah (MED), Riyadh (RUH), Dammam (DMM), Taif (TIF), AlUla (ULH), Tabuk (TUU), Abha (AHB), Yanbu (YNB) and Hail (HAS), with starting fares on this page. For Jazan, the Red Sea and NEOM Bay airports, or any other airport, send your flight and destination for a price." },
  { question: "How do I book an airport transfer?", answer: "Message us on WhatsApp at +966 53 901 3457 or use the form on this page with your airport, flight number, date, arrival time, destination, and how many passengers and bags. We reply with the car and the price." },
  { question: "Where do I meet the driver?", answer: "The meeting point is confirmed with you when you book. Keep WhatsApp on when you land so the driver can reach you." },
  { question: "What if my flight is delayed?", answer: "Send your flight number when you book and message us on WhatsApp if your flight changes. We answer 24 hours a day." },
  { question: "Which car do I need?", answer: "A sedan takes up to 3 passengers, a Toyota Fortuner up to 5, a Hyundai Staria or a GMC Yukon up to 7, and a Toyota HiAce up to 11. The cars and prices offered differ by route; each route's page lists them. Tell us your bags and we'll suggest the right car." },
  { question: "Do you work at night?", answer: "Yes. We work 24/7, including early-morning departures and late arrivals." },
  { question: "What languages do the drivers speak?", answer: "Drivers speak Arabic and Urdu. Send your hotel name or address in writing on WhatsApp and we pass it to the driver." },
  { question: "Can the driver stop on the way?", answer: "Yes. The driver stops wherever you need, for prayer, food or the miqat. We don't provide overnight stays." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
];

export const AT_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like an airport transfer. Airport, flight number, date and destination:",
  waLabel: "Prefer WhatsApp?",
  pick: "Pick your airport",
  k: { picker: "Fares", map: "Umrah", rules: "Prices", send: "Booking", directory: "Airports", related: "More", booking: "Steps", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Airport transfer questions",
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  sar: (n: number) => `SAR ${n.toLocaleString("en-US")}`,
  form: { serviceType: "Airport transfer", route: "Airport transfer", pickup: "", dropoff: "", message: "Airport, flight number, destination, passengers, bags" },
  catalog: "Private airport transfers in Saudi Arabia: starting fares",
};

/* ── Arabic ────────────────────────────────────────────────────────────────────────────────────── */

export const AT_UI_AR: typeof AT_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في توصيلة من المطار. المطار ورقم الرحلة والتاريخ والوجهة:",
  waLabel: "تفضّل واتساب؟",
  pick: "اختر مطارك",
  k: { picker: "الأسعار", map: "العمرة", rules: "الأسعار", send: "الحجز", directory: "المطارات", related: "المزيد", booking: "الخطوات", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن النقل من المطار",
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  sar: (n: number) => `${n.toLocaleString("en-US")} ريال`,
  form: { serviceType: "النقل من المطار", route: "Airport transfer", pickup: "", dropoff: "", message: "المطار، رقم الرحلة، الوجهة، عدد الركاب، الحقائب" },
  catalog: "النقل الخاص من المطارات في السعودية: أسعار تبدأ من",
};

export const AT_AR: typeof AT = {
  kicker: "النقل من المطار · السعودية",
  h1: "النقل من المطار في السعودية: سيارة خاصة من المطار",
  intro:
    "سيارة خاصة مع سائق من مطارات جدة والمدينة المنورة والرياض والدمام وغيرها إلى فندقك، أو إلى مكة المكرمة أو المدينة المنورة، أو إلى مدينة أخرى. احجز عبر واتساب على مدار الساعة. الأسعار تبدأ منها للسيارة كاملة.",
  summary:
    "خدمة النقل من المطار سيارة خاصة مع سائق، تحجزها قبل رحلتك أو في اليوم نفسه عبر واتساب، على مدار الساعة. من مطار جدة، سعر السيدان إلى مكة المكرمة من 300 ريال وإلى المدينة المنورة من 350 ريالًا؛ ومن مطار المدينة المنورة إلى مكة المكرمة من 350 ريالًا أيضًا؛ ومن مطار الرياض إلى الدمام من 550 ريالًا؛ ومن مطار الدمام إلى الخبر من 200 ريال. كل سعر يبدأ منه للسيارة كاملة وللاتجاه الواحد. الاستقبال من المطار بسعر الاستقبال من المدينة نفسه، والعودة إلى المطار بسعر الرحلة منه. المشاوير من المطار إلى داخل مدينته بسعر عند الطلب.",
  formTitle: "اعرف سعر توصيلتك من المطار",
  headline: "الأكثر طلبًا من المطار",
  picker: {
    heading: "اختر مطارك",
    intro: "أسعار تبدأ منها من كل مطار للسيارة كاملة وللاتجاه الواحد. اختر مطارك ثم اضغط على الوجهة لصفحتها الكاملة.",
    page: "صفحة المطار",
    onRequest: "عند الطلب",
    sameCar: "السيارة نفسها عبر الحدود",
    umrah: "المعتمرون الذين نستقبلهم من مطار جدة يضيفون 90 ريالًا لمواقف المطار، ويدفع غيرهم السعر المعروض.",
    reverse: "متجه إلى المطار؟ الأسعار نفسها في الاتجاه المعاكس.",
    cols: { to: "إلى", from: "من", car: "السيارة" },
  },
  map: {
    heading: "الوصول للعمرة",
    intro: "يصل معظم المعتمرين إلى مطار جدة أو مطار المدينة المنورة. هذه أكثر أربع رحلات من المطار طلبًا، مع الأسعار التي تبدأ منها للسيدان.",
    names: { jed: "مطار جدة (JED)", med: "مطار المدينة (MED)", tif: "مطار الطائف (TIF)", makkah: "مكة المكرمة", madinah: "المدينة المنورة" },
    legs: { jm: "من مطار جدة إلى مكة المكرمة", jd: "من مطار جدة إلى المدينة المنورة", mm: "من مطار المدينة المنورة إلى مكة المكرمة", tm: "من مطار الطائف إلى مكة المكرمة" },
    sea: "البحر الأحمر",
    note: "يتوقف السائق في الطريق متى طلبت، ومن ذلك الميقات إن كنت لم تُحرم بعد. والطريق من مطار الطائف إلى مكة يمر بميقات قرن المنازل.",
    alt: "خريطة الحجاز تظهر مطارات جدة والمدينة المنورة والطائف وخطوطًا إلى مكة المكرمة والمدينة المنورة",
  },
  rules: {
    heading: "كيف تُحسب أسعار المطار",
    items: [
      { title: "للسيارة كاملة", text: "كل سعر للسيارة وليس للمقعد، وللاتجاه الواحد. وهو سعر يبدأ منه: عرض السعر يؤكد لك السيارة والسعر النهائي." },
      { title: "بسعر المدينة نفسه", text: "الاستقبال من المطار بسعر الاستقبال من المدينة نفسها، فسعر مطار جدة إلى المدينة المنورة هو سعر جدة إلى المدينة المنورة." },
      { title: "السعر نفسه في الاتجاهين", text: "التوصيل إلى المطار لرحلة عودتك بسعر التوصيل منه." },
      { title: "العمرة من مطار جدة", text: "المعتمرون الذين نستقبلهم من مطار جدة يضيفون 90 ريالًا لمواقف المطار، ويدفع غيرهم السعر المعروض." },
    ],
  },
  send: {
    heading: "ما الذي ترسله لنا",
    intro: "رقم رحلتك هو الأهم: نخطط للاستقبال حسب موعد وصولك.",
    items: ["مطار الوصول ورقم الرحلة", "التاريخ وموعد الوصول", "الوجهة: اسم الفندق أو العنوان", "عدد الركاب", "عدد الحقائب", "مقاعد الأطفال مع أعمارهم", "رقم واتساب للتواصل"],
    note: "تغيّرت رحلتك؟ راسلنا عبر واتساب، نرد على مدار الساعة.",
  },
  service: [
    { k: "على مدار الساعة", v: "الرحلات المبكرة والوصول المتأخر" },
    { k: "العربية والأردية", v: "لغة سائقينا" },
    { k: "التوقف عند الطلب", v: "للصلاة أو الطعام أو الميقات" },
    { k: "رحلات في اليوم نفسه", v: "دون مبيت" },
  ],
  directory: {
    heading: "كل المطارات التي نخدمها",
    intro: "لكل مطار صفحته بمعلومات الوصول ورحلاته. ولمطار غير مذكور، أرسل رحلتك ووجهتك.",
    priced: "أسعار تبدأ منها",
    request: "السعر عند الطلب",
  },
  related: {
    heading: "طرق أخرى للتنقل",
    items: [
      { href: "/intercity-transfers", label: "النقل بين المدن" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/border-transfers", label: "النقل عبر الحدود" },
      { href: "/taxi-service/jeddah", label: "تاكسي في جدة" },
      { href: "/taxi-service/riyadh", label: "تاكسي في الرياض" },
      { href: "/taxi-service/dammam", label: "تاكسي في الدمام" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "المطار ورقم الرحلة والتاريخ والوجهة وعدد الركاب والحقائب، عبر واتساب أو النموذج." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر قبل سفرك." },
    { title: "أكّد", text: "يُحجز مشوارك بمجرد تأكيدك." },
    { title: "انطلق", text: "قابل سائقك في نقطة اللقاء التي نؤكدها لك عند الحجز." },
  ],
  cta: { heading: "احجز توصيلتك من المطار", text: "أرسل المطار ورقم الرحلة والتاريخ والوجهة، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر، ليلًا أو نهارًا." },
};

export const AT_FAQS_AR: Faq[] = [
  { question: "كم سعر النقل من المطار في السعودية؟", answer: "يعتمد على المطار ووجهتك. سعر السيدان من مطار جدة إلى مكة المكرمة من 300 ريال وإلى المدينة المنورة من 350 ريالًا؛ ومن مطار المدينة المنورة إلى مكة المكرمة من 350 ريالًا؛ ومن مطار الرياض إلى الدمام من 550 ريالًا؛ ومن مطار الدمام إلى الخبر من 200 ريال. الأسعار للسيارة كاملة وللاتجاه الواحد، والمشاوير من المطار إلى داخل مدينته بسعر عند الطلب." },
  { question: "كم سعر التاكسي من مطار جدة إلى مكة المكرمة؟", answer: "من 300 ريال للسيدان، و350 لهيونداي ستاريا، و500 لتويوتا هايس، و600 لجي إم سي يوكن إكس إل، للسيارة كاملة. المعتمرون الذين نستقبلهم من مطار جدة يضيفون 90 ريالًا لمواقف المطار، ويدفع غيرهم السعر المعروض. تبعد مكة نحو 90–100 كم عن المطار." },
  { question: "كم سعر التاكسي من مطار المدينة المنورة إلى مكة المكرمة؟", answer: "من 350 ريالًا للسيدان، وهو سعر المدينة المنورة نفسه: نحو 460 كم إلى الحرم. ويتوقف السائق عند الميقات في الطريق متى طلبت." },
  { question: "هل السعر من المطار هو نفسه من المدينة؟", answer: "نعم. الاستقبال من المطار بسعر الاستقبال من المدينة نفسها، والعودة إلى المطار بسعر الرحلة منه." },
  { question: "هل السعر للشخص؟", answer: "لا. كل سعر للسيارة كاملة وللاتجاه الواحد، مهما كان عدد الركاب في حدود سعتها." },
  { question: "ما المطارات التي تخدمونها؟", answer: "جدة (JED) والمدينة المنورة (MED) والرياض (RUH) والدمام (DMM) والطائف (TIF) والعلا (ULH) وتبوك (TUU) وأبها (AHB) وينبع (YNB) وحائل (HAS)، مع أسعار تبدأ منها في هذه الصفحة. ولمطارات جازان والبحر الأحمر وخليج نيوم أو أي مطار آخر، أرسل رحلتك ووجهتك لنرسل لك السعر." },
  { question: "كيف أحجز توصيلة من المطار؟", answer: "راسلنا عبر واتساب على الرقم ‎+966 53 901 3457 أو استخدم النموذج في هذه الصفحة مع المطار ورقم الرحلة والتاريخ وموعد الوصول والوجهة وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
  { question: "أين ألتقي بالسائق؟", answer: "نؤكد لك نقطة اللقاء عند الحجز. أبقِ واتساب مفعّلًا عند وصولك ليتمكن السائق من التواصل معك." },
  { question: "ماذا لو تأخرت رحلتي؟", answer: "أرسل رقم رحلتك عند الحجز، وراسلنا عبر واتساب إن تغيّرت رحلتك. نرد على مدار الساعة." },
  { question: "ما السيارة التي أحتاجها؟", answer: "السيدان حتى 3 ركاب، وتويوتا فورتشنر حتى 5، وهيونداي ستاريا أو جي إم سي يوكن حتى 7، وتويوتا هايس حتى 11. وتختلف السيارات والأسعار حسب الرحلة، وتعرضها صفحة كل رحلة. أخبرنا بعدد حقائبك ونقترح عليك السيارة المناسبة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم. نعمل على مدار الساعة، بما في ذلك رحلات الفجر والوصول المتأخر." },
  { question: "ما اللغات التي يتحدثها السائقون؟", answer: "يتحدث السائقون العربية والأردية. أرسل اسم فندقك أو عنوانك مكتوبًا عبر واتساب ونوصله إلى السائق." },
  { question: "هل يتوقف السائق في الطريق؟", answer: "نعم. يتوقف السائق أينما احتجت، للصلاة أو الطعام أو الميقات. لا نقدم رحلات تتضمن المبيت." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
];

const W = "https://en.wikipedia.org/wiki/";
export const AT_MENTIONS = [
  { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: `${W}King_Abdulaziz_International_Airport` },
  { "@type": "Airport", name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED", sameAs: `${W}Prince_Mohammad_bin_Abdulaziz_International_Airport` },
  { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: `${W}King_Khalid_International_Airport` },
  { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: `${W}King_Fahd_International_Airport` },
  { "@type": "Airport", name: "Taif International Airport", iataCode: "TIF", sameAs: `${W}Taif_International_Airport` },
];
