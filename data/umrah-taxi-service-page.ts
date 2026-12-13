import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";

/**
 * /umrah-taxi-service and its Arabic page (/ar/نقل-العمرة): copy for components/routes/UmrahServiceRouteView.tsx
 * (rebuilt 13 Dec 2026, replacing the report-86 quote-only version). Angle: the whole Umrah trip as a set of rides,
 * with an interactive trip builder (pick the rides and a car size, see a running "from" total, send the plan on
 * WhatsApp), the two usual orders (Makkah first or Madinah first), every leg as a linked card with its price, a miqat
 * guide by road, Haram access, families and elderly parents, the busy seasons and what to send.
 *
 * PRICES (starting prices, whole car, one way; data/route-vehicle-fares.ts and the partner sheet, Dec 2026):
 *   Jeddah Airport → Makkah sedan 300 / Hyundai Staria 350, + SAR 90 airport parking for Umrah travellers collected
 *   at JED (owner rule) · Makkah → Madinah 350 / van 450 · Madinah → Makkah 350 / van 450 · Madinah → Jeddah Airport
 *   350 / van 450 · Makkah → Jeddah Airport 300 / Staria 350 · Jeddah Airport → Madinah 350 / van 450 (+90 parking) ·
 *   Ziyarat (Makkah = Madinah) up to 3 h 250 sedan / 400 full-size SUV; full day 6–8 h 600 / 1,000.
 *   No published price: Makkah hotel ↔ Haram rides, Madinah Airport ↔ Madinah hotels ("ask us").
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. JED and MED: no flight tracking,
 *   name boards or free waiting claimed (the old page's "we follow your flight, and waiting is included" is gone).
 * Distances from the rebuilt route pages (OSRM, Dec 2026). Miqat guidance general; "ask your scholar".
 */

export const UTS_PATH = "/umrah-taxi-service";
export const UTS_REVIEWED = "2026-12-13";

export const UTS_PHOTOS = {
  hero: MP.courtyard,
  t1: MP.t1,
  gate: MP.gate,
  marwa: MP.marwa,
  abraj: MP.abraj,
  night: MP.night,
  arches: MP.arches,
  nabawi: MP.nabawi,
  nabawiGate: MP.nabawiGate,
  quba: MED_PHOTOS.quba,
  uhud: MED_PHOTOS.uhud,
  dhul: MP.dhulHulaifah,
  medAirport: MED_AIRPORT_PHOTOS.terminal,
  hada: MP.hada,
};
type Pk = keyof typeof UTS_PHOTOS;

export type UmrahLeg = { id: string; title: string; km: string; time: string; sedan: number | null; family: number | null; note: string; href: string; photo: Pk; typical: boolean };

