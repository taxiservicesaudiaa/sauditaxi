import type { Faq } from "@/data/faqs";
import { KFC_PHOTOS } from "@/data/bahrain-causeway-page";
import { BAH_PHOTOS } from "@/data/bahrain-airport-to-dammam-route";
import { D2B_PHOTOS, D2B_PHOTOS_AR } from "@/data/dammam-to-bahrain-route";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /routes/bahrain-to-khobar and its Arabic page: copy for components/routes/BahKhobarRouteView.tsx and the live parts
 * in components/routes/BahKhobarLive.tsx (rebuilt 22 Dec 2026).
 *
 * Intent: "I'm in Bahrain and need to get to Al Khobar (or Dhahran): how far, how long, how much, what do I need at the
 * border?" Angle: "48 km and one sea crossing": a split Manama / Khobar hero; five quick facts; the causeway drawn as
 * a map with its islands; a crossing planner where the traveller chooses their own border allowance; entering Saudi
 * Arabia (documents, customs, official links); Bahrain vs Saudi at a glance (time, currency, driving side, emergency
 * numbers); live weather on the causeway; Bahrain pickups and Khobar/Dhahran drop-offs with measured distances; fares;
 * return; related; FAQs. Distinct from /routes/khobar-to-bahrain (stop-by-stop line, leaving Saudi Arabia).
 *
 * PRICE (owner, 22 Dec 2026): sedan from SAR 350 for the whole car, one way. Other vehicles: price on request.
 *   data/route-vehicle-fares.ts "bahrain-to-khobar".
 * OWNER-CONFIRMED (1 Dec 2026, data/khobar-to-bahrain-route.ts): Bahrain → Saudi is the same one-car service, same
 *   driver all the way; 24/7; stops on request; no overnight stays. Toll wording chosen by the owner: "The causeway toll
 *   and the vehicle's Bahrain insurance and permits are included in your quotation."
 *   NOT stated: crossing times, "the driver handles the border", peak-time claims, flight tracking at BAH.
 * ROUTING (OSRM, 22 Dec 2026), light traffic, to the Khobar Corniche (26.2794, 50.2083): Budaiya 39.1 km 34 min ·
 *   Seef (City Centre) 46.1 km 38 · Manama (Bab Al Bahrain, 26.2361, 50.5765) 48.0 km 38 · Riffa 48.1 km 39 · Bahrain
 *   Bay 49.7 km 42 · Juffair 50.8 km 41 · Bahrain International Airport 55.0 km 46 · Amwaj Islands 62.5 km 51.
 *   From Manama: Khobar Corniche south 46.9 km 37 · Al Ulaya 49.9 km 41 · Khobar Water Tower 52.0 km 43 · KFUPM 55.5 km
 *   44 · Al Rakah 57.5 km 46 · Half Moon Bay 57.7 km 45 · Ithra, Dhahran 60.3 km 48 · central Dammam 71.2 km 54.
 *   Along the OSRM line from Manama: Bahrain shore at Al Jasra ≈16 km · Umm an Nasan ≈20 km · Passport Island ≈28 km
 *   (26.1827, 50.3332) · Saudi shore ≈40 km · Khobar Corniche 48 km. Matches the Khobar → Bahrain page in reverse.
 * FACTS: Wikipedia "King Fahd Causeway" (25 km, Al Khobar to Al Jasra; checks on the artificial island midway, known
 *   as Passport Island). Official sources checked 1 Dec 2026: ksavisa.sa, zatca.gov.sa, kfca.sa/en, evisa.gov.bh.
 *   Time: both countries use UTC+3, no daylight saving. Currency: the Bahraini dinar is pegged at 0.376 per US dollar and
 *   the riyal at 3.75, so 1 BHD ≈ 9.97 SAR. Both drive on the right; both have a Friday–Saturday weekend. Emergency:
 *   Bahrain 999; Eastern Province 911 unified (components/city-transfer/CityEmergency.tsx, checked 17 Dec 2026).
 *   Customs: cash and valuables worth SAR 60,000 or more must be declared on entering Saudi Arabia (ZATCA rule).
 */

export const BKH_PATH = "/routes/bahrain-to-khobar";
export const BKH_REVIEWED = "2026-12-22";

export const BKH_PHOTOS = {
  bay: { ...B2R_PHOTOS.bay, caption: "Bahrain Bay, Manama" },
  tower: DK_PHOTOS.waterTower,
  causeway: BAH_PHOTOS.hero,
  satellite: KFC_PHOTOS.satellite,
  border: BAH_PHOTOS.border,
  view: KFC_PHOTOS.tower,
  bab: D2B_PHOTOS.bab,
  airport: BAH_PHOTOS.terminal,
  lawns: DK_PHOTOS.lawns,
  ithra: DK_PHOTOS.ithra,
  skyline: DK_PHOTOS.skyline,
  fishermen: DK_PHOTOS.fishermen,
  dammam: DK_PHOTOS.dammam,
};
export type BkhPk = keyof typeof BKH_PHOTOS;

