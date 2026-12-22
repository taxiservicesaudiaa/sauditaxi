import type { Faq } from "@/data/faqs";
import { KFC_PHOTOS } from "@/data/bahrain-causeway-page";
import { BAH_PHOTOS } from "@/data/bahrain-airport-to-dammam-route";
import { D2B_PHOTOS, D2B_PHOTOS_AR } from "@/data/dammam-to-bahrain-route";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";
import { BKH_PHOTOS_AR } from "@/data/bahrain-to-khobar-route";

/**
 * /routes/khobar-to-bahrain and its Arabic page: copy for components/routes/KhobarBahrainRouteView.tsx and the live
 * parts in components/routes/KhobarBahrainLive.tsx (first built in report 100, rebuilt 22 Dec 2026).
 *
 * Intent: "I'm in Khobar and need to be somewhere in Bahrain by a certain time: when do I leave, what does it cost,
 * what do I need at the border?" Angle: "be there on time": a ticket-style hero; an arrive-by planner that works
 * backwards from the time you need to be in Bahrain; the 50 km as a vertical stop-by-stop line; where in Bahrain
 * (photo mosaic + table); leaving Saudi Arabia / entering Bahrain checklists; the Bahrain forecast for the next five
 * days; your first hour in Bahrain; Khobar/Dhahran/Dammam pickups; fares; return; related; FAQs.
 * Distinct from /routes/bahrain-to-khobar (split hero, drawn causeway map, forward planner, side-by-side table).
 *
 * PRICE (owner, 22 Dec 2026): sedan from SAR 350 for the whole car, one way, same as Bahrain → Khobar.
 *   Other vehicles: price on request. data/route-vehicle-fares.ts "khobar-to-bahrain".
 * OWNER-CONFIRMED (1 Dec 2026, "yes to all" after report 99): Eastern Province → Bahrain uses the same car and
 *   driver all the way to the Bahrain destination; pickups inside Bahrain and Bahrain → Saudi are the same one-car
 *   service; 24/7 may be stated. Toll wording chosen by the owner: "The causeway toll and the vehicle's Bahrain
 *   insurance and permits are included in your quotation." Stops wherever the client asks; no overnight stays.
 *   NOT stated: fixed / all-in price, crossing times, "the driver manages the crossing", peak-time claims,
 *   flight tracking / name boards / free waiting at BAH.
 * ROUTING (OSRM, 22 Dec 2026), light traffic, from the Khobar Corniche (26.2794, 50.2083): Budaiya 40.6 km 36 min ·
 *   Seef 47.6 km 41 · Riffa 47.8 km 41 · central Manama (Bab Al Bahrain, 26.2361, 50.5765) 50.3 km 41 · Juffair
 *   50.5 km 42 · Bahrain Bay 52.1 km 44 · Bahrain International Airport 57.6 km 50 · Amwaj Islands 63.1 km 52.
 *   To central Manama from: Thuqbah 51.2 km 42 · Al Ulaya 51.8 km 43 · Khobar Water Tower 55.4 km 46 · KFUPM 57.4 km 47
 *   · Al Rakah 60.5 km 49 · Ithra, Dhahran 63.0 km 52 · central Dammam 72.8 km 58.
 *   Along the line from the Corniche (matches /routes/bahrain-to-khobar in reverse): Saudi shore ≈8 km · Passport
 *   Island ≈20 km · Umm an Nasan ≈28 km · Al Jasra ≈33 km · central Manama ≈50 km.
 * FACTS: Wikipedia "King Fahd Causeway" (25 km). Official sources checked 1 Dec 2026: evisa.gov.bh, kfca.sa/en,
 *   zatca.gov.sa. Both countries use UTC+3; 1 BHD ≈ 9.97 SAR (both pegged to the US dollar); both drive on the right;
 *   Friday–Saturday weekend in both; Bahrain emergency number 999.
 */

