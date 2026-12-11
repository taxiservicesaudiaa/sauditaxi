import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";

/**
 * /routes/jeddah-to-madinah and its Arabic page — copy for components/routes/JeddahMadinahRouteView.tsx
 * (rebuilt again 11 Dec 2026, with prices and Arabic; first rebuilt in report 92). Traveller questions this page
 * answers: how far, how long, how much; where in Jeddah you collect me; which road (with a map); where in
 * Madinah you drop me; Madinah first or Makkah first and where ihram fits in; car or Haramain train.
 * The airport variant (/routes/jeddah-airport-to-madinah, data/jeddah-airport-to-madinah-route.ts) covers landing
 * at JED, the Umrah parking supplement and terminals; FAQs do not repeat between the two.
 *
 * PRICES (data/route-vehicle-fares.ts; partner rate sheet Dec 2026, Jeddah ⇄ Madinah, Makkah = Jeddah): Camry 350 ·
 *   Hyundai Staria/H1 van 450 · Toyota Fortuner 600 · GMC Yukon 1,000. SAR, whole car, one way, starting prices.
 *   +90 SAR airport parking only for Umrah travellers collected at Jeddah Airport (mentioned on the airport card).
 * OWNER: 24/7; stops wherever the client asks; NO overnight stays; drivers speak Arabic and Urdu. JED: no flight
 *   tracking, name board, arrivals-hall meeting, free waiting or luggage help; meeting point confirmed individually.
 * Routing (OSRM, 11 Dec 2026) to the Prophet's Mosque (24.4672, 39.6112): Tahlia St 403.4 km / 4.5 h free-flow ·
 *   Al-Balad 410.2 · North Corniche 394.5 · Obhur 387.2 · Al-Hamdaniyah 385.0 · KAIA Terminal 1 397.4 ·
 *   Al-Sulimaniyah station 411.1 · Masjid al-Haram, Makkah 436.1 (441 the other way).
 *   Road from Tahlia: Madinah Road (Route 271) from km 3, Highway 5 north from km 30, link road east near Thuwal at
 *   km 87, Hijrah road / Route 15 from km 100 into Madinah, passing Dhul Hulaifah ≈14 km before the Mosque.
 *   No toll sections. MAP_* points: OSRM route geometry sampled to 90 points (lon, lat), 1 Dec 2026.
 * Haramain railway (sar.hhr.sa): stations Al-Sulimaniyah (Jeddah), Jeddah Airport, KAEC, Madinah; Madinah station
 *   (OSM 24.4723, 39.6996) is ≈9 km in a straight line east of the Prophet's Mosque.
 * NOT stated: fixed prices, flight tracking, meet-and-greet, luggage help, arrival-time guarantees, train times or
 *   fares, English-speaking drivers.
 */

export const JMD_PATH = "/routes/jeddah-to-madinah";
export const JMD_REVIEWED = "2026-12-11";

