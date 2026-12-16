import type { Faq } from "@/data/faqs";
import { DJB_PHOTOS, DJB_PHOTOS_AR } from "@/data/dammam-to-jubail-route";
import { DMB_PHOTOS, DMB_PHOTOS_AR } from "@/data/dammam-airport-to-bahrain-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /routes/dammam-airport-to-jubail and its Arabic page: copy for components/routes/DmmJubailRouteView.tsx (rebuilt
 * 16 Dec 2026). Angle: landing at King Fahd International Airport (DMM) and going straight up to Jubail. A
 * boarding-pass hero, the arrival in three steps, a photo ladder of Jubail destinations with measured distances,
 * the road as three proportional segments, fares, a checklist with the ride back, and links. Stays distinct from
 * /routes/dammam-to-jubail (distance grid, road line, per-seat cards, photo guide).
 *
 * PRICES: data/route-vehicle-fares.ts: sedan (Camry, up to 3) from SAR 450, van (Staria / H1, up to 7) from SAR 700,
 *   Toyota Fortuner (up to 5) from SAR 800, whole car, one way.
 * ROUTING (OSRM, 16 Dec 2026) from King Fahd International Airport (26.4689, 49.7968; same point as
 *   data/dammam-airport-to-khobar-route.ts) to the Jubail points in data/dammam-to-jubail-route.ts:
 *   old Jubail (27.0007, 49.6532) 79.3 km 60 min · Jubail Commercial Port (27.0226, 49.6646) 81.2 km 63 min ·
 *   Al Fanateer (27.074, 49.565) 93.1 km 70 min · Al Huwaylat, Huwaylat Mall (27.0978, 49.5722) 94.8 km 70 min ·
 *   Royal Commission offices (27.1017, 49.5647) 95.5 km 70 min · Jalmudah (27.161, 49.5428) 103.9 km 77 min ·
 *   Ras Al Khair (27.4728, 49.3011) 188.1 km 141 min. Points from OpenStreetMap Nominatim.
 *   Road (OSRM steps to old Jubail): airport access ≈5 km, then the airport road (Route 605) ≈19 km east to join the
 *   Dhahran–Jubail Expressway (613) near Al Khatrashiyah, Qatif Governorate (≈24 km), north on the expressway ≈44 km,
 *   then King Abdulaziz Street into Jubail from ≈68 km. Central Dammam → old Jubail is 84.0 km, so the airport is
 *   slightly closer. The old page's "70 km / 50 min" is replaced.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed (the old page did):
 *   meet-and-greet, flight tracking, free waiting, fixed prices. Also not claimed: site or plant access, regular
 *   contracts.
 */

export const DMJ_PATH = "/routes/dammam-airport-to-jubail";
export const DMJ_REVIEWED = "2026-12-16";

export const DMJ_PHOTOS = {
  apron: DMB_PHOTOS.hero,
  terminal: DK_PHOTOS.airport,
  aerial: DJB_PHOTOS.aerial,
  minaret: DJB_PHOTOS.minaret,
  port: DJB_PHOTOS.port,
  fanateer: DJB_PHOTOS.fanateer,
  marina: DJB_PHOTOS.marina,
  plants: DJB_PHOTOS.plants,
  evening: DJB_PHOTOS.evening,
  marjan: DK_PHOTOS.marjan,
};
export type DmjPk = keyof typeof DMJ_PHOTOS;

export const DMJ_PHOTOS_AR: typeof DMJ_PHOTOS = {
  apron: DMB_PHOTOS_AR.hero,
  terminal: DK_PHOTOS_AR.airport,
  aerial: DJB_PHOTOS_AR.aerial,
  minaret: DJB_PHOTOS_AR.minaret,
  port: DJB_PHOTOS_AR.port,
  fanateer: DJB_PHOTOS_AR.fanateer,
  marina: DJB_PHOTOS_AR.marina,
  plants: DJB_PHOTOS_AR.plants,
  evening: DJB_PHOTOS_AR.evening,
  marjan: DK_PHOTOS_AR.marjan,
};

