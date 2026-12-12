import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";

/**
 * /routes/makkah-to-jeddah-airport and its Arabic page: copy for components/routes/MakkahToJedRouteView.tsx (rebuilt
 * 12 Dec 2026, replacing the 29 Nov quote-only version). Angle: the flight home. A pickup-time calculator (flight
 * time + domestic/international → when to leave the hotel), Makkah pickups with distances to Terminal 1, terminals,
 * car or train, the last-morning checklist, fares and related trips.
 *
 * PRICES: derived by the owner's rules (airport = city, reverse = same, 10 Dec 2026) from "jeddah-to-makkah": sedan
 * 300, Hyundai Staria 350, Toyota HiAce 500, GMC Yukon XL 600. The SAR 90 Umrah parking is for pickups at the
 * airport only, so it is not added on this drop-off page. Flagged to the owner for confirmation.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. No flight tracking.
 * Routing (OSRM, 12 Dec 2026) to KAIA Terminal 1 (21.6673, 39.1712): Haramain station (Al-Rusaifah) 91.3 km (71 min) ·
 *   Jabal Omar 94.5 (73) · Shoqiyah 95.3 (76) · Al-Masjid al-Haram 95.6 (77) · Awali 99.6 (81) · Aziziyah 99.9 (79).
 * Calculator: a rough guide = departure − 3 h (international) or 2 h (domestic) at the airport − about 1 h 20 min
 *   driving − 30 min for leaving the central area and loading bags. "Check your airline" shown with the result.
 * Terminals: as on /routes/madinah-to-jeddah-airport (T4 phased opening from 27 Sep 2026; North Terminal flights moved
 *   in Oct 2026); the page only says airlines have moved and to check.
 */

export const MJX_PATH = "/routes/makkah-to-jeddah-airport";
export const MJX_REVIEWED = "2026-12-12";

export const MJX_PHOTOS = {
  hero: MP.night,
  t1: MP.t1,
  hajj: { ...JEDDAH_PHOTOS.airport, w: 1600, h: 1195 },
  kaia: JED_PHOTOS.aerial,
  aquarium: JED_PHOTOS.aquarium,
  station: JED_PHOTOS.station,
  train: MP.train,
  abraj: MP.abraj,
  marwa: MP.marwa,
  fountain: { ...JEDDAH_PHOTOS.fountain, w: 1600, h: 1067 },
  nabawi: MP.nabawi,
};
type Pk = keyof typeof MJX_PHOTOS;