export const MAP_CITY: [number, number][] = [[39.163,21.553],[39.174,21.556],[39.17,21.569],[39.161,21.594],[39.154,21.621],[39.149,21.638],[39.131,21.666],[39.121,21.717],[39.15,21.762],[39.134,21.787],[39.117,21.809],[39.125,21.863],[39.122,21.913],[39.13,21.938],[39.124,21.971],[39.117,22.078],[39.116,22.22],[39.126,22.273],[39.162,22.284],[39.2,22.28],[39.229,22.281],[39.236,22.298],[39.271,22.317],[39.302,22.333],[39.324,22.356],[39.33,22.378],[39.348,22.408],[39.37,22.433],[39.418,22.437],[39.496,22.484],[39.543,22.488],[39.571,22.496],[39.596,22.523],[39.621,22.562],[39.634,22.593],[39.646,22.627],[39.681,22.681],[39.728,22.709],[39.786,22.777],[39.819,22.82],[39.862,22.856],[39.887,22.893],[39.901,22.93],[39.91,22.953],[39.919,22.999],[39.943,23.052],[39.956,23.085],[39.95,23.126],[39.953,23.177],[39.951,23.228],[39.942,23.261],[39.926,23.3],[39.925,23.321],[39.918,23.339],[39.894,23.38],[39.865,23.427],[39.864,23.466],[39.868,23.503],[39.871,23.534],[39.861,23.557],[39.835,23.586],[39.807,23.645],[39.794,23.699],[39.753,23.746],[39.705,23.769],[39.648,23.811],[39.621,23.861],[39.576,23.92],[39.563,23.948],[39.565,23.969],[39.556,24.001],[39.552,24.031],[39.571,24.044],[39.601,24.06],[39.597,24.092],[39.57,24.137],[39.566,24.187],[39.56,24.242],[39.563,24.292],[39.557,24.333],[39.554,24.363],[39.543,24.394],[39.553,24.418],[39.576,24.43],[39.603,24.436],[39.593,24.449],[39.594,24.455],[39.601,24.461],[39.609,24.463],[39.611,24.467]];
export const MAP_AIRPORT: [number, number][] = [[39.172,21.667],[39.18,21.663],[39.182,21.656],[39.2,21.657],[39.205,21.653],[39.202,21.702],[39.171,21.78],[39.14,21.786],[39.121,21.798],[39.12,21.841],[39.123,21.899],[39.129,21.929],[39.124,21.955],[39.121,22.033],[39.114,22.16],[39.119,22.257],[39.138,22.286],[39.183,22.281],[39.219,22.276],[39.23,22.285],[39.245,22.303],[39.287,22.324],[39.313,22.339],[39.331,22.363],[39.333,22.389],[39.354,22.421],[39.388,22.434],[39.455,22.453],[39.512,22.482],[39.548,22.49],[39.578,22.5],[39.601,22.532],[39.624,22.57],[39.636,22.599],[39.647,22.631],[39.687,22.688],[39.735,22.714],[39.792,22.786],[39.821,22.823],[39.864,22.857],[39.891,22.897],[39.901,22.93],[39.91,22.953],[39.918,22.998],[39.943,23.05],[39.956,23.083],[39.952,23.12],[39.95,23.172],[39.953,23.224],[39.946,23.254],[39.932,23.294],[39.925,23.317],[39.92,23.331],[39.901,23.368],[39.872,23.414],[39.864,23.457],[39.866,23.493],[39.869,23.525],[39.867,23.546],[39.844,23.574],[39.818,23.616],[39.802,23.667],[39.775,23.73],[39.728,23.762],[39.669,23.79],[39.633,23.831],[39.604,23.879],[39.567,23.934],[39.565,23.957],[39.563,23.978],[39.551,24.016],[39.559,24.041],[39.582,24.043],[39.604,24.069],[39.593,24.098],[39.572,24.155],[39.561,24.201],[39.561,24.258],[39.561,24.302],[39.552,24.344],[39.554,24.367],[39.544,24.402],[39.556,24.419],[39.578,24.431],[39.603,24.436],[39.592,24.452],[39.594,24.455],[39.602,24.461],[39.609,24.463],[39.611,24.467]];
export const MAP_POINTS = {
  jeddah: { lon: 39.1628, lat: 21.5527 },
  airport: { lon: 39.1712, lat: 21.6673 },
  thuwal: { lon: 39.1331, lat: 22.282 },
  dhul: { lon: 39.5436, lat: 24.4136 },
  madinah: { lon: 39.6112, lat: 24.4672 },
};

export const JMD_PHOTOS = {
  hero: MED_PHOTOS.aerial,
  plaza: MED_PHOTOS.plaza,
  gate: MP.nabawiGate,
  quba: MED_PHOTOS.quba,
  uhud: MED_PHOTOS.uhud,
  tahlia: MJ_PHOTOS.tahlia,
  balad: MP.alBalad,
  corniche: MP.jeddahCorniche,
  kaia: JPORT_PHOTOS.t1,
  abraj: MP.abraj,
  dhul: MP.dhulHulaifah,
  train: MP.train,
};
type Pk = keyof typeof JMD_PHOTOS;