export const DMJ = {
  h1: "Dammam Airport to Jubail by Private Car",
  kicker: "King Fahd International Airport (DMM) → Jubail",
  intro:
    "Landed at King Fahd International Airport? A private car with driver takes you from the airport straight to old Jubail or Jubail Industrial City. About an hour, from SAR 450 for the whole car.",
  summary:
    "Dammam Airport to Jubail is about 79 km by road from King Fahd International Airport (DMM) to old Jubail, roughly an hour of driving, and about 93–96 km to Jubail Industrial City (Al Fanateer, Al Huwaylat and the Royal Commission offices), roughly 1 hour 10 minutes. The car takes the airport road east, then the Dhahran–Jubail Expressway north. A private sedan for up to 3 passengers costs from SAR 450, a van for up to 7 from SAR 700 and a Toyota Fortuner for up to 5 from SAR 800, one way for the whole car. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  pass: {
    label: "Your ride",
    fromCode: "DMM",
    fromName: "King Fahd International Airport",
    toCode: "JUB",
    toName: "Jubail",
    cells: [
      { k: "Old Jubail", v: "≈79 km · 1 h" },
      { k: "Industrial City", v: "≈93–96 km · 1 h 10" },
      { k: "Car", v: "Private, whole car" },
      { k: "Hours", v: "24/7" },
    ],
    priceLabel: "From",
    price: "SAR 450",
    priceNote: "Sedan · van from 700 · Fortuner from 800",
  },
  formTitle: "Get your price from the airport to Jubail",
  arrival: {
    heading: "From the plane to Jubail",
    steps: [
      { title: "Book with your flight", text: "Send your flight number, landing time and the place you're going in Jubail." },
      { title: "We agree the pickup", text: "We confirm the car, the price and the pickup time with you on WhatsApp." },
      { title: "About an hour", text: "The airport road east, then the expressway north up the coast to Jubail." },
    ],
  },
  ladder: {
    heading: "How far is your part of Jubail?",
    intro: "Road distance and driving time from the airport, measured for this page. Light traffic.",
    items: [
      { place: "Old Jubail", text: "The original town by the sea", km: "79 km", time: "60 min", photo: "minaret" as DmjPk },
      { place: "Jubail Commercial Port", text: "Just north of the old town", km: "81 km", time: "63 min", photo: "port" as DmjPk },
      { place: "Al Fanateer", text: "The corniche and beach in the Industrial City", km: "93 km", time: "70 min", photo: "fanateer" as DmjPk },
      { place: "Al Huwaylat and the Royal Commission", text: "Homes, offices and the marina in the Industrial City", km: "95–96 km", time: "70 min", photo: "marina" as DmjPk },
      { place: "Jalmudah", text: "The northern districts of the Industrial City", km: "104 km", time: "77 min", photo: "plants" as DmjPk },
    ],
    note: "Going on to Ras Al Khair? It's about 188 km from the airport. Ask us for the price.",
    closer: "The airport is on the north side of Dammam, so it's slightly closer to Jubail than central Dammam is (about 84 km).",
  },
  road: {
    heading: "The road, in three parts",
    intro: "To old Jubail, about 79 km.",
    parts: [
      { km: 24, label: "Airport road", text: "Out of the airport and east on Route 605" },
      { km: 44, label: "Dhahran–Jubail Expressway", text: "North up the coast from near Qatif" },
      { km: 11, label: "Into Jubail", text: "King Abdulaziz Street to old Jubail, or on to the Industrial City" },
    ],
    unit: "km",
    stops: "The driver stops whenever you ask, for prayer, food or a rest.",
  },
  askCars: "More than 7 people, or tools and equipment as well as bags? Send us the details on WhatsApp and we'll suggest a car.",
  checklist: {
    heading: "Before you book",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your flight number and landing time",
      "The exact place in Jubail: old town, port, Industrial City district, or the gate or building your host gave you",
      "How many passengers and bags",
      "Your WhatsApp number that works when you land",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Flying out again?",
    text: "Book Jubail to Dammam Airport for the ride back, at the same starting prices. Send us your flight time and we'll set the pickup time.",
    link: { href: "/routes/jubail-to-dammam-airport", label: "Jubail to Dammam Airport" },
    city: { text: "Starting from an address in Dammam instead of the airport?", link: { href: "/routes/dammam-to-jubail", label: "Dammam to Jubail" } },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers", text: "Every ride from King Fahd International Airport", photo: "terminal" as DmjPk },
      { href: "/taxi-service/jubail", label: "Taxi in Jubail", text: "Rides around old Jubail and the Industrial City", photo: "aerial" as DmjPk },
      { href: "/routes/dammam-airport-to-khobar", label: "Dammam Airport to Khobar", text: "South to Khobar and Dhahran instead", photo: "marjan" as DmjPk },
      { href: "/routes/riyadh-to-jubail", label: "Riyadh to Jubail", text: "From the capital, about 460 km", photo: "evening" as DmjPk },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-abqaiq", label: "Dammam Airport to Abqaiq" },
      { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain" },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Flight number, landing time, the place in Jubail, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, van for up to 7, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 450." },
    { title: "Travel", text: "Airport to your door in Jubail, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Dammam Airport to Jubail Car", text: "Send your flight number, landing time, the place in Jubail, and how many passengers and bags. We reply with your car and price." },
};