export const BKH_PHOTOS_AR: typeof BKH_PHOTOS = {
  bay: { ...BKH_PHOTOS.bay, alt: "أبراج حول خليج البحرين في المنامة تحت سماء ضبابية، والبرج الزجاجي الملتوي في الوسط وبرجا مرفأ البحرين المالي على اليسار", caption: "أبراج خليج البحرين في المنامة" },
  tower: DK_PHOTOS_AR.waterTower,
  causeway: { ...BKH_PHOTOS.causeway, alt: "جسر الملك فهد ممتدًا فوق مياه زرقاء عميقة نحو الساحل السعودي، وبرج مراقبة طويل في المقدمة", caption: "جسر الملك فهد فوق خليج البحرين" },
  satellite: { ...BKH_PHOTOS.satellite, alt: "صورة فضائية لجسر الملك فهد يعبر خليج البحرين من الساحل السعودي في الخبر عبر جزيرة الجوازات إلى البحرين", caption: "جسر الملك فهد من الفضاء" },
  border: { ...BKH_PHOTOS.border, alt: "منظر جوي لمنطقة الحدود على جسر الملك فهد، والجسر الطويل يمتد إلى البحر ومبانٍ بجانب الطريق", caption: "منطقة الحدود على جسر الملك فهد" },
  view: D2B_PHOTOS_AR.tower,
  bab: { ...D2B_PHOTOS_AR.bab, caption: "باب البحرين في وسط المنامة" },
  airport: { ...BKH_PHOTOS.airport, alt: "الواجهة الزجاجية والسقف المنحني لمبنى الركاب الجديد في مطار البحرين الدولي، وطريق مرتفع على اليمين", caption: "مبنى الركاب الجديد في مطار البحرين الدولي" },
  lawns: DK_PHOTOS_AR.lawns,
  ithra: DK_PHOTOS_AR.ithra,
  skyline: DK_PHOTOS_AR.skyline,
  fishermen: DK_PHOTOS_AR.fishermen,
  dammam: DK_PHOTOS_AR.dammam,
};

/* ── Measured numbers shared by both languages ─────────────────────────────────────────────────── */

/** Causeway points from central Manama (km along the road) and the weather points. */
export const BKH_KM = { jasra: 16, nasan: 20, passport: 28, shore: 40, corniche: 48 };
export const BKH_POINTS = {
  manama: { lat: 26.2361, lon: 50.5765, elev: 5 },
  passport: { lat: 26.1827, lon: 50.3332, elev: 2 },
  khobar: { lat: 26.2794, lon: 50.2083, elev: 6 },
};

/** Bahrain pickups: km and minutes to the Khobar Corniche (OSRM, light traffic). */
export const BKH_PICKUPS = [
  { id: "manama", km: 48, min: 38 },
  { id: "seef", km: 46, min: 38 },
  { id: "bay", km: 50, min: 42 },
  { id: "juffair", km: 51, min: 41 },
  { id: "riffa", km: 48, min: 39 },
  { id: "budaiya", km: 39, min: 34 },
  { id: "airport", km: 55, min: 46 },
  { id: "amwaj", km: 63, min: 51 },
] as const;
export type BkhPickupId = (typeof BKH_PICKUPS)[number]["id"];

/** Khobar / Dhahran drop-offs: km and minutes from central Manama (OSRM, light traffic). */
export const BKH_DROPS = [
  { id: "corniche", km: 48, min: 38 },
  { id: "south", km: 47, min: 37 },
  { id: "ulaya", km: 50, min: 41 },
  { id: "tower", km: 52, min: 43 },
  { id: "kfupm", km: 56, min: 44 },
  { id: "rakah", km: 58, min: 46 },
  { id: "halfmoon", km: 58, min: 45 },
  { id: "ithra", km: 60, min: 48 },
  { id: "dammam", km: 71, min: 54 },
] as const;
export type BkhDropId = (typeof BKH_DROPS)[number]["id"];

/* ── Copy ──────────────────────────────────────────────────────────────────────────────────────── */

