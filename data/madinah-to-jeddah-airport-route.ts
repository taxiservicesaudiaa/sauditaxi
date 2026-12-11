import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";

/**
 * /routes/madinah-to-jeddah-airport and its Arabic page — copy for components/routes/MadinahJedRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: what it costs; when to leave Madinah for my flight;
 * which terminal; where in Madinah you collect me; car, Haramain train or flying from Madinah instead; what to
 * have ready. The city page (/routes/madinah-to-jeddah) covers Jeddah drop-offs, the miqat and the road.
 *
 * PRICES (data/route-vehicle-fares.ts; partner rate sheet Dec 2026, Jeddah ⇄ Madinah, airport = city): Camry 350 ·
 *   Hyundai Staria/H1 van 450 · Toyota Fortuner 600 · GMC Yukon 1,000. SAR, whole car, one way, starting prices.
 *   The +90 SAR Umrah parking is for pickups at Jeddah Airport only; it is not mentioned on this drop-off page.
 * OWNER: 24/7; stops wherever the client asks; NO overnight stays; drivers speak Arabic and Urdu. No flight tracking.
 * Routing (OSRM, 11 Dec 2026) to KAIA Terminal 1 (21.6673, 39.1712): Prophet's Mosque 395.7 km / 4.6 h free-flow ·
 *   Quba 394.3 · Madinah Haramain station 404.6 · Madinah Airport (MED) 411.4. Haram → MED ≈20 km (price list).
 * Leaving time = departure − about 3 h at the airport (common airline advice for international flights; Saudia
 *   check-in counters open 3 h before international departures) − about 4½ h driving − a short stop ≈ 8 h before.
 *   Presented as a rough guide, with "check your airline".
 * Terminals (Khaleej Times / Gulf News / Saudi Gazette, Sep–Oct 2026): Terminal 4 began phased operations on
 *   27 Sep 2026; North Terminal flights moved to T4 and the Hajj and Umrah terminals from 17 Oct 2026; Terminal 1
 *   serves Saudia and many other airlines. The page says only that airlines have been moving and to check.
 * NOT stated: fixed prices, flight tracking, meet-and-greet, luggage help, arrival-time guarantees, train times
 *   or fares, which airline uses which terminal, English-speaking drivers.
 */

export const MJA_PATH = "/routes/madinah-to-jeddah-airport";
export const MJA_REVIEWED = "2026-12-11";

export const MJA_PHOTOS = {
  hero: MED_PHOTOS.plaza,
  t1: JPORT_PHOTOS.t1,
  hajj: { ...JEDDAH_PHOTOS.airport, w: 1600, h: 1195 },
  kaia: JED_PHOTOS.aerial,
  station: JED_PHOTOS.station,
  aerial: MED_PHOTOS.aerial,
  quba: MED_PHOTOS.quba,
  medDusk: MED_AIRPORT_PHOTOS.dusk,
  nabawiGate: MP.nabawiGate,
};
type Pk = keyof typeof MJA_PHOTOS;