export const KB_PATH = "/routes/khobar-to-bahrain";
export const KB_REVIEWED = "2026-12-22";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const KB_PHOTOS = {
  hero: {
    src: "/images/bahrain/bahrain-world-trade-center-dusk.webp",
    alt: "The twin sail-shaped towers of the Bahrain World Trade Center and the Manama waterfront at dusk, lit up and reflected in calm water",
    caption: "Manama's waterfront and the Bahrain World Trade Center at dusk",
    w: 1600,
    h: 874,
    credit: { title: "Bahrain World trade Center", author: "B.alotaby", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Bahrain World trade Center .jpg") },
  },
  satellite: KFC_PHOTOS.satellite,
  border: BAH_PHOTOS.border,
  view: KFC_PHOTOS.tower,
  manama: RB_PHOTOS.hero,
  bab: D2B_PHOTOS.bab,
  bay: { ...B2R_PHOTOS.bay, caption: "Bahrain Bay, Manama" },
  airport: BAH_PHOTOS.terminal,
  lawns: DK_PHOTOS.lawns,
  fishermen: DK_PHOTOS.fishermen,
};
export type KbPk = keyof typeof KB_PHOTOS;

export const KB_PHOTOS_AR: typeof KB_PHOTOS = {
  hero: { ...KB_PHOTOS.hero, alt: "برجا مركز البحرين التجاري العالمي على شكل شراعين وواجهة المنامة البحرية عند الغروب، مضاءة وتنعكس على الماء الهادئ", caption: "واجهة المنامة البحرية ومركز البحرين التجاري العالمي عند الغروب" },
  satellite: BKH_PHOTOS_AR.satellite,
  border: BKH_PHOTOS_AR.border,
  view: D2B_PHOTOS_AR.tower,
  manama: { ...KB_PHOTOS.manama, alt: "وسط المنامة من الأعلى في آخر العصر، وشوارع مزدحمة في المقدمة وأبراج خليج البحرين في الخلفية", caption: "المنامة في آخر العصر" },
  bab: { ...D2B_PHOTOS_AR.bab, caption: "باب البحرين في وسط المنامة" },
  bay: { ...BKH_PHOTOS_AR.bay, caption: "خليج البحرين في المنامة" },
  airport: BKH_PHOTOS_AR.airport,
  lawns: DK_PHOTOS_AR.lawns,
  fishermen: DK_PHOTOS_AR.fishermen,
};

/** Distances along the usual line from the Khobar Corniche to central Manama (OSRM, 22 Dec 2026). */
export const KB_KM = { shore: 8, passport: 20, nasan: 28, jasra: 33, manama: 50 };
/** Weather points: Khobar, Passport Island, Manama. */
export const KB_POINTS = {
  khobar: { lat: 26.2794, lon: 50.2083 },
  passport: { lat: 26.1827, lon: 50.3332 },
  manama: { lat: 26.2361, lon: 50.5765 },
};

/** Khobar / Dhahran / Dammam pickups: km and minutes to central Manama (OSRM, light traffic). */
export const KB_PICKUPS = [
  { id: "corniche", km: 50, min: 41 },
  { id: "thuqbah", km: 51, min: 42 },
  { id: "ulaya", km: 52, min: 43 },
  { id: "tower", km: 55, min: 46 },
  { id: "kfupm", km: 57, min: 47 },
  { id: "rakah", km: 61, min: 49 },
  { id: "ithra", km: 63, min: 52 },
  { id: "dammam", km: 73, min: 58 },
] as const;
export type KbPickupId = (typeof KB_PICKUPS)[number]["id"];

/** Bahrain destinations: km and minutes from the Khobar Corniche (OSRM, light traffic). */
export const KB_DESTS = [
  { id: "manama", km: 50, min: 41 },
  { id: "seef", km: 48, min: 41 },
  { id: "bay", km: 52, min: 44 },
  { id: "juffair", km: 51, min: 42 },
  { id: "riffa", km: 48, min: 41 },
  { id: "budaiya", km: 41, min: 36 },
  { id: "airport", km: 58, min: 50 },
  { id: "amwaj", km: 63, min: 52 },
] as const;
export type KbDestId = (typeof KB_DESTS)[number]["id"];

/* ── English ───────────────────────────────────────────────────────────────────────────────────── */

export const KB = {
  h1: "Khobar to Bahrain by Private Car",
  kicker: "Al Khobar → Bahrain · one car across the King Fahd Causeway",
  intro:
    "From your door in Al Khobar to your hotel, home, office or flight in Bahrain, with the same driver all the way. It's about 50 km to central Manama: 8 km to the coast, 25 km of causeway, and roughly 40 minutes of driving plus your time at the checks. Sedan from SAR 350 for the whole car.",
  summary:
    "Khobar to Bahrain is about 50 km by road from the Khobar Corniche to central Manama, and 41–63 km to most places in Bahrain. Driving takes around 35–50 minutes in light traffic, plus the time at the border checks on Passport Island, which we don't promise because it depends on traffic and the officers on duty. The road reaches the King Fahd Causeway about 8 km south of the Corniche, crosses 25 km of sea to Al Jasra and carries on to your address. A private sedan for up to 3 passengers costs from SAR 350 for the whole car, one way; larger vehicles are priced on request. The same driver and car take you all the way, we run 24 hours a day, and the causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation.",
  ticket: {
    from: "Al Khobar",
    to: "Bahrain",
    fields: [
      { k: "To Manama", v: "≈50 km" },
      { k: "Driving", v: "≈40 min + border" },
      { k: "Causeway", v: "25 km" },
      { k: "Hours", v: "24/7" },
    ],
    price: { k: "Sedan", v: "From SAR 350" },
  },
  formTitle: "Get your price from Khobar to Bahrain",
  planner: {
    heading: "When should you leave Khobar?",
    intro: "Tell us when you need to be in Bahrain, and how long you want to allow for the border. We work backwards to your pickup time. We don't promise a crossing time, so the allowance is yours; the King Fahd Causeway Authority publishes current averages.",
  },
  line: {
    heading: "The 50 km, stop by stop",
    intro: "Distances from the Khobar Corniche along the usual road to central Manama.",
    stations: [
      { km: 0, name: "Your pickup in Al Khobar", text: "Home, hotel, compound or office, anywhere in Khobar, Dhahran or Dammam.", zone: "sa" as const },
      { km: 8, name: "Onto the causeway", text: "The road leaves the Saudi coast on the southern edge of Khobar.", zone: "sa" as const },
      { km: 20, name: "Passport Island", text: "Saudi exit first, then Bahraini entry and customs, all on the same island.", zone: "border" as const },
      { km: 28, name: "Umm an Nasan", text: "The causeway crosses this Bahraini island.", zone: "bh" as const },
      { km: 33, name: "Al Jasra", text: "Off the causeway and onto Bahrain's main island.", zone: "bh" as const },
      { km: 50, name: "Central Manama", text: "Or Seef, Juffair, Riffa, the airport, Amwaj: wherever you're going.", zone: "bh" as const },
    ],
  },
  dests: {
    heading: "Where in Bahrain?",
    intro: "Road distance and driving time from the Khobar Corniche, before the border.",
    names: { manama: "Central Manama (Bab Al Bahrain)", seef: "Seef", bay: "Bahrain Bay", juffair: "Juffair", riffa: "Riffa", budaiya: "Budaiya", airport: "Bahrain International Airport", amwaj: "Amwaj Islands" },
    featured: [
      { id: "manama", photo: "bab" as KbPk, text: "The souq, the old town and the hotels around it" },
      { id: "bay", photo: "bay" as KbPk, text: "Towers, hotels and the waterfront" },
      { id: "airport", photo: "airport" as KbPk, text: "Flights from BAH, on Muharraq" },
    ],
    airport: { href: "/routes/khobar-to-bahrain-airport", label: "Catching a flight? Khobar to Bahrain Airport" },
  },
  checks: {
    heading: "Two countries, one island",
    intro: "At Passport Island you leave Saudi Arabia and enter Bahrain a few hundred metres apart. Have everything ready before the car sets off.",
    leave: {
      title: "Leaving Saudi Arabia",
      items: [
        { t: "Passports for everyone", d: "Valid travel documents for every traveller, including children." },
        { t: "Saudi residents", d: "Your Iqama, and an exit and re-entry visa that's valid before you leave." },
        { t: "Visitors coming back", d: "If you plan to return to Saudi Arabia, check that your Saudi visa allows another entry." },
        { t: "SAR 60,000 or more?", d: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to Saudi customs." },
      ],
    },
    enter: {
      title: "Entering Bahrain",
      items: [
        { t: "Bahrain visa", d: "If your nationality needs one, get it before you travel. Many visitors can use Bahrain's eVisa." },
        { t: "GCC citizens and residents", d: "Carry the ID or residence documents your entry is based on." },
        { t: "Your address in Bahrain", d: "Have your hotel name or address to hand." },
        { t: "Bahrain customs", d: "Bahrain has its own customs rules. Check what you need to declare." },
      ],
    },
    note: "Entry and exit rules depend on nationality and residence and can change. The Saudi and Bahraini authorities make every decision at the border. This is general information, not immigration advice.",
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
  },
  oneCar: {
    heading: "One car, door to door",
    points: [
      { title: "No change at the border", text: "The same driver and car take you from Khobar to your Bahrain address. Your bags stay in the boot." },
      { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { title: "Any time of day", text: "We work 24/7, so early flights and late-night crossings are fine." },
      { title: "Stops when you ask", text: "The driver stops wherever you need, for prayer, food or rest." },
    ],
  },
  weather: {
    heading: "Bahrain weather for your trip",
    intro: "The next five days in Manama, with live readings in Khobar and out on the causeway at Passport Island. Updated every time you open the page.",
  },
  arrival: {
    heading: "Your first hour in Bahrain",
    intro: "What's different, and what isn't, once you're across.",
    tiles: [
      { k: "money", t: "Bahraini dinar", v: "BHD", d: "1 BHD is about 9.97 SAR. Both currencies are pegged to the US dollar." },
      { k: "clock", t: "Same clock", v: "UTC+3", d: "No time change on the causeway." },
      { k: "sos", t: "Emergency", v: "999", d: "Police, ambulance and fire in Bahrain." },
      { k: "road", t: "Same side", v: "Right", d: "Bahrain drives on the right, like Saudi Arabia." },
      { k: "week", t: "Same weekend", v: "Fri–Sat", d: "Plan around Friday prayers in both countries." },
    ],
  },
  pickups: {
    heading: "Pickups in Khobar, Dhahran and Dammam",
    intro: "Road distance and driving time to central Manama, before the border.",
    names: { corniche: "Khobar Corniche", thuqbah: "Thuqbah", ulaya: "Al Ulaya", tower: "Khobar Water Tower", kfupm: "KFUPM, Dhahran", rakah: "Al Rakah", ithra: "Ithra, Dhahran", dammam: "Central Dammam" },
    dammam: { href: "/routes/dammam-to-bahrain", label: "Starting in Dammam? Dammam to Bahrain" },
  },
  askCars: "Need an SUV, a van or more room for bags? Send your numbers on WhatsApp and we'll price the right car.",
  back: {
    heading: "Coming back to Khobar?",
    text: "Bahrain to Khobar is the same one-car service the other way, from SAR 350 for a sedan: we collect you in Bahrain and drive you back across the causeway to your door.",
    link: { href: "/routes/bahrain-to-khobar", label: "Bahrain to Khobar" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/khobar-to-bahrain-airport", label: "Khobar to Bahrain Airport", text: "Straight to the BAH terminal", photo: "airport" as KbPk },
      { href: "/routes/dammam-to-bahrain", label: "Dammam to Bahrain", text: "From Dammam across the causeway", photo: "manama" as KbPk },
      { href: "/border-transfers/bahrain-causeway", label: "King Fahd Causeway transfers", text: "Every route across the causeway", photo: "view" as KbPk },
      { href: "/taxi-service/khobar", label: "Taxi in Khobar", text: "Rides around Khobar and Dhahran", photo: "fishermen" as KbPk },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain" },
      { href: "/routes/riyadh-to-bahrain", label: "Riyadh to Bahrain" },
      { href: "/blog/king-fahd-causeway-guide", label: "Causeway guide" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your trip", text: "Pickup in Khobar, your Bahrain address, date and the time you need to be there." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car, the pickup time and the price, from SAR 350 for a sedan." },
    { title: "Cross together", text: "One driver and one car from your door in Khobar to your door in Bahrain." },
  ],
  cta: { heading: "Book Your Khobar to Bahrain Car", text: "Send your pickup in Khobar, your address in Bahrain, the date and the time you need to be there, and how many passengers and bags. We reply with your car and price." },
};

export const KB_FAQS: Faq[] = [
  { question: "How much is a taxi from Khobar to Bahrain?", answer: "A private sedan for up to 3 passengers costs from SAR 350 for the whole car, one way, not per seat. Larger vehicles are priced on request. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "How far is Khobar from Bahrain?", answer: "About 50 km by road from the Khobar Corniche to central Manama. Seef and Riffa are about 48 km, Juffair 51 km, Bahrain Bay 52 km, the airport 58 km and Amwaj 63 km." },
  { question: "How long does Khobar to Bahrain take?", answer: "Around 35–50 minutes of driving in light traffic, plus your time at the border checks on Passport Island. We don't promise a crossing time; the King Fahd Causeway Authority publishes current averages." },
  { question: "When should I leave Khobar?", answer: "Work back from the time you need to be in Bahrain: the driving time to your destination plus the time you want to allow for the border. The planner on this page does the sums for you." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from your pickup in Khobar across the King Fahd Causeway to your destination in Bahrain." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "What documents do I need?", answer: "Valid travel documents for everyone, including children, and a Bahrain visa if your nationality needs one; many visitors can use Bahrain's eVisa. Saudi residents should carry their Iqama and a valid exit and re-entry visa. Rules can change, so check the official sites before you travel." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes. The airport is about 58 km from the Khobar Corniche, roughly 50 minutes of driving plus the border. Leave enough time for the crossing and for your airline's check-in deadline." },
  { question: "Is the price per person?", answer: "No. The price is for the whole car, one way, however many passengers it carries up to its capacity." },
  { question: "Can you pick me up in Dhahran or Dammam?", answer: "Yes. Dhahran adds a few kilometres; from central Dammam it's about 73 km to Manama. See the Dammam to Bahrain page for that route." },
  { question: "Can I travel late at night or early in the morning?", answer: "Yes. We work 24/7." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
  { question: "Can you bring me back from Bahrain?", answer: "Yes. Bahrain to Khobar is the same one-car service the other way, also from SAR 350 for a sedan." },
];

export const KB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Khobar to Bahrain. My pickup in Khobar, address in Bahrain, date and time:",
  waLabel: "Prefer WhatsApp?",
  k: { planner: "Arrive-by planner", line: "The route", dests: "Destinations", checks: "At the border", oneCar: "How it works", weather: "Live weather", arrival: "On arrival", pickups: "Pickups", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", sources: "Official sources" },
  stepsTitle: "Book in four steps",
  faqTitle: "Khobar to Bahrain questions",
  kmUnit: "km",
  minUnit: (m: number) => `${m} min`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Cross-Border Transfer", route: "Khobar to Bahrain", pickup: "Al Khobar", dropoff: "Bahrain", message: "Pickup address in Khobar, address in Bahrain, the time you need to be there, passengers, bags" },
};

export const KB_LIVE = {
  en: {
    arriveBy: "Be in Bahrain by",
    from: "Pickup in",
    to: "Going to",
    border: "Allow for the border",
    borderOpts: [
      { v: 30, l: "30 min" },
      { v: 60, l: "1 hour" },
      { v: 90, l: "1½ hours" },
      { v: 120, l: "2 hours" },
    ],
    pickups: { corniche: "Khobar Corniche", thuqbah: "Thuqbah", ulaya: "Al Ulaya", tower: "Water Tower", kfupm: "KFUPM, Dhahran", rakah: "Al Rakah", ithra: "Ithra, Dhahran", dammam: "Central Dammam" },
    dests: { manama: "Central Manama", seef: "Seef", bay: "Bahrain Bay", juffair: "Juffair", riffa: "Riffa", budaiya: "Budaiya", airport: "Bahrain Airport", amwaj: "Amwaj Islands" },
    headline: "Leave by {leave}",
    sub: "to be in {place} by {arrive}",
    total: "{d} driving + {b} border · ≈{km} km",
    steps: { pickup: "Pickup", shore: "Onto the causeway", passport: "Passport Island", cleared: "Through the checks (your allowance)", jasra: "Al Jasra, Bahrain", arrive: "You're there" },
    dayBefore: "the day before",
    airportNote: "Flying? Enter the time you need to be at the terminal, not your departure time. Your airline sets its check-in and bag-drop deadlines.",
    disclaimer: "Driving times are for light traffic, from distances measured for this page. Border time is your own allowance: check current averages with the King Fahd Causeway Authority.",
    wx: {
      points: { khobar: "Al Khobar", passport: "Passport Island", manama: "Manama" },
      now: "Today",
      feels: "Feels like", gusts: "Gusts", hum: "Humidity", kmh: "km/h",
      loading: "Loading the live weather…",
      failed: "The live weather couldn't load right now. Please try again later.",
      ok: "Good conditions for the crossing.",
      dust: "Strong gusts over the water. Expect dust and a slower drive across the causeway.",
      haze: "Visibility is reduced on part of the route. Expect a slower drive.",
      heat: "Very hot. Keep water in the car while you wait at the checks.",
      rain: "Rain on the road. The driver slows down on wet bridges.",
      fog: "Fog over the water. It usually lifts after sunrise.",
      cold: "A cool, breezy night over the water. Bring a layer.",
      source: "Live data: Open-Meteo.",
      codes: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", showers: "Showers", storm: "Thunderstorm", other: "Mixed" },
      forecast: "Manama, next five days",
      locale: "en-GB",
    },
  },
  ar: {
    arriveBy: "أريد الوصول إلى البحرين قبل",
    from: "الاستلام من",
    to: "الوجهة",
    border: "الوقت المخصص للحدود",
    borderOpts: [
      { v: 30, l: "30 دقيقة" },
      { v: 60, l: "ساعة" },
      { v: 90, l: "ساعة ونصف" },
      { v: 120, l: "ساعتان" },
    ],
    pickups: { corniche: "كورنيش الخبر", thuqbah: "الثقبة", ulaya: "العليا", tower: "برج المياه", kfupm: "جامعة البترول، الظهران", rakah: "الراكة", ithra: "إثراء، الظهران", dammam: "وسط الدمام" },
    dests: { manama: "وسط المنامة", seef: "السيف", bay: "خليج البحرين", juffair: "الجفير", riffa: "الرفاع", budaiya: "البديع", airport: "مطار البحرين", amwaj: "جزر أمواج" },
    headline: "انطلق قبل {leave}",
    sub: "لتصل إلى {place} قبل {arrive}",
    total: "{d} قيادة + {b} للحدود · نحو {km} كم",
    steps: { pickup: "الاستلام", shore: "دخول الجسر", passport: "جزيرة الجوازات", cleared: "إنهاء الإجراءات (الوقت الذي خصصته)", jasra: "الجسرة، البحرين", arrive: "وصلت" },
    dayBefore: "في اليوم السابق",
    airportNote: "مسافر جوًا؟ أدخل الوقت الذي تريد فيه أن تكون في مبنى الركاب، لا موعد إقلاع الرحلة. شركة الطيران هي التي تحدد مواعيد إغلاق التسجيل وتسليم الحقائب.",
    disclaimer: "أوقات القيادة في حركة سير خفيفة، من مسافات قسناها لهذه الصفحة. وقت الحدود هو ما تخصصه أنت: راجع المتوسطات الحالية لدى المؤسسة العامة لجسر الملك فهد.",
    wx: {
      points: { khobar: "الخبر", passport: "جزيرة الجوازات", manama: "المنامة" },
      now: "اليوم",
      feels: "المحسوسة", gusts: "الهبات", hum: "الرطوبة", kmh: "كم/س",
      loading: "جارٍ تحميل الطقس المباشر…",
      failed: "تعذر تحميل الطقس المباشر الآن. حاول مرة أخرى لاحقًا.",
      ok: "أجواء مناسبة لعبور الجسر.",
      dust: "هبات رياح قوية فوق الماء. توقّع غبارًا وقيادة أبطأ على الجسر.",
      haze: "مدى الرؤية منخفض على جزء من الطريق. توقّع قيادة أبطأ.",
      heat: "حر شديد. أبقِ الماء في السيارة أثناء الانتظار عند الإجراءات.",
      rain: "أمطار على الطريق. يخفف السائق السرعة على الجسور المبللة.",
      fog: "ضباب فوق الماء، ويتلاشى عادة بعد شروق الشمس.",
      cold: "ليلة باردة ومنعشة فوق الماء. خذ معك ما يدفئك.",
      source: "بيانات مباشرة: Open-Meteo.",
      codes: { clear: "صافٍ", partly: "غائم جزئيًا", cloudy: "غائم", fog: "ضباب", drizzle: "رذاذ", rain: "مطر", showers: "زخات", storm: "عاصفة رعدية", other: "متقلب" },
      forecast: "المنامة، الأيام الخمسة القادمة",
      locale: "ar-SA-u-nu-latn-ca-gregory",
    },
  },
};
export type KbLiveText = (typeof KB_LIVE)["en"];

/* ── Arabic ────────────────────────────────────────────────────────────────────────────────────── */

export const KB_UI_AR: typeof KB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الخبر إلى البحرين. مكان الاستلام في الخبر وعنواني في البحرين والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { planner: "مخطط موعد الانطلاق", line: "الطريق", dests: "الوجهات", checks: "عند الحدود", oneCar: "كيف تعمل الخدمة", weather: "الطقس المباشر", arrival: "عند الوصول", pickups: "الاستلام", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة", sources: "مصادر رسمية" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الخبر إلى البحرين",
  kmUnit: "كم",
  minUnit: (m: number) => `${m} د`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "نقل عبر الحدود", route: "Khobar to Bahrain", pickup: "Al Khobar", dropoff: "Bahrain", message: "عنوان الاستلام في الخبر، عنوانك في البحرين، الوقت الذي تريد الوصول فيه، عدد الركاب، الحقائب" },
};

export const KB_AR: typeof KB = {
  h1: "من الخبر إلى البحرين بسيارة خاصة",
  kicker: "الخبر ← البحرين · سيارة واحدة عبر جسر الملك فهد",
  intro:
    "من بابك في الخبر إلى فندقك أو منزلك أو مكتبك أو رحلتك في البحرين، مع السائق نفسه طوال الطريق. المسافة نحو 50 كم إلى وسط المنامة: 8 كم إلى الساحل، و25 كم من الجسر، وقرابة 40 دقيقة من القيادة إضافة إلى وقتك عند الإجراءات. السيدان من 350 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الخبر إلى البحرين نحو 50 كم بالطريق من كورنيش الخبر إلى وسط المنامة، و41 إلى 63 كم إلى معظم مناطق البحرين. تستغرق القيادة نحو 35 إلى 50 دقيقة في حركة سير خفيفة، إضافة إلى وقت الإجراءات الحدودية في جزيرة الجوازات، وهو وقت لا نَعِد به لأنه يعتمد على الحركة وعلى الموظفين المناوبين. يصل الطريق إلى جسر الملك فهد على بعد نحو 8 كم جنوب الكورنيش، ويعبر 25 كم فوق البحر إلى الجسرة، ثم يكمل إلى عنوانك. سعر السيدان الخاصة (حتى 3 ركاب) من 350 ريالًا للسيارة كاملة وللاتجاه الواحد، والسيارات الأكبر بسعر عند الطلب. السائق نفسه والسيارة نفسها طوال الطريق، ونعمل على مدار الساعة، ورسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر.",
  ticket: {
    from: "الخبر",
    to: "البحرين",
    fields: [
      { k: "إلى المنامة", v: "نحو 50 كم" },
      { k: "القيادة", v: "نحو 40 د + الحدود" },
      { k: "الجسر", v: "25 كم" },
      { k: "الخدمة", v: "على مدار الساعة" },
    ],
    price: { k: "السيدان", v: "من 350 ريالًا" },
  },
  formTitle: "اعرف سعر رحلتك من الخبر إلى البحرين",
  planner: {
    heading: "متى تنطلق من الخبر؟",
    intro: "أخبرنا متى تريد أن تكون في البحرين، وكم من الوقت تريد تخصيصه للحدود، ونحسب لك موعد الاستلام بالعكس. لا نَعِد بوقت للعبور، لذا تختار أنت هذا الوقت؛ وتنشر المؤسسة العامة لجسر الملك فهد المتوسطات الحالية.",
  },
  line: {
    heading: "الخمسون كيلومترًا، محطة بمحطة",
    intro: "المسافات من كورنيش الخبر على الطريق المعتاد إلى وسط المنامة.",
    stations: [
      { km: 0, name: "الاستلام في الخبر", text: "منزلك أو فندقك أو مجمعك السكني أو مكتبك، في أي مكان بالخبر أو الظهران أو الدمام.", zone: "sa" as const },
      { km: 8, name: "دخول الجسر", text: "يغادر الطريق الساحل السعودي عند الطرف الجنوبي للخبر.", zone: "sa" as const },
      { km: 20, name: "جزيرة الجوازات", text: "الخروج من السعودية أولًا، ثم الدخول إلى البحرين والجمارك، على الجزيرة نفسها.", zone: "border" as const },
      { km: 28, name: "أم النعسان", text: "يعبر الجسر هذه الجزيرة البحرينية.", zone: "bh" as const },
      { km: 33, name: "الجسرة", text: "نهاية الجسر وبداية جزيرة البحرين الرئيسية.", zone: "bh" as const },
      { km: 50, name: "وسط المنامة", text: "أو السيف أو الجفير أو الرفاع أو المطار أو أمواج: حيث تريد.", zone: "bh" as const },
    ],
  },
  dests: {
    heading: "إلى أين في البحرين؟",
    intro: "المسافة بالطريق ووقت القيادة من كورنيش الخبر، قبل الحدود.",
    names: { manama: "وسط المنامة (باب البحرين)", seef: "السيف", bay: "خليج البحرين", juffair: "الجفير", riffa: "الرفاع", budaiya: "البديع", airport: "مطار البحرين الدولي", amwaj: "جزر أمواج" },
    featured: [
      { id: "manama", photo: "bab" as KbPk, text: "السوق والمدينة القديمة والفنادق حولها" },
      { id: "bay", photo: "bay" as KbPk, text: "أبراج وفنادق وواجهة بحرية" },
      { id: "airport", photo: "airport" as KbPk, text: "الرحلات من مطار البحرين في المحرق" },
    ],
    airport: { href: "/routes/khobar-to-bahrain-airport", label: "لديك رحلة طيران؟ من الخبر إلى مطار البحرين" },
  },
  checks: {
    heading: "دولتان على جزيرة واحدة",
    intro: "في جزيرة الجوازات تغادر السعودية وتدخل البحرين على بعد مئات الأمتار فقط. جهّز كل شيء قبل انطلاق السيارة.",
    leave: {
      title: "الخروج من السعودية",
      items: [
        { t: "جوازات سفر للجميع", d: "وثائق سفر سارية لكل مسافر، بمن فيهم الأطفال." },
        { t: "المقيمون في السعودية", d: "الإقامة، وتأشيرة خروج وعودة سارية قبل المغادرة." },
        { t: "الزوار العائدون", d: "إن كنت تنوي العودة إلى السعودية، فتأكد أن تأشيرتك السعودية تسمح بدخول آخر." },
        { t: "60,000 ريال أو أكثر؟", d: "النقد والذهب والمقتنيات الثمينة بقيمة 60,000 ريال أو أكثر يجب الإفصاح عنها للجمارك السعودية." },
      ],
    },
    enter: {
      title: "الدخول إلى البحرين",
      items: [
        { t: "تأشيرة البحرين", d: "إن كانت جنسيتك تحتاج إليها فاحصل عليها قبل السفر. يمكن لكثير من الزوار استخدام التأشيرة الإلكترونية." },
        { t: "مواطنو دول الخليج والمقيمون فيها", d: "احمل الهوية أو وثائق الإقامة التي تدخل بموجبها." },
        { t: "عنوانك في البحرين", d: "اجعل اسم الفندق أو العنوان في متناول يدك." },
        { t: "الجمارك البحرينية", d: "للبحرين قواعدها الجمركية الخاصة. تحقق مما يجب الإفصاح عنه." },
      ],
    },
    note: "تعتمد شروط الخروج والدخول على الجنسية والإقامة وقد تتغير، والسلطات السعودية والبحرينية هي صاحبة القرار عند الحدود. هذه معلومات عامة وليست استشارة في الهجرة.",
    privacy: "يرجى عدم إرسال أرقام الجوازات أو التأشيرات أو صور وثائق الهوية عبر نموذج الطلب.",
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "التأشيرة الإلكترونية للبحرين" },
      { href: "https://www.kfca.sa/en", label: "المؤسسة العامة لجسر الملك فهد" },
      { href: "https://zatca.gov.sa/en/", label: "الجمارك السعودية (زاتكا)" },
    ],
  },
  oneCar: {
    heading: "سيارة واحدة من الباب إلى الباب",
    points: [
      { title: "لا تبديل عند الحدود", text: "السائق نفسه والسيارة نفسها من الخبر إلى عنوانك في البحرين، وحقائبك تبقى في الصندوق." },
      { title: "الرسوم والتأمين والتصاريح", text: "رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
      { title: "في أي وقت", text: "نعمل على مدار الساعة، فالرحلات المبكرة والعبور في آخر الليل لا مشكلة فيهما." },
      { title: "التوقف متى طلبت", text: "يتوقف السائق أينما احتجت، للصلاة أو الطعام أو الراحة." },
    ],
  },
  weather: {
    heading: "طقس البحرين لرحلتك",
    intro: "الأيام الخمسة القادمة في المنامة، مع قراءات مباشرة في الخبر وعلى الجسر عند جزيرة الجوازات. تتحدث في كل مرة تفتح فيها الصفحة.",
  },
  arrival: {
    heading: "ساعتك الأولى في البحرين",
    intro: "ما الذي يتغير، وما الذي يبقى كما هو، بعد العبور.",
    tiles: [
      { k: "money", t: "الدينار البحريني", v: "BHD", d: "الدينار يعادل نحو 9.97 ريال، والعملتان مربوطتان بالدولار الأمريكي." },
      { k: "clock", t: "التوقيت نفسه", v: "UTC+3", d: "لا فرق في التوقيت على الجسر." },
      { k: "sos", t: "الطوارئ", v: "999", d: "الشرطة والإسعاف والدفاع المدني في البحرين." },
      { k: "road", t: "الاتجاه نفسه", v: "اليمين", d: "القيادة في البحرين على اليمين كما في السعودية." },
      { k: "week", t: "العطلة نفسها", v: "الجمعة والسبت", d: "خطط لرحلتك مع مراعاة صلاة الجمعة في البلدين." },
    ],
  },
  pickups: {
    heading: "الاستلام في الخبر والظهران والدمام",
    intro: "المسافة بالطريق ووقت القيادة إلى وسط المنامة، قبل الحدود.",
    names: { corniche: "كورنيش الخبر", thuqbah: "الثقبة", ulaya: "العليا", tower: "برج مياه الخبر", kfupm: "جامعة الملك فهد للبترول والمعادن، الظهران", rakah: "الراكة", ithra: "إثراء، الظهران", dammam: "وسط الدمام" },
    dammam: { href: "/routes/dammam-to-bahrain", label: "تنطلق من الدمام؟ من الدمام إلى البحرين" },
  },
  askCars: "تحتاج سيارة دفع رباعي أو فان أو مساحة أكبر للحقائب؟ أرسل لنا العدد عبر واتساب ونسعّر لك السيارة المناسبة.",
  back: {
    heading: "عائد إلى الخبر؟",
    text: "من البحرين إلى الخبر هي الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس، والسيدان من 350 ريالًا: نستلمك في البحرين ونعيدك عبر الجسر إلى بابك.",
    link: { href: "/routes/bahrain-to-khobar", label: "من البحرين إلى الخبر" },
  },
  related: {
    heading: "رحلات مرتبطة",
    items: [
      { href: "/routes/khobar-to-bahrain-airport", label: "من الخبر إلى مطار البحرين", text: "مباشرة إلى مبنى الركاب", photo: "airport" as KbPk },
      { href: "/routes/dammam-to-bahrain", label: "من الدمام إلى البحرين", text: "من الدمام عبر الجسر", photo: "manama" as KbPk },
      { href: "/border-transfers/bahrain-causeway", label: "التنقل عبر جسر الملك فهد", text: "كل الرحلات عبر الجسر", photo: "view" as KbPk },
      { href: "/taxi-service/khobar", label: "تاكسي في الخبر", text: "مشاوير داخل الخبر والظهران", photo: "fishermen" as KbPk },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-bahrain", label: "من مطار الدمام إلى البحرين" },
      { href: "/routes/riyadh-to-bahrain", label: "من الرياض إلى البحرين" },
      { href: "/blog/king-fahd-causeway-guide", label: "دليل جسر الملك فهد" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "مكان الاستلام في الخبر، وعنوانك في البحرين، والتاريخ والوقت الذي تريد الوصول فيه." },
    { title: "من سيسافر", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة وموعد الاستلام والسعر، والسيدان من 350 ريالًا." },
    { title: "اعبروا معًا", text: "سائق واحد وسيارة واحدة من بابك في الخبر إلى بابك في البحرين." },
  ],
  cta: { heading: "احجز سيارتك من الخبر إلى البحرين", text: "أرسل مكان الاستلام في الخبر، وعنوانك في البحرين، والتاريخ والوقت الذي تريد الوصول فيه، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const KB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الخبر إلى البحرين؟", answer: "سعر السيدان الخاصة (حتى 3 ركاب) من 350 ريالًا للسيارة كاملة وللاتجاه الواحد، وليس للمقعد. السيارات الأكبر بسعر عند الطلب. رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "كم المسافة بين الخبر والبحرين؟", answer: "نحو 50 كم بالطريق من كورنيش الخبر إلى وسط المنامة. السيف والرفاع نحو 48 كم، والجفير 51 كم، وخليج البحرين 52 كم، والمطار 58 كم، وأمواج 63 كم." },
  { question: "كم تستغرق الرحلة من الخبر إلى البحرين؟", answer: "نحو 35 إلى 50 دقيقة من القيادة في حركة سير خفيفة، إضافة إلى وقتك عند الإجراءات في جزيرة الجوازات. لا نَعِد بوقت للعبور، وتنشر المؤسسة العامة لجسر الملك فهد المتوسطات الحالية." },
  { question: "متى أنطلق من الخبر؟", answer: "احسب بالعكس من الوقت الذي تريد أن تكون فيه في البحرين: وقت القيادة إلى وجهتك إضافة إلى الوقت الذي تخصصه للحدود. المخطط في هذه الصفحة يحسب ذلك لك." },
  { question: "هل أبدّل السيارة عند الحدود؟", answer: "لا. السائق نفسه والسيارة نفسها من مكان الاستلام في الخبر عبر جسر الملك فهد إلى وجهتك في البحرين." },
  { question: "هل رسوم الجسر والتأمين مشمولة؟", answer: "نعم. رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "ما الوثائق التي أحتاجها؟", answer: "وثائق سفر سارية للجميع بمن فيهم الأطفال، وتأشيرة البحرين إن كانت جنسيتك تحتاج إليها؛ ويمكن لكثير من الزوار استخدام التأشيرة الإلكترونية. على المقيمين في السعودية حمل الإقامة وتأشيرة خروج وعودة سارية. قد تتغير الشروط، فراجع المواقع الرسمية قبل السفر." },
  { question: "هل توصلونني إلى مطار البحرين الدولي؟", answer: "نعم. يبعد المطار نحو 58 كم عن كورنيش الخبر، أي قرابة 50 دقيقة من القيادة إضافة إلى الحدود. اترك وقتًا كافيًا للعبور ولموعد إغلاق التسجيل لدى شركة الطيران." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة كاملة وللاتجاه الواحد، مهما كان عدد الركاب في حدود سعتها." },
  { question: "هل تستلمونني من الظهران أو الدمام؟", answer: "نعم. الظهران تضيف بضعة كيلومترات، ومن وسط الدمام نحو 73 كم إلى المنامة. راجع صفحة الدمام إلى البحرين لهذه الرحلة." },
  { question: "هل يمكنني السفر في آخر الليل أو في الصباح الباكر؟", answer: "نعم. نعمل على مدار الساعة." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. يتوقف السائق أينما احتجت. لا نقدم رحلات تتضمن المبيت." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "هل تعيدونني من البحرين؟", answer: "نعم. من البحرين إلى الخبر هي الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس، والسيدان أيضًا من 350 ريالًا." },
];

const W = "https://en.wikipedia.org/wiki/";
export const KB_MENTIONS = [
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "Place", name: "King Fahd Causeway", sameAs: `${W}King_Fahd_Causeway` },
  { "@type": "Place", name: "Umm an Nasan", sameAs: `${W}Umm_an_Nasan` },
  { "@type": "City", name: "Manama", sameAs: `${W}Manama` },
  { "@type": "Place", name: "Seef", sameAs: `${W}Seef` },
  { "@type": "Place", name: "Juffair", sameAs: `${W}Juffair` },
  { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: `${W}Bahrain_International_Airport` },
  { "@type": "Country", name: "Bahrain", sameAs: `${W}Bahrain` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
];