export const BKH = {
  h1: "Bahrain to Khobar by Private Car",
  kicker: "Bahrain → Al Khobar · across the King Fahd Causeway",
  intro:
    "From your hotel, home or office in Bahrain to your door in Al Khobar, in one car with one driver. It's about 48 km from Manama: 25 km of causeway over the sea, one border island, and roughly 40 minutes of driving plus your time at the checks. Sedan from SAR 350 for the whole car.",
  summary:
    "Bahrain to Khobar is about 48 km by road from central Manama to the Khobar Corniche, and 39–63 km from most places in Bahrain. Driving takes around 35–50 minutes in light traffic, plus the time at the border checks on Passport Island, which we don't promise because it depends on traffic and the officers on duty. The car crosses the 25 km King Fahd Causeway from Al Jasra to the Saudi shore and carries on to your address in Khobar, Dhahran or Dammam. A private sedan for up to 3 passengers costs from SAR 350 for the whole car, one way; larger vehicles are priced on request. The same driver and car take you all the way, we run 24 hours a day, and the causeway toll and the vehicle's insurance and permits are included in your quotation.",
  facts: [
    { k: "Manama → Khobar", v: "≈48 km" },
    { k: "Driving", v: "≈40 min + border" },
    { k: "Causeway", v: "25 km over the sea" },
    { k: "Clock", v: "Same time, UTC+3" },
    { k: "Sedan", v: "From SAR 350" },
  ],
  formTitle: "Get your price from Bahrain to Khobar",
  map: {
    heading: "48 km, and most of the middle is sea",
    intro: "Distances along the road from central Manama. The checks for both countries are on one island in the middle of the causeway.",
    labels: { manama: "Manama", jasra: "Al Jasra", nasan: "Umm an Nasan", passport: "Passport Island", shore: "Saudi shore", khobar: "Khobar Corniche", bahrain: "BAHRAIN", saudi: "SAUDI ARABIA", sea: "Gulf of Bahrain" },
    stops: [
      { km: 0, name: "Your pickup in Bahrain", text: "Manama, Seef, Juffair, Riffa, the airport or anywhere else on the island." },
      { km: 16, name: "Al Jasra", text: "The causeway leaves Bahrain's main island here." },
      { km: 20, name: "Umm an Nasan", text: "The causeway crosses this Bahraini island." },
      { km: 28, name: "Passport Island", text: "Bahraini exit, then Saudi entry checks and customs, on the same island." },
      { km: 40, name: "The Saudi shore", text: "Off the causeway on the southern edge of Al Khobar." },
      { km: 48, name: "Khobar Corniche", text: "Or your address anywhere in Khobar, Dhahran or Dammam." },
    ],
  },
  planner: {
    heading: "Plan your crossing",
    intro: "Pick where you start, where you're going and how long you want to allow for the border. We don't promise a crossing time, so you choose the allowance; the King Fahd Causeway Authority publishes current averages.",
  },
  oneCar: {
    heading: "One car from Bahrain to your door",
    points: [
      { title: "No change at the border", text: "The same driver and car take you from your pickup in Bahrain to your address in Khobar. Your bags stay in the boot." },
      { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { title: "Any time of day", text: "We work 24/7, so early starts and late-night crossings are fine." },
      { title: "Stops when you ask", text: "The driver stops wherever you need, for prayer, food or rest." },
    ],
  },
  entry: {
    heading: "Entering Saudi Arabia: what to carry",
    intro: "Coming from Bahrain, you clear Saudi entry on Passport Island. Have this ready before the car sets off.",
    items: [
      { title: "Valid travel documents", text: "Every traveller, including children, needs valid travel documents: a passport for most visitors." },
      { title: "Saudi visa or entry permission", text: "If your nationality needs one, get it before you travel. Check the official visa platform." },
      { title: "Saudi residents", text: "Carry your Iqama, and make sure your exit and re-entry permission was valid when you left." },
      { title: "Bahrain residents", text: "Bring your Bahrain residency documents as well as your passport." },
      { title: "SAR 60,000 or more? Declare it", text: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to Saudi customs." },
      { title: "Documents in your hand luggage", text: "Keep passports with you in the car, not in a suitcase in the boot." },
    ],
    note: "Entry rules depend on nationality and residence and can change. The Saudi and Bahraini authorities make every decision at the border. This is general information, not immigration advice.",
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
    sources: [
      { href: "https://ksavisa.sa", label: "Saudi visa platform (ksavisa.sa)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
    ],
  },
  compare: {
    heading: "Bahrain and Saudi Arabia, side by side",
    intro: "The things that change, and the things that don't, when you cross.",
    head: { what: "", bh: "Bahrain", sa: "Saudi Arabia" },
    rows: [
      { what: "Clock", bh: "UTC+3", sa: "UTC+3", same: true, note: "No time change on the causeway." },
      { what: "Currency", bh: "Bahraini dinar (BHD)", sa: "Saudi riyal (SAR)", same: false, note: "Both are pegged to the US dollar: 1 BHD is about 9.97 SAR." },
      { what: "Driving side", bh: "Right", sa: "Right", same: true, note: "" },
      { what: "Weekend", bh: "Friday–Saturday", sa: "Friday–Saturday", same: true, note: "" },
      { what: "Emergency", bh: "999", sa: "911", same: false, note: "911 is the unified emergency number in the Eastern Province." },
    ],
  },
  weather: {
    heading: "Weather on the causeway, right now",
    intro: "Out on the causeway there's nothing between you and the wind. Live readings in Manama, at Passport Island and in Khobar, updated every time you open the page.",
    seasons: [
      { t: "Summer (Jun–Sep)", d: "Hot and very humid on both shores. Keep water in the car while you wait at the checks." },
      { t: "Winter (Dec–Feb)", d: "Mild and pleasant, the most comfortable time for the crossing. Evenings can be cool and breezy over the water." },
      { t: "Wind, dust and fog", d: "Strong wind can bring dust and choppy water; some mornings start with fog over the sea. The driver slows down." },
    ],
  },
  pickups: {
    heading: "Starting from anywhere in Bahrain",
    intro: "Road distance and driving time to the Khobar Corniche, before the border.",
    names: { manama: "Manama (Bab Al Bahrain)", seef: "Seef (City Centre)", bay: "Bahrain Bay", juffair: "Juffair", riffa: "Riffa", budaiya: "Budaiya", airport: "Bahrain International Airport", amwaj: "Amwaj Islands" },
    airport: { href: "/routes/bahrain-airport-to-khobar", label: "Flying into BAH? Bahrain Airport to Khobar" },
  },
  drops: {
    heading: "Where in Khobar or Dhahran?",
    intro: "Road distance and driving time from central Manama, before the border.",
    names: { corniche: "Khobar Corniche", south: "Khobar Corniche (south)", ulaya: "Al Ulaya, Khobar", tower: "Khobar Water Tower", kfupm: "KFUPM, Dhahran", rakah: "Al Rakah", halfmoon: "Half Moon Bay", ithra: "Ithra, Dhahran", dammam: "Central Dammam" },
    featured: [
      { id: "corniche", photo: "lawns" as BkhPk, text: "Hotels, cafés and the long seafront park" },
      { id: "tower", photo: "tower" as BkhPk, text: "The landmark on the northern Corniche" },
      { id: "ulaya", photo: "skyline" as BkhPk, text: "Offices, banks and malls" },
      { id: "ithra", photo: "ithra" as BkhPk, text: "The culture centre in Dhahran" },
    ],
    dammam: { href: "/routes/manama-to-dammam", label: "Going on to Dammam? Manama to Dammam" },
  },
  askCars: "Need an SUV, a van or more room for bags? Send your numbers on WhatsApp and we'll price the right car.",
  back: {
    heading: "Heading back to Bahrain?",
    text: "Khobar to Bahrain is the same one-car service the other way: we collect you in Khobar and drive you across the causeway to your door in Bahrain.",
    link: { href: "/routes/khobar-to-bahrain", label: "Khobar to Bahrain" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/bahrain-airport-to-khobar", label: "Bahrain Airport to Khobar", text: "Straight from the BAH terminal", photo: "airport" as BkhPk },
      { href: "/routes/manama-to-dammam", label: "Manama to Dammam", text: "Across the causeway and on to Dammam", photo: "dammam" as BkhPk },
      { href: "/border-transfers/bahrain-causeway", label: "King Fahd Causeway transfers", text: "Every route across the causeway", photo: "view" as BkhPk },
      { href: "/taxi-service/khobar", label: "Taxi in Khobar", text: "Rides around Khobar and Dhahran once you're there", photo: "fishermen" as BkhPk },
    ],
    chips: [
      { href: "/routes/bahrain-to-riyadh", label: "Bahrain to Riyadh" },
      { href: "/routes/bahrain-airport-to-dammam", label: "Bahrain Airport to Dammam" },
      { href: "/blog/king-fahd-causeway-guide", label: "Causeway guide" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your trip", text: "Pickup in Bahrain, your Khobar address, date and time." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car and the price, from SAR 350 for a sedan." },
    { title: "Cross together", text: "One driver and one car from your door in Bahrain to your door in Khobar." },
  ],
  cta: { heading: "Book Your Bahrain to Khobar Car", text: "Send your pickup in Bahrain, your address in Khobar, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const BKH_FAQS: Faq[] = [
  { question: "How much is a taxi from Bahrain to Khobar?", answer: "A private sedan for up to 3 passengers starts from SAR 350 for the whole car, one way. SUVs and vans are priced on request: send your passengers and bags and we'll confirm the price." },
  { question: "How far is Khobar from Bahrain?", answer: "About 48 km by road from central Manama to the Khobar Corniche. Seef is about 46 km, Juffair 51 km and Bahrain International Airport 55 km from the Corniche." },
  { question: "How long does Bahrain to Khobar take?", answer: "Around 35–50 minutes of driving in light traffic, plus your time at the border checks on Passport Island. The crossing time depends on traffic and the officers on duty, so we can't promise it; the King Fahd Causeway Authority publishes current averages." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from your pickup in Bahrain across the King Fahd Causeway to your address in Khobar." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "What do I need to enter Saudi Arabia?", answer: "Valid travel documents (a passport for most visitors) and a Saudi visa or entry permission if your nationality needs one. Saudi residents should carry their Iqama and valid exit and re-entry permission. Check the official visa platform before you travel." },
  { question: "Is the price per person?", answer: "No. The price is for the car, so everyone travelling together pays one price, as long as all the passengers and bags fit." },
  { question: "Can you pick me up at Bahrain International Airport?", answer: "Yes. The airport is about 55 km from the Khobar Corniche, around 46 minutes of driving plus the border. See our Bahrain Airport to Khobar page for that trip." },
  { question: "Can you drop me in Dhahran or Dammam instead?", answer: "Yes. Ithra in Dhahran is about 60 km from central Manama and central Dammam about 71 km. Send the address and we'll confirm the price." },
  { question: "Is there a time difference between Bahrain and Saudi Arabia?", answer: "No. Both use UTC+3, so your watch doesn't change on the causeway." },
  { question: "Can I travel late at night or early in the morning?", answer: "Yes. We work 24/7." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can you take me back to Bahrain later?", answer: "Yes. Book Khobar to Bahrain: the same one-car service in the other direction." },
];

export const BKH_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Bahrain to Khobar. My pickup in Bahrain, address in Khobar, date and time:",
  waLabel: "Prefer WhatsApp?",
  k: { map: "The crossing", planner: "Crossing planner", oneCar: "How it works", entry: "At the border", compare: "Good to know", weather: "Live weather", pickups: "Pickups", drops: "Drop-offs", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", sources: "Official sources" },
  stepsTitle: "Book in four steps",
  faqTitle: "Bahrain to Khobar questions",
  kmUnit: "km",
  minUnit: (m: number) => `${m} min`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Cross-Border Transfer", route: "Bahrain to Khobar", pickup: "Bahrain", dropoff: "Al Khobar", message: "Pickup address in Bahrain, address in Khobar, passengers, bags, child seats" },
};

export const BKH_LIVE = {
  en: {
    start: "Pickup time",
    from: "Starting from",
    to: "Going to",
    border: "Allow for the border",
    borderOpts: [
      { v: 30, l: "30 min" },
      { v: 60, l: "1 hour" },
      { v: 90, l: "1½ hours" },
      { v: 120, l: "2 hours" },
    ],
    pickups: { manama: "Manama", seef: "Seef", bay: "Bahrain Bay", juffair: "Juffair", riffa: "Riffa", budaiya: "Budaiya", airport: "Bahrain Airport", amwaj: "Amwaj Islands" },
    drops: { corniche: "Khobar Corniche", south: "Corniche (south)", ulaya: "Al Ulaya", tower: "Water Tower", kfupm: "KFUPM, Dhahran", rakah: "Al Rakah", halfmoon: "Half Moon Bay", ithra: "Ithra, Dhahran", dammam: "Central Dammam" },
    steps: { pickup: "Pickup in Bahrain", jasra: "Onto the causeway at Al Jasra", passport: "Passport Island", cleared: "Through the checks (your allowance)", shore: "Saudi shore", arrive: "At your door" },
    summary: "Leave {start} · in Khobar around {arrive}",
    total: "{d} driving + {b} border",
    nextDay: "next day",
    disclaimer: "Driving times are for light traffic, from distances measured for this page. Border time is your own allowance: check current averages with the King Fahd Causeway Authority.",
    kmh: "km/h",
    wx: {
      points: { manama: "Manama", passport: "Passport Island", khobar: "Al Khobar" },
      feels: "Feels like", gusts: "Gusts", vis: "Visibility", hum: "Humidity", km: "km",
      loading: "Loading the live weather…",
      failed: "The live weather couldn't load right now. The seasonal notes still apply.",
      ok: "Good conditions for the crossing.",
      dust: "Strong gusts over the water. Expect dust and a slower drive across the causeway.",
      haze: "Visibility is reduced on part of the route. Expect a slower drive.",
      heat: "Very hot. Keep water in the car while you wait at the checks.",
      rain: "Rain on the road. The driver slows down on wet bridges.",
      fog: "Fog over the water. It usually lifts after sunrise.",
      cold: "A cool, breezy night over the water. Bring a layer.",
      source: "Live data: Open-Meteo.",
      codes: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", showers: "Showers", storm: "Thunderstorm", other: "Mixed" },
      days: ["Today", "Tomorrow", "Day after"],
    },
  },
  ar: {
    start: "وقت الاستلام",
    from: "الانطلاق من",
    to: "الوجهة",
    border: "الوقت المخصص للحدود",
    borderOpts: [
      { v: 30, l: "30 دقيقة" },
      { v: 60, l: "ساعة" },
      { v: 90, l: "ساعة ونصف" },
      { v: 120, l: "ساعتان" },
    ],
    pickups: { manama: "المنامة", seef: "السيف", bay: "خليج البحرين", juffair: "الجفير", riffa: "الرفاع", budaiya: "البديع", airport: "مطار البحرين", amwaj: "جزر أمواج" },
    drops: { corniche: "كورنيش الخبر", south: "الكورنيش (الجنوبي)", ulaya: "العليا", tower: "برج المياه", kfupm: "جامعة البترول، الظهران", rakah: "الراكة", halfmoon: "شاطئ نصف القمر", ithra: "إثراء، الظهران", dammam: "وسط الدمام" },
    steps: { pickup: "الاستلام في البحرين", jasra: "دخول الجسر عند الجسرة", passport: "جزيرة الجوازات", cleared: "إنهاء الإجراءات (الوقت الذي خصصته)", shore: "الساحل السعودي", arrive: "عند بابك" },
    summary: "تنطلق {start} · وتصل إلى الخبر نحو {arrive}",
    total: "{d} قيادة + {b} للحدود",
    nextDay: "اليوم التالي",
    disclaimer: "أوقات القيادة في حركة سير خفيفة، من مسافات قسناها لهذه الصفحة. وقت الحدود هو ما تخصصه أنت: راجع المتوسطات الحالية لدى المؤسسة العامة لجسر الملك فهد.",
    kmh: "كم/س",
    wx: {
      points: { manama: "المنامة", passport: "جزيرة الجوازات", khobar: "الخبر" },
      feels: "المحسوسة", gusts: "الهبات", vis: "مدى الرؤية", hum: "الرطوبة", km: "كم",
      loading: "جارٍ تحميل الطقس المباشر…",
      failed: "تعذر تحميل الطقس المباشر الآن. الملاحظات الموسمية تبقى صالحة.",
      ok: "أجواء مناسبة لعبور الجسر.",
      dust: "هبات قوية فوق الماء. توقع غبارًا وقيادة أبطأ على الجسر.",
      haze: "مدى الرؤية منخفض في جزء من الطريق. توقع رحلة أبطأ.",
      heat: "حرارة شديدة. أبقِ الماء في السيارة أثناء الانتظار عند الإجراءات.",
      rain: "أمطار على الطريق. يخفف السائق السرعة على الجسور المبللة.",
      fog: "ضباب فوق الماء، وعادة ما ينقشع بعد الشروق.",
      cold: "ليلة باردة عليلة فوق الماء. أحضر سترة خفيفة.",
      source: "بيانات مباشرة: Open-Meteo.",
      codes: { clear: "صافٍ", partly: "غائم جزئيًا", cloudy: "غائم", fog: "ضباب", drizzle: "رذاذ", rain: "مطر", showers: "زخات", storm: "عاصفة رعدية", other: "متقلب" },
      days: ["اليوم", "غدًا", "بعد غد"],
    },
  },
};
export type BkhLiveText = (typeof BKH_LIVE)["en"];

export const BKH_UI_AR: typeof BKH_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من البحرين إلى الخبر. مكان الاستلام في البحرين وعنواني في الخبر والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { map: "العبور", planner: "مخطط العبور", oneCar: "كيف تعمل الخدمة", entry: "عند الحدود", compare: "معلومات مفيدة", weather: "الطقس المباشر", pickups: "الاستلام", drops: "نقاط الوصول", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة", sources: "مصادر رسمية" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من البحرين إلى الخبر",
  kmUnit: "كم",
  minUnit: (m: number) => `${m} د`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "نقل عبر الحدود", route: "Bahrain to Khobar", pickup: "Bahrain", dropoff: "Al Khobar", message: "عنوان الاستلام في البحرين، عنوانك في الخبر، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const BKH_AR: typeof BKH = {
  h1: "من البحرين إلى الخبر بسيارة خاصة",
  kicker: "البحرين ← الخبر · عبر جسر الملك فهد",
  intro:
    "من فندقك أو منزلك أو مكتبك في البحرين إلى بابك في الخبر، بسيارة واحدة وسائق واحد. المسافة نحو 48 كم من المنامة: 25 كم من الجسر فوق البحر، وجزيرة حدودية واحدة، وقرابة 40 دقيقة من القيادة إضافة إلى وقتك عند الإجراءات. السيدان من 350 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من البحرين إلى الخبر نحو 48 كم بالطريق من وسط المنامة إلى كورنيش الخبر، و39 إلى 63 كم من معظم مناطق البحرين. تستغرق القيادة نحو 35 إلى 50 دقيقة في حركة سير خفيفة، إضافة إلى وقت الإجراءات الحدودية في جزيرة الجوازات، وهو وقت لا نَعِد به لأنه يعتمد على الحركة وعلى الموظفين المناوبين. تعبر السيارة جسر الملك فهد بطول 25 كم من الجسرة إلى الساحل السعودي، ثم تكمل إلى عنوانك في الخبر أو الظهران أو الدمام. سعر السيدان الخاصة (حتى 3 ركاب) من 350 ريالًا للسيارة كاملة وللاتجاه الواحد، والسيارات الأكبر بسعر عند الطلب. السائق نفسه والسيارة نفسها طوال الطريق، ونعمل على مدار الساعة، ورسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر.",
  facts: [
    { k: "المنامة ← الخبر", v: "نحو 48 كم" },
    { k: "القيادة", v: "نحو 40 د + الحدود" },
    { k: "الجسر", v: "25 كم فوق البحر" },
    { k: "التوقيت", v: "التوقيت نفسه" },
    { k: "السيدان", v: "من 350 ريالًا" },
  ],
  formTitle: "اعرف سعر رحلتك من البحرين إلى الخبر",
  map: {
    heading: "48 كم، ومعظم وسطها بحر",
    intro: "المسافات على الطريق من وسط المنامة. إجراءات البلدين كلاهما على جزيرة واحدة في منتصف الجسر.",
    labels: { manama: "المنامة", jasra: "الجسرة", nasan: "أم النعسان", passport: "جزيرة الجوازات", shore: "الساحل السعودي", khobar: "كورنيش الخبر", bahrain: "البحرين", saudi: "السعودية", sea: "خليج البحرين" },
    stops: [
      { km: 0, name: "الاستلام في البحرين", text: "المنامة أو السيف أو الجفير أو الرفاع أو المطار أو أي مكان آخر في الجزيرة." },
      { km: 16, name: "الجسرة", text: "هنا يغادر الجسر جزيرة البحرين الرئيسية." },
      { km: 20, name: "أم النعسان", text: "يعبر الجسر هذه الجزيرة البحرينية." },
      { km: 28, name: "جزيرة الجوازات", text: "الخروج من البحرين، ثم الدخول إلى السعودية والجمارك، على الجزيرة نفسها." },
      { km: 40, name: "الساحل السعودي", text: "الخروج من الجسر عند الطرف الجنوبي للخبر." },
      { km: 48, name: "كورنيش الخبر", text: "أو عنوانك في أي مكان في الخبر أو الظهران أو الدمام." },
    ],
  },
  planner: {
    heading: "خطط لعبورك",
    intro: "اختر نقطة الانطلاق والوجهة والوقت الذي تريد تخصيصه للحدود. لا نَعِد بوقت للعبور، لذا تختار أنت هذا الوقت؛ وتنشر المؤسسة العامة لجسر الملك فهد المتوسطات الحالية.",
  },
  oneCar: {
    heading: "سيارة واحدة من البحرين إلى بابك",
    points: [
      { title: "لا تبديل عند الحدود", text: "السائق نفسه والسيارة نفسها من مكان استلامك في البحرين إلى عنوانك في الخبر، وحقائبك تبقى في الصندوق." },
      { title: "الرسوم والتأمين والتصاريح", text: "رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
      { title: "في أي وقت", text: "نعمل على مدار الساعة، فالانطلاق المبكر والعبور في آخر الليل لا مشكلة فيهما." },
      { title: "التوقف متى طلبت", text: "يتوقف السائق أينما احتجت، للصلاة أو الطعام أو الراحة." },
    ],
  },
  entry: {
    heading: "الدخول إلى السعودية: ما تحمله معك",
    intro: "قادمًا من البحرين، تنهي إجراءات الدخول إلى السعودية في جزيرة الجوازات. جهّز ما يلي قبل انطلاق السيارة.",
    items: [
      { title: "وثائق سفر سارية", text: "كل مسافر، بمن فيهم الأطفال، يحتاج وثائق سفر سارية: جواز السفر لمعظم الزوار." },
      { title: "تأشيرة أو إذن دخول إلى السعودية", text: "إن كانت جنسيتك تحتاج إليها فاحصل عليها قبل السفر، وراجع منصة التأشيرات الرسمية." },
      { title: "المقيمون في السعودية", text: "احمل إقامتك، وتأكد أن تأشيرة الخروج والعودة كانت سارية عند مغادرتك." },
      { title: "المقيمون في البحرين", text: "أحضر وثائق إقامتك في البحرين إلى جانب جواز سفرك." },
      { title: "60,000 ريال أو أكثر؟ أفصح عنها", text: "النقد والذهب والمقتنيات الثمينة بقيمة 60,000 ريال أو أكثر يجب الإفصاح عنها للجمارك السعودية." },
      { title: "الوثائق في حقيبة اليد", text: "احتفظ بجوازات السفر معك في السيارة، لا في حقيبة داخل الصندوق." },
    ],
    note: "تعتمد شروط الدخول على الجنسية والإقامة وقد تتغير، والسلطات السعودية والبحرينية هي صاحبة القرار عند الحدود. هذه معلومات عامة وليست استشارة في الهجرة.",
    privacy: "يرجى عدم إرسال أرقام الجوازات أو التأشيرات أو صور وثائق الهوية عبر نموذج الطلب.",
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية (ksavisa.sa)" },
      { href: "https://zatca.gov.sa/ar/", label: "الجمارك السعودية (زاتكا)" },
      { href: "https://www.kfca.sa/ar", label: "المؤسسة العامة لجسر الملك فهد" },
      { href: "https://www.evisa.gov.bh/", label: "التأشيرة الإلكترونية للبحرين" },
    ],
  },
  compare: {
    heading: "البحرين والسعودية جنبًا إلى جنب",
    intro: "ما يتغير وما لا يتغير حين تعبر.",
    head: { what: "", bh: "البحرين", sa: "السعودية" },
    rows: [
      { what: "التوقيت", bh: "UTC+3", sa: "UTC+3", same: true, note: "لا فرق في التوقيت على الجسر." },
      { what: "العملة", bh: "الدينار البحريني", sa: "الريال السعودي", same: false, note: "كلاهما مربوط بالدولار الأمريكي: الدينار البحريني يعادل نحو 9.97 ريال." },
      { what: "اتجاه القيادة", bh: "اليمين", sa: "اليمين", same: true, note: "" },
      { what: "عطلة نهاية الأسبوع", bh: "الجمعة والسبت", sa: "الجمعة والسبت", same: true, note: "" },
      { what: "الطوارئ", bh: "999", sa: "911", same: false, note: "911 هو الرقم الموحد للطوارئ في المنطقة الشرقية." },
    ],
  },
  weather: {
    heading: "الطقس على الجسر الآن",
    intro: "فوق الجسر لا شيء يحجب الريح. قراءات مباشرة في المنامة وجزيرة الجوازات والخبر، تتحدث في كل مرة تفتح فيها الصفحة.",
    seasons: [
      { t: "الصيف (يونيو–سبتمبر)", d: "حار ورطب جدًا على الشاطئين. أبقِ الماء في السيارة أثناء الانتظار عند الإجراءات." },
      { t: "الشتاء (ديسمبر–فبراير)", d: "معتدل ولطيف، وهو أنسب وقت للعبور. وقد تكون الأمسيات باردة عليلة فوق الماء." },
      { t: "الرياح والغبار والضباب", d: "قد تجلب الرياح القوية الغبار وتموج الماء، وتبدأ بعض الصباحات بضباب فوق البحر، فيخفف السائق السرعة." },
    ],
  },
  pickups: {
    heading: "الانطلاق من أي مكان في البحرين",
    intro: "المسافة بالطريق ووقت القيادة إلى كورنيش الخبر، قبل الحدود.",
    names: { manama: "المنامة (باب البحرين)", seef: "السيف (سيتي سنتر)", bay: "خليج البحرين", juffair: "الجفير", riffa: "الرفاع", budaiya: "البديع", airport: "مطار البحرين الدولي", amwaj: "جزر أمواج" },
    airport: { href: "/routes/bahrain-airport-to-khobar", label: "قادم جوًا إلى البحرين؟ من مطار البحرين إلى الخبر" },
  },
  drops: {
    heading: "إلى أين في الخبر أو الظهران؟",
    intro: "المسافة بالطريق ووقت القيادة من وسط المنامة، قبل الحدود.",
    names: { corniche: "كورنيش الخبر", south: "كورنيش الخبر (الجنوبي)", ulaya: "العليا، الخبر", tower: "برج مياه الخبر", kfupm: "جامعة الملك فهد للبترول والمعادن، الظهران", rakah: "الراكة", halfmoon: "شاطئ نصف القمر", ithra: "إثراء، الظهران", dammam: "وسط الدمام" },
    featured: [
      { id: "corniche", photo: "lawns", text: "فنادق ومقاهٍ وحديقة بحرية طويلة" },
      { id: "tower", photo: "tower", text: "المعلم البارز على الكورنيش الشمالي" },
      { id: "ulaya", photo: "skyline", text: "مكاتب وبنوك ومراكز تسوق" },
      { id: "ithra", photo: "ithra", text: "المركز الثقافي في الظهران" },
    ],
    dammam: { href: "/routes/manama-to-dammam", label: "تكمل إلى الدمام؟ من المنامة إلى الدمام" },
  },
  askCars: "تحتاج SUV أو فان أو مساحة أكبر للحقائب؟ أرسل لنا العدد عبر واتساب ونحدد لك سعر السيارة المناسبة.",
  back: {
    heading: "عائد إلى البحرين؟",
    text: "من الخبر إلى البحرين هي الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس: نستلمك في الخبر ونعبر بك الجسر إلى بابك في البحرين.",
    link: { href: "/routes/khobar-to-bahrain", label: "من الخبر إلى البحرين" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/bahrain-airport-to-khobar", label: "من مطار البحرين إلى الخبر", text: "مباشرة من مبنى الركاب", photo: "airport" },
      { href: "/routes/manama-to-dammam", label: "من المنامة إلى الدمام", text: "عبر الجسر ثم إلى الدمام", photo: "dammam" },
      { href: "/border-transfers/bahrain-causeway", label: "التنقل عبر جسر الملك فهد", text: "كل الرحلات عبر الجسر", photo: "view" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر", text: "مشاوير داخل الخبر والظهران بعد وصولك", photo: "fishermen" },
    ],
    chips: [
      { href: "/routes/bahrain-to-riyadh", label: "من البحرين إلى الرياض" },
      { href: "/routes/bahrain-airport-to-dammam", label: "من مطار البحرين إلى الدمام" },
      { href: "/blog/king-fahd-causeway-guide", label: "دليل الجسر" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "مكان الاستلام في البحرين وعنوانك في الخبر والتاريخ والوقت." },
    { title: "من المسافرون", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، من 350 ريالًا للسيدان." },
    { title: "اعبرا معًا", text: "سائق واحد وسيارة واحدة من بابك في البحرين إلى بابك في الخبر." },
  ],
  cta: { heading: "احجز سيارتك من البحرين إلى الخبر", text: "أرسل مكان الاستلام في البحرين وعنوانك في الخبر والتاريخ والوقت وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const BKH_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من البحرين إلى الخبر؟", answer: "السيدان الخاصة (حتى 3 ركاب) من 350 ريالًا للسيارة كاملة وللاتجاه الواحد. أما الـSUV والفان فبسعر عند الطلب: أرسل عدد الركاب والحقائب ونؤكد لك السعر." },
  { question: "كم تبعد الخبر عن البحرين؟", answer: "نحو 48 كم بالطريق من وسط المنامة إلى كورنيش الخبر. والسيف على بعد نحو 46 كم، والجفير 51 كم، ومطار البحرين الدولي 55 كم من الكورنيش." },
  { question: "كم تستغرق الرحلة من البحرين إلى الخبر؟", answer: "نحو 35 إلى 50 دقيقة من القيادة في حركة سير خفيفة، إضافة إلى وقتك عند الإجراءات في جزيرة الجوازات. يعتمد وقت العبور على الحركة وعلى الموظفين المناوبين فلا نَعِد به، وتنشر المؤسسة العامة لجسر الملك فهد المتوسطات الحالية." },
  { question: "هل أبدّل السيارة عند الحدود؟", answer: "لا. السائق نفسه والسيارة نفسها من مكان استلامك في البحرين عبر جسر الملك فهد إلى عنوانك في الخبر." },
  { question: "هل رسوم الجسر والتأمين مشمولة؟", answer: "نعم. رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "ماذا أحتاج للدخول إلى السعودية؟", answer: "وثائق سفر سارية (جواز السفر لمعظم الزوار)، وتأشيرة أو إذن دخول إلى السعودية إن كانت جنسيتك تحتاج إليه. ويحمل المقيمون في السعودية إقامتهم وتأشيرة خروج وعودة سارية. راجع منصة التأشيرات الرسمية قبل السفر." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة، فيدفع المسافرون معًا سعرًا واحدًا ما دام الركاب والحقائب يتسعون في السيارة." },
  { question: "هل تستلمونني من مطار البحرين الدولي؟", answer: "نعم. يبعد المطار نحو 55 كم عن كورنيش الخبر، أي قرابة 46 دقيقة من القيادة إضافة إلى الحدود. راجع صفحة من مطار البحرين إلى الخبر لهذه الرحلة." },
  { question: "هل توصلونني إلى الظهران أو الدمام بدلًا من الخبر؟", answer: "نعم. يبعد إثراء في الظهران نحو 60 كم عن وسط المنامة، ووسط الدمام نحو 71 كم. أرسل العنوان ونؤكد لك السعر." },
  { question: "هل يوجد فرق في التوقيت بين البحرين والسعودية؟", answer: "لا. كلاهما على توقيت UTC+3، فلا تتغير ساعتك على الجسر." },
  { question: "هل يمكنني السفر في آخر الليل أو في الصباح الباكر؟", answer: "نعم. نعمل على مدار الساعة." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم. يتوقف السائق أينما احتجت. ولا نوفر رحلات تتضمن المبيت." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "هل يمكنكم إعادتي إلى البحرين لاحقًا؟", answer: "نعم. احجز من الخبر إلى البحرين: الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس." },
];

const W = "https://en.wikipedia.org/wiki/";
export const BKH_MENTIONS = [
  { "@type": "Place", name: "King Fahd Causeway", sameAs: `${W}King_Fahd_Causeway` },
  { "@type": "Country", name: "Bahrain", sameAs: `${W}Bahrain` },
  { "@type": "City", name: "Manama", sameAs: `${W}Manama` },
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
  { "@type": "Place", name: "Eastern Province", sameAs: `${W}Eastern_Province,_Saudi_Arabia` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