export const DMJ_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam Airport to Jubail?", answer: "From SAR 450 for a sedan (up to 3 passengers), SAR 700 for a van (up to 7) and SAR 800 for a Toyota Fortuner (up to 5), one way for the whole car." },
  { question: "How far is Jubail from Dammam Airport?", answer: "About 79 km from King Fahd International Airport to old Jubail, and about 93–96 km to Jubail Industrial City (Al Fanateer, Al Huwaylat and the Royal Commission offices). Jalmudah is about 104 km." },
  { question: "How long does the drive take?", answer: "About an hour to old Jubail and about 1 hour 10 minutes to the Industrial City in light traffic." },
  { question: "Which road does the car take?", answer: "The airport road (Route 605) east for about 19 km, then the Dhahran–Jubail Expressway north up the coast, then into Jubail." },
  { question: "Is Jubail closer to the airport or to Dammam city?", answer: "Slightly closer to the airport. Old Jubail is about 79 km from the airport and about 84 km from central Dammam." },
  { question: "What should I send when I book?", answer: "Your flight number, landing time, the place in Jubail, and how many passengers and bags. We confirm the pickup time with you." },
  { question: "My flight lands late at night. Is that a problem?", answer: "No. We run 24 hours a day. Send your landing time when you book." },
  { question: "Can you take me to a plant or site in the Industrial City?", answer: "We take you to the address, gate or building you give us. Entry to the site is arranged by your host." },
  { question: "Can you take me back to the airport for my flight home?", answer: "Yes. Book Jubail to Dammam Airport, at the same starting prices, and send us your flight time." },
  { question: "Can you go further north to Ras Al Khair?", answer: "Yes. Ras Al Khair is about 188 km from the airport. Ask us for the price." },
];

export const DMJ_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam Airport (DMM) to Jubail. My flight, landing time and the place in Jubail:",
  waLabel: "Prefer WhatsApp?",
  k: { arrival: "Arrival", ladder: "Distances", road: "The road", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam Airport to Jubail questions",
  form: { serviceType: "Airport Transfer", route: "Dammam Airport to Jubail", pickup: "King Fahd International Airport (DMM)", dropoff: "Jubail", message: "Flight number and landing time, place in Jubail (old town, port, Industrial City district or gate), passengers, bags, child seats" },
};