export const JMD = {
  h1: "Jeddah to Madinah by Private Car",
  kicker: "To the city of the Prophet ﷺ",
  summary:
    "Jeddah to Madinah is about 403 km by road from central Jeddah to the Prophet's Mosque, around 4½ hours of driving before stops. A private car costs from SAR 350 one way for a Toyota Camry (whole car), SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. Available 24/7, with pickup anywhere in Jeddah, at Jeddah Airport or at your Makkah hotel, and drop-off at your hotel in Madinah.",
  intro:
    "From your door in Jeddah to your hotel by the Prophet's Mosque. One car for your family and your bags, leaving when you're ready, stopping when you ask.",
  price: { label: "From", value: "SAR 350", note: "Toyota Camry · whole car · one way" },
  formTitle: "Get your Jeddah to Madinah price",
  starts: {
    heading: "Three places to start, one price",
    items: [
      { name: "Anywhere in Jeddah", km: "≈385–410 km", photo: "tahlia" as Pk, text: "Hotel, home or office. North Jeddah is closest because the road leaves the city northwards.", link: null as null | { href: string; label: string } },
      { name: "Jeddah Airport", km: "≈397 km", photo: "kaia" as Pk, text: "Landing and going straight to Madinah? Umrah travellers collected at the airport add SAR 90 for airport parking.", link: { href: "/routes/jeddah-airport-to-madinah", label: "Jeddah Airport to Madinah" } },
      { name: "Your hotel in Makkah", km: "≈436 km", photo: "abraj" as Pk, text: "Umrah done and Madinah next? Same starting price from Makkah.", link: { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" } },
    ],
  },
  districts: {
    heading: "From your part of Jeddah",
    intro: "Road distance to the Prophet's Mosque:",
    rows: [
      { name: "Al-Hamdaniyah and the north-east", km: "≈385 km" },
      { name: "Obhur", km: "≈387 km" },
      { name: "North Corniche", km: "≈395 km" },
      { name: "Tahlia Street, central Jeddah", km: "≈403 km" },
      { name: "Al-Balad, the old town", km: "≈410 km" },
    ],
  },
  road: {
    heading: "The road north",
    intro: "Out of Jeddah along the coast, then inland on the Hijrah road all the way to Madinah. Distances from central Jeddah:",
    stops: [
      { km: "0", title: "Central Jeddah", text: "Tahlia Street, then north on Madinah Road." },
      { km: "≈30", title: "Highway 5, along the coast", text: "North past Obhur and the airport for about 57 km." },
      { km: "≈87", title: "East near Thuwal", text: "A short link road turns inland." },
      { km: "≈100", title: "The Hijrah road (Route 15)", text: "Almost 270 km of open desert and black lava hills." },
      { km: "≈389", title: "Dhul Hulaifah", text: "You pass the miqat mosque as you reach Madinah." },
      { km: "≈403", title: "The Prophet's Mosque", text: "Into the Central Area and your hotel." },
    ],
    tolls: "The routing data we checked shows no toll sections. Stop wherever you like for prayer, food or rest; we don't plan overnight stays.",
    map: { title: "Route map: Jeddah to Madinah", desc: "The road route from central Jeddah and from Jeddah Airport north along the coast and inland to the Prophet's Mosque in Madinah, about 400 km.", sea: "Red Sea", road: "Route 15", city: "Central Jeddah", airport: "JED Airport", thuwal: "Thuwal", madinah: "Madinah", km50: "50 km", n: "N", lCity: "From central Jeddah", lAir: "From the airport", src: "Drawn from routing data (OSRM)" },
  },
  arrive: {
    heading: "Arriving in Madinah",
    intro: "Give us the hotel name. Most pilgrims stay in the Central Area around the Prophet's Mosque; if a car can't reach your entrance, we agree the nearest drop-off point with you.",
    items: [
      { name: "Central Area hotels", photo: "gate" as Pk, text: "Hotels around the Prophet's Mosque, the drop-off for most of our passengers." },
      { name: "Elsewhere in Madinah", photo: "plaza" as Pk, text: "Hotels, flats and homes anywhere in the city, quoted to the exact address." },
      { name: "Ziyarat once you're settled", photo: "quba" as Pk, text: "Quba Mosque, Mount Uhud and the other sites are separate trips from your hotel." },
    ],
    ziyarat: { href: "/ziyarat-taxi-service", label: "Ziyarat tours" },
  },
  order: {
    heading: "Madinah first, Makkah later?",
    text: "Some pilgrims who land in Jeddah visit Madinah first and perform Umrah afterwards. If that's your plan, you usually travel to Madinah without ihram and put it on later at Dhul Hulaifah, the miqat on the road out of Madinah towards Makkah. When you're ready, book the onward trip and the driver stops there for you.",
    link: { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah, with the miqat stop" },
  },
  train: {
    heading: "Private car or the Haramain train?",
    intro: "The Haramain High Speed Railway links Jeddah and Madinah, with stations at Al-Sulimaniyah in the city and at Jeddah Airport.",
    car: [
      "Your Jeddah door to your Madinah hotel, with no station at either end.",
      "Everyone and every bag stays in one vehicle.",
      "Leave at any hour and stop where you like.",
    ],
    train: [
      "Madinah station is about 9 km from the Prophet's Mosque, so you need another ride to your hotel.",
      "In Jeddah you first need to reach the station.",
      "Suits light travellers whose timetable and tickets fit their plans.",
    ],
    note: "Check current timetables, fares and luggage rules with the railway.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official)" },
  },
  plan: {
    heading: "Before you set off",
    items: [
      { title: "Hotel name, not just the city", text: "We plan the drop-off to the right entrance in the Central Area." },
      { title: "People and bags", text: "On this route the van (up to 7 people) starts at SAR 450, below the Fortuner at SAR 600." },
      { title: "Leaving time", text: "We drive 24/7. Leave Jeddah at 7 in the morning and, with a short stop, you're in Madinah around midday." },
      { title: "Stops", text: "Tell the driver whenever you want to stop for prayer, food or a rest." },
    ],
  },
  related:
    "Landing first? Book [Jeddah Airport to Madinah](/routes/jeddah-airport-to-madinah). Coming back later? [Madinah to Jeddah](/routes/madinah-to-jeddah) and [Madinah to Jeddah Airport](/routes/madinah-to-jeddah-airport) are the return trips. Going to Makkah afterwards? See [Madinah to Makkah](/routes/madinah-to-makkah). In Madinah there are [Ziyarat tours](/ziyarat-taxi-service) and [Madinah taxi](/cities/madinah).",
  steps: [
    { title: "Send the trip", text: "Your Jeddah pickup, Madinah hotel, date, passengers and bags." },
    { title: "Choose the car", text: "From SAR 350 for a sedan to SAR 1,000 for a GMC Yukon." },
    { title: "Get the price", text: "We confirm the car, the pickup time and your price." },
    { title: "Travel", text: "The driver collects you at the agreed time and place." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Jeddah to Madinah Car", text: "Send your Jeddah pickup, Madinah hotel, date, passengers and bags. We reply with your car and price." },
};

export const JMD_FAQS: Faq[] = [
  { question: "How much is a private car from Jeddah to Madinah?", answer: "From SAR 350 one way for a Toyota Camry, SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. Each price is for the whole car, not per seat. We confirm your exact price when you book." },
  { question: "How far is Madinah from Jeddah?", answer: "About 403 km by road from Tahlia Street in central Jeddah to the Prophet's Mosque. From north Jeddah it's closer, about 385–395 km; from Al-Balad about 410 km." },
  { question: "How long does the drive take?", answer: "Around 4½ hours of driving before stops, mostly on the Hijrah road (Route 15)." },
  { question: "Do I need ihram for this trip?", answer: "Not if you're going to Madinah first. Pilgrims who visit Madinah before Umrah put on ihram later at Dhul Hulaifah, on the road from Madinah to Makkah." },
  { question: "Can you collect us from our hotel in Makkah instead?", answer: "Yes, at the same starting price. It's about 436 km from Masjid al-Haram to the Prophet's Mosque; see our Makkah to Madinah page." },
  { question: "Which car suits a family of six?", answer: "The Hyundai Staria or H1 van (from SAR 450) or the GMC Yukon (from SAR 1,000), both up to 7 passengers. Tell us how many bags you have." },
  { question: "Can the car reach our hotel near the Prophet's Mosque?", answer: "Usually, yes. If a car can't reach your hotel entrance, we agree the nearest drop-off point with you before the trip." },
  { question: "Is the Haramain train quicker?", answer: "It depends on where you start and finish. The train needs a ride to the Jeddah station and another from Madinah station, about 9 km from the Prophet's Mosque. A car takes you door to door with your bags." },
  { question: "Can we leave late at night?", answer: "Yes. We work 24/7, so you can leave Jeddah at any hour. We don't plan overnight stays on the way." },
];

export const JMD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Jeddah to Madinah. Jeddah pickup, Madinah hotel, date and passengers:",
  waLabel: "Prefer WhatsApp?",
  k: { starts: "Pickup", districts: "Distances", road: "The road", arrive: "Drop-off", order: "Umrah", train: "Car or train", plan: "Before you go", related: "Related trips", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah to Madinah questions",
  relatedTitle: "Other trips you might need",
  carTitle: "Private car",
  trainTitle: "Haramain train",
  thisPage: "You're on this page",
  km: "km",
  form: { serviceType: "Intercity Transfer", route: "Jeddah to Madinah", pickup: "Jeddah", dropoff: "Madinah", message: "Your Jeddah pickup, Madinah hotel, passengers, bags, child seats" },
};

export const JMD_UI_AR: typeof JMD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من جدة إلى المدينة المنورة. مكان الاستلام في جدة والفندق في المدينة والتاريخ وعدد الركاب:",
  waLabel: "تفضّل واتساب؟",
  k: { starts: "الاستلام", districts: "المسافات", road: "الطريق", arrive: "الوصول", order: "العمرة", train: "سيارة أم قطار", plan: "قبل الانطلاق", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من جدة إلى المدينة المنورة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  carTitle: "سيارة خاصة",
  trainTitle: "قطار الحرمين",
  thisPage: "أنت في هذه الصفحة",
  km: "كم",
  form: { serviceType: "نقل بين المدن", route: "Jeddah to Madinah", pickup: "Jeddah", dropoff: "Madinah", message: "مكان الاستلام في جدة، فندقك في المدينة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const JMD_PHOTOS_AR: typeof JMD_PHOTOS = {
  hero: { ...JMD_PHOTOS.hero, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
  plaza: { ...JMD_PHOTOS.plaza, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  gate: { ...JMD_PHOTOS.gate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  quba: { ...JMD_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  uhud: { ...JMD_PHOTOS.uhud, alt: "منحدرات جبل أحد الحمراء البنية فوق ساحة مرصوفة يسير فيها الزوار", caption: "جبل أحد" },
  tahlia: { ...JMD_PHOTOS.tahlia, alt: "شارع واسع تحفه النخيل في وسط جدة من الأعلى، مع السيارات والمباني الإدارية", caption: "شارع التحلية في وسط جدة" },
  balad: { ...JMD_PHOTOS.balad, alt: "بوابة تاريخية من الحجر المرجاني في جدة البلد", caption: "جدة البلد" },
  corniche: { ...JMD_PHOTOS.corniche, alt: "ممشى كورنيش جدة على البحر الأحمر", caption: "كورنيش جدة" },
  kaia: { ...JMD_PHOTOS.kaia, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  abraj: { ...JMD_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  dhul: { ...JMD_PHOTOS.dhul, alt: "المدخل المقوّس الأبيض والمئذنتان لمسجد ذي الحليفة (أبيار علي) مع النخيل والسيارات أمامه", caption: "مسجد الميقات في ذي الحليفة (أبيار علي)" },
  train: { ...JMD_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
};

export const JMD_AR: typeof JMD = {
  h1: "من جدة إلى المدينة المنورة بسيارة خاصة",
  kicker: "إلى مدينة النبي ﷺ",
  summary:
    "المسافة من جدة إلى المدينة المنورة نحو 403 كم بالطريق من وسط جدة إلى المسجد النبوي، أي قرابة 4 ساعات ونصف من القيادة قبل التوقفات. تبدأ أسعار السيارة الخاصة من 350 ريالًا للاتجاه الواحد لتويوتا كامري (السيارة كاملة)، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. متاحون على مدار الساعة، والاستلام من أي مكان في جدة أو من مطار جدة أو من فندقك في مكة، والتوصيل إلى فندقك في المدينة المنورة.",
  intro:
    "من بابك في جدة إلى فندقك بجوار المسجد النبوي. سيارة واحدة لعائلتك وحقائبك، تنطلق حين تكون جاهزًا وتتوقف متى طلبت.",
  price: { label: "يبدأ من", value: "350 ريالًا", note: "تويوتا كامري · السيارة كاملة · اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك من جدة إلى المدينة",
  starts: {
    heading: "ثلاث نقاط انطلاق بسعر واحد",
    items: [
      { name: "أي مكان في جدة", km: "نحو 385 إلى 410 كم", photo: "tahlia", text: "فندق أو منزل أو مكتب. شمال جدة هو الأقرب لأن الطريق يخرج من المدينة شمالًا.", link: null },
      { name: "مطار جدة", km: "نحو 397 كم", photo: "kaia", text: "وصلت وتتجه مباشرة إلى المدينة؟ يُضاف لمسافري العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار.", link: { href: "/routes/jeddah-airport-to-madinah", label: "من مطار جدة إلى المدينة" } },
      { name: "فندقك في مكة", km: "نحو 436 كم", photo: "abraj", text: "أنهيت العمرة والمدينة وجهتك التالية؟ بالسعر المبدئي نفسه من مكة.", link: { href: "/routes/makkah-to-madinah", label: "من مكة إلى المدينة" } },
    ],
  },
  districts: {
    heading: "من حيّك في جدة",
    intro: "المسافة بالطريق إلى المسجد النبوي:",
    rows: [
      { name: "الحمدانية وشمال شرق جدة", km: "نحو 385 كم" },
      { name: "أبحر", km: "نحو 387 كم" },
      { name: "الكورنيش الشمالي", km: "نحو 395 كم" },
      { name: "شارع التحلية، وسط جدة", km: "نحو 403 كم" },
      { name: "جدة البلد، المدينة القديمة", km: "نحو 410 كم" },
    ],
  },
  road: {
    heading: "الطريق شمالًا",
    intro: "الخروج من جدة بمحاذاة الساحل، ثم إلى الداخل عبر طريق الهجرة حتى المدينة المنورة. المسافات من وسط جدة:",
    stops: [
      { km: "0", title: "وسط جدة", text: "شارع التحلية، ثم شمالًا على طريق المدينة." },
      { km: "نحو 30", title: "الطريق 5 بمحاذاة الساحل", text: "شمالًا مرورًا بأبحر والمطار لمسافة نحو 57 كم." },
      { km: "نحو 87", title: "شرقًا قرب ثول", text: "طريق قصير يتجه إلى الداخل." },
      { km: "نحو 100", title: "طريق الهجرة (الطريق 15)", text: "قرابة 270 كم من الصحراء المفتوحة والحرّات السوداء." },
      { km: "نحو 389", title: "ذو الحليفة", text: "تمر بمسجد الميقات عند وصولك إلى المدينة." },
      { km: "نحو 403", title: "المسجد النبوي", text: "إلى المنطقة المركزية وفندقك." },
    ],
    tolls: "لم تُظهر بيانات المسار التي راجعناها أي رسوم طرق. توقف حيث تشاء للصلاة أو الطعام أو الراحة، ولا نخطط للمبيت.",
    map: { title: "خريطة الطريق من جدة إلى المدينة المنورة", desc: "مسار الطريق من وسط جدة ومن مطار جدة شمالًا بمحاذاة الساحل ثم إلى الداخل حتى المسجد النبوي في المدينة المنورة، نحو 400 كم.", sea: "البحر الأحمر", road: "الطريق 15", city: "وسط جدة", airport: "مطار جدة", thuwal: "ثول", madinah: "المدينة المنورة", km50: "50 كم", n: "ش", lCity: "من وسط جدة", lAir: "من المطار", src: "مرسومة من بيانات المسار (OSRM)" },
  },
  arrive: {
    heading: "الوصول إلى المدينة المنورة",
    intro: "أرسل لنا اسم الفندق. يقيم معظم الزوار في المنطقة المركزية حول المسجد النبوي؛ وإن تعذر وصول السيارة إلى مدخل فندقك نتفق معك على أقرب نقطة نزول.",
    items: [
      { name: "فنادق المنطقة المركزية", photo: "gate", text: "الفنادق حول المسجد النبوي، وهي وجهة معظم ركابنا." },
      { name: "في أي مكان آخر بالمدينة", photo: "plaza", text: "الفنادق والشقق والمنازل في أنحاء المدينة، بسعر محدد للعنوان." },
      { name: "الزيارات بعد أن تستقر", photo: "quba", text: "مسجد قباء وجبل أحد وغيرها رحلات منفصلة من فندقك." },
    ],
    ziyarat: { href: "/ziyarat-taxi-service", label: "جولات الزيارات" },
  },
  order: {
    heading: "المدينة أولًا ثم مكة؟",
    text: "بعض الزوار الذين يصلون إلى جدة يزورون المدينة أولًا ثم يؤدون العمرة بعد ذلك. إن كانت هذه خطتك فإنك تسافر عادةً إلى المدينة دون إحرام، ثم تُحرم لاحقًا من ذي الحليفة، الميقات على طريق الخروج من المدينة إلى مكة. وحين تكون جاهزًا احجز الرحلة التالية ويتوقف لك السائق هناك.",
    link: { href: "/routes/madinah-to-makkah", label: "من المدينة إلى مكة مع التوقف عند الميقات" },
  },
  train: {
    heading: "سيارة خاصة أم قطار الحرمين؟",
    intro: "يربط قطار الحرمين السريع جدة بالمدينة المنورة، وله محطة في السليمانية داخل جدة وأخرى في مطار جدة.",
    car: [
      "من بابك في جدة إلى فندقك في المدينة، دون محطات في البداية أو النهاية.",
      "جميع الركاب والحقائب في مركبة واحدة.",
      "انطلق في أي ساعة وتوقف حيث تشاء.",
    ],
    train: [
      "تبعد محطة المدينة نحو 9 كم عن المسجد النبوي، فتحتاج إلى وسيلة أخرى إلى فندقك.",
      "وفي جدة تحتاج أولًا إلى الوصول إلى المحطة.",
      "يناسب المسافرين بأمتعة خفيفة إذا ناسبتهم المواعيد والتذاكر.",
    ],
    note: "تحقق من المواعيد والأسعار وقواعد الأمتعة الحالية لدى قطار الحرمين.",
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  plan: {
    heading: "قبل الانطلاق",
    items: [
      { title: "اسم الفندق لا المدينة فقط", text: "لنخطط للنزول عند المدخل الصحيح في المنطقة المركزية." },
      { title: "الركاب والحقائب", text: "في هذا المسار يبدأ سعر الفان (حتى 7 ركاب) من 450 ريالًا، أقل من الفورتشنر بـ600 ريال." },
      { title: "وقت الانطلاق", text: "نعمل على مدار الساعة. إن غادرت جدة في السابعة صباحًا فستصل إلى المدينة قرابة الظهر مع توقف قصير." },
      { title: "التوقفات", text: "أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
    ],
  },
  related:
    "تصل جوًا أولًا؟ احجز [من مطار جدة إلى المدينة](/routes/jeddah-airport-to-madinah). ستعود لاحقًا؟ رحلتا العودة هما [من المدينة المنورة إلى جدة](/routes/madinah-to-jeddah) و[من المدينة إلى مطار جدة](/routes/madinah-to-jeddah-airport). متجه إلى مكة بعدها؟ راجع [من المدينة إلى مكة](/routes/madinah-to-makkah). وفي المدينة تجد [جولات الزيارات](/ziyarat-taxi-service) و[تاكسي المدينة المنورة](/cities/madinah).",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في جدة، فندقك في المدينة، التاريخ، عدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "من 350 ريالًا للسيدان حتى 1,000 ريال لجي إم سي يوكن." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر." },
    { title: "انطلق", text: "يستقبلك السائق في الوقت والمكان المتفق عليهما." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من جدة إلى المدينة المنورة", text: "أرسل مكان الاستلام في جدة، وفندقك في المدينة، والتاريخ، وعدد الركاب والحقائب. نرد عليك بالسيارة والسعر." },
};

export const JMD_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من جدة إلى المدينة المنورة؟", answer: "يبدأ من 350 ريالًا للاتجاه الواحد لتويوتا كامري، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. السعر للسيارة كاملة لا للمقعد، ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم المسافة بين جدة والمدينة المنورة؟", answer: "نحو 403 كم بالطريق من شارع التحلية في وسط جدة إلى المسجد النبوي. ومن شمال جدة أقرب، بين 385 و395 كم تقريبًا، ومن جدة البلد نحو 410 كم." },
  { question: "كم تستغرق الرحلة بالسيارة؟", answer: "قرابة 4 ساعات ونصف من القيادة قبل التوقفات، معظمها على طريق الهجرة (الطريق 15)." },
  { question: "هل أحتاج إلى الإحرام في هذه الرحلة؟", answer: "لا إن كنت متجهًا إلى المدينة أولًا. من يزور المدينة قبل العمرة يُحرم لاحقًا من ذي الحليفة على طريق المدينة إلى مكة." },
  { question: "هل يمكن استلامنا من فندقنا في مكة بدلًا من جدة؟", answer: "نعم، بالسعر المبدئي نفسه. المسافة نحو 436 كم من المسجد الحرام إلى المسجد النبوي؛ راجع صفحة من مكة إلى المدينة." },
  { question: "أي سيارة تناسب عائلة من ستة أشخاص؟", answer: "فان هيونداي ستاريا أو H1 (من 450 ريالًا) أو جي إم سي يوكن (من 1,000 ريال)، وكلاهما يتسع حتى 7 ركاب. أخبرنا بعدد الحقائب." },
  { question: "هل تصل السيارة إلى فندقنا قرب المسجد النبوي؟", answer: "غالبًا نعم. وإن تعذر وصول السيارة إلى مدخل الفندق نتفق معك على أقرب نقطة نزول قبل الرحلة." },
  { question: "هل قطار الحرمين أسرع؟", answer: "يعتمد ذلك على نقطة البداية والنهاية. يحتاج القطار إلى وسيلة توصلك إلى محطة جدة وأخرى من محطة المدينة التي تبعد نحو 9 كم عن المسجد النبوي، أما السيارة فتأخذك من الباب إلى الباب مع حقائبك." },
  { question: "هل يمكن الانطلاق في وقت متأخر من الليل؟", answer: "نعم، نعمل على مدار الساعة، فيمكنك مغادرة جدة في أي وقت. ولا نخطط للمبيت في الطريق." },
];