const LEGS_EN: UmrahLeg[] = [
  { id: "jed-mak", title: "Jeddah Airport → your Makkah hotel", km: "≈95–100 km", time: "about 1¼ h", sedan: 390, family: 440, note: "Includes the SAR 90 airport parking for Umrah travellers", href: "/makkah/jeddah-airport-to-makkah-umrah", photo: "t1", typical: true },
  { id: "h2h", title: "Makkah hotel ↔ the Haram", km: "≈7–9 km", time: "15–30 min", sedan: null, family: null, note: "For hotels beyond walking distance; ask us for a price", href: "/makkah/makkah-hotel-to-haram-transfer", photo: "night", typical: false },
  { id: "mak-ziy", title: "Makkah Ziyarat, up to 3 hours", km: "Jabal al-Nour, Thawr, Mina, Arafat", time: "up to 3 h", sedan: 250, family: 400, note: "Full day (6–8 h) from SAR 600, or SAR 1,000 in an SUV", href: "/makkah/makkah-ziyarat-tour", photo: "arches", typical: true },
  { id: "mak-mad", title: "Makkah → Madinah", km: "≈436 km", time: "about 4¾ h", sedan: 350, family: 450, note: "Hotel to hotel, stops whenever you ask", href: "/routes/makkah-to-madinah", photo: "nabawi", typical: true },
  { id: "mad-ziy", title: "Madinah Ziyarat, up to 3 hours", km: "Quba, Uhud, Qiblatain", time: "up to 3 h", sedan: 250, family: 400, note: "Full day (6–8 h) from SAR 600, or SAR 1,000 in an SUV", href: "/ziyarat-taxi-service", photo: "quba", typical: true },
  { id: "mad-jed", title: "Madinah → Jeddah Airport", km: "≈396 km", time: "about 4½ h", sedan: 350, family: 450, note: "Pickup time set back from your flight", href: "/routes/madinah-to-jeddah-airport", photo: "nabawiGate", typical: true },
  { id: "mak-jeda", title: "Makkah → Jeddah Airport", km: "≈95 km", time: "about 1¼ h", sedan: 300, family: 350, note: "If you fly home straight from Makkah", href: "/routes/makkah-to-jeddah-airport", photo: "abraj", typical: false },
  { id: "jeda-mad", title: "Jeddah Airport → Madinah", km: "≈397 km", time: "about 4½ h", sedan: 440, family: 540, note: "Madinah first; includes the SAR 90 airport parking", href: "/routes/jeddah-airport-to-madinah", photo: "uhud", typical: false },
  { id: "mad-mak", title: "Madinah → Makkah, with the miqat stop", km: "≈443 km", time: "about 5 h", sedan: 350, family: 450, note: "Ihram at Dhul Hulaifah on the way", href: "/routes/madinah-to-makkah", photo: "dhul", typical: false },
  { id: "med", title: "Madinah Airport ↔ your Madinah hotel", km: "≈17–18 km", time: "20–25 min", sedan: null, family: null, note: "Ask us for a price", href: "/airport-transfer/madinah-airport", photo: "medAirport", typical: false },
];

const LEGS_AR: UmrahLeg[] = [
  { id: "jed-mak", title: "مطار جدة ← فندقك في مكة", km: "نحو 95 إلى 100 كم", time: "نحو ساعة وربع", sedan: 390, family: 440, note: "يشمل 90 ريالًا رسوم موقف المطار لمسافري العمرة", href: "/makkah/jeddah-airport-to-makkah-umrah", photo: "t1", typical: true },
  { id: "h2h", title: "فندقك في مكة ↔ الحرم", km: "نحو 7 إلى 9 كم", time: "من 15 إلى 30 دقيقة", sedan: null, family: null, note: "للفنادق البعيدة عن الحرم؛ اسألنا عن السعر", href: "/makkah/makkah-hotel-to-haram-transfer", photo: "night", typical: false },
  { id: "mak-ziy", title: "الزيارات في مكة، حتى 3 ساعات", km: "جبل النور وثور ومنى وعرفات", time: "حتى 3 ساعات", sedan: 250, family: 400, note: "اليوم الكامل (6 إلى 8 ساعات) من 600 ريال، أو 1,000 ريال بسيارة دفع رباعي", href: "/makkah/makkah-ziyarat-tour", photo: "arches", typical: true },
  { id: "mak-mad", title: "مكة ← المدينة المنورة", km: "نحو 436 كم", time: "نحو 4 ساعات و45 دقيقة", sedan: 350, family: 450, note: "من الفندق إلى الفندق، والتوقف متى طلبت", href: "/routes/makkah-to-madinah", photo: "nabawi", typical: true },
  { id: "mad-ziy", title: "الزيارات في المدينة، حتى 3 ساعات", km: "قباء وأحد والقبلتين", time: "حتى 3 ساعات", sedan: 250, family: 400, note: "اليوم الكامل (6 إلى 8 ساعات) من 600 ريال، أو 1,000 ريال بسيارة دفع رباعي", href: "/ziyarat-taxi-service", photo: "quba", typical: true },
  { id: "mad-jed", title: "المدينة ← مطار جدة", km: "نحو 396 كم", time: "نحو 4 ساعات ونصف", sedan: 350, family: 450, note: "وقت الاستلام محسوب من موعد رحلتك", href: "/routes/madinah-to-jeddah-airport", photo: "nabawiGate", typical: true },
  { id: "mak-jeda", title: "مكة ← مطار جدة", km: "نحو 95 كم", time: "نحو ساعة وربع", sedan: 300, family: 350, note: "إن كنت ستسافر مباشرة من مكة", href: "/routes/makkah-to-jeddah-airport", photo: "abraj", typical: false },
  { id: "jeda-mad", title: "مطار جدة ← المدينة المنورة", km: "نحو 397 كم", time: "نحو 4 ساعات ونصف", sedan: 440, family: 540, note: "المدينة أولًا؛ يشمل 90 ريالًا رسوم موقف المطار", href: "/routes/jeddah-airport-to-madinah", photo: "uhud", typical: false },
  { id: "mad-mak", title: "المدينة ← مكة، مع التوقف عند الميقات", km: "نحو 443 كم", time: "نحو 5 ساعات", sedan: 350, family: 450, note: "الإحرام من ذي الحليفة في الطريق", href: "/routes/madinah-to-makkah", photo: "dhul", typical: false },
  { id: "med", title: "مطار المدينة ↔ فندقك في المدينة", km: "نحو 17 إلى 18 كم", time: "من 20 إلى 25 دقيقة", sedan: null, family: null, note: "اسألنا عن السعر", href: "/airport-transfer/madinah-airport", photo: "medAirport", typical: false },
];

