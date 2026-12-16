import type { Faq } from "@/data/faqs";
import { TABUK_ALULA_PHOTOS } from "@/data/tabuk-to-alula-route";
import { AL_PHOTOS_AR, AL_EXPERIENCE } from "@/data/madinah-alula-shared";
import { QRY_PHOTOS, QRY_PHOTOS_AR } from "@/data/qassim-to-riyadh-route";
import { RT_PHOTOS } from "@/data/riyadh-to-tabuk-route";

/**
 * /routes/riyadh-to-alula and its Arabic page: copy for components/routes/RiyadhAlulaRouteView.tsx (rebuilt
 * 16 Dec 2026). Angle: the long one-day road trip from the capital to AlUla, answered as a travel question: how far,
 * how long, which road, what the day looks like, where in AlUla you can be dropped, and car or plane.
 *
 * PRICES: partner sheet "Riyadh ⇄ AlUla": from SAR 1,700 by sedan (Camry, up to 3); other cars "Ask us"
 *   (data/route-vehicle-fares.ts). Airport = city, so King Khalid International Airport is the same starting price.
 *   1,700 ÷ 3 ≈ SAR 567 a person when three share the sedan.
 * ROUTING (OSRM, 16 Dec 2026; Olaya 24.7114, 46.6744 → AlUla town 26.6151, 37.9205): 1,034.9 km, 10.9 h. Highway 65
 *   (King Fahd Road out of Riyadh, the Qassim expressway) north past Al Majma'ah (≈195 km, 1.9 h) to Buraidah (≈348 km,
 *   3.3 h), the Qassim–Hail expressway to Hail (≈608 km, 5.9 h), then Highway 70 west from Hail across Hail Province
 *   and the south of Tabuk Province to AlUla (≈427 km). Earlier Valhalla run (25 Nov 2026): 1,040–1,042 km, 10.3–10.4 h.
 *   Published: "about 1,035–1,045 km", "about 10½–11 hours of driving".
 *   From Olaya to: AlUla Old Town 1,034.0 km / 11.0 h · Elephant Rock 1,020.8 / 10.9 · Hegra 1,032.3 / 11.1 ·
 *   Ashar valley resorts 1,042.8 / 11.1 · AlUla International Airport (ULH) 1,047.2 / 11.3.
 *   Pickups to AlUla town: Diriyah 1,035.0 · KAFD 1,032.8 · Al Masmak (old Riyadh) 1,044.8 · KKIA 1,041.9 km.
 * EXAMPLE DAY (labelled as an example): leave 05:00 → Buraidah ≈08:15 (20 min) → Hail ≈11:10 (45 min lunch) → short
 *   stop on Highway 70 ≈14:25 (20 min) → AlUla ≈17:20. Driving 10.9 h + 1 h 25 min of breaks.
 * OWNER: 24/7; stops on request; no overnight stays (one-day trip); drivers speak Arabic and Urdu.
 * Hegra visits are ticketed tours booked through Experience AlUla (official). Not claimed: airline schedules or air
 *   fares, tour prices, the driver waiting during visits, fuel-station locations, flight tracking or meet-and-greet.
 */

export const RAL_PATH = "/routes/riyadh-to-alula";
export const RAL_REVIEWED = "2026-12-16";

export const RAL_PHOTOS = {
  hegra: TABUK_ALULA_PHOTOS.hegra,
  skyline: QRY_PHOTOS.skyline,
  kingdom: QRY_PHOTOS.kingdom,
  airport: QRY_PHOTOS.airport,
  highway: QRY_PHOTOS.highway,
  hail: QRY_PHOTOS.hail,
  desert: RT_PHOTOS.hero,
  valley: TABUK_ALULA_PHOTOS.valley,
  oldTown: TABUK_ALULA_PHOTOS.oldTown,
  elephant: TABUK_ALULA_PHOTOS.elephant,
  wadi: TABUK_ALULA_PHOTOS.wadi,
  station: TABUK_ALULA_PHOTOS.station,
};
export type RalPk = keyof typeof RAL_PHOTOS;