export const MJX = {
  h1: "Makkah to Jeddah Airport Transfer",
  kicker: "The flight home · Makkah hotel → JED",
  intro:
    "Your Umrah is over, the bags are packed and the flight is booked. A private car collects you from your Makkah hotel and drives you about 95 km to King Abdulaziz International Airport, with the pickup time set back from your flight. From SAR 300 for the whole car.",
  summary:
    "Makkah to Jeddah Airport is about 95 km by road from Al-Masjid al-Haram to Terminal 1 of King Abdulaziz International Airport (JED), roughly 1¼ hours of driving on Highway 40, plus time to leave the central area. For an international flight, a rough guide is to leave your hotel about 5 hours before departure. A private car costs from SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. There's no airport parking charge on drop-offs.",
  price: { label: "From", value: "SAR 300", note: "sedan, whole car · no parking charge on drop-offs" },
  formTitle: "Send your flight, get your price",
  calc: {
    heading: "When should we collect you?",
    intro: "Enter your flight's departure time. We add the airport, the drive and time to get out of central Makkah.",
    flightLabel: "Flight departs at",
    typeLabel: "Flight type",
    intl: "International",
    dom: "Domestic",
    result: "Leave your hotel around",
    breakdown: { airport: "At the airport before departure", drive: "Driving to Terminal 1", leave: "Leaving the central area and loading bags" },
    intlH: "3 h",
    domH: "2 h",
    driveH: "1 h 20 min",
    leaveH: "30 min",
    note: "A rough guide. Your airline's check-in rules come first; send us your flight and we confirm the pickup time.",
    prev: "the day before",
  },
  pickups: {
    heading: "From your Makkah hotel to Terminal 1",
    intro: "Road distance measured for this page; driving time in light traffic.",
    rows: [
      { area: "Haramain station, Al-Rusaifah", km: "≈91 km", time: "about 1¼ h" },
      { area: "Jabal Omar", km: "≈95 km", time: "about 1¼ h" },
      { area: "Shoqiyah", km: "≈95 km", time: "about 1¼ h" },
      { area: "Al-Masjid al-Haram area", km: "≈96 km", time: "about 1¼ h" },
      { area: "Awali", km: "≈100 km", time: "about 1 h 20 min" },
      { area: "Aziziyah", km: "≈100 km", time: "about 1 h 20 min" },
    ],
    note: "Hotels right by the Haram: if cars can't reach the entrance, we agree a nearby pickup point the day before.",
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
  train: {
    heading: "Car or Haramain train?",
    text: "Haramain trains run from Makkah station at Al-Rusaifah to a station at Jeddah Airport. You'd still need a ride from your hotel to Al-Rusaifah, 9–13 km, and to carry your bags and Zamzam through both stations. A car goes from the hotel door to the terminal door.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official site)" },
  },
  morning: {
    heading: "The last morning: checklist",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Passports and boarding passes in your hand luggage",
      "Zamzam packed the way your airline allows",
      "Terminal checked with your airline",
      "Bags counted and ready in the lobby",
      "Pickup point agreed if your hotel is by the Haram",
      "Our WhatsApp number saved, in case your flight changes",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/makkah-to-jeddah", tag: "Staying in Jeddah first?", title: "Makkah to Jeddah", photo: "fountain" as Pk },
      { href: "/makkah/jeddah-airport-to-makkah-umrah", tag: "Your next Umrah", title: "Jeddah Airport to Makkah", photo: "marwa" as Pk },
      { href: "/routes/madinah-to-jeddah-airport", tag: "Flying from Madinah's side", title: "Madinah to Jeddah Airport", photo: "nabawi" as Pk },
    ],
    chips: [
      { href: "/airport-transfer/jeddah-airport", label: "Jeddah Airport transfers" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/taxi-service/makkah", label: "Makkah taxi" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, departure time, your Makkah hotel, passengers and bags." },
    { title: "Pick the car", text: "Sedan, Hyundai Staria, Toyota HiAce or GMC Yukon XL." },
    { title: "Get the price and pickup time", text: "We confirm the car, price (from SAR 300) and when to leave." },
    { title: "Travel", text: "Hotel to terminal. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Makkah to Jeddah Airport Car", text: "Send your flight number, departure time, Makkah hotel, and how many passengers and bags. We reply with your car, price and pickup time." },
};

export const MJX_FAQS: Faq[] = [
  { question: "How much is a taxi from Makkah to Jeddah Airport?", answer: "From SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. There's no airport parking charge on drop-offs." },
  { question: "How far is Jeddah Airport from Makkah?", answer: "About 95 km by road from Al-Masjid al-Haram to Terminal 1, roughly 1¼ hours of driving in light traffic." },
  { question: "When should I leave Makkah for my flight?", answer: "As a rough guide, about 5 hours before an international departure and about 4 hours before a domestic one. That covers the drive, leaving the central area and your time at the airport. Send your flight and we'll confirm a pickup time." },
  { question: "Which terminal will you take us to?", answer: "The one your airline uses. Several airlines moved terminals in 2026, so check yours with the airline and send it to us." },
  { question: "Can you collect us from a hotel next to the Haram?", answer: "Yes. If cars can't reach the entrance, we agree a nearby pickup point with you the day before." },
  { question: "Is there an extra charge at the airport?", answer: "Not for drop-offs. The SAR 90 airport parking charge applies only when we collect Umrah travellers at Jeddah Airport." },
  { question: "We're a group of 10 with lots of luggage. Which car?", answer: "A Toyota HiAce seats up to 11. Tell us how many bags and Zamzam containers you have so the right car comes." },
  { question: "Is the Haramain train an option?", answer: "Yes, trains run from Makkah station at Al-Rusaifah to Jeddah Airport. You'd need a ride to the station and to carry your bags through both stations." },
];

export const MJX_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Makkah to Jeddah Airport. My flight number and departure time:",
  waLabel: "Prefer WhatsApp?",
  k: { calc: "Pickup time", pickups: "Pickup", terminals: "Terminals", train: "Car or train", morning: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Makkah to Jeddah Airport questions",
  th: { area: "Pickup area", km: "To Terminal 1", time: "Driving" },
  form: { serviceType: "Airport Transfer", route: "Makkah to Jeddah Airport", pickup: "Makkah", dropoff: "Jeddah Airport (JED)", message: "Flight number and departure time, Makkah hotel, passengers, bags and Zamzam, child seats" },
};

export const MJX_UI_AR: typeof MJX_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مكة المكرمة إلى مطار جدة. رقم رحلتي وموعد الإقلاع:",
  waLabel: "تفضّل واتساب؟",
  k: { calc: "وقت الاستلام", pickups: "الاستلام", terminals: "الصالات", train: "السيارة أم القطار", morning: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مكة إلى مطار جدة",
  th: { area: "منطقة الاستلام", km: "إلى الصالة 1", time: "القيادة" },
  form: { serviceType: "توصيل المطار", route: "Makkah to Jeddah Airport", pickup: "Makkah", dropoff: "Jeddah Airport (JED)", message: "رقم الرحلة وموعد الإقلاع، فندقك في مكة، عدد الركاب، الحقائب وماء زمزم، مقاعد الأطفال" },
};

export const MJX_PHOTOS_AR: typeof MJX_PHOTOS = {
  hero: { ...MJX_PHOTOS.hero, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  t1: { ...MJX_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  hajj: { ...MJX_PHOTOS.hajj, alt: "حجاج يسيرون بحقائبهم تحت المظلات الخيمية البيضاء في صالة الحجاج بمطار الملك عبدالعزيز الدولي", caption: "صالة الحجاج في مطار الملك عبدالعزيز الدولي" },
  kaia: { ...MJX_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة، مع الصالات والمدرجات ومواقف السيارات", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  aquarium: { ...MJX_PHOTOS.aquarium, alt: "حوض الأسماك الأسطواني الكبير داخل الصالة 1 في مطار الملك عبدالعزيز الدولي", caption: "حوض الأسماك في الصالة 1" },
  station: { ...MJX_PHOTOS.station, alt: "السقف الأبيض المضلع وصالة محطة قطار الحرمين في مطار جدة", caption: "محطة قطار الحرمين في مطار جدة" },
  train: { ...MJX_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
  abraj: { ...MJX_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  marwa: { ...MJX_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  fountain: { ...MJX_PHOTOS.fountain, alt: "نافورة الملك فهد في جدة تقذف الماء في سماء الغروب البرتقالية فوق النخيل", caption: "نافورة الملك فهد عند الغروب" },
  nabawi: { ...MJX_PHOTOS.nabawi, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
};

export const MJX_AR: typeof MJX = {
  h1: "التوصيل من مكة المكرمة إلى مطار جدة",
  kicker: "رحلة العودة · من فندقك في مكة إلى مطار جدة",
  intro:
    "انتهت عمرتك، والحقائب جاهزة، والرحلة محجوزة. تستلمك سيارة خاصة من فندقك في مكة وتقطع بك نحو 95 كم إلى مطار الملك عبدالعزيز الدولي، ووقت الاستلام محسوب بالرجوع من موعد رحلتك. من 300 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مكة المكرمة إلى مطار جدة نحو 95 كم بالطريق من المسجد الحرام إلى الصالة 1 في مطار الملك عبدالعزيز الدولي، أي قرابة ساعة وربع من القيادة على الطريق 40، يضاف إليها وقت الخروج من المنطقة المركزية. وللرحلات الدولية، القاعدة التقريبية أن تغادر فندقك قبل الإقلاع بنحو 5 ساعات. سعر السيارة الخاصة من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. ولا رسوم موقف على التوصيل إلى المطار.",
  price: { label: "من", value: "300 ريال", note: "سيدان، للسيارة كاملة · لا رسوم موقف على التوصيل" },
  formTitle: "أرسل رحلتك واعرف السعر",
  calc: {
    heading: "متى نستلمك؟",
    intro: "أدخل موعد إقلاع رحلتك. نضيف وقت المطار والقيادة ووقت الخروج من وسط مكة.",
    flightLabel: "موعد الإقلاع",
    typeLabel: "نوع الرحلة",
    intl: "دولية",
    dom: "داخلية",
    result: "غادر فندقك نحو الساعة",
    breakdown: { airport: "في المطار قبل الإقلاع", drive: "القيادة إلى الصالة 1", leave: "الخروج من المنطقة المركزية وتحميل الحقائب" },
    intlH: "3 ساعات",
    domH: "ساعتان",
    driveH: "ساعة و20 دقيقة",
    leaveH: "30 دقيقة",
    note: "قاعدة تقريبية، وتعليمات شركة الطيران تأتي أولًا. أرسل لنا رحلتك ونؤكد لك وقت الاستلام.",
    prev: "في اليوم السابق",
  },
  pickups: {
    heading: "من فندقك في مكة إلى الصالة 1",
    intro: "المسافة بالطريق، قسناها لهذه الصفحة؛ ووقت القيادة في حركة سير خفيفة.",
    rows: [
      { area: "محطة قطار الحرمين، الرصيفة", km: "نحو 91 كم", time: "نحو ساعة وربع" },
      { area: "جبل عمر", km: "نحو 95 كم", time: "نحو ساعة وربع" },
      { area: "الششة", km: "نحو 95 كم", time: "نحو ساعة وربع" },
      { area: "منطقة المسجد الحرام", km: "نحو 96 كم", time: "نحو ساعة وربع" },
      { area: "العوالي", km: "نحو 100 كم", time: "نحو ساعة و20 دقيقة" },
      { area: "العزيزية", km: "نحو 100 كم", time: "نحو ساعة و20 دقيقة" },
    ],
    note: "الفنادق الملاصقة للحرم: إن لم تصل السيارات إلى المدخل، نتفق معك على نقطة استلام قريبة في اليوم السابق.",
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
  train: {
    heading: "السيارة أم قطار الحرمين؟",
    text: "تسير قطارات الحرمين من محطة مكة في الرصيفة إلى محطة في مطار جدة. لكنك تحتاج مشوارًا من فندقك إلى الرصيفة، من 9 إلى 13 كم، وتحمل حقائبك وماء زمزم عبر المحطتين. أما السيارة فمن باب الفندق إلى باب الصالة.",
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  morning: {
    heading: "الصباح الأخير: قائمة التحقق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "جوازات السفر وبطاقات الصعود في حقيبة اليد",
      "ماء زمزم مُعبّأ بالطريقة التي تسمح بها شركة الطيران",
      "التأكد من الصالة لدى شركة الطيران",
      "الحقائب معدودة وجاهزة في البهو",
      "نقطة الاستلام متفق عليها إن كان فندقك ملاصقًا للحرم",
      "رقم واتساب الخاص بنا محفوظ، تحسبًا لأي تغيير في رحلتك",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/makkah-to-jeddah", tag: "تقيم في جدة أولًا؟", title: "من مكة إلى جدة", photo: "fountain" },
      { href: "/makkah/jeddah-airport-to-makkah-umrah", tag: "عمرتك القادمة", title: "من مطار جدة إلى مكة", photo: "marwa" },
      { href: "/routes/madinah-to-jeddah-airport", tag: "تسافر من جهة المدينة", title: "من المدينة إلى مطار جدة", photo: "nabawi" },
    ],
    chips: [
      { href: "/airport-transfer/jeddah-airport", label: "التوصيل من وإلى مطار جدة" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/taxi-service/makkah", label: "تاكسي مكة" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة وموعد الإقلاع وفندقك في مكة وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان أو هيونداي ستاريا أو تويوتا هايس أو جي إم سي يوكن إكس إل." },
    { title: "استلم السعر ووقت الاستلام", text: "نؤكد لك السيارة والسعر (من 300 ريال) ووقت المغادرة." },
    { title: "سافر", text: "من الفندق إلى الصالة. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مكة إلى مطار جدة", text: "أرسل رقم رحلتك وموعد الإقلاع وفندقك في مكة وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر ووقت الاستلام." },
};

export const MJX_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مكة إلى مطار جدة؟", answer: "من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. ولا رسوم موقف على التوصيل إلى المطار." },
  { question: "كم يبعد مطار جدة عن مكة؟", answer: "نحو 95 كم بالطريق من المسجد الحرام إلى الصالة 1، أي قرابة ساعة وربع من القيادة في حركة سير خفيفة." },
  { question: "متى أغادر مكة لألحق برحلتي؟", answer: "قاعدة تقريبية: قبل الإقلاع بنحو 5 ساعات للرحلات الدولية، ونحو 4 ساعات للرحلات الداخلية. يشمل ذلك القيادة والخروج من المنطقة المركزية ووقتك في المطار. أرسل رحلتك ونؤكد لك وقت الاستلام." },
  { question: "إلى أي صالة توصلوننا؟", answer: "إلى الصالة التي تستخدمها شركة طيرانك. انتقلت عدة شركات بين الصالات في عام 2026، فتحقق من صالتك لدى الشركة وأرسلها لنا." },
  { question: "هل تستلموننا من فندق ملاصق للحرم؟", answer: "نعم. إن لم تصل السيارات إلى المدخل، نتفق معك على نقطة استلام قريبة في اليوم السابق." },
  { question: "هل توجد رسوم إضافية في المطار؟", answer: "ليس على التوصيل إلى المطار. رسوم موقف المطار البالغة 90 ريالًا تُطبق فقط حين نستقبل مسافري العمرة في مطار جدة." },
  { question: "نحن مجموعة من 10 أشخاص مع أمتعة كثيرة، فأي سيارة؟", answer: "تويوتا هايس تتسع حتى 11 راكبًا. أخبرنا بعدد الحقائب وعبوات زمزم لتصل السيارة المناسبة." },
  { question: "هل قطار الحرمين خيار مناسب؟", answer: "نعم، تسير القطارات من محطة مكة في الرصيفة إلى مطار جدة. لكنك تحتاج مشوارًا إلى المحطة وتحمل حقائبك عبر المحطتين." },
];