export const MJA = {
  h1: "Madinah to Jeddah Airport by Private Car",
  kicker: "Flying home from JED",
  summary:
    "Madinah to Jeddah Airport is about 396 km from the Prophet's Mosque to Terminal 1 of King Abdulaziz International Airport, around 4½ hours of driving. A private car costs from SAR 350 one way for a Toyota Camry (whole car), SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. We drive 24/7; for an international flight, plan to leave Madinah about 8 hours before departure.",
  intro:
    "Your flight leaves from Jeddah, your hotel is in Madinah. We collect you at the hotel, drive you to the terminal your airline uses, and help you work out when to leave so you're not watching the clock.",
  price: { label: "From", value: "SAR 350", note: "Toyota Camry · whole car · one way" },
  formTitle: "Get your price to Jeddah Airport",
  facts: [
    { k: "Prophet's Mosque to Terminal 1", v: "≈396 km" },
    { k: "Driving time", v: "about 4½ hours" },
    { k: "Leave before an international flight", v: "about 8 hours" },
    { k: "Hours", v: "24/7" },
  ],
  countBack: {
    heading: "When to leave Madinah",
    intro: "Work back from your departure time. For an international flight it comes to roughly 8 hours:",
    blocks: [
      { value: "≈3 h", label: "At the airport", note: "Many airlines advise about 3 hours before an international flight. Check what yours asks." },
      { value: "≈4½ h", label: "On the road", note: "About 396 km from the Prophet's Mosque to Terminal 1." },
      { value: "≈½ h", label: "A stop", note: "For prayer, food or a rest. Add more if you want longer stops." },
    ],
    exampleTitle: "For example",
    th: { flight: "Flight departs", leave: "Leave Madinah by" },
    examples: [
      { flight: "03:00", leave: "19:00 the evening before" },
      { flight: "10:00", leave: "02:00 the same night" },
      { flight: "16:00", leave: "08:00" },
      { flight: "22:00", leave: "14:00" },
    ],
    note: "A rough guide. Leave earlier in Ramadan and the Hajj season, or if your airline asks you to arrive earlier. For a domestic flight you usually need less time at the airport.",
  },
  terminals: {
    heading: "Which terminal?",
    text: "Jeddah Airport has more than one passenger terminal, and during 2026 several airlines moved: Terminal 4 began opening in September and the North Terminal's flights were moved in October. Check your terminal with your airline a day or two before you fly and send it to us with your flight number. The driver takes you to that terminal.",
    items: [
      { name: "Terminal 1", photo: "t1" as Pk },
      { name: "Hajj and Umrah terminals", photo: "hajj" as Pk },
    ],
    source: { href: "https://www.kaia.sa", label: "King Abdulaziz International Airport (official)" },
  },
  pickups: {
    heading: "Pickup in Madinah",
    intro: "Road distance to Terminal 1 from where most departures start:",
    items: [
      { name: "Central Area hotels", km: "≈396 km", photo: "aerial" as Pk, text: "Around the Prophet's Mosque. If a car can't reach the entrance, we agree the nearest pickup point." },
      { name: "Quba and south Madinah", km: "≈394 km", photo: "quba" as Pk, text: "Hotels and homes on the south side of the city." },
      { name: "Madinah Airport (MED)", km: "≈411 km", photo: "medDusk" as Pk, text: "Changed flights? We can collect you at Madinah Airport and drive you to Jeddah's." },
    ],
    more: "Starting from the Haramain station or another address? Send it with your booking; the station is about 405 km from Terminal 1.",
  },
  options: {
    heading: "Three ways to reach your flight",
    intro: "A car isn't the only option. Here is how they compare:",
    items: [
      { key: "car", title: "Private car to the terminal", points: ["From your hotel door to your terminal.", "Bags stay with you in one vehicle.", "Leave at any hour, stop where you like."], link: null as null | { href: string; label: string } },
      { key: "train", title: "Haramain train to the airport station", points: ["The railway has a station at Jeddah Airport.", "You need a ride to Madinah station first, about 9 km from the Prophet's Mosque.", "Check timetables and luggage rules on the official site."], link: { href: "https://sar.hhr.sa", label: "Haramain railway (official)" } },
      { key: "fly", title: "Fly from Madinah instead", points: ["If your airline lets you start in Madinah, the airport is about 20 km from the Prophet's Mosque.", "Only works if your ticket allows it."], link: { href: "/airport-transfer/madinah-airport", label: "Madinah Airport transfers" } },
    ],
  },
  checklist: {
    heading: "Have these ready",
    items: [
      "Your flight number, departure time and terminal",
      "Passports and tickets in your hand luggage, not in the boot",
      "The number of suitcases, cabin bags, wheelchairs and pushchairs",
      "Your hotel name and the time you want to leave",
      "A WhatsApp number that works on the day",
    ],
  },
  related:
    "Not flying straight away? [Madinah to Jeddah](/routes/madinah-to-jeddah) covers hotels and addresses in the city. Going to Makkah first? See [Madinah to Makkah](/routes/madinah-to-makkah). Arriving the other way? Book [Jeddah Airport to Madinah](/routes/jeddah-airport-to-madinah). More about the airport on our [Jeddah Airport transfers](/airport-transfer/jeddah-airport) page, and for the city you're leaving, [Madinah taxi](/cities/madinah).",
  steps: [
    { title: "Send your flight", text: "Flight number, departure time, terminal and your Madinah hotel." },
    { title: "Choose the car", text: "From SAR 350 for a sedan to SAR 1,000 for a GMC Yukon." },
    { title: "Agree the pickup time", text: "We confirm the car, the time to leave and your price." },
    { title: "Travel", text: "The driver collects you at the hotel and drives you to your terminal." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Car to Jeddah Airport", text: "Send your flight time, terminal, Madinah hotel, passengers and bags. We reply with your car, pickup time and price." },
};

export const MJA_FAQS: Faq[] = [
  { question: "How much is a car from Madinah to Jeddah Airport?", answer: "From SAR 350 one way for a Toyota Camry, SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. The price is for the whole car. We confirm your exact price when you book." },
  { question: "How early should I leave Madinah for my flight?", answer: "For an international flight, about 8 hours before departure: roughly 4½ hours on the road, a short stop and about 3 hours at the airport. Leave earlier in Ramadan and the Hajj season, or if your airline asks you to arrive earlier." },
  { question: "How far is Jeddah Airport from Madinah?", answer: "About 396 km by road from the Prophet's Mosque to Terminal 1, and about 411 km from Madinah Airport." },
  { question: "Which terminal will you take me to?", answer: "The one your airline uses. Airlines moved between Jeddah Airport's terminals during 2026, so check with your airline shortly before you fly and send us the terminal with your flight number." },
  { question: "Can we leave in the middle of the night for an early flight?", answer: "Yes. We work 24/7, so a pickup at 1 or 2 in the morning is normal on this route." },
  { question: "Can we stop in Jeddah before going to the airport?", answer: "Yes. Tell us where when you book, for example a meal on the Corniche or a visit to family, and we include it when we confirm your price and pickup time." },
  { question: "Which car fits a family with a lot of luggage?", answer: "For up to 7 people with suitcases, the Hyundai Staria or H1 van starts at SAR 450 and the GMC Yukon at SAR 1,000. Tell us the number of bags and we suggest the right one." },
  { question: "Is the Haramain train a good alternative?", answer: "It can be. The railway has a station at Jeddah Airport, but you need a ride to Madinah station first, about 9 km from the Prophet's Mosque. Check timetables and luggage rules on the railway's official site." },
];

export const MJA_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I need a car from Madinah to Jeddah Airport. Flight number and time, terminal, hotel and passengers:",
  waLabel: "Prefer WhatsApp?",
  k: { when: "Timing", terminals: "Terminals", pickups: "Pickup", options: "Your options", checklist: "Checklist", related: "Related trips", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Madinah to Jeddah Airport questions",
  relatedTitle: "Other trips you might need",
  departs: "Departure",
  form: { serviceType: "Airport Transfer", route: "Madinah to Jeddah Airport", pickup: "Madinah", dropoff: "Jeddah Airport (JED)", message: "Flight number and time, terminal, Madinah hotel, passengers, bags, child seats" },
};

export const MJA_UI_AR: typeof MJA_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أحتاج سيارة من المدينة المنورة إلى مطار جدة. رقم الرحلة ووقتها، الصالة، الفندق وعدد الركاب:",
  waLabel: "تفضّل واتساب؟",
  k: { when: "التوقيت", terminals: "الصالات", pickups: "الاستلام", options: "خياراتك", checklist: "قائمة التجهيز", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من المدينة المنورة إلى مطار جدة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  departs: "الإقلاع",
  form: { serviceType: "نقل المطار", route: "Madinah to Jeddah Airport", pickup: "Madinah", dropoff: "Jeddah Airport (JED)", message: "رقم الرحلة ووقتها، الصالة، فندقك في المدينة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const MJA_PHOTOS_AR: typeof MJA_PHOTOS = {
  hero: { ...MJA_PHOTOS.hero, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  t1: { ...MJA_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  hajj: { ...MJA_PHOTOS.hajj, alt: "حجاج يسيرون بحقائبهم تحت المظلات الخيمية البيضاء في صالة الحجاج بمطار الملك عبدالعزيز الدولي", caption: "صالة الحجاج في مطار الملك عبدالعزيز الدولي" },
  kaia: { ...MJA_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة، مع الصالات والمدرجات ومواقف السيارات", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  station: { ...MJA_PHOTOS.station, alt: "السقف الأبيض المضلع وصالة محطة قطار الحرمين في مطار جدة", caption: "محطة قطار الحرمين في مطار جدة" },
  aerial: { ...MJA_PHOTOS.aerial, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
  quba: { ...MJA_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  medDusk: { ...MJA_PHOTOS.medDusk, alt: "مطار المدينة المنورة عند الغسق: مظلة الصالة المضاءة ومسجد المطار بمئذنته الشبكية العالية", caption: "مطار المدينة المنورة عند الغسق" },
  nabawiGate: { ...MJA_PHOTOS.nabawiGate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
};

export const MJA_AR: typeof MJA = {
  h1: "من المدينة المنورة إلى مطار جدة بسيارة خاصة",
  kicker: "رحلة العودة من مطار جدة",
  summary:
    "المسافة من المدينة المنورة إلى مطار جدة نحو 396 كم من المسجد النبوي إلى الصالة 1 في مطار الملك عبدالعزيز الدولي، أي قرابة 4 ساعات ونصف من القيادة. تبدأ أسعار السيارة الخاصة من 350 ريالًا للاتجاه الواحد لتويوتا كامري (السيارة كاملة)، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. نعمل على مدار الساعة، وللرحلات الدولية خطط للمغادرة من المدينة قبل نحو 8 ساعات من الإقلاع.",
  intro:
    "رحلتك الجوية من جدة وفندقك في المدينة المنورة. نستقبلك من الفندق ونوصلك إلى الصالة التي تستخدمها شركة الطيران، ونساعدك في تحديد وقت الانطلاق حتى لا تقلق بشأن الوقت.",
  price: { label: "يبدأ من", value: "350 ريالًا", note: "تويوتا كامري · السيارة كاملة · اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك إلى مطار جدة",
  facts: [
    { k: "من المسجد النبوي إلى الصالة 1", v: "نحو 396 كم" },
    { k: "مدة القيادة", v: "قرابة 4 ساعات ونصف" },
    { k: "الانطلاق قبل رحلة دولية", v: "قرابة 8 ساعات" },
    { k: "أوقات العمل", v: "على مدار الساعة" },
  ],
  countBack: {
    heading: "متى تغادر المدينة المنورة",
    intro: "احسب الوقت رجوعًا من موعد الإقلاع. للرحلة الدولية يصل المجموع إلى نحو 8 ساعات:",
    blocks: [
      { value: "نحو 3 ساعات", label: "في المطار", note: "تنصح كثير من شركات الطيران بالحضور قبل نحو 3 ساعات من الرحلة الدولية. تحقق مما تطلبه شركتك." },
      { value: "نحو 4.5 ساعات", label: "على الطريق", note: "نحو 396 كم من المسجد النبوي إلى الصالة 1." },
      { value: "نحو نصف ساعة", label: "توقف", note: "للصلاة أو الطعام أو الراحة. أضف وقتًا إن أردت توقفات أطول." },
    ],
    exampleTitle: "أمثلة",
    th: { flight: "موعد الإقلاع", leave: "غادر المدينة قبل" },
    examples: [
      { flight: "03:00", leave: "19:00 من مساء اليوم السابق" },
      { flight: "10:00", leave: "02:00 من الليلة نفسها" },
      { flight: "16:00", leave: "08:00" },
      { flight: "22:00", leave: "14:00" },
    ],
    note: "تقدير تقريبي. غادر مبكرًا أكثر في رمضان وموسم الحج أو إذا طلبت شركة الطيران الحضور مبكرًا. أما الرحلات الداخلية فتحتاج عادة إلى وقت أقل في المطار.",
  },
  terminals: {
    heading: "أي صالة؟",
    text: "في مطار جدة أكثر من صالة للمسافرين، وخلال عام 2026 انتقلت عدة شركات طيران بينها: بدأ تشغيل الصالة 4 في سبتمبر ونُقلت رحلات الصالة الشمالية في أكتوبر. تحقق من صالتك لدى شركة الطيران قبل السفر بيوم أو يومين وأرسلها لنا مع رقم الرحلة، ويوصلك السائق إلى تلك الصالة.",
    items: [
      { name: "الصالة 1", photo: "t1" },
      { name: "صالات الحج والعمرة", photo: "hajj" },
    ],
    source: { href: "https://www.kaia.sa", label: "مطار الملك عبدالعزيز الدولي (الموقع الرسمي)" },
  },
  pickups: {
    heading: "الاستلام في المدينة المنورة",
    intro: "المسافة بالطريق إلى الصالة 1 من أكثر نقاط الانطلاق شيوعًا:",
    items: [
      { name: "فنادق المنطقة المركزية", km: "نحو 396 كم", photo: "aerial", text: "حول المسجد النبوي. إن تعذر وصول السيارة إلى المدخل نتفق معك على أقرب نقطة استلام." },
      { name: "قباء وجنوب المدينة", km: "نحو 394 كم", photo: "quba", text: "الفنادق والمنازل في الجهة الجنوبية من المدينة." },
      { name: "مطار المدينة المنورة (MED)", km: "نحو 411 كم", photo: "medDusk", text: "تغيرت رحلتك؟ نستقبلك من مطار المدينة ونوصلك إلى مطار جدة." },
    ],
    more: "ستنطلق من محطة قطار الحرمين أو من عنوان آخر؟ أرسله مع طلب الحجز؛ تبعد المحطة نحو 405 كم عن الصالة 1.",
  },
  options: {
    heading: "ثلاث طرق للوصول إلى رحلتك",
    intro: "السيارة ليست الخيار الوحيد، وهذه مقارنة بينها:",
    items: [
      { key: "car", title: "سيارة خاصة إلى الصالة", points: ["من باب فندقك إلى صالتك.", "حقائبك معك في مركبة واحدة.", "انطلق في أي ساعة وتوقف حيث تشاء."], link: null },
      { key: "train", title: "قطار الحرمين إلى محطة المطار", points: ["للقطار محطة في مطار جدة.", "تحتاج أولًا إلى وسيلة توصلك إلى محطة المدينة، على بعد نحو 9 كم من المسجد النبوي.", "تحقق من المواعيد وقواعد الأمتعة في الموقع الرسمي."], link: { href: "https://sar.hhr.sa", label: "قطار الحرمين (الموقع الرسمي)" } },
      { key: "fly", title: "السفر من مطار المدينة بدلًا من جدة", points: ["إن سمحت شركة الطيران ببدء رحلتك من المدينة، فالمطار على بعد نحو 20 كم من المسجد النبوي.", "يصلح فقط إن كانت تذكرتك تسمح بذلك."], link: { href: "/airport-transfer/madinah-airport", label: "التوصيل من مطار المدينة وإليه" } },
    ],
  },
  checklist: {
    heading: "جهّز هذه المعلومات",
    items: [
      "رقم الرحلة ووقت الإقلاع والصالة",
      "جوازات السفر والتذاكر في حقيبة اليد لا في صندوق السيارة",
      "عدد الحقائب الكبيرة وحقائب اليد والكراسي المتحركة وعربات الأطفال",
      "اسم فندقك والوقت الذي تريد الانطلاق فيه",
      "رقم واتساب يعمل يوم السفر",
    ],
  },
  related:
    "لن تسافر جوًا مباشرة؟ صفحة [من المدينة المنورة إلى جدة](/routes/madinah-to-jeddah) للفنادق والعناوين داخل المدينة. متجه إلى مكة أولًا؟ راجع [من المدينة إلى مكة](/routes/madinah-to-makkah). قادم في الاتجاه المعاكس؟ احجز [من مطار جدة إلى المدينة](/routes/jeddah-airport-to-madinah). ولمزيد عن المطار راجع صفحة [التوصيل من مطار جدة وإليه](/airport-transfer/jeddah-airport)، وعن المدينة التي تغادرها [تاكسي المدينة المنورة](/cities/madinah).",
  steps: [
    { title: "أرسل بيانات رحلتك", text: "رقم الرحلة ووقت الإقلاع والصالة وفندقك في المدينة." },
    { title: "اختر السيارة", text: "من 350 ريالًا للسيدان حتى 1,000 ريال لجي إم سي يوكن." },
    { title: "اتفق على وقت الاستلام", text: "نؤكد لك السيارة ووقت الانطلاق والسعر." },
    { title: "انطلق", text: "يستقبلك السائق من الفندق ويوصلك إلى صالتك." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك إلى مطار جدة", text: "أرسل وقت رحلتك والصالة وفندقك في المدينة وعدد الركاب والحقائب. نرد عليك بالسيارة ووقت الاستلام والسعر." },
};

export const MJA_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة من المدينة المنورة إلى مطار جدة؟", answer: "يبدأ من 350 ريالًا للاتجاه الواحد لتويوتا كامري، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. السعر للسيارة كاملة، ونؤكد لك السعر النهائي عند الحجز." },
  { question: "متى يجب أن أغادر المدينة للحاق برحلتي؟", answer: "للرحلة الدولية قبل نحو 8 ساعات من الإقلاع: قرابة 4 ساعات ونصف على الطريق، وتوقف قصير، ونحو 3 ساعات في المطار. غادر مبكرًا أكثر في رمضان وموسم الحج أو إذا طلبت شركة الطيران الحضور مبكرًا." },
  { question: "كم يبعد مطار جدة عن المدينة المنورة؟", answer: "نحو 396 كم بالطريق من المسجد النبوي إلى الصالة 1، ونحو 411 كم من مطار المدينة." },
  { question: "إلى أي صالة توصلونني؟", answer: "إلى الصالة التي تستخدمها شركة الطيران. انتقلت شركات طيران بين صالات مطار جدة خلال 2026، لذا تحقق من شركتك قبل السفر بقليل وأرسل لنا الصالة مع رقم الرحلة." },
  { question: "هل يمكن الانطلاق في منتصف الليل لرحلة مبكرة؟", answer: "نعم، نعمل على مدار الساعة، والاستلام في الواحدة أو الثانية فجرًا أمر معتاد في هذا المسار." },
  { question: "هل يمكن التوقف في جدة قبل الذهاب إلى المطار؟", answer: "نعم. أخبرنا بالمكان عند الحجز، كوجبة على الكورنيش أو زيارة للأهل، ونأخذه في الحسبان عند تأكيد السعر ووقت الاستلام." },
  { question: "أي سيارة تناسب عائلة معها حقائب كثيرة؟", answer: "لما يصل إلى 7 أشخاص مع الحقائب، يبدأ فان هيونداي ستاريا أو H1 من 450 ريالًا وجي إم سي يوكن من 1,000 ريال. أخبرنا بعدد الحقائب ونقترح عليك الأنسب." },
  { question: "هل قطار الحرمين بديل جيد؟", answer: "قد يكون كذلك. للقطار محطة في مطار جدة، لكنك تحتاج أولًا إلى الوصول إلى محطة المدينة على بعد نحو 9 كم من المسجد النبوي. تحقق من المواعيد وقواعد الأمتعة في الموقع الرسمي للقطار." },
];
