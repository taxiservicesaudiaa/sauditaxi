import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RYH_PHOTOS } from "@/data/riyadh-city-hub";
import { JORDAN_PHOTOS } from "@/data/jordan-border-page";

/**
 * /routes/qassim-to-riyadh and its Arabic page: copy for components/routes/QassimRiyadhRouteView.tsx (rebuilt
 * 14 Dec 2026). Angle: from anywhere in the Qassim region down Highway 65 to a door in Riyadh or King Khalid
 * International Airport. A pickup × drop-off matrix, Highway 65 in numbers, a photo mosaic of Riyadh drop-offs,
 * fares, car or train, a checklist with the ride back, and links. Stays distinct from /routes/riyadh-to-qassim.
 *
 * PRICES: data/route-vehicle-fares.ts, both directions: sedan from SAR 600 (up to 3), Toyota Fortuner from SAR 700
 * (up to 5), GMC Yukon from SAR 1,200 (up to 7). OWNER: 24/7; stops on request; no overnight stays; drivers speak
 * Arabic and Urdu. No flight tracking or waiting claims.
 * Routing (OSRM, 14 Dec 2026; coordinates from OpenStreetMap Nominatim):
 *   central Buraidah (26.3317, 43.9717) → central Riyadh, Olaya by the Kingdom Centre (24.7114, 46.6744) 348.5 km
 *   200 min; reverse 347.8 km 198 min. Road: ≈10 km on King Abdulaziz Road out of Buraidah, then Highway 65 for
 *   ≈326 km (194 km "Riyadh Road", then 132 km entering Riyadh as King Fahd Road).
 *   Buraidah → KAFD (24.7657, 46.6407) 343.2 km 196 min · → At-Turaif, Diriyah (24.7339, 46.5725) 348.0 km 199 min ·
 *   → Diplomatic Quarter (24.6810, 46.6230) 354.9 km 203 min · → Masmak, old centre (24.6312, 46.7134) 357.7 km
 *   206 min · → King Khalid International Airport (24.9576, 46.6988) 355.5 km 204 min.
 *   Unaizah (26.0909, 43.9864) → Olaya 350.5 km 200 min, → KKIA 357.5 km 205 min.
 *   Ar Rass (25.8685, 43.5039) → Olaya 409.6 km 243 min, → KKIA 416.5 km 248 min.
 *   Prince Naif bin Abdulaziz International Airport, Qassim (26.3006, 43.7720) → Olaya 376.6 km 220 min, → KKIA
 *   383.5 km 225 min. Buraidah → Unaizah 31.6 km · → Qassim airport 28.5 km · → Qassim railway station
 *   (26.4910, 44.0905, OSM) 26.8 km.
 * Train: Saudi Arabia Railways' north line links Qassim and Riyadh; the Qassim station is outside Buraidah. No times
 * or fares stated.
 * Photos: Wikimedia was unreachable from the build machine on 14 Dec 2026, so Qassim pickup points are shown with
 * icons; Riyadh photos and the Highway 65 photo are already on the site with credits.
 */

export const QRY_PATH = "/routes/qassim-to-riyadh";
export const QRY_REVIEWED = "2026-12-14";

export const QRY_PHOTOS = {
  highway: JORDAN_PHOTOS.highway,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  turaif: RIYADH_PHOTOS.turaif,
  dq: RIYADH_PHOTOS.dq,
  masmak: RYH_PHOTOS.masmak,
  airport: RIYADH_PHOTOS.airport,
  skyline: RIYADH_PHOTOS.skyline,
  hail: JORDAN_PHOTOS.hail,
};
export type QryPk = keyof typeof QRY_PHOTOS;