export const UTS = {
  h1: "Umrah Taxi Service: Every Ride of Your Umrah",
  kicker: "Makkah · Madinah · Jeddah Airport · Ziyarat",
  intro:
    "An Umrah trip is five or six car rides strung together: the airport, your hotel, the visits, Madinah and the flight home. Plan them all here, see the price as you go, and send the whole plan to us on WhatsApp in one message.",
  summary:
    "Private Umrah transport in Saudi Arabia, priced ride by ride for the whole car. Jeddah Airport to your Makkah hotel starts at SAR 300 for a sedan, plus SAR 90 airport parking for Umrah travellers; Makkah to Madinah from SAR 350; Madinah to Jeddah Airport from SAR 350; Ziyarat in Makkah or Madinah from SAR 250 for up to 3 hours. A typical trip of airport, Makkah Ziyarat, Makkah to Madinah, Madinah Ziyarat and the airport home comes to about SAR 1,590 in a sedan or SAR 2,140 in a 7-seat van or SUV. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "Airport to Makkah from", value: "SAR 300", note: "+ SAR 90 airport parking for Umrah travellers" },
  stats: [
    { v: "SAR 300", s: "Jeddah Airport to Makkah, from" },
    { v: "SAR 350", s: "Makkah to Madinah, from" },
    { v: "SAR 250", s: "Ziyarat up to 3 hours, from" },
    { v: "24/7", s: "including night arrivals" },
  ],
  builder: {
    heading: "Build your Umrah trip",
    intro: "Tick the rides you need and pick a car size. The total updates as you go; send the plan to us and we confirm every ride.",
    legs: LEGS_EN,
    sizeLabel: "Car size",
    sedan: "Sedan, up to 3",
    family: "Up to 7 seats",
    familyNote: "Hyundai Staria or van, or a full-size SUV for Ziyarat",
    totalLabel: "Your trip from",
    askLabel: "ask us",
    askNote: "Rides marked “ask us” are priced when you send the plan.",
    sendLabel: "Send this plan on WhatsApp",
    waIntro: "Hello! I'd like prices for my Umrah trip. Car size:",
    waRides: "Rides:",
    waTotal: "Starting total shown on your site:",
    waEnd: "My dates, flights and hotels:",
    currency: "SAR",
    open: "Details",
    resetTypical: "Typical trip",
    clear: "Clear",
    foot: "Starting prices for the whole car, one way. We confirm your exact price when you book.",
  },
  orders: {
    heading: "Two ways round",
    intro: "Most Umrah trips follow one of these two orders. The difference is where you start and where you enter ihram.",
    a: {
      name: "Makkah first",
      steps: ["Land at Jeddah Airport, already in ihram", "Your Makkah hotel and Umrah", "Makkah Ziyarat on a free morning", "Makkah to Madinah", "Madinah Ziyarat", "Fly home from Madinah or Jeddah"],
      link: { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Start: Jeddah Airport to Makkah" },
      photo: "marwa" as Pk,
    },
    b: {
      name: "Madinah first",
      steps: ["Land at Madinah or Jeddah Airport", "Your Madinah hotel and Ziyarat", "Ihram at Dhul Hulaifah on the way out", "Madinah to Makkah and Umrah", "Makkah Ziyarat", "Fly home from Jeddah"],
      link: { href: "/routes/madinah-to-makkah", label: "The key ride: Madinah to Makkah" },
      photo: "nabawi" as Pk,
    },
  },
  legsSection: {
    heading: "Every ride, with its price",
    intro: "Starting price for a sedan and for a 7-seat car, whole car, one way. Each card opens the full page for that ride.",
    sedanLabel: "Sedan",
    familyLabel: "7 seats",
    ask: "Ask us",
  },
  miqat: {
    heading: "Which miqat on which road?",
    intro: "Where you enter ihram depends on how you arrive. A general guide; for rulings, ask your scholar or group leader.",
    rows: [
      { from: "Flying in to Jeddah", miqat: "On the plane, before it crosses the miqat", text: "Many airlines announce it. The car then goes straight from the airport to Makkah.", href: "/makkah/jeddah-airport-to-makkah-umrah" },
      { from: "Coming from Madinah", miqat: "Dhul Hulaifah (Abyar Ali)", text: "About 14 km from the Prophet's Mosque; the car stops there on request.", href: "/routes/madinah-to-makkah" },
      { from: "Coming from Taif", miqat: "Qarn al-Manazil (Al-Sail al-Kabir) or Wadi Muharram", text: "Depending on the road; tell us when you book and we stop.", href: "/routes/taif-airport-to-makkah" },
      { from: "Living or staying in Jeddah", miqat: "Generally from where you are", text: "Jeddah lies inside the miqat boundary.", href: "/routes/jeddah-to-makkah" },
    ],
    linkLabel: "The ride",
  },
  haram: {
    heading: "Getting to the Haram",
    text: "The streets closest to Al-Masjid al-Haram are often closed to cars, especially around prayer times, and the same applies near the Prophet's Mosque in Madinah. The driver takes you to your hotel where cars are allowed, or to the nearest open point, and you walk the last few minutes. Staying further out in Aziziyah, Shoqiyah or Awali? Short hotel-to-Haram rides cover the daily trips.",
    link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to Haram rides" },
    photo: "abraj" as Pk,
  },
  families: {
    heading: "Travelling with parents or children",
    items: [
      { t: "Elderly parents", text: "Tell us about a wheelchair or walker and we send a car with room for it." },
      { t: "Children", text: "Child seats can be requested: tell us how many and the children's ages." },
      { t: "Zamzam and bags", text: "Families carry more on the way home. Count the bags and Zamzam containers so the right car comes." },
      { t: "Prayer and rest stops", text: "On the long Makkah–Madinah drives, stop whenever you need to." },
    ],
  },
  seasons: {
    heading: "Book early for the busy weeks",
    text: "Ramadan, especially the last ten nights, and the school holidays are the busiest times for Umrah. Send your plan as soon as your flights and hotels are booked, and we'll set every ride around them.",
  },
  send: {
    heading: "What to send us",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: ["Arrival and departure flights", "Hotel names in Makkah and Madinah, with dates", "How many people and bags, and any wheelchair", "Which visits you want, and on which day", "Child seats, with the children's ages"],
  },
  chips: [
    { href: "/ziyarat-taxi-service", label: "Ziyarat tours" },
    { href: "/hajj-transport-service", label: "Hajj transport" },
    { href: "/airport-transfer/jeddah-airport", label: "Jeddah Airport transfers" },
    { href: "/airport-transfer/madinah-airport", label: "Madinah Airport transfers" },
    { href: "/taxi-service/makkah", label: "Makkah taxi" },
    { href: "/taxi-service/madinah", label: "Madinah taxi" },
  ],
  cta: { heading: "Book Your Umrah Transport", text: "Send your flights, hotels and dates, how many people and bags, and the visits you want. We reply with a price for every ride." },
};

export const UTS_FAQS: Faq[] = [
  { question: "How much does Umrah transport cost for the whole trip?", answer: "A typical trip of Jeddah Airport to Makkah, Makkah Ziyarat, Makkah to Madinah, Madinah Ziyarat and Madinah to Jeddah Airport comes to about SAR 1,590 in a sedan or SAR 2,140 in a 7-seat car, including the SAR 90 airport parking. These are starting prices for the whole car; we confirm yours when you book." },
  { question: "How much is a taxi from Jeddah Airport to Makkah?", answer: "From SAR 300 for a sedan, SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car, plus SAR 90 airport parking for Umrah travellers." },
  { question: "How much is a taxi from Makkah to Madinah?", answer: "From SAR 350 for a sedan and SAR 450 for a van, for the whole car, hotel to hotel. It's about 436 km, roughly 4¾ hours of driving." },
  { question: "How much is Ziyarat with a driver?", answer: "From SAR 250 for up to 3 hours in a sedan or SAR 400 in a full-size SUV; a full day of 6–8 hours from SAR 600 or SAR 1,000. Makkah and Madinah Ziyarat have the same prices." },
  { question: "Can I book all my Umrah rides at once?", answer: "Yes. Build your trip on this page and send it on WhatsApp, or send your flights, hotels and dates, and we price every ride together. You can still book a single ride." },
  { question: "Do you stop at the miqat?", answer: "Yes, when your road passes one: Dhul Hulaifah from Madinah, and Qarn al-Manazil or Wadi Muharram from Taif. Tell us when you book." },
  { question: "Can you drive us right up to the Haram?", answer: "The streets closest to the Haram are often closed to cars. We take you to your hotel where cars are allowed, or to the nearest open point." },
  { question: "Which cars do you have?", answer: "Sedans for up to 3 passengers, a Hyundai Staria, vans and GMC Yukons for up to 7, and a Toyota HiAce for up to 11. Tell us your group and bags and we suggest one." },
  { question: "Do you collect late at night?", answer: "Yes, we run 24 hours a day, including night arrivals at Jeddah and Madinah airports." },
];

export const UTS_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like prices for my Umrah transport. My dates, flights and hotels:",
  waLabel: "Prefer WhatsApp?",
  k: { builder: "Plan and price", orders: "Itineraries", legs: "Every ride", miqat: "Miqat", haram: "The Haram", families: "Families", seasons: "Seasons", send: "Checklist", booking: "Booking", faq: "Questions", more: "More" },
  faqTitle: "Umrah taxi questions",
  form: { serviceType: "Umrah Transfer", route: "Umrah trip", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", message: "Your flights, hotels in Makkah and Madinah, dates, passengers, bags, visits you want" },
};

export const UTS_UI_AR: typeof UTS_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة أسعار النقل لرحلة عمرتي. التواريخ والرحلات الجوية والفنادق:",
  waLabel: "تفضّل واتساب؟",
  k: { builder: "خطط واعرف السعر", orders: "خطط الرحلة", legs: "كل المشاوير", miqat: "الميقات", haram: "الحرم", families: "العائلات", seasons: "المواسم", send: "قائمة التحقق", booking: "الحجز", faq: "أسئلة", more: "المزيد" },
  faqTitle: "أسئلة عن تاكسي العمرة",
  form: { serviceType: "نقل العمرة", route: "Umrah trip", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", message: "رحلاتك الجوية، فنادقك في مكة والمدينة، التواريخ، عدد الركاب، الحقائب، الزيارات التي تريدها" },
};

export const UTS_PHOTOS_AR: typeof UTS_PHOTOS = {
  hero: { ...UTS_PHOTOS.hero, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  t1: { ...UTS_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  gate: { ...UTS_PHOTOS.gate, alt: "قوس بوابة مكة (بوابة القرآن) فوق الطريق السريع عند مدخل مكة من جهة جدة", caption: "بوابة مكة على طريق جدة" },
  marwa: { ...UTS_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  abraj: { ...UTS_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  night: { ...UTS_PHOTOS.night, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  arches: { ...UTS_PHOTOS.arches, alt: "صفوف من الأقواس المنقوشة والفوانيس المعلقة داخل المسجد الحرام في مكة", caption: "أقواس داخل المسجد الحرام" },
  nabawi: { ...UTS_PHOTOS.nabawi, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  nabawiGate: { ...UTS_PHOTOS.nabawiGate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  quba: { ...UTS_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  uhud: { ...UTS_PHOTOS.uhud, alt: "منحدرات جبل أحد الحمراء البنية فوق ساحة مرصوفة يسير فيها الزوار", caption: "جبل أحد" },
  dhul: { ...UTS_PHOTOS.dhul, alt: "المدخل المقوّس الأبيض والمئذنتان لمسجد ذي الحليفة (أبيار علي) مع النخيل والسيارات أمامه", caption: "مسجد الميقات في ذي الحليفة (أبيار علي)" },
  medAirport: { ...UTS_PHOTOS.medAirport, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلتها البيضاء على شكل سعف النخيل فوق واجهة زجاجية", caption: "مطار الأمير محمد بن عبدالعزيز الدولي (MED)" },
  hada: { ...UTS_PHOTOS.hada, alt: "طريق يتعرج عبر وادٍ عميق بين سلاسل جبلية ضبابية على جرف الهدا", caption: "الطريق صعودًا عبر جبال الهدا" },
};

export const UTS_AR: typeof UTS = {
  h1: "تاكسي العمرة: كل مشاوير عمرتك",
  kicker: "مكة · المدينة · مطار جدة · الزيارات",
  intro:
    "رحلة العمرة خمسة أو ستة مشاوير متتالية بالسيارة: المطار، والفندق، والزيارات، والمدينة، ورحلة العودة. خطط لها كلها هنا، واطّلع على السعر أولًا بأول، وأرسل خطتك كاملة إلينا عبر واتساب في رسالة واحدة.",
  summary:
    "نقل خاص للعمرة في السعودية، بسعر لكل مشوار وللسيارة كاملة. من مطار جدة إلى فندقك في مكة من 300 ريال للسيدان، ويُضاف 90 ريالًا رسوم موقف المطار لمسافري العمرة؛ ومن مكة إلى المدينة من 350 ريالًا؛ ومن المدينة إلى مطار جدة من 350 ريالًا؛ والزيارات في مكة أو المدينة من 250 ريالًا حتى 3 ساعات. والرحلة المعتادة (المطار، وزيارات مكة، ومن مكة إلى المدينة، وزيارات المدينة، والعودة إلى المطار) تبلغ نحو 1,590 ريالًا بالسيدان أو 2,140 ريالًا بفان أو دفع رباعي بسبعة مقاعد. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من المطار إلى مكة من", value: "300 ريال", note: "+ 90 ريالًا رسوم موقف المطار لمسافري العمرة" },
  stats: [
    { v: "300 ريال", s: "من مطار جدة إلى مكة، يبدأ من" },
    { v: "350 ريالًا", s: "من مكة إلى المدينة، يبدأ من" },
    { v: "250 ريالًا", s: "زيارات حتى 3 ساعات، تبدأ من" },
    { v: "24/7", s: "ومنها الوصول ليلًا" },
  ],
  builder: {
    heading: "خطط لرحلة عمرتك",
    intro: "ضع علامة على المشاوير التي تحتاجها واختر حجم السيارة. يتحدث الإجمالي أولًا بأول؛ أرسل الخطة إلينا ونؤكد لك كل مشوار.",
    legs: LEGS_AR,
    sizeLabel: "حجم السيارة",
    sedan: "سيدان، حتى 3 ركاب",
    family: "حتى 7 مقاعد",
    familyNote: "هيونداي ستاريا أو فان، أو دفع رباعي كبير للزيارات",
    totalLabel: "رحلتك تبدأ من",
    askLabel: "اسألنا",
    askNote: "المشاوير المعلّمة «اسألنا» نحدد سعرها حين ترسل الخطة.",
    sendLabel: "أرسل هذه الخطة عبر واتساب",
    waIntro: "مرحبًا، أرغب في معرفة أسعار رحلة عمرتي. حجم السيارة:",
    waRides: "المشاوير:",
    waTotal: "الإجمالي الابتدائي الظاهر في موقعكم:",
    waEnd: "التواريخ والرحلات الجوية والفنادق:",
    currency: "ريال",
    open: "التفاصيل",
    resetTypical: "الرحلة المعتادة",
    clear: "مسح",
    foot: "أسعار تبدأ منها للسيارة كاملة في اتجاه واحد. نؤكد لك السعر الدقيق عند الحجز.",
  },
  orders: {
    heading: "طريقتان للرحلة",
    intro: "تسير أغلب رحلات العمرة على أحد هذين الترتيبين. والفرق في مكان البداية ومكان الإحرام.",
    a: {
      name: "مكة أولًا",
      steps: ["الهبوط في مطار جدة محرمًا", "فندقك في مكة وأداء العمرة", "زيارات مكة في صباح فارغ", "من مكة إلى المدينة", "زيارات المدينة", "العودة جوًا من المدينة أو جدة"],
      link: { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "البداية: من مطار جدة إلى مكة" },
      photo: "marwa",
    },
    b: {
      name: "المدينة أولًا",
      steps: ["الهبوط في مطار المدينة أو جدة", "فندقك في المدينة والزيارات", "الإحرام من ذي الحليفة عند الخروج", "من المدينة إلى مكة وأداء العمرة", "زيارات مكة", "العودة جوًا من جدة"],
      link: { href: "/routes/madinah-to-makkah", label: "المشوار الأهم: من المدينة إلى مكة" },
      photo: "nabawi",
    },
  },
  legsSection: {
    heading: "كل مشوار وسعره",
    intro: "السعر الابتدائي للسيدان وللسيارة ذات السبعة مقاعد، للسيارة كاملة في اتجاه واحد. كل بطاقة تفتح الصفحة الكاملة لذلك المشوار.",
    sedanLabel: "سيدان",
    familyLabel: "7 مقاعد",
    ask: "اسألنا",
  },
  miqat: {
    heading: "أي ميقات على أي طريق؟",
    intro: "مكان الإحرام يعتمد على طريقة وصولك. هذا دليل عام؛ وللأحكام الشرعية اسأل عالمك أو مرشد مجموعتك.",
    rows: [
      { from: "القدوم جوًا إلى جدة", miqat: "على متن الطائرة قبل أن تحاذي الميقات", text: "وتنبّه كثير من شركات الطيران عند اقترابه. ثم تتجه السيارة من المطار مباشرة إلى مكة.", href: "/makkah/jeddah-airport-to-makkah-umrah" },
      { from: "القدوم من المدينة", miqat: "ذو الحليفة (أبيار علي)", text: "على بعد نحو 14 كم من المسجد النبوي، وتتوقف السيارة هناك عند الطلب.", href: "/routes/madinah-to-makkah" },
      { from: "القدوم من الطائف", miqat: "قرن المنازل (السيل الكبير) أو وادي محرم", text: "حسب الطريق؛ أخبرنا عند الحجز ونتوقف.", href: "/routes/taif-airport-to-makkah" },
      { from: "السكن أو الإقامة في جدة", miqat: "عمومًا من مكانك", text: "تقع جدة داخل حدود المواقيت.", href: "/routes/jeddah-to-makkah" },
    ],
    linkLabel: "المشوار",
  },
  haram: {
    heading: "الوصول إلى الحرم",
    text: "الشوارع الأقرب إلى المسجد الحرام كثيرًا ما تُغلق أمام السيارات، خصوصًا قرب أوقات الصلاة، وكذلك قرب المسجد النبوي في المدينة. يوصلك السائق إلى فندقك حيث يُسمح للسيارات، أو إلى أقرب نقطة مفتوحة، وتكون الدقائق الأخيرة سيرًا على الأقدام. تقيم أبعد في العزيزية أو الششة أو العوالي؟ مشاوير الفندق إلى الحرم القصيرة تكفي للتنقل اليومي.",
    link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "مشاوير من الفندق إلى الحرم" },
    photo: "abraj",
  },
  families: {
    heading: "السفر مع الوالدين أو الأطفال",
    items: [
      { t: "الوالدان كبار السن", text: "أخبرنا بوجود كرسي متحرك أو مشاية ونرسل سيارة تتسع له." },
      { t: "الأطفال", text: "يمكن طلب مقاعد الأطفال: أخبرنا بعددها وبأعمار الأطفال." },
      { t: "ماء زمزم والحقائب", text: "تحمل العائلات أكثر في طريق العودة. عُدّ الحقائب وعبوات زمزم لتصل السيارة المناسبة." },
      { t: "التوقف للصلاة والراحة", text: "في المشاوير الطويلة بين مكة والمدينة، توقف متى احتجت." },
    ],
  },
  seasons: {
    heading: "احجز مبكرًا في الأسابيع المزدحمة",
    text: "رمضان، وخصوصًا العشر الأواخر، والإجازات المدرسية هي أكثر أوقات العمرة ازدحامًا. أرسل خطتك بمجرد حجز رحلاتك وفنادقك، ونرتب كل مشوار حولها.",
  },
  send: {
    heading: "ما ترسله لنا",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: ["رحلات الوصول والمغادرة", "أسماء الفنادق في مكة والمدينة مع التواريخ", "عدد الأشخاص والحقائب، وأي كرسي متحرك", "الزيارات التي تريدها وفي أي يوم", "مقاعد الأطفال مع أعمار الأطفال"],
  },
  chips: [
    { href: "/ziyarat-taxi-service", label: "جولات الزيارات" },
    { href: "/hajj-transport-service", label: "نقل الحج" },
    { href: "/airport-transfer/jeddah-airport", label: "التوصيل من وإلى مطار جدة" },
    { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة" },
    { href: "/taxi-service/makkah", label: "تاكسي مكة" },
    { href: "/taxi-service/madinah", label: "تاكسي المدينة" },
  ],
  cta: { heading: "احجز نقل عمرتك", text: "أرسل رحلاتك الجوية وفنادقك وتواريخك، وعدد الأشخاص والحقائب، والزيارات التي تريدها، ونرد عليك بسعر كل مشوار." },
};

export const UTS_FAQS_AR: Faq[] = [
  { question: "كم تكلفة النقل لرحلة العمرة كاملة؟", answer: "الرحلة المعتادة (من مطار جدة إلى مكة، وزيارات مكة، ومن مكة إلى المدينة، وزيارات المدينة، ومن المدينة إلى مطار جدة) تبلغ نحو 1,590 ريالًا بالسيدان أو 2,140 ريالًا بسيارة سبعة مقاعد، شاملة 90 ريالًا رسوم موقف المطار. هذه أسعار تبدأ منها للسيارة كاملة، ونؤكد سعرك عند الحجز." },
  { question: "كم سعر التاكسي من مطار جدة إلى مكة؟", answer: "من 300 ريال للسيدان، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة، ويُضاف 90 ريالًا رسوم موقف المطار لمسافري العمرة." },
  { question: "كم سعر التاكسي من مكة إلى المدينة؟", answer: "من 350 ريالًا للسيدان و450 ريالًا للفان، للسيارة كاملة من الفندق إلى الفندق. المسافة نحو 436 كم، أي قرابة 4 ساعات و45 دقيقة من القيادة." },
  { question: "كم سعر الزيارات مع سائق؟", answer: "من 250 ريالًا حتى 3 ساعات بالسيدان أو 400 ريال بسيارة دفع رباعي كبيرة؛ واليوم الكامل من 6 إلى 8 ساعات من 600 ريال أو 1,000 ريال. وأسعار زيارات مكة والمدينة واحدة." },
  { question: "هل يمكنني حجز كل مشاوير العمرة مرة واحدة؟", answer: "نعم. خطط لرحلتك في هذه الصفحة وأرسلها عبر واتساب، أو أرسل رحلاتك وفنادقك وتواريخك، ونسعّر كل المشاوير معًا. ويمكنك حجز مشوار واحد أيضًا." },
  { question: "هل تتوقفون عند الميقات؟", answer: "نعم، حين يمر طريقك بأحدها: ذو الحليفة من المدينة، وقرن المنازل أو وادي محرم من الطائف. أخبرنا عند الحجز." },
  { question: "هل توصلوننا إلى الحرم مباشرة؟", answer: "الشوارع الأقرب إلى الحرم كثيرًا ما تكون مغلقة أمام السيارات. نوصلك إلى فندقك حيث يُسمح للسيارات، أو إلى أقرب نقطة مفتوحة." },
  { question: "ما السيارات المتوفرة لديكم؟", answer: "سيدان حتى 3 ركاب، وهيونداي ستاريا وفانات وجي إم سي يوكن حتى 7، وتويوتا هايس حتى 11. أخبرنا بعدد مجموعتك وحقائبك ونقترح السيارة المناسبة." },
  { question: "هل تستقبلون في وقت متأخر من الليل؟", answer: "نعم، نعمل على مدار الساعة، ومنه الوصول ليلًا إلى مطاري جدة والمدينة." },
];