export const DMJ_UI_AR: typeof DMJ_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الدمام إلى الجبيل. رقم رحلتي وموعد الهبوط والوجهة في الجبيل:",
  waLabel: "تفضّل واتساب؟",
  k: { arrival: "الوصول", ladder: "المسافات", road: "الطريق", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الدمام إلى الجبيل",
  form: { serviceType: "نقل من المطار", route: "Dammam Airport to Jubail", pickup: "King Fahd International Airport (DMM)", dropoff: "Jubail", message: "رقم الرحلة وموعد الهبوط، الوجهة في الجبيل (البلدة القديمة، الميناء، حي في المدينة الصناعية أو البوابة)، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DMJ_AR: typeof DMJ = {
  h1: "من مطار الدمام إلى الجبيل بسيارة خاصة",
  kicker: "مطار الملك فهد الدولي (DMM) ← الجبيل",
  intro:
    "وصلت إلى مطار الملك فهد الدولي؟ سيارة خاصة مع سائق تنقلك من المطار مباشرة إلى الجبيل البلد أو مدينة الجبيل الصناعية. قرابة ساعة، من 450 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الدمام إلى الجبيل نحو 79 كم بالطريق من مطار الملك فهد الدولي إلى الجبيل البلد، أي قرابة ساعة من القيادة، ونحو 93 إلى 96 كم إلى مدينة الجبيل الصناعية (الفناتير والحويلات ومقر الهيئة الملكية)، أي قرابة ساعة و10 دقائق. تسلك السيارة طريق المطار شرقًا ثم طريق الظهران الجبيل السريع شمالًا. سعر السيدان الخاصة (حتى 3 ركاب) من 450 ريالًا، والفان (حتى 7 ركاب) من 700 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 800 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  pass: {
    label: "رحلتك",
    fromCode: "DMM",
    fromName: "مطار الملك فهد الدولي",
    toCode: "JUB",
    toName: "الجبيل",
    cells: [
      { k: "الجبيل البلد", v: "نحو 79 كم · ساعة" },
      { k: "المدينة الصناعية", v: "نحو 93 إلى 96 كم · ساعة و10 دقائق" },
      { k: "السيارة", v: "خاصة، السيارة كاملة" },
      { k: "أوقات العمل", v: "على مدار الساعة" },
    ],
    priceLabel: "من",
    price: "450 ريالًا",
    priceNote: "سيدان · فان من 700 · فورتشنر من 800",
  },
  formTitle: "اعرف سعر رحلتك من المطار إلى الجبيل",
  arrival: {
    heading: "من الطائرة إلى الجبيل",
    steps: [
      { title: "احجز مع رقم رحلتك", text: "أرسل رقم الرحلة وموعد الهبوط والمكان الذي تتجه إليه في الجبيل." },
      { title: "نتفق على الاستلام", text: "نؤكد لك السيارة والسعر ووقت الاستلام عبر واتساب." },
      { title: "قرابة ساعة", text: "طريق المطار شرقًا، ثم الطريق السريع شمالًا على الساحل إلى الجبيل." },
    ],
  },
  ladder: {
    heading: "كم تبعد وجهتك في الجبيل؟",
    intro: "المسافة بالطريق ووقت القيادة من المطار، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    items: [
      { place: "الجبيل البلد", text: "البلدة الأصلية على البحر", km: "79 كم", time: "60 دقيقة", photo: "minaret" },
      { place: "ميناء الجبيل التجاري", text: "شمال البلدة القديمة مباشرة", km: "81 كم", time: "63 دقيقة", photo: "port" },
      { place: "الفناتير", text: "الكورنيش والشاطئ في المدينة الصناعية", km: "93 كم", time: "70 دقيقة", photo: "fanateer" },
      { place: "الحويلات والهيئة الملكية", text: "أحياء سكنية ومكاتب والمرسى في المدينة الصناعية", km: "95 إلى 96 كم", time: "70 دقيقة", photo: "marina" },
      { place: "جلمودة", text: "الأحياء الشمالية من المدينة الصناعية", km: "104 كم", time: "77 دقيقة", photo: "plants" },
    ],
    note: "متجه إلى رأس الخير؟ تبعد نحو 188 كم عن المطار. اسألنا عن السعر.",
    closer: "يقع المطار شمال الدمام، لذا فهو أقرب قليلًا إلى الجبيل من وسط الدمام (نحو 84 كم).",
  },
  road: {
    heading: "الطريق في ثلاثة أجزاء",
    intro: "إلى الجبيل البلد، نحو 79 كم.",
    parts: [
      { km: 24, label: "طريق المطار", text: "الخروج من المطار ثم شرقًا على الطريق 605" },
      { km: 44, label: "طريق الظهران الجبيل السريع", text: "شمالًا على الساحل من قرب القطيف" },
      { km: 11, label: "دخول الجبيل", text: "شارع الملك عبدالعزيز إلى الجبيل البلد، أو إلى المدينة الصناعية" },
    ],
    unit: "كم",
    stops: "يتوقف السائق متى طلبت، للصلاة أو الطعام أو الاستراحة.",
  },
  askCars: "أكثر من 7 أشخاص، أو معدات وأدوات مع الحقائب؟ أرسل لنا التفاصيل عبر واتساب ونقترح عليك السيارة المناسبة.",
  checklist: {
    heading: "قبل الحجز",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "رقم رحلتك وموعد الهبوط",
      "المكان بالضبط في الجبيل: البلد، الميناء، حي في المدينة الصناعية، أو البوابة أو المبنى الذي أعطاك إياه مضيفك",
      "عدد الركاب والحقائب",
      "رقم واتساب يعمل عند وصولك",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "مسافر مرة أخرى؟",
    text: "احجز من الجبيل إلى مطار الدمام لرحلة العودة بالأسعار الابتدائية نفسها. أرسل لنا موعد رحلتك ونحدد لك وقت الاستلام.",
    link: { href: "/routes/jubail-to-dammam-airport", label: "من الجبيل إلى مطار الدمام" },
    city: { text: "تنطلق من عنوان في الدمام بدلًا من المطار؟", link: { href: "/routes/dammam-to-jubail", label: "من الدمام إلى الجبيل" } },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام", text: "كل الرحلات من مطار الملك فهد الدولي", photo: "terminal" },
      { href: "/taxi-service/jubail", label: "تاكسي الجبيل", text: "مشاوير داخل الجبيل البلد والمدينة الصناعية", photo: "aerial" },
      { href: "/routes/dammam-airport-to-khobar", label: "من مطار الدمام إلى الخبر", text: "جنوبًا إلى الخبر والظهران بدلًا من ذلك", photo: "marjan" },
      { href: "/routes/riyadh-to-jubail", label: "من الرياض إلى الجبيل", text: "من العاصمة، نحو 460 كم", photo: "evening" },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-abqaiq", label: "من مطار الدمام إلى بقيق" },
      { href: "/routes/dammam-airport-to-bahrain", label: "من مطار الدمام إلى البحرين" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "رقم الرحلة وموعد الهبوط والوجهة في الجبيل وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 450 ريالًا." },
    { title: "سافر", text: "من المطار إلى بابك في الجبيل، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار الدمام إلى الجبيل", text: "أرسل رقم رحلتك وموعد الهبوط والوجهة في الجبيل وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DMJ_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الدمام إلى الجبيل؟", answer: "من 450 ريالًا للسيدان (حتى 3 ركاب)، و700 ريال للفان (حتى 7)، و800 ريال لتويوتا فورتشنر (حتى 5)، للاتجاه الواحد وللسيارة كاملة." },
  { question: "كم تبعد الجبيل عن مطار الدمام؟", answer: "نحو 79 كم من مطار الملك فهد الدولي إلى الجبيل البلد، ونحو 93 إلى 96 كم إلى مدينة الجبيل الصناعية (الفناتير والحويلات ومقر الهيئة الملكية). وتبعد جلمودة نحو 104 كم." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة ساعة إلى الجبيل البلد، وقرابة ساعة و10 دقائق إلى المدينة الصناعية في حركة سير خفيفة." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "طريق المطار (الطريق 605) شرقًا نحو 19 كم، ثم طريق الظهران الجبيل السريع شمالًا على الساحل، ثم إلى داخل الجبيل." },
  { question: "هل الجبيل أقرب إلى المطار أم إلى مدينة الدمام؟", answer: "أقرب قليلًا إلى المطار. تبعد الجبيل البلد نحو 79 كم عن المطار ونحو 84 كم عن وسط الدمام." },
  { question: "ما الذي أرسله عند الحجز؟", answer: "رقم رحلتك وموعد الهبوط والوجهة في الجبيل وعدد الركاب والحقائب. ونؤكد معك وقت الاستلام." },
  { question: "رحلتي تهبط في وقت متأخر من الليل. هل هذه مشكلة؟", answer: "لا. نعمل على مدار الساعة. أرسل موعد الهبوط عند الحجز." },
  { question: "هل توصلونني إلى مصنع أو موقع عمل في المدينة الصناعية؟", answer: "نوصلك إلى العنوان أو البوابة أو المبنى الذي تعطينا إياه. أما الدخول إلى الموقع فيرتبه مضيفك." },
  { question: "هل تعيدونني إلى المطار لرحلة العودة؟", answer: "نعم. احجز من الجبيل إلى مطار الدمام بالأسعار الابتدائية نفسها، وأرسل لنا موعد رحلتك." },
  { question: "هل توصلون أبعد شمالًا إلى رأس الخير؟", answer: "نعم. تبعد رأس الخير نحو 188 كم عن المطار. اسألنا عن السعر." },
];

const W = "https://en.wikipedia.org/wiki/";
export const DMJ_MENTIONS = [
  { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: `${W}King_Fahd_International_Airport` },
  { "@type": "City", name: "Jubail", sameAs: `${W}Jubail` },
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "City", name: "Qatif", sameAs: `${W}Qatif` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