export const QRY_PHOTOS_AR: typeof QRY_PHOTOS = {
  highway: { ...QRY_PHOTOS.highway, alt: "طريق صحراوي واسع وخالٍ يختفي في أفق مغبر، مع برج اتصالات وتلال مسطحة القمة بجانب الطريق", caption: "الطريق 65 بين القصيم والرياض" },
  kingdom: { ...QRY_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا، بجانب طريق الملك فهد" },
  kafd: { ...QRY_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  turaif: { ...QRY_PHOTOS.turaif, alt: "جدران طينية مرممة وأبراج مدعّمة في حي الطريف بالدرعية تحت سماء زرقاء", caption: "حي الطريف في الدرعية" },
  dq: { ...QRY_PHOTOS.dq, alt: "أفق الرياض عند الغسق من بين الأشجار في الحي الدبلوماسي", caption: "أفق المدينة من الحي الدبلوماسي" },
  masmak: { ...QRY_PHOTOS.masmak, alt: "الجدران الطينية والأبراج الدائرية لقصر المصمك في وسط الرياض القديم تحت سماء زرقاء مع العلم السعودي", caption: "قصر المصمك في وسط الرياض القديم" },
  airport: { ...QRY_PHOTOS.airport, alt: "سيارات على طريق المغادرة أمام مباني الركاب المقوسة في مطار الملك خالد الدولي", caption: "مطار الملك خالد الدولي في الرياض" },
  skyline: { ...QRY_PHOTOS.skyline, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج المركز المالي", caption: "الرياض عند الغروب" },
  hail: { ...QRY_PHOTOS.hail, alt: "منظر واسع لمدينة حائل من سفح تل، مع حديقة وبحيرة في المقدمة وجبال في الأفق", caption: "حائل من التلال المطلة على المدينة" },
};

export const QRY = {
  h1: "Qassim to Riyadh by Private Car",
  kicker: "Buraidah · Unaizah · Ar Rass → Riyadh · about 3½ hours",
  intro:
    "Down Highway 65 to the capital: a private car collects you from your door anywhere in the Qassim region and drives you about 350 km to your address in Riyadh or to King Khalid International Airport. From SAR 600 for the whole car.",
  summary:
    "Qassim to Riyadh is about 349 km by road from central Buraidah to Olaya in central Riyadh, roughly 3¼ to 3½ hours of driving, almost all of it on Highway 65. From Unaizah it is about the same; from Ar Rass about 410 km. A private sedan for up to 3 passengers costs from SAR 600, a Toyota Fortuner for up to 5 from SAR 700 and a GMC Yukon for up to 7 from SAR 1,200, one way for the whole car, door to door. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 600", note: "Sedan · Fortuner from 700 · Yukon from 1,200" },
  formTitle: "Get your price for Qassim to Riyadh",
  matrix: {
    heading: "From your town to your door",
    intro: "Road distance and driving time, measured for this page. Light traffic, no stops.",
    corner: "Pickup in Qassim",
    cols: ["Central Riyadh (Olaya)", "King Khalid International Airport"],
    rows: [
      { place: "Buraidah", sub: "City centre", cells: [{ km: "≈349 km", time: "3 h 20" }, { km: "≈356 km", time: "3 h 25" }] },
      { place: "Unaizah", sub: "About 32 km south of Buraidah", cells: [{ km: "≈351 km", time: "3 h 20" }, { km: "≈358 km", time: "3 h 25" }] },
      { place: "Qassim airport", sub: "Prince Naif bin Abdulaziz International", cells: [{ km: "≈377 km", time: "3 h 40" }, { km: "≈384 km", time: "3 h 45" }] },
      { place: "Ar Rass", sub: "West of Unaizah", cells: [{ km: "≈410 km", time: "4 h" }, { km: "≈417 km", time: "4 h 10" }] },
    ],
    note: "Farms and villages: send a location pin and we work out the distance from there.",
  },
  road: {
    heading: "Highway 65 in numbers",
    stats: [
      { value: "≈349 km", label: "Buraidah to central Riyadh" },
      { value: "≈326 km", label: "of it on Highway 65" },
      { value: "3¼–3½ h", label: "driving, before any stops" },
    ],
    text: "Out of Buraidah on King Abdulaziz Road, then south-east on Highway 65, which carries you almost the whole way and enters Riyadh as King Fahd Road. Ask the driver to stop for prayer, coffee or fuel whenever you like.",
  },
  dropoffs: {
    heading: "Where in Riyadh?",
    intro: "Distance from central Buraidah, measured for this page. Any address in the city works; these are the ones people ask for most.",
    items: [
      { photo: "kingdom" as QryPk, title: "Olaya and King Fahd Road", text: "Hotels, offices and the Kingdom Centre.", km: "≈349 km" },
      { photo: "kafd" as QryPk, title: "KAFD", text: "King Abdullah Financial District in north Riyadh, a little closer than Olaya.", km: "≈343 km" },
      { photo: "airport" as QryPk, title: "King Khalid International Airport", text: "Send your flight time and we suggest when to leave.", km: "≈356 km" },
      { photo: "turaif" as QryPk, title: "Diriyah", text: "At-Turaif and the gardens beside it.", km: "≈348 km" },
      { photo: "dq" as QryPk, title: "Diplomatic Quarter", text: "Embassies and homes in the DQ.", km: "≈355 km" },
      { photo: "masmak" as QryPk, title: "The old centre", text: "Masmak Fort, Al Batha and the souqs.", km: "≈358 km" },
    ],
  },
  flight: {
    heading: "Flying out of Riyadh?",
    text: "King Khalid International Airport is about 356 km from central Buraidah, roughly 3½ hours. Send your flight time and we'll suggest when to leave Qassim, with time for check-in and a stop on the way.",
    link: { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers" },
  },
  train: {
    heading: "Car or train?",
    text: "Saudi Arabia Railways' north line links Qassim and Riyadh, which suits a traveller with light bags. The Qassim station is about 27 km outside central Buraidah, so you still need a ride to it, and another at the Riyadh end. A car takes you from your door in Qassim to your door in Riyadh in one ride, with stops whenever you want.",
    source: { href: "https://www.sar.com.sa", label: "Saudi Arabia Railways (official site)" },
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Buraidah, Unaizah, Ar Rass or a farm pin",
      "The address in Riyadh, or your flight time from King Khalid Airport",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Coming back later? The time for the second ride",
    ],
  },
  back: {
    heading: "Heading back to Qassim?",
    text: "Book Riyadh to Qassim as a second ride, at the same starting prices. Send both dates in one message and we confirm both rides together.",
    link: { href: "/routes/riyadh-to-qassim", label: "Riyadh to Qassim" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/riyadh-to-qassim", label: "Riyadh to Qassim", text: "The same road, northbound", photo: "highway" as QryPk },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", text: "To and from King Khalid International", photo: "airport" as QryPk },
      { href: "/routes/hail-to-riyadh", label: "Hail to Riyadh", text: "From further north on Highway 65", photo: "hail" as QryPk },
      { href: "/taxi-service/riyadh", label: "Riyadh taxi", text: "Rides around the capital", photo: "skyline" as QryPk },
    ],
    chips: [
      { href: "/taxi-service/buraidah", label: "Buraidah taxi" },
      { href: "/routes/riyadh-to-hail", label: "Riyadh to Hail" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup in Qassim, address in Riyadh or flight time, date, time, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, Fortuner for up to 5, Yukon for up to 7." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 600." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  askCars: "Bigger group or a lot of luggage? Send us the number of passengers and bags on WhatsApp and we'll suggest a car.",
  cta: { heading: "Book Your Qassim to Riyadh Car", text: "Send your pickup in Qassim, the address in Riyadh or your flight time, the date, and how many passengers and bags. We reply with your car and price." },
};

export const QRY_FAQS: Faq[] = [
  { question: "How much is a taxi from Qassim to Riyadh?", answer: "From SAR 600 for a sedan (up to 3 passengers), SAR 700 for a Toyota Fortuner (up to 5) and SAR 1,200 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Riyadh from Buraidah?", answer: "About 349 km by road from central Buraidah to Olaya in central Riyadh, roughly 3¼ to 3½ hours of driving without stops." },
  { question: "Can you collect me in Unaizah or Ar Rass?", answer: "Yes. From Unaizah it is about 351 km to central Riyadh, and from Ar Rass about 410 km, around 4 hours. Send the address or a location pin." },
  { question: "Can you take me to King Khalid International Airport?", answer: "Yes. It is about 356 km from central Buraidah, roughly 3½ hours. Send your flight time and we'll suggest when to leave Qassim." },
  { question: "Which road does the car take?", answer: "Highway 65 for about 326 km. It runs from Qassim to Riyadh and enters the city as King Fahd Road." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Is the train an option?", answer: "Saudi Arabia Railways' north line links Qassim and Riyadh. The Qassim station is about 27 km outside central Buraidah, so the car suits you better with luggage, a family, or an address away from the station." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const QRY_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Qassim to Riyadh. My pickup town and date:",
  waLabel: "Prefer WhatsApp?",
  k: { matrix: "Distances", road: "The road", dropoffs: "Drop-off", flight: "Flights", train: "Car or train", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Qassim to Riyadh questions",
  form: { serviceType: "Intercity Transfer", route: "Qassim to Riyadh", pickup: "Buraidah", dropoff: "Riyadh", message: "Pickup in Qassim, address in Riyadh or flight time, passengers, bags, child seats" },
};

export const QRY_UI_AR: typeof QRY_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من القصيم إلى الرياض. مدينة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { matrix: "المسافات", road: "الطريق", dropoffs: "التوصيل", flight: "الرحلات الجوية", train: "السيارة أم القطار", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من القصيم إلى الرياض",
  form: { serviceType: "نقل بين المدن", route: "Qassim to Riyadh", pickup: "Buraidah", dropoff: "Riyadh", message: "مكان الاستلام في القصيم، العنوان في الرياض أو موعد الرحلة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const QRY_AR: typeof QRY = {
  h1: "من القصيم إلى الرياض بسيارة خاصة",
  kicker: "بريدة · عنيزة · الرس ← الرياض · نحو 3 ساعات ونصف",
  intro:
    "على الطريق 65 نزولًا إلى العاصمة: تستلمك سيارة خاصة من بابك في أي مكان بمنطقة القصيم وتقطع بك نحو 350 كم حتى عنوانك في الرياض أو إلى مطار الملك خالد الدولي. من 600 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من القصيم إلى الرياض نحو 349 كم بالطريق من وسط بريدة إلى العليا في وسط الرياض، أي قرابة 3 ساعات وربع إلى 3 ساعات ونصف من القيادة، كلها تقريبًا على الطريق 65. ومن عنيزة المسافة نفسها تقريبًا، ومن الرس نحو 410 كم. سعر السيدان الخاصة (حتى 3 ركاب) من 600 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 700 ريال، وجي إم سي يوكن (حتى 7 ركاب) من 1,200 ريال، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "600 ريال", note: "سيدان · فورتشنر من 700 · يوكن من 1,200" },
  formTitle: "اعرف سعر رحلتك من القصيم إلى الرياض",
  matrix: {
    heading: "من مدينتك إلى بابك",
    intro: "المسافة بالطريق ووقت القيادة، قسناها لهذه الصفحة. في حركة سير خفيفة ودون توقف.",
    corner: "الاستلام في القصيم",
    cols: ["وسط الرياض (العليا)", "مطار الملك خالد الدولي"],
    rows: [
      { place: "بريدة", sub: "وسط المدينة", cells: [{ km: "نحو 349 كم", time: "3 س و20 د" }, { km: "نحو 356 كم", time: "3 س و25 د" }] },
      { place: "عنيزة", sub: "نحو 32 كم جنوب بريدة", cells: [{ km: "نحو 351 كم", time: "3 س و20 د" }, { km: "نحو 358 كم", time: "3 س و25 د" }] },
      { place: "مطار القصيم", sub: "مطار الأمير نايف بن عبدالعزيز الدولي", cells: [{ km: "نحو 377 كم", time: "3 س و40 د" }, { km: "نحو 384 كم", time: "3 س و45 د" }] },
      { place: "الرس", sub: "غرب عنيزة", cells: [{ km: "نحو 410 كم", time: "4 ساعات" }, { km: "نحو 417 كم", time: "4 س و10 د" }] },
    ],
    note: "المزارع والقرى: أرسل موقعك على الخريطة ونحسب المسافة من هناك.",
  },
  road: {
    heading: "الطريق 65 بالأرقام",
    stats: [
      { value: "نحو 349 كم", label: "من بريدة إلى وسط الرياض" },
      { value: "نحو 326 كم", label: "منها على الطريق 65" },
      { value: "نحو 3½ ساعة", label: "قيادة قبل أي توقف" },
    ],
    text: "تخرج من بريدة على طريق الملك عبدالعزيز، ثم جنوبًا شرقًا على الطريق 65 الذي يحملك طوال الرحلة تقريبًا ويدخل الرياض باسم طريق الملك فهد. اطلب من السائق التوقف للصلاة أو القهوة أو الوقود متى شئت.",
  },
  dropoffs: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة من وسط بريدة، قسناها لهذه الصفحة. نوصلك إلى أي عنوان في المدينة، وهذه أكثر الوجهات طلبًا.",
    items: [
      { photo: "kingdom", title: "العليا وطريق الملك فهد", text: "الفنادق والمكاتب وبرج المملكة.", km: "نحو 349 كم" },
      { photo: "kafd", title: "كافد", text: "مركز الملك عبدالله المالي في شمال الرياض، أقرب قليلًا من العليا.", km: "نحو 343 كم" },
      { photo: "airport", title: "مطار الملك خالد الدولي", text: "أرسل موعد رحلتك ونقترح عليك وقت المغادرة.", km: "نحو 356 كم" },
      { photo: "turaif", title: "الدرعية", text: "حي الطريف والحدائق المجاورة له.", km: "نحو 348 كم" },
      { photo: "dq", title: "الحي الدبلوماسي", text: "السفارات والمساكن في الحي الدبلوماسي.", km: "نحو 355 كم" },
      { photo: "masmak", title: "وسط الرياض القديم", text: "قصر المصمك والبطحاء والأسواق.", km: "نحو 358 كم" },
    ],
  },
  flight: {
    heading: "مسافر جوًا من الرياض؟",
    text: "يبعد مطار الملك خالد الدولي نحو 356 كم عن وسط بريدة، أي قرابة 3 ساعات ونصف. أرسل لنا موعد رحلتك ونقترح عليك وقت المغادرة من القصيم مع وقت كافٍ لإجراءات السفر وللتوقف في الطريق.",
    link: { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض" },
  },
  train: {
    heading: "السيارة أم القطار؟",
    text: "يربط خط الشمال التابع للخطوط الحديدية السعودية بين القصيم والرياض، ويناسب المسافر بحقائب خفيفة. لكن محطة القصيم تقع على بعد نحو 27 كم خارج وسط بريدة، فستحتاج إلى مشوار إليها ومشوار آخر في الرياض. أما السيارة فتأخذك من بابك في القصيم إلى بابك في الرياض في مشوار واحد، مع التوقف متى أردت.",
    source: { href: "https://www.sar.com.sa", label: "الخطوط الحديدية السعودية (الموقع الرسمي)" },
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في بريدة أو عنيزة أو الرس، أو موقع المزرعة على الخريطة",
      "العنوان في الرياض، أو موعد رحلتك من مطار الملك خالد",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ وقت المشوار الثاني",
    ],
  },
  back: {
    heading: "عائد إلى القصيم؟",
    text: "احجز من الرياض إلى القصيم مشوارًا ثانيًا بالأسعار الابتدائية نفسها. أرسل التاريخين في رسالة واحدة ونؤكد لك المشوارين معًا.",
    link: { href: "/routes/riyadh-to-qassim", label: "من الرياض إلى القصيم" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/riyadh-to-qassim", label: "من الرياض إلى القصيم", text: "الطريق نفسه شمالًا", photo: "highway" },
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", text: "من وإلى مطار الملك خالد الدولي", photo: "airport" },
      { href: "/routes/hail-to-riyadh", label: "من حائل إلى الرياض", text: "من أبعد شمالًا على الطريق 65", photo: "hail" },
      { href: "/taxi-service/riyadh", label: "تاكسي الرياض", text: "مشاوير داخل العاصمة", photo: "skyline" },
    ],
    chips: [
      { href: "/taxi-service/buraidah", label: "تاكسي بريدة" },
      { href: "/routes/riyadh-to-hail", label: "من الرياض إلى حائل" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في القصيم، والعنوان في الرياض أو موعد الرحلة، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فورتشنر حتى 5، أو يوكن حتى 7." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 600 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  askCars: "مجموعة أكبر أو حقائب كثيرة؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونقترح عليك السيارة المناسبة.",
  cta: { heading: "احجز سيارتك من القصيم إلى الرياض", text: "أرسل مكان الاستلام في القصيم، والعنوان في الرياض أو موعد رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const QRY_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من القصيم إلى الرياض؟", answer: "من 600 ريال للسيدان (حتى 3 ركاب)، و700 ريال لتويوتا فورتشنر (حتى 5 ركاب)، و1,200 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الرياض عن بريدة؟", answer: "نحو 349 كم بالطريق من وسط بريدة إلى العليا في وسط الرياض، أي قرابة 3 ساعات وربع إلى 3 ساعات ونصف من القيادة دون توقف." },
  { question: "هل تستلمونني من عنيزة أو الرس؟", answer: "نعم. من عنيزة نحو 351 كم إلى وسط الرياض، ومن الرس نحو 410 كم، أي قرابة 4 ساعات. أرسل العنوان أو موقعًا على الخريطة." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 356 كم عن وسط بريدة، أي قرابة 3 ساعات ونصف. أرسل موعد رحلتك ونقترح عليك وقت المغادرة من القصيم." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "الطريق 65 لمسافة نحو 326 كم، وهو يمتد من القصيم إلى الرياض ويدخل المدينة باسم طريق الملك فهد." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل القطار خيار مناسب؟", answer: "يربط خط الشمال التابع للخطوط الحديدية السعودية بين القصيم والرياض. لكن محطة القصيم تقع على بعد نحو 27 كم خارج وسط بريدة، لذا تناسبك السيارة أكثر مع الحقائب أو العائلة أو إذا كان عنوانك بعيدًا عن المحطة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];

export const QRY_MENTIONS = [
  { "@type": "City", name: "Buraidah", sameAs: "https://en.wikipedia.org/wiki/Buraidah" },
  { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
  { "@type": "AdministrativeArea", name: "Al-Qassim Province", sameAs: "https://en.wikipedia.org/wiki/Al-Qassim_Province" },
  { "@type": "Place", name: "Highway 65", sameAs: "https://en.wikipedia.org/wiki/Highway_65_(Saudi_Arabia)" },
  { "@type": "Airport", name: "King Khalid International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
];