export const RAL_PHOTOS_AR: typeof RAL_PHOTOS = {
  hegra: AL_PHOTOS_AR.hegra,
  skyline: QRY_PHOTOS_AR.skyline,
  kingdom: QRY_PHOTOS_AR.kingdom,
  airport: QRY_PHOTOS_AR.airport,
  highway: { ...QRY_PHOTOS_AR.highway, caption: "الطريق 65 شمال الرياض، أول جزء من الرحلة" },
  hail: QRY_PHOTOS_AR.hail,
  desert: {
    ...RT_PHOTOS.hero,
    alt: "كثبان رملية حمراء تمتد في كل اتجاه حول بلدة صغيرة ومزارع دائرية خضراء، يعبرها طريق واحد، كما تبدو من محطة الفضاء الدولية",
    caption: "كثبان ومزارع وطريق وحيد في شمال المملكة، من محطة الفضاء الدولية",
  },
  valley: AL_PHOTOS_AR.valley,
  oldTown: AL_PHOTOS_AR.oldTown,
  elephant: AL_PHOTOS_AR.elephant,
  wadi: AL_PHOTOS_AR.wadi,
  station: AL_PHOTOS_AR.station,
};

export const RAL = {
  h1: "Riyadh to AlUla by Private Car",
  kicker: "Riyadh → AlUla · about 1,035 km · one long day on the road",
  intro:
    "A private car with driver from your home, hotel or King Khalid Airport in Riyadh to your hotel or resort in AlUla. About 1,035 km and 10½–11 hours of driving, with breaks whenever you ask. From SAR 1,700 for the whole car.",
  summary:
    "Riyadh to AlUla is about 1,035–1,045 km by road, roughly 10½–11 hours of driving before breaks. The road runs north on Highway 65 through Qassim to Hail, then west on Highway 70 across the desert to AlUla. A private sedan for up to 3 passengers costs from SAR 1,700, one way for the whole car, from Riyadh or King Khalid International Airport. Larger cars are priced on request. We run 24 hours a day, the trip is done in one day with stops when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 1,700", note: "Sedan, whole car · larger cars on request" },
  formTitle: "Get your price for Riyadh to AlUla",
  facts: [
    { k: "Road distance", v: "≈1,035 km", s: "Olaya to AlUla town" },
    { k: "Driving time", v: "10½–11 h", s: "before breaks" },
    { k: "Halfway point", v: "Hail", s: "≈610 km, about 6 h" },
    { k: "Sedan, whole car", v: "SAR 1,700", s: "≈SAR 567 each for 3" },
  ],
  answers: {
    heading: "Riyadh to AlUla, answered",
    intro: "The questions people ask before they book this trip, with short answers.",
    items: [
      { q: "How far is it?", a: "About 1,035 km from central Riyadh to AlUla town. From King Khalid Airport it is about 1,042 km." },
      { q: "How long does it take?", a: "10½–11 hours of driving. With a few breaks, plan on about 12 hours door to door." },
      { q: "Which way does the car go?", a: "North on Highway 65 through Al Majma'ah and Buraidah to Hail, then west on Highway 70 to AlUla." },
      { q: "What does it cost?", a: "From SAR 1,700 for a sedan for up to 3 people. Ask us for a larger car." },
    ],
  },
  road: {
    heading: "The road, stop by stop",
    intro: "Distances and driving times from Olaya, measured for this page. Light traffic, no breaks.",
    stops: [
      { km: "0 km", t: "0 h", place: "Riyadh", text: "Pickup at your address or King Khalid Airport. Out of the city on King Fahd Road, which becomes Highway 65.", photo: "skyline" as RalPk },
      { km: "≈195 km", t: "≈2 h", place: "Al Majma'ah", text: "Flat desert and farmland on the expressway north. A good first stretch for an early start.", photo: "highway" as RalPk },
      { km: "≈350 km", t: "≈3¼ h", place: "Buraidah, Qassim", text: "The main city of Qassim, among farms and palm groves. A natural place for the first break.", photo: null },
      { km: "≈610 km", t: "≈6 h", place: "Hail", text: "Roughly the halfway point by time, and the usual place for lunch.", photo: "hail" as RalPk },
      { km: "≈1,035 km", t: "10½–11 h", place: "AlUla", text: "The last 425 km run west from Hail on Highway 70 through open desert, then into the AlUla valley.", photo: "valley" as RalPk },
    ],
  },
  day: {
    heading: "What the day looks like",
    intro: "An example, not a timetable. You choose the start time and the stops.",
    rows: [
      { time: "05:00", title: "Leave Riyadh", text: "An early start puts most of the drive in daylight." },
      { time: "08:15", title: "Break in Buraidah", text: "About 20 minutes for coffee and a stretch." },
      { time: "11:10", title: "Lunch in Hail", text: "About 45 minutes. You're past halfway by time." },
      { time: "14:25", title: "Short stop on Highway 70", text: "About 20 minutes on the long desert stretch west." },
      { time: "17:20", title: "Arrive in AlUla", text: "At your hotel or resort, about 12¼ hours after leaving." },
    ],
    note: "The trip is done in one day; we don't make overnight stops on the way. If you'd like a night in Hail, book Riyadh to Hail and ask us about the second leg.",
    noteLink: { href: "/routes/riyadh-to-hail", label: "Riyadh to Hail" },
  },
  where: {
    heading: "Where in AlUla?",
    intro: "AlUla is spread out, so tell us the exact hotel or resort. Road distance from Olaya to each place:",
    rows: [
      { name: "Elephant Rock (Jabal AlFil)", km: "≈1,021 km", text: "North-east of town, reached a little before the centre.", photo: "elephant" as RalPk },
      { name: "Hegra", km: "≈1,032 km", text: "Visited on ticketed tours. Send us the location given in your booking.", photo: "station" as RalPk },
      { name: "AlUla Old Town", km: "≈1,034 km", text: "The mud-brick old town beside the modern centre.", photo: "oldTown" as RalPk },
      { name: "Ashar valley resorts", km: "≈1,043 km", text: "South of town, among the sandstone towers.", photo: "wadi" as RalPk },
      { name: "AlUla International Airport (ULH)", km: "≈1,047 km", text: "If you're flying on from AlUla, send us your flight time.", photo: null },
    ],
    hegraNote: "Hegra tickets and tours are booked through",
  },
  pickups: {
    heading: "Pickup in Riyadh",
    rows: [
      { place: "KAFD", km: "≈1,033 km" },
      { place: "Olaya", km: "≈1,035 km" },
      { place: "Diriyah", km: "≈1,035 km" },
      { place: "King Khalid Airport (RUH)", km: "≈1,042 km" },
      { place: "Al Masmak, old Riyadh", km: "≈1,045 km" },
    ],
    note: "Same starting price from the city or the airport.",
  },
  compare: {
    heading: "Drive or fly?",
    intro: "Both work. It depends on how many of you there are, how much you're carrying, and whether the road is part of the trip.",
    car: {
      title: "By private car",
      items: [
        "Door to door: from your address to your hotel or resort",
        "About 12 hours with breaks, in one day",
        "One price for the whole car, from SAR 1,700 for up to 3",
        "As much luggage as the car holds, and stops when you ask",
        "See Qassim, Hail and the desert on the way",
      ],
    },
    plane: {
      title: "By plane",
      items: [
        "Much less time on the move",
        "Airport check-in and a ride at each end",
        "Fares are per person and baggage rules apply",
        "AlUla International Airport is about 30 km from town",
      ],
      link: { href: "/airport-transfer/alula-airport", label: "AlUla Airport transfers" },
    },
  },
  askCars: "More than 3 people, or a lot of luggage? Send us the number of passengers and bags on WhatsApp and we'll price a larger car.",
  checklist: {
    heading: "Before the long drive",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "The exact name of your hotel or resort in AlUla",
      "Your pickup address in Riyadh, or your flight if we meet you at the airport",
      "How many passengers and bags",
      "Water, snacks and a phone charger for the day",
      "A warm layer: desert evenings can be cool in winter",
      "Your Hegra tour time, if you've booked one (not on arrival day)",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Heading back to Riyadh?",
    text: "Book AlUla to Riyadh for the return, at the same starting price. Send your date and the hotel to collect you from.",
    link: { href: "/routes/alula-to-riyadh", label: "AlUla to Riyadh" },
    link2: { href: "/routes/alula-airport-to-riyadh", label: "AlUla Airport to Riyadh" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/taxi-service/alula", label: "Taxi in AlUla", text: "Rides between hotels, the Old Town and the sights", photo: "oldTown" as RalPk },
      { href: "/routes/madinah-to-alula", label: "Madinah to AlUla", text: "The shorter road in, about 340 km", photo: "valley" as RalPk },
      { href: "/routes/riyadh-to-hail", label: "Riyadh to Hail", text: "The first 610 km of this road", photo: "hail" as RalPk },
      { href: "/routes/riyadh-to-tabuk", label: "Riyadh to Tabuk", text: "Further north-west from Hail", photo: "desert" as RalPk },
    ],
    chips: [
      { href: "/routes/riyadh-to-qassim", label: "Riyadh to Qassim" },
      { href: "/routes/tabuk-to-alula", label: "Tabuk to AlUla" },
      { href: "/routes/jeddah-to-alula", label: "Jeddah to AlUla" },
      { href: "/distance/riyadh-to-alula-distance", label: "Riyadh to AlUla distance" },
      { href: "/blog/riyadh-to-alula-road-trip-guide", label: "Riyadh to AlUla road trip guide" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup address, AlUla hotel or resort, date, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, or ask us for a larger car." },
    { title: "Get the price", text: "We confirm the car, start time and price, from SAR 1,700." },
    { title: "Travel", text: "One long day, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Riyadh to AlUla Car", text: "Send your pickup address in Riyadh, your hotel or resort in AlUla, the date, and how many passengers and bags. We reply with your car and price." },
};

export const RAL_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to AlUla?", answer: "From SAR 1,700 for a private sedan for up to 3 passengers, one way for the whole car. That's about SAR 567 each when three share. Larger cars are priced on request." },
  { question: "How far is AlUla from Riyadh by road?", answer: "About 1,035 km from central Riyadh to AlUla town, and about 1,042 km from King Khalid International Airport. The Ashar valley resorts are about 1,043 km away." },
  { question: "How long is the drive from Riyadh to AlUla?", answer: "About 10½–11 hours of driving. With breaks for coffee and lunch, plan on about 12 hours door to door." },
  { question: "Which road does the car take?", answer: "Highway 65 north through Al Majma'ah and Buraidah to Hail, then Highway 70 west across the desert to AlUla." },
  { question: "Is it done in one day?", answer: "Yes. We drive it in one day and don't make overnight stops. If you want a night in Hail, book Riyadh to Hail and ask us about the second leg." },
  { question: "Can we stop on the way?", answer: "Yes, whenever you ask. Most people stop in Buraidah and have lunch in Hail." },
  { question: "Can you pick us up at Riyadh airport?", answer: "Yes, at King Khalid International Airport, at the same starting price. Send your flight number and landing time." },
  { question: "Should we drive or fly to AlUla?", answer: "Flying takes less time. The car makes sense for groups, families with a lot of luggage, or anyone who wants to see Qassim, Hail and the desert on the way, with one price for the whole car." },
  { question: "Can you take us to Hegra?", answer: "Hegra is visited on ticketed tours booked through Experience AlUla. We drop you at your hotel, or at the location given in your tour booking." },
  { question: "Can you bring us back from AlUla to Riyadh?", answer: "Yes. Book AlUla to Riyadh, or AlUla Airport to Riyadh, at the same starting price." },
];

export const RAL_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to AlUla. My date, pickup and hotel in AlUla:",
  waLabel: "Prefer WhatsApp?",
  k: { answers: "Quick answers", road: "The road", day: "The day", where: "Drop-off", pickups: "From Riyadh", compare: "Car or plane", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to AlUla questions",
  experience: AL_EXPERIENCE.en,
  form: { serviceType: "Intercity Transfer", route: "Riyadh to AlUla", pickup: "Riyadh", dropoff: "AlUla", message: "Pickup address in Riyadh, hotel or resort in AlUla, passengers, bags, stops you'd like, child seats" },
};

export const RAL_UI_AR: typeof RAL_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى العلا. التاريخ ومكان الاستلام والفندق في العلا:",
  waLabel: "تفضّل واتساب؟",
  k: { answers: "إجابات سريعة", road: "الطريق", day: "يوم الرحلة", where: "مكان النزول", pickups: "من الرياض", compare: "سيارة أم طائرة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى العلا",
  experience: AL_EXPERIENCE.ar,
  form: { serviceType: "نقل بين المدن", route: "Riyadh to AlUla", pickup: "Riyadh", dropoff: "AlUla", message: "عنوان الاستلام في الرياض، الفندق أو المنتجع في العلا، عدد الركاب، الحقائب، التوقفات التي تريدها، مقاعد الأطفال" },
};

export const RAL_AR: typeof RAL = {
  h1: "من الرياض إلى العلا بسيارة خاصة",
  kicker: "الرياض ← العلا · نحو 1,035 كم · يوم طويل على الطريق",
  intro:
    "سيارة خاصة مع سائق من بيتك أو فندقك أو مطار الملك خالد في الرياض إلى فندقك أو منتجعك في العلا. نحو 1,035 كم وما بين 10 ساعات ونصف و11 ساعة من القيادة، مع التوقف متى طلبت. من 1,700 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الرياض إلى العلا نحو 1,035 إلى 1,045 كم بالطريق، أي قرابة 10 ساعات ونصف إلى 11 ساعة من القيادة قبل الاستراحات. يتجه الطريق شمالًا على الطريق 65 عبر القصيم إلى حائل، ثم غربًا على الطريق 70 عبر الصحراء إلى العلا. سعر السيدان الخاصة (حتى 3 ركاب) من 1,700 ريال للاتجاه الواحد وللسيارة كاملة، من الرياض أو من مطار الملك خالد الدولي، والسيارات الأكبر بالسعر عند الطلب. نعمل على مدار الساعة، والرحلة تتم في يوم واحد مع التوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "1,700 ريال", note: "سيدان، السيارة كاملة · السيارات الأكبر عند الطلب" },
  formTitle: "اعرف سعر رحلتك من الرياض إلى العلا",
  facts: [
    { k: "المسافة بالطريق", v: "نحو 1,035 كم", s: "من العليا إلى وسط العلا" },
    { k: "مدة القيادة", v: "10.5 إلى 11 ساعة", s: "قبل الاستراحات" },
    { k: "منتصف الطريق", v: "حائل", s: "نحو 610 كم، قرابة 6 ساعات" },
    { k: "السيدان، السيارة كاملة", v: "1,700 ريال", s: "نحو 567 ريالًا للفرد إن كنتم 3" },
  ],
  answers: {
    heading: "من الرياض إلى العلا: إجابات مباشرة",
    intro: "الأسئلة التي يطرحها المسافرون قبل حجز هذه الرحلة، بإجابات قصيرة.",
    items: [
      { q: "كم المسافة؟", a: "نحو 1,035 كم من وسط الرياض إلى وسط العلا، ونحو 1,042 كم من مطار الملك خالد." },
      { q: "كم تستغرق الرحلة؟", a: "ما بين 10 ساعات ونصف و11 ساعة من القيادة. ومع بعض الاستراحات، احسب نحو 12 ساعة من الباب إلى الباب." },
      { q: "ما الطريق الذي تسلكه السيارة؟", a: "شمالًا على الطريق 65 عبر المجمعة وبريدة إلى حائل، ثم غربًا على الطريق 70 إلى العلا." },
      { q: "كم التكلفة؟", a: "من 1,700 ريال للسيدان حتى 3 أشخاص. اسألنا عن سيارة أكبر." },
    ],
  },
  road: {
    heading: "الطريق محطة بعد محطة",
    intro: "المسافات وأوقات القيادة من حي العليا، قسناها لهذه الصفحة. في حركة سير خفيفة ومن دون استراحات.",
    stops: [
      { km: "0 كم", t: "0 ساعة", place: "الرياض", text: "الاستلام من عنوانك أو من مطار الملك خالد. الخروج من المدينة على طريق الملك فهد الذي يصبح الطريق 65.", photo: "skyline" },
      { km: "نحو 195 كم", t: "نحو ساعتين", place: "المجمعة", text: "صحراء منبسطة ومزارع على الطريق السريع شمالًا. مقطع مريح لمن يبدأ مبكرًا.", photo: "highway" },
      { km: "نحو 350 كم", t: "نحو 3 ساعات وربع", place: "بريدة، القصيم", text: "أكبر مدن القصيم بين المزارع وبساتين النخيل، ومكان مناسب للاستراحة الأولى.", photo: null },
      { km: "نحو 610 كم", t: "نحو 6 ساعات", place: "حائل", text: "منتصف الرحلة تقريبًا من حيث الوقت، والمكان المعتاد للغداء.", photo: "hail" },
      { km: "نحو 1,035 كم", t: "10.5 إلى 11 ساعة", place: "العلا", text: "آخر 425 كم غربًا من حائل على الطريق 70 عبر صحراء مفتوحة، ثم إلى وادي العلا.", photo: "valley" },
    ],
  },
  day: {
    heading: "كيف يبدو يوم الرحلة؟",
    intro: "مثال فقط، وليس جدولًا ملزمًا. أنت تختار وقت الانطلاق والتوقفات.",
    rows: [
      { time: "05:00", title: "الانطلاق من الرياض", text: "البدء مبكرًا يجعل معظم الطريق في ضوء النهار." },
      { time: "08:15", title: "استراحة في بريدة", text: "نحو 20 دقيقة للقهوة وتحريك الأرجل." },
      { time: "11:10", title: "الغداء في حائل", text: "نحو 45 دقيقة. تكونون قد تجاوزتم منتصف الرحلة." },
      { time: "14:25", title: "توقف قصير على الطريق 70", text: "نحو 20 دقيقة في المقطع الصحراوي الطويل غربًا." },
      { time: "17:20", title: "الوصول إلى العلا", text: "إلى فندقك أو منتجعك، بعد نحو 12 ساعة وربع من الانطلاق." },
    ],
    note: "تتم الرحلة في يوم واحد، ولا نبيت في الطريق. إن أردت قضاء ليلة في حائل، احجز من الرياض إلى حائل واسألنا عن المرحلة الثانية.",
    noteLink: { href: "/routes/riyadh-to-hail", label: "من الرياض إلى حائل" },
  },
  where: {
    heading: "أين في العلا؟",
    intro: "العلا واسعة، فأخبرنا باسم الفندق أو المنتجع بالضبط. المسافة بالطريق من العليا إلى كل مكان:",
    rows: [
      { name: "جبل الفيل", km: "نحو 1,021 كم", text: "شمال شرق البلدة، تصله قبل الوسط بقليل.", photo: "elephant" },
      { name: "الحِجر", km: "نحو 1,032 كم", text: "تُزار بجولات بتذاكر. أرسل لنا الموقع المذكور في حجزك.", photo: "station" },
      { name: "البلدة القديمة في العلا", km: "نحو 1,034 كم", text: "البلدة الطينية القديمة بجانب وسط المدينة الحديث.", photo: "oldTown" },
      { name: "منتجعات وادي عشار", km: "نحو 1,043 كم", text: "جنوب البلدة بين أبراج الحجر الرملي.", photo: "wadi" },
      { name: "مطار العلا الدولي (ULH)", km: "نحو 1,047 كم", text: "مسافر من العلا بالطائرة؟ أرسل لنا موعد رحلتك.", photo: null },
    ],
    hegraNote: "تُحجز تذاكر الحِجر وجولاتها عبر",
  },
  pickups: {
    heading: "الاستلام في الرياض",
    rows: [
      { place: "المركز المالي (كافد)", km: "نحو 1,033 كم" },
      { place: "العليا", km: "نحو 1,035 كم" },
      { place: "الدرعية", km: "نحو 1,035 كم" },
      { place: "مطار الملك خالد (RUH)", km: "نحو 1,042 كم" },
      { place: "قصر المصمك، الرياض القديمة", km: "نحو 1,045 كم" },
    ],
    note: "السعر الابتدائي نفسه من المدينة أو من المطار.",
  },
  compare: {
    heading: "بالسيارة أم بالطائرة؟",
    intro: "كلاهما مناسب. يعتمد ذلك على عددكم وكمية أمتعتكم، وهل الطريق جزء من رحلتكم.",
    car: {
      title: "بسيارة خاصة",
      items: [
        "من الباب إلى الباب: من عنوانك إلى فندقك أو منتجعك",
        "نحو 12 ساعة مع الاستراحات، في يوم واحد",
        "سعر واحد للسيارة كاملة، من 1,700 ريال حتى 3 ركاب",
        "أمتعة بقدر ما تتسع السيارة، والتوقف متى طلبت",
        "ترى القصيم وحائل والصحراء في الطريق",
      ],
    },
    plane: {
      title: "بالطائرة",
      items: [
        "وقت أقل بكثير في التنقل",
        "إجراءات المطار ومشوار في كل طرف",
        "الأسعار للفرد وتطبق قواعد الأمتعة",
        "مطار العلا الدولي على بعد نحو 30 كم من البلدة",
      ],
      link: { href: "/airport-transfer/alula-airport", label: "التوصيل من وإلى مطار العلا" },
    },
  },
  askCars: "أكثر من 3 أشخاص أو حقائب كثيرة؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونعطيك سعر سيارة أكبر.",
  checklist: {
    heading: "قبل الرحلة الطويلة",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "اسم فندقك أو منتجعك في العلا بالضبط",
      "عنوان الاستلام في الرياض، أو رحلتك إن كان الاستلام من المطار",
      "عدد الركاب والحقائب",
      "ماء ووجبات خفيفة وشاحن للهاتف",
      "ملابس دافئة: أمسيات الصحراء قد تكون باردة في الشتاء",
      "موعد جولة الحِجر إن حجزتها (ليس في يوم الوصول)",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "عائد إلى الرياض؟",
    text: "احجز من العلا إلى الرياض لرحلة العودة بالسعر الابتدائي نفسه. أرسل التاريخ والفندق الذي نستلمك منه.",
    link: { href: "/routes/alula-to-riyadh", label: "من العلا إلى الرياض" },
    link2: { href: "/routes/alula-airport-to-riyadh", label: "من مطار العلا إلى الرياض" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/taxi-service/alula", label: "تاكسي العلا", text: "مشاوير بين الفنادق والبلدة القديمة والمعالم", photo: "oldTown" },
      { href: "/routes/madinah-to-alula", label: "من المدينة إلى العلا", text: "الطريق الأقصر، نحو 340 كم", photo: "valley" },
      { href: "/routes/riyadh-to-hail", label: "من الرياض إلى حائل", text: "أول 610 كم من هذا الطريق", photo: "hail" },
      { href: "/routes/riyadh-to-tabuk", label: "من الرياض إلى تبوك", text: "أبعد شمالًا غربًا من حائل", photo: "desert" },
    ],
    chips: [
      { href: "/routes/riyadh-to-qassim", label: "من الرياض إلى القصيم" },
      { href: "/routes/tabuk-to-alula", label: "من تبوك إلى العلا" },
      { href: "/routes/jeddah-to-alula", label: "من جدة إلى العلا" },
      { href: "/distance/riyadh-to-alula-distance", label: "المسافة من الرياض إلى العلا" },
      { href: "/blog/riyadh-to-alula-road-trip-guide", label: "دليل الرحلة البرية من الرياض إلى العلا" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوان الاستلام والفندق أو المنتجع في العلا والتاريخ وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو اسألنا عن سيارة أكبر." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الانطلاق والسعر، من 1,700 ريال." },
    { title: "سافر", text: "يوم طويل واحد، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى العلا", text: "أرسل عنوان الاستلام في الرياض، والفندق أو المنتجع في العلا، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const RAL_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى العلا؟", answer: "من 1,700 ريال لسيدان خاصة حتى 3 ركاب، للاتجاه الواحد وللسيارة كاملة، أي نحو 567 ريالًا للفرد إن كنتم ثلاثة. السيارات الأكبر بالسعر عند الطلب." },
  { question: "كم تبعد العلا عن الرياض بالطريق؟", answer: "نحو 1,035 كم من وسط الرياض إلى وسط العلا، ونحو 1,042 كم من مطار الملك خالد الدولي. ومنتجعات وادي عشار على بعد نحو 1,043 كم." },
  { question: "كم تستغرق الرحلة بالسيارة من الرياض إلى العلا؟", answer: "ما بين 10 ساعات ونصف و11 ساعة من القيادة. ومع استراحات القهوة والغداء، احسب نحو 12 ساعة من الباب إلى الباب." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "الطريق 65 شمالًا عبر المجمعة وبريدة إلى حائل، ثم الطريق 70 غربًا عبر الصحراء إلى العلا." },
  { question: "هل تتم الرحلة في يوم واحد؟", answer: "نعم. نقطع الطريق في يوم واحد ولا نبيت في الطريق. إن أردت قضاء ليلة في حائل، احجز من الرياض إلى حائل واسألنا عن المرحلة الثانية." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم، متى طلبت. يتوقف معظم المسافرين في بريدة ويتناولون الغداء في حائل." },
  { question: "هل تستلموننا من مطار الرياض؟", answer: "نعم، من مطار الملك خالد الدولي بالسعر الابتدائي نفسه. أرسل رقم رحلتك وموعد الهبوط." },
  { question: "هل الأفضل السفر بالسيارة أم بالطائرة إلى العلا؟", answer: "الطائرة أسرع. والسيارة أنسب للمجموعات والعائلات ذات الأمتعة الكثيرة، ولمن يريد رؤية القصيم وحائل والصحراء في الطريق، بسعر واحد للسيارة كاملة." },
  { question: "هل توصلوننا إلى الحِجر؟", answer: "تُزار الحِجر بجولات بتذاكر تُحجز عبر Experience AlUla. نوصلك إلى فندقك، أو إلى الموقع المذكور في حجز جولتك." },
  { question: "هل تعيدوننا من العلا إلى الرياض؟", answer: "نعم. احجز من العلا إلى الرياض، أو من مطار العلا إلى الرياض، بالسعر الابتدائي نفسه." },
];

const W = "https://en.wikipedia.org/wiki/";
export const RAL_MENTIONS = [
  { "@type": "City", name: "Riyadh", sameAs: `${W}Riyadh` },
  { "@type": "City", name: "AlUla", sameAs: `${W}Al-Ula` },
  { "@type": "City", name: "Buraidah", sameAs: `${W}Buraidah` },
  { "@type": "City", name: "Hail", sameAs: `${W}Ha%27il` },
  { "@type": "Place", name: "Highway 65 (Saudi Arabia)", sameAs: `${W}Highway_65_(Saudi_Arabia)` },
  { "@type": "Place", name: "Hegra", sameAs: `${W}Hegra` },
  { "@type": "Place", name: "Elephant Rock", sameAs: `${W}Elephant_Rock_(Saudi_Arabia)` },
  { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: `${W}King_Khalid_International_Airport` },
  { "@type": "Airport", name: "AlUla International Airport", iataCode: "ULH", sameAs: `${W}Al-Ula_International_Airport` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
