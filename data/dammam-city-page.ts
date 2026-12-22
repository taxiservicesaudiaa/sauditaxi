import type { Faq } from "@/data/faqs";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /taxi-service/dammam and its Arabic page: copy for components/city-transfer/DammamCityView.tsx and the live
 * "Dammam today" panel in components/city-transfer/DammamToday.tsx (rebuilt 22 Dec 2026).
 *
 * Intent: "taxi in Dammam", "Dammam taxi", "Dammam taxi service", "online taxi in Dammam", "Dammam taxi number":
 * someone in (or arriving in) Dammam who wants a car with a driver now or later, and wants to know what it costs,
 * how to book and how far things are. Angle: "the Eastern Province hub": a departures board of starting fares from
 * Dammam; Dammam today (prayer times on a day arc, live weather); the metro drawn as distance rings around the city
 * centre; King Fahd International Airport; who rides with us; emergency numbers; where we collect; related; FAQs.
 * Distinct from /taxi-service/khobar (waterfront story + timeline) and /taxi-service/riyadh (capital grid).
 *
 * BOARD DISTANCES from the route pages: Khobar 22 km (data/dammam-to-khobar-route.ts), Jubail 84 km, Hofuf 151 km,
 *   Qatar border 233 km, Kuwait Towers 413 km, Riyadh 413 km, Dubai Marina 782 km (each route file's OSRM notes);
 *   Abqaiq 75–85, Bahrain Airport 85, Khafji border 185 (price sheet); Bahrain 73 km (data/routes.ts).
 * PRICES: data/route-vehicle-fares.ts (owner price list 8 Dec 2026 + 22 Dec updates). All starting prices for the
 *   whole car, one way. Airport = city (owner rule), so the same starting fares apply from King Fahd International
 *   Airport. No in-city price exists: rides inside Dammam, Khobar and Dhahran are priced on request.
 * OWNER-CONFIRMED operations: 24/7; stops wherever the client asks; no overnight stays; drivers speak Arabic and Urdu;
 *   WhatsApp +966 53 901 3457. Bahrain: same car and driver across the causeway; toll wording "The causeway toll and
 *   the vehicle's Bahrain insurance and permits are included in your quotation." NOT stated: flight tracking, name
 *   boards, free waiting, English-speaking drivers, "subject to availability".
 * ROUTING (OSRM, 22 Dec 2026), light traffic, from central Dammam (26.4344, 50.1033): Dammam railway station 4.3 km
 *   6 min · Al Othaim Mall 5.9 km 9 · Dammam Corniche 8.3 km 11 · Saihat 10.5 km 13 · King Fahd Park 10.7 km 12 ·
 *   Ithra, Dhahran 14.5 km 14 · King Abdulaziz Port 18.1 km 21 · Al Khobar Corniche 21.8 km 17 · Qatif 21.9 km 23 ·
 *   King Fahd International Airport 40.0 km 29 · Half Moon Bay 40.3 km 34 · Ras Tanura 48.3 km 39.
 *   From the airport: Qatif 35.8 km · Ithra 45.5 km · Dammam Corniche 46.3 km · Khobar Corniche 55.4 km
 *   (data/dammam-airport-page.ts, 24 Nov 2026: Dammam centre 37 km, Dhahran 52 km, Khobar 57 km).
 *   Coordinates from OpenStreetMap (Nominatim).
 * FACTS: Wikipedia "Dammam" (capital of the Eastern Province; with Khobar and Dhahran forms the Dammam metropolitan
 *   area), "King Fahd International Airport" (IATA DMM; the largest airport in the world by land area), "Dammam
 *   railway station" (Saudi Arabia Railways line to Riyadh via Abqaiq and Hofuf), "King Abdulaziz Port". Emergency
 *   numbers: CST numbering plan, 911 unified in the Eastern Province (components/city-transfer/CityEmergency.tsx,
 *   checked 17 Dec 2026). Prayer times: Umm al-Qura method, calculated in the browser.
 */

export const DMC_PATH = "/taxi-service/dammam";
export const DMC_REVIEWED = "2026-12-22";
export const DMC_POINT = { lat: 26.4344, lon: 50.1033 };

export const DMC_PHOTOS = {
  marjan: { ...DK_PHOTOS.marjan, caption: "Marjan Island on the Dammam Corniche" },
  street: { ...DK_PHOTOS.dammam, caption: "A street in central Dammam" },
  airport: DK_PHOTOS.airport,
  ithra: DK_PHOTOS.ithra,
  causeway: DK_PHOTOS.causeway,
  waterTower: DK_PHOTOS.waterTower,
  lawns: DK_PHOTOS.lawns,
};
export type DmcPk = keyof typeof DMC_PHOTOS;

export const DMC_PHOTOS_AR: typeof DMC_PHOTOS = {
  marjan: DK_PHOTOS_AR.marjan,
  street: { ...DK_PHOTOS_AR.dammam, caption: "شارع في وسط الدمام" },
  airport: DK_PHOTOS_AR.airport,
  ithra: DK_PHOTOS_AR.ithra,
  causeway: DK_PHOTOS_AR.causeway,
  waterTower: DK_PHOTOS_AR.waterTower,
  lawns: DK_PHOTOS_AR.lawns,
};

/** Departures board: route slug in data/route-vehicle-fares.ts → page. */
export const DMC_BOARD = [
  { slug: "dammam-to-khobar", href: "/routes/dammam-to-khobar", km: "22 km" },
  { slug: "dammam-to-abqaiq", href: "/routes/dammam-to-abqaiq", km: "75–85 km" },
  { slug: "dammam-to-jubail", href: "/routes/dammam-to-jubail", km: "≈84 km" },
  { slug: "dammam-to-bahrain", href: "/routes/dammam-to-bahrain", km: "≈73 km" },
  { slug: "dammam-to-bahrain-airport", href: "/routes/dammam-to-bahrain-airport", km: "≈85 km" },
  { slug: "dammam-to-hofuf", href: "/routes/dammam-to-hofuf", km: "≈151 km" },
  { slug: "dammam-to-khafji-border", href: "/routes/dammam-to-khafji-border", km: "≈185 km" },
  { slug: "dammam-to-qatar-border", href: "/routes/dammam-to-qatar-border", km: "≈233 km" },
  { slug: "dammam-to-kuwait-city", href: "/routes/dammam-to-kuwait-city", km: "≈413 km" },
  { slug: "dammam-to-riyadh", href: "/routes/dammam-to-riyadh", km: "≈413 km" },
  { slug: "dammam-to-dubai", href: "/routes/dammam-to-dubai", km: "≈780–800 km" },
] as const;

/** Metro rings: road km / minutes from central Dammam (OSRM, 22 Dec 2026); lat/lon for the bearing. */
export const DMC_METRO = [
  { id: "rail", km: 4, min: 6, lat: 26.4097, lon: 50.1263 },
  { id: "othaim", km: 6, min: 9, lat: 26.3993, lon: 50.1173 },
  { id: "corniche", km: 8, min: 11, lat: 26.4628, lon: 50.1131 },
  { id: "saihat", km: 11, min: 13, lat: 26.475, lon: 50.0416 },
  { id: "park", km: 11, min: 12, lat: 26.3936, lon: 50.1252 },
  { id: "ithra", km: 15, min: 14, lat: 26.3358, lon: 50.1204 },
  { id: "port", km: 18, min: 21, lat: 26.5112, lon: 50.2032 },
  { id: "khobar", km: 22, min: 17, lat: 26.2794, lon: 50.2083 },
  { id: "qatif", km: 22, min: 23, lat: 26.5586, lon: 50.0087 },
  { id: "airport", km: 40, min: 29, lat: 26.4674, lon: 49.7989 },
  { id: "halfmoon", km: 40, min: 34, lat: 26.1738, lon: 50.0372 },
  { id: "rastanura", km: 48, min: 39, lat: 26.7074, lon: 50.0674 },
] as const;
export type DmcMetroId = (typeof DMC_METRO)[number]["id"];

/* ── English ───────────────────────────────────────────────────────────────────────────────────── */

export const DMC = {
  h1: "Taxi in Dammam: Private Car with Driver",
  kicker: "Dammam · Khobar · Dhahran · King Fahd Airport",
  intro:
    "A private car and driver anywhere in Dammam, Khobar and Dhahran, from King Fahd International Airport, and on to Bahrain, Jubail or Riyadh. Book on WhatsApp, 24 hours a day. Khobar from SAR 200, Bahrain from SAR 500 for the whole car.",
  summary:
    "Our Dammam taxi service is a private car with a driver, booked in advance or on the day on WhatsApp, 24 hours a day. We drive across the Dammam metro area (Dammam, Al Khobar and Dhahran) and collect from King Fahd International Airport (DMM), about 40 km north-west of the city centre. From Dammam, a sedan costs from SAR 200 to Al Khobar, SAR 450 to Jubail, SAR 500 to Bahrain in the same car across the King Fahd Causeway, and SAR 550 to Riyadh: starting prices for the whole car, one way. The same fares apply from the airport. Rides within the city are priced on request: send your pickup and drop-off and we reply with the price.",
  facts: [
    { k: "Khobar", v: "From SAR 200" },
    { k: "Bahrain", v: "From SAR 500" },
    { k: "Airport", v: "≈40 km, 30 min" },
    { k: "Booking", v: "WhatsApp, 24/7" },
  ],
  formTitle: "Get your Dammam price",
  board: {
    heading: "Departures from Dammam",
    intro: "Starting fares for the whole car, one way, not per seat. The same fares apply from King Fahd International Airport. Tap a route for the full page.",
    cols: { to: "To", dist: "Road distance", fare: "From", car: "Car", more: "Other cars" },
    onRequest: "On request",
    sameCar: "Same car across the border",
    city: "Rides within Dammam, Khobar and Dhahran are priced on request. Send your pickup and drop-off on WhatsApp and we reply with the price.",
  },
  today: {
    heading: "Dammam today",
    intro: "Prayer times and the weather right now, worked out fresh every time you open the page.",
  },
  metro: {
    heading: "Dammam, Khobar and Dhahran: how far is everything?",
    intro: "Road distance and driving time from central Dammam in light traffic. Rush hour on the Dammam–Khobar highway can add a lot more.",
    names: { rail: "Dammam railway station", othaim: "Al Othaim Mall", corniche: "Dammam Corniche", saihat: "Saihat", park: "King Fahd Park", ithra: "Ithra, Dhahran", port: "King Abdulaziz Port", khobar: "Al Khobar Corniche", qatif: "Qatif", airport: "King Fahd International Airport", halfmoon: "Half Moon Bay", rastanura: "Ras Tanura" },
    centre: "Central Dammam",
    scale: "Each dot sits in its real direction from the city centre; the rings show road distance (spaced to fit, not to scale).",
    north: "N",
  },
  airport: {
    heading: "King Fahd International Airport (DMM)",
    text: [
      "The Eastern Province's airport sits in open desert about 40 km north-west of central Dammam: around 30 minutes by road in light traffic, about 45 km to Dhahran and 55 km to the Khobar Corniche. By land area it's the largest airport in the world, so give yourself time on the way to a flight.",
      "We collect from DMM at any hour. The meeting point is confirmed with you when you book. The starting fares on this page are the same from the airport as from the city.",
    ],
    facts: [
      { k: "To central Dammam", v: "≈40 km" },
      { k: "To Dhahran (Ithra)", v: "≈45 km" },
      { k: "To Khobar Corniche", v: "≈55 km" },
    ],
    links: [
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
      { href: "/dammam/dammam-airport-to-dammam-city", label: "Airport to Dammam city" },
      { href: "/routes/dammam-airport-to-khobar", label: "Airport to Khobar" },
      { href: "/routes/dammam-airport-to-bahrain", label: "Airport to Bahrain" },
      { href: "/routes/dammam-airport-to-riyadh", label: "Airport to Riyadh" },
    ],
  },
  who: {
    heading: "Who rides with us in Dammam",
    items: [
      { title: "Business in Dhahran and the port", text: "Meetings in Dhahran, the Khobar business district or King Abdulaziz Port, with the driver taking you between them.", href: "/routes/dammam-to-khobar", link: "Dammam to Khobar", photo: "ithra" as DmcPk },
      { title: "Weekends in Bahrain", text: "Families and friends crossing the King Fahd Causeway in one car, from the door in Dammam to the door in Bahrain.", href: "/routes/dammam-to-bahrain", link: "Dammam to Bahrain", photo: "causeway" as DmcPk },
      { title: "Arriving by train", text: "Dammam railway station is about 4 km from the city centre. We collect from the station and drive you to your hotel or home.", href: "/routes/dammam-to-riyadh", link: "Or go to Riyadh by road", photo: "street" as DmcPk },
      { title: "Evenings on the Corniche", text: "The Dammam Corniche and Marjan Island, the Khobar waterfront, or Half Moon Bay for the day.", href: "/taxi-service/khobar", link: "Taxi in Khobar", photo: "waterTower" as DmcPk },
    ],
  },
  sos: {
    heading: "Emergency numbers in Dammam",
    intro: "Free to call from any phone in Saudi Arabia. Tap a number to call. In the Eastern Province, 911 is the unified emergency number.",
    items: [
      { num: "911", name: "Unified emergency number", note: "Police, ambulance and fire", main: true },
      { num: "999", name: "Police", note: "" },
      { num: "997", name: "Ambulance", note: "Saudi Red Crescent" },
      { num: "998", name: "Civil Defense", note: "Fire and rescue" },
      { num: "993", name: "Traffic police", note: "" },
      { num: "996", name: "Road security", note: "Highways between cities" },
    ],
    booking: "Something about your booking or your driver? Message us on WhatsApp, 24 hours a day.",
  },
  pickups: {
    heading: "Where we collect",
    intro: "Anywhere in the metro area. Send the hotel name, compound or a map pin.",
    items: ["Hotels on the Dammam Corniche", "Central Dammam and Al Faisaliyah", "Dammam railway station", "King Abdulaziz Port", "Hospitals and clinics", "Imam Abdulrahman Bin Faisal University", "Dhahran and KFUPM", "Al Khobar and the Corniche", "Residential compounds", "Saihat and Qatif", "King Fahd International Airport"],
    note: "Drivers speak Arabic and Urdu. Send your address in writing on WhatsApp and we pass it to the driver.",
  },
  related: {
    heading: "More in the Eastern Province",
    items: [
      { href: "/taxi-service/khobar", label: "Taxi in Khobar" },
      { href: "/taxi-service/jubail", label: "Taxi in Jubail" },
      { href: "/taxi-service/hofuf", label: "Taxi in Hofuf" },
      { href: "/border-transfers/bahrain-causeway", label: "King Fahd Causeway transfers" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your ride", text: "Pickup, drop-off, date and time, on WhatsApp or the form." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car and the price before you travel." },
    { title: "Ride", text: "Your driver collects you. Stops on the way when you ask." },
  ],
  cta: { heading: "Book Your Dammam Taxi", text: "Send your pickup, drop-off, date and time, and how many passengers and bags. We reply with your car and price, day or night." },
};

export const DMC_FAQS: Faq[] = [
  { question: "How much is a taxi in Dammam?", answer: "Rides within Dammam, Khobar and Dhahran are priced on request: send your pickup and drop-off on WhatsApp and we reply with the price. From Dammam, a sedan costs from SAR 200 to Al Khobar, SAR 350 to Abqaiq, SAR 450 to Jubail, SAR 500 to Bahrain and SAR 550 to Riyadh, for the whole car, one way." },
  { question: "How do I book a taxi in Dammam?", answer: "Message us on WhatsApp at +966 53 901 3457 or use the form on this page with your pickup, drop-off, date and time. We reply with the car and the price. We work 24 hours a day." },
  { question: "How far is King Fahd International Airport from Dammam?", answer: "About 40 km by road from central Dammam, around 30 minutes in light traffic. It's about 45 km to Dhahran and 55 km to the Khobar Corniche." },
  { question: "Do you collect from Dammam airport?", answer: "Yes, at any hour. The meeting point is confirmed with you when you book, and the starting fares are the same from the airport as from the city." },
  { question: "How much is a taxi from Dammam to Khobar?", answer: "From SAR 200 for a sedan and SAR 250 for a Toyota Fortuner, for the whole car, one way. It's about 22 km from central Dammam to the Khobar Corniche." },
  { question: "How much is a taxi from Dammam to Bahrain?", answer: "From SAR 500 for a sedan, in the same car and with the same driver across the King Fahd Causeway. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "How much is a taxi from Dammam to Riyadh?", answer: "From SAR 550 for a sedan, SAR 700 for a Fortuner, SAR 750 for a van and SAR 1,000 for a GMC Yukon. It's about 413 km, around 4 hours of driving." },
  { question: "Is the price per person?", answer: "No. Every price is for the whole car, one way, however many passengers it carries up to its capacity." },
  { question: "Are you open at night?", answer: "Yes. We work 24/7, including early flights and late arrivals." },
  { question: "What languages do the drivers speak?", answer: "Drivers speak Arabic and Urdu. Send your address in writing on WhatsApp and we pass it to the driver." },
  { question: "Can the driver stop on the way?", answer: "Yes. The driver stops wherever you need, for prayer, food or shopping. We don't provide overnight stays." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
  { question: "What is the emergency number in Dammam?", answer: "911 is the unified emergency number in the Eastern Province. You can also call 999 for police, 997 for an ambulance and 998 for Civil Defense." },
  { question: "What are the prayer times in Dammam today?", answer: "They change every day. The Dammam today section on this page works them out for central Dammam with the Umm al-Qura method used in Saudi Arabia. Your local mosque may differ by a few minutes." },
];

export const DMC_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a taxi in Dammam. Pickup, drop-off, date and time:",
  waLabel: "Prefer WhatsApp?",
  seeFares: "See the fares",
  k: { board: "Fares", today: "Today", metro: "Around the city", airport: "Airport", who: "Who it's for", sos: "Emergency", pickups: "Pickups", related: "Nearby", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam taxi questions",
  kmUnit: "km",
  minUnit: (m: number) => `${m} min`,
  sar: (n: number) => `SAR ${n.toLocaleString("en-US")}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "City Taxi", route: "Dammam taxi", pickup: "Dammam", dropoff: "", message: "Pickup and drop-off in Dammam, Khobar or Dhahran, passengers, bags" },
  catalog: "Private car from Dammam: starting fares",
  callAria: (n: string, name: string) => `Call ${n}, ${name}`,
};

export const DMC_TODAY = {
  en: {
    prayers: "Prayer times in Dammam",
    next: "Next",
    inT: "in {t}",
    week: "Tomorrow and the next 7 days",
    day: "Day",
    tomorrow: "Tomorrow",
    method: "Calculated for central Dammam with the Umm al-Qura method used in Saudi Arabia. The times change automatically every day. Your local mosque may differ by a few minutes. The driver stops for prayer when you ask.",
    ramadan: "Isha is 2 hours after Maghrib in Ramadan.",
    weather: "Dammam weather now",
    feels: "Feels like",
    hum: "Humidity",
    wind: "Wind",
    kmh: "km/h",
    loading: "Loading the latest weather…",
    failed: "Live weather isn't available right now.",
    climate: "Summers are very hot and humid, often above 40°C from June to September. Winters are mild, with occasional rain between November and March. Northerly winds can raise dust.",
    source: "Live data: Open-Meteo.",
    locale: "en-GB",
    names: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" },
    codes: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", showers: "Showers", storm: "Thunderstorm", other: "Mixed" },
    h: "h",
    m: "min",
  },
  ar: {
    prayers: "مواقيت الصلاة في الدمام",
    next: "التالية",
    inT: "بعد {t}",
    week: "الغد والأيام السبعة القادمة",
    day: "اليوم",
    tomorrow: "غدًا",
    method: "محسوبة لوسط الدمام بطريقة أم القرى المعتمدة في السعودية، وتتحدث تلقائيًا كل يوم. قد يختلف توقيت مسجدك ببضع دقائق. يتوقف السائق للصلاة متى طلبت.",
    ramadan: "العشاء بعد المغرب بساعتين في رمضان.",
    weather: "طقس الدمام الآن",
    feels: "المحسوسة",
    hum: "الرطوبة",
    wind: "الرياح",
    kmh: "كم/س",
    loading: "جارٍ تحميل الطقس…",
    failed: "الطقس المباشر غير متاح الآن.",
    climate: "الصيف حار جدًا ورطب، وكثيرًا ما تتجاوز الحرارة 40 درجة من يونيو إلى سبتمبر. الشتاء معتدل مع أمطار متفرقة بين نوفمبر ومارس، وقد تثير الرياح الشمالية الغبار.",
    source: "بيانات مباشرة: Open-Meteo.",
    locale: "ar-SA-u-nu-latn-ca-gregory",
    names: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" },
    codes: { clear: "صافٍ", partly: "غائم جزئيًا", cloudy: "غائم", fog: "ضباب", drizzle: "رذاذ", rain: "مطر", showers: "زخات", storm: "عاصفة رعدية", other: "متقلب" },
    h: "س",
    m: "د",
  },
};
export type DmcTodayText = (typeof DMC_TODAY)["en"];

/* ── Arabic ────────────────────────────────────────────────────────────────────────────────────── */

export const DMC_UI_AR: typeof DMC_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في تاكسي في الدمام. مكان الاستلام والوجهة والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  seeFares: "شاهد الأسعار",
  k: { board: "الأسعار", today: "اليوم", metro: "حول المدينة", airport: "المطار", who: "لمن الخدمة", sos: "الطوارئ", pickups: "الاستلام", related: "مدن قريبة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن التاكسي في الدمام",
  kmUnit: "كم",
  minUnit: (m: number) => `${m} د`,
  sar: (n: number) => `${n.toLocaleString("en-US")} ريال`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "تاكسي داخل المدينة", route: "Dammam taxi", pickup: "Dammam", dropoff: "", message: "مكان الاستلام والوجهة في الدمام أو الخبر أو الظهران، عدد الركاب، الحقائب" },
  catalog: "سيارة خاصة من الدمام: أسعار تبدأ من",
  callAria: (n: string, name: string) => `اتصل بالرقم ${n}، ${name}`,
};

export const DMC_AR: typeof DMC = {
  h1: "تاكسي في الدمام: سيارة خاصة مع سائق",
  kicker: "الدمام · الخبر · الظهران · مطار الملك فهد",
  intro:
    "سيارة خاصة مع سائق في أي مكان بالدمام والخبر والظهران، ومن مطار الملك فهد الدولي، وإلى البحرين أو الجبيل أو الرياض. احجز عبر واتساب على مدار الساعة. إلى الخبر من 200 ريال، وإلى البحرين من 500 ريال للسيارة كاملة.",
  summary:
    "خدمة التاكسي في الدمام سيارة خاصة مع سائق، تحجزها مسبقًا أو في اليوم نفسه عبر واتساب، على مدار الساعة. نتنقل في حاضرة الدمام (الدمام والخبر والظهران)، ونستقبل من مطار الملك فهد الدولي (DMM) على بعد نحو 40 كم شمال غرب وسط المدينة. من الدمام، سعر السيدان من 200 ريال إلى الخبر، و450 ريالًا إلى الجبيل، و500 ريال إلى البحرين بالسيارة نفسها عبر جسر الملك فهد، و550 ريالًا إلى الرياض: أسعار تبدأ منها للسيارة كاملة وللاتجاه الواحد، وهي نفسها من المطار. المشاوير داخل المدينة بسعر عند الطلب: أرسل مكان الاستلام والوجهة ونرد عليك بالسعر.",
  facts: [
    { k: "الخبر", v: "من 200 ريال" },
    { k: "البحرين", v: "من 500 ريال" },
    { k: "المطار", v: "نحو 40 كم، 30 د" },
    { k: "الحجز", v: "واتساب، على مدار الساعة" },
  ],
  formTitle: "اعرف سعر مشوارك في الدمام",
  board: {
    heading: "الرحلات من الدمام",
    intro: "أسعار تبدأ منها للسيارة كاملة وللاتجاه الواحد، وليس للمقعد، وهي نفسها من مطار الملك فهد الدولي. اضغط على الرحلة لصفحتها الكاملة.",
    cols: { to: "إلى", dist: "المسافة بالطريق", fare: "من", car: "السيارة", more: "سيارات أخرى" },
    onRequest: "عند الطلب",
    sameCar: "السيارة نفسها عبر الحدود",
    city: "المشاوير داخل الدمام والخبر والظهران بسعر عند الطلب. أرسل مكان الاستلام والوجهة عبر واتساب ونرد عليك بالسعر.",
  },
  today: {
    heading: "الدمام اليوم",
    intro: "مواقيت الصلاة والطقس الآن، تُحسب من جديد في كل مرة تفتح فيها الصفحة.",
  },
  metro: {
    heading: "الدمام والخبر والظهران: كم تبعد الأماكن؟",
    intro: "المسافة بالطريق ووقت القيادة من وسط الدمام في حركة سير خفيفة، وقد تضيف ساعة الذروة على طريق الدمام–الخبر وقتًا أطول بكثير.",
    names: { rail: "محطة قطار الدمام", othaim: "العثيم مول", corniche: "كورنيش الدمام", saihat: "سيهات", park: "منتزه الملك فهد", ithra: "إثراء، الظهران", port: "ميناء الملك عبدالعزيز", khobar: "كورنيش الخبر", qatif: "القطيف", airport: "مطار الملك فهد الدولي", halfmoon: "شاطئ نصف القمر", rastanura: "رأس تنورة" },
    centre: "وسط الدمام",
    scale: "كل نقطة في اتجاهها الحقيقي من وسط المدينة، والدوائر تمثل المسافة بالطريق (متباعدة لتتسع للرسم، وليست بمقياس رسم).",
    north: "ش",
  },
  airport: {
    heading: "مطار الملك فهد الدولي (DMM)",
    text: [
      "يقع مطار المنطقة الشرقية في الصحراء على بعد نحو 40 كم شمال غرب وسط الدمام: قرابة 30 دقيقة بالسيارة في حركة سير خفيفة، ونحو 45 كم إلى الظهران و55 كم إلى كورنيش الخبر. وهو أكبر مطار في العالم من حيث المساحة، فامنح نفسك وقتًا كافيًا في طريقك إلى رحلتك.",
      "نستقبلك من المطار في أي ساعة، ونؤكد لك نقطة اللقاء عند الحجز. والأسعار في هذه الصفحة هي نفسها من المطار ومن المدينة.",
    ],
    facts: [
      { k: "إلى وسط الدمام", v: "نحو 40 كم" },
      { k: "إلى الظهران (إثراء)", v: "نحو 45 كم" },
      { k: "إلى كورنيش الخبر", v: "نحو 55 كم" },
    ],
    links: [
      { href: "/airport-transfer/dammam-airport", label: "النقل من مطار الدمام" },
      { href: "/dammam/dammam-airport-to-dammam-city", label: "من المطار إلى مدينة الدمام" },
      { href: "/routes/dammam-airport-to-khobar", label: "من المطار إلى الخبر" },
      { href: "/routes/dammam-airport-to-bahrain", label: "من المطار إلى البحرين" },
      { href: "/routes/dammam-airport-to-riyadh", label: "من المطار إلى الرياض" },
    ],
  },
  who: {
    heading: "من يتنقل معنا في الدمام",
    items: [
      { title: "أعمال في الظهران والميناء", text: "اجتماعات في الظهران أو حي الأعمال في الخبر أو ميناء الملك عبدالعزيز، والسائق ينقلك بينها.", href: "/routes/dammam-to-khobar", link: "من الدمام إلى الخبر", photo: "ithra" as DmcPk },
      { title: "عطلة في البحرين", text: "عائلات وأصدقاء يعبرون جسر الملك فهد بسيارة واحدة، من الباب في الدمام إلى الباب في البحرين.", href: "/routes/dammam-to-bahrain", link: "من الدمام إلى البحرين", photo: "causeway" as DmcPk },
      { title: "الوصول بالقطار", text: "محطة قطار الدمام على بعد نحو 4 كم من وسط المدينة. نستقبلك من المحطة ونوصلك إلى فندقك أو منزلك.", href: "/routes/dammam-to-riyadh", link: "أو إلى الرياض بالسيارة", photo: "street" as DmcPk },
      { title: "أمسيات على الكورنيش", text: "كورنيش الدمام وجزيرة المرجان، أو واجهة الخبر البحرية، أو يوم في شاطئ نصف القمر.", href: "/taxi-service/khobar", link: "تاكسي في الخبر", photo: "waterTower" as DmcPk },
    ],
  },
  sos: {
    heading: "أرقام الطوارئ في الدمام",
    intro: "الاتصال مجاني من أي هاتف في السعودية. اضغط على الرقم للاتصال. في المنطقة الشرقية، 911 هو الرقم الموحد للطوارئ.",
    items: [
      { num: "911", name: "الرقم الموحد للطوارئ", note: "الشرطة والإسعاف والدفاع المدني", main: true },
      { num: "999", name: "الشرطة", note: "" },
      { num: "997", name: "الإسعاف", note: "هيئة الهلال الأحمر السعودي" },
      { num: "998", name: "الدفاع المدني", note: "الحرائق والإنقاذ" },
      { num: "993", name: "المرور", note: "" },
      { num: "996", name: "أمن الطرق", note: "الطرق بين المدن" },
    ],
    booking: "لديك أمر يخص حجزك أو سائقك؟ راسلنا عبر واتساب على مدار الساعة.",
  },
  pickups: {
    heading: "أين نستقبلك",
    intro: "في أي مكان في الحاضرة. أرسل اسم الفندق أو المجمع السكني أو موقعك على الخريطة.",
    items: ["فنادق كورنيش الدمام", "وسط الدمام والفيصلية", "محطة قطار الدمام", "ميناء الملك عبدالعزيز", "المستشفيات والعيادات", "جامعة الإمام عبدالرحمن بن فيصل", "الظهران وجامعة البترول", "الخبر والكورنيش", "المجمعات السكنية", "سيهات والقطيف", "مطار الملك فهد الدولي"],
    note: "يتحدث السائقون العربية والأردية. أرسل عنوانك مكتوبًا عبر واتساب ونوصله إلى السائق.",
  },
  related: {
    heading: "المزيد في المنطقة الشرقية",
    items: [
      { href: "/taxi-service/khobar", label: "تاكسي في الخبر" },
      { href: "/taxi-service/jubail", label: "تاكسي في الجبيل" },
      { href: "/taxi-service/hofuf", label: "تاكسي في الهفوف" },
      { href: "/border-transfers/bahrain-causeway", label: "التنقل عبر جسر الملك فهد" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل مشوارك", text: "مكان الاستلام والوجهة والتاريخ والوقت، عبر واتساب أو النموذج." },
    { title: "من سيسافر", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر قبل الرحلة." },
    { title: "انطلق", text: "يستقبلك السائق، ويتوقف في الطريق متى طلبت." },
  ],
  cta: { heading: "احجز تاكسي في الدمام", text: "أرسل مكان الاستلام والوجهة والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر، ليلًا أو نهارًا." },
};

export const DMC_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي في الدمام؟", answer: "المشاوير داخل الدمام والخبر والظهران بسعر عند الطلب: أرسل مكان الاستلام والوجهة عبر واتساب ونرد عليك بالسعر. ومن الدمام، سعر السيدان من 200 ريال إلى الخبر، و350 ريالًا إلى بقيق، و450 ريالًا إلى الجبيل، و500 ريال إلى البحرين، و550 ريالًا إلى الرياض، للسيارة كاملة وللاتجاه الواحد." },
  { question: "كيف أحجز تاكسي في الدمام؟", answer: "راسلنا عبر واتساب على الرقم ‎+966 53 901 3457 أو استخدم النموذج في هذه الصفحة مع مكان الاستلام والوجهة والتاريخ والوقت، ونرد عليك بالسيارة والسعر. نعمل على مدار الساعة." },
  { question: "كم يبعد مطار الملك فهد الدولي عن الدمام؟", answer: "نحو 40 كم بالطريق من وسط الدمام، قرابة 30 دقيقة في حركة سير خفيفة، ونحو 45 كم إلى الظهران و55 كم إلى كورنيش الخبر." },
  { question: "هل تستقبلون من مطار الدمام؟", answer: "نعم، في أي ساعة. نؤكد لك نقطة اللقاء عند الحجز، والأسعار من المطار هي نفسها من المدينة." },
  { question: "كم سعر التاكسي من الدمام إلى الخبر؟", answer: "من 200 ريال للسيدان و250 ريالًا لتويوتا فورتشنر، للسيارة كاملة وللاتجاه الواحد. المسافة نحو 22 كم من وسط الدمام إلى كورنيش الخبر." },
  { question: "كم سعر التاكسي من الدمام إلى البحرين؟", answer: "من 500 ريال للسيدان، بالسيارة نفسها ومع السائق نفسه عبر جسر الملك فهد. رسوم الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "كم سعر التاكسي من الدمام إلى الرياض؟", answer: "من 550 ريالًا للسيدان، و700 للفورتشنر، و750 للفان، و1,000 لجي إم سي يوكن. المسافة نحو 413 كم، قرابة 4 ساعات من القيادة." },
  { question: "هل السعر للشخص؟", answer: "لا. كل سعر للسيارة كاملة وللاتجاه الواحد، مهما كان عدد الركاب في حدود سعتها." },
  { question: "هل تعملون ليلًا؟", answer: "نعم. نعمل على مدار الساعة، بما في ذلك الرحلات المبكرة والوصول المتأخر." },
  { question: "ما اللغات التي يتحدثها السائقون؟", answer: "يتحدث السائقون العربية والأردية. أرسل عنوانك مكتوبًا عبر واتساب ونوصله إلى السائق." },
  { question: "هل يتوقف السائق في الطريق؟", answer: "نعم. يتوقف السائق أينما احتجت، للصلاة أو الطعام أو التسوق. لا نقدم رحلات تتضمن المبيت." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "ما رقم الطوارئ في الدمام؟", answer: "911 هو الرقم الموحد للطوارئ في المنطقة الشرقية، ويمكنك أيضًا الاتصال بـ999 للشرطة و997 للإسعاف و998 للدفاع المدني." },
  { question: "ما مواقيت الصلاة في الدمام اليوم؟", answer: "تتغير كل يوم. قسم الدمام اليوم في هذه الصفحة يحسبها لوسط الدمام بطريقة أم القرى المعتمدة في السعودية، وقد يختلف توقيت مسجدك ببضع دقائق." },
];

const W = "https://en.wikipedia.org/wiki/";
export const DMC_MENTIONS = [
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
  { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: `${W}King_Fahd_International_Airport` },
  { "@type": "Place", name: "King Fahd Causeway", sameAs: `${W}King_Fahd_Causeway` },
  { "@type": "Place", name: "Eastern Province", sameAs: `${W}Eastern_Province,_Saudi_Arabia` },
];
