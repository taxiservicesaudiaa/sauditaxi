import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";

/**
 * /makkah/jeddah-airport-to-makkah-umrah and its Arabic page: copy for components/routes/JedMakkahUmrahRouteView.tsx
 * (rebuilt 13 Dec 2026, replacing the 29 Nov quote-only version). Angle: the first hours of an Umrah trip, from the
 * seatbelt sign to the first Tawaf. A receipt-style fare card with the SAR 90 airport parking added, a scroll-lit
 * arrival path, the ihram reminder, terminals, Makkah areas with distances, what to send, a stay itinerary of
 * related rides and an itinerary-style set of links.
 *
 * PRICES (data/route-vehicle-fares.ts "jeddah-airport-to-makkah", derived 13 Dec 2026 by the owner's rules: airport
 * = city, so the "jeddah-to-makkah" fares): sedan 300, Hyundai Staria 350, Toyota HiAce 500, GMC Yukon XL 600, plus
 * SAR 90 airport parking for Umrah travellers collected at Jeddah Airport (owner rule, 10 Dec 2026).
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu.
 * JED: NO flight tracking, name board, arrivals-hall meeting, free waiting or luggage help claimed; the meeting point
 * is agreed on WhatsApp before the flight, for the passenger's terminal.
 * Routing (OSRM, 13 Dec 2026) from KAIA Terminal 1 (21.6673, 39.1712): Haramain station (Al-Rusaifah) 90.7 km (69 min)
 *   · Shoqiyah 94.6 (76) · Ajyad 94.7 (73) · Kudai 97.0 (75) · Aziziyah 97.8 (77) · Al-Masjid al-Haram 98.9 (78) ·
 *   Awali 98.9 (79) · Jabal Omar 99.8 (75) · Al Naseem 99.9 (77).
 * Terminals: as on /routes/madinah-to-jeddah-airport (T4 phased opening from 27 Sep 2026; North Terminal flights moved
 *   to T4 and the Hajj and Umrah terminals from Oct 2026). Ihram: general guidance only.
 */

export const JAU_PATH = "/makkah/jeddah-airport-to-makkah-umrah";
export const JAU_REVIEWED = "2026-12-13";

export const JAU_PHOTOS = {
  hero: { ...JEDDAH_PHOTOS.airport, w: 1600, h: 1195 },
  t1: MP.t1,
  aquarium: JED_PHOTOS.aquarium,
  kaia: JED_PHOTOS.aerial,
  gate: MP.gate,
  courtyard: MP.courtyard,
  abraj: MP.abraj,
  marwa: MP.marwa,
  arches: MP.arches,
  night: MP.night,
  nabawi: MP.nabawi,
};
type Pk = keyof typeof JAU_PHOTOS;

export const JAU = {
  h1: "Jeddah Airport to Makkah Umrah Transfer",
  kicker: "Arriving for Umrah · JED → your Makkah hotel",
  intro:
    "You land at King Abdulaziz International Airport in ihram, tired, with bags and family to look after. A private car takes you from the terminal straight to your hotel near the Haram, about 95–100 km away. From SAR 300 for the whole car, plus SAR 90 airport parking for Umrah travellers.",
  summary:
    "Jeddah Airport to Makkah is about 95–100 km by road from Terminal 1 of King Abdulaziz International Airport (JED) to Al-Masjid al-Haram, roughly 1¼ hours of driving. A private car costs from SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. Umrah travellers collected at the airport add SAR 90 for airport parking, so a sedan comes to SAR 390. The meeting point is agreed with you on WhatsApp before you fly, and we run 24 hours a day.",
  price: { label: "From", value: "SAR 300", note: "+ SAR 90 airport parking for Umrah travellers" },
  formTitle: "Send your flight and hotel",
  receipt: {
    heading: "What you'll pay",
    intro: "The fare is for the whole car, one way. Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking.",
    cols: { car: "Car", seats: "Seats", fare: "Fare from", parking: "Parking", total: "Total from" },
    rows: [
      { car: "Sedan (Toyota Camry or similar)", seats: "up to 3", fare: "300", total: "390" },
      { car: "Hyundai Staria", seats: "up to 7", fare: "350", total: "440" },
      { car: "Toyota HiAce", seats: "up to 11", fare: "500", total: "590" },
      { car: "GMC Yukon XL", seats: "up to 7", fare: "600", total: "690" },
    ],
    parking: "90",
    currency: "SAR",
    foot: "Starting prices. We confirm your exact price when you book.",
  },
  path: {
    heading: "From the seatbelt sign to your first Tawaf",
    intro: "What the first few hours look like, step by step. Scroll down the line.",
    steps: [
      { t: "Wheels down", text: "Switch your phone on and send us a WhatsApp message to say you've landed." },
      { t: "Passport control", text: "Immigration takes as long as it takes; in the busy Umrah months, allow for queues." },
      { t: "Bags", text: "Collect your suitcases and keep the family together." },
      { t: "Meet your driver", text: "At the meeting point we agreed with you on WhatsApp before your flight, for your terminal." },
      { t: "The road to Makkah", text: "About 1¼ hours east, under the Quran Gate arch as you reach the city." },
      { t: "Your hotel", text: "To the door where cars are allowed, or the nearest open point near the Haram." },
      { t: "Your first Tawaf", text: "Rest first or go straight to the Haram. Your Umrah begins." },
    ],
  },
  ihram: {
    heading: "Ihram before you land",
    text: "Pilgrims flying in for Umrah usually enter ihram before the plane crosses the miqat, and many airlines announce when it's close. That's why this transfer normally goes straight to Makkah without a miqat stop. If you need to stop on the way, tell us when you book. For rulings, follow your group leader or scholar.",
    items: ["Put on ihram clothes before the flight or on board", "Keep your Umrah permit in the Nusuk app, if you have one", "Pack slippers you can slip off easily at the Haram", "Keep water and medicines in your hand luggage"],
    source: { href: "https://www.nusuk.sa", label: "Nusuk (official Umrah platform)" },
  },
  terminals: {
    heading: "Which terminal are you landing at?",
    text: "Jeddah Airport has more than one passenger terminal, and during 2026 several airlines moved: Terminal 4 began opening in September and the North Terminal's flights moved in October. Check your terminal with your airline before you fly and send it to us with your flight number; we agree the meeting point for that terminal.",
    items: [
      { name: "Hajj and Umrah terminals", photo: "hero" as Pk },
      { name: "Terminal 1", photo: "t1" as Pk },
    ],
    source: { href: "https://www.kaia.sa", label: "King Abdulaziz International Airport (official)" },
  },
  areas: {
    heading: "Where in Makkah is your hotel?",
    intro: "Road distance from Terminal 1, measured for this page. Driving time in light traffic.",
    rows: [
      { area: "Haramain station, Al-Rusaifah", km: "≈91 km", time: "about 1¼ h" },
      { area: "Shoqiyah", km: "≈95 km", time: "about 1¼ h" },
      { area: "Ajyad", km: "≈95 km", time: "about 1¼ h" },
      { area: "Kudai", km: "≈97 km", time: "about 1¼ h" },
      { area: "Aziziyah", km: "≈98 km", time: "about 1¼ h" },
      { area: "Al-Masjid al-Haram area", km: "≈99 km", time: "about 1¼ h" },
      { area: "Awali", km: "≈99 km", time: "about 1¼ h" },
      { area: "Jabal Omar", km: "≈100 km", time: "about 1¼ h" },
      { area: "Al Naseem", km: "≈100 km", time: "about 1¼ h" },
    ],
    note: "Hotels right by the Haram are often inside streets closed to cars, especially near prayer times. The driver stops at the nearest open point and you walk the last few minutes.",
  },
  send: {
    heading: "What to send us before you fly",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: ["Flight number and arrival time", "Your terminal, if you know it", "Your Makkah hotel", "How many passengers", "How many suitcases, and anything large", "Child seats, with the children's ages", "A WhatsApp number you'll use on the day"],
  },
  stay: {
    heading: "The rest of your Umrah",
    intro: "This ride is day one. These are the ones that usually follow.",
    items: [
      { day: "Day 1", title: "Jeddah Airport to Makkah", text: "This ride.", href: "/makkah/jeddah-airport-to-makkah-umrah", photo: "gate" as Pk, here: true },
      { day: "During your stay", title: "Hotel to the Haram", text: "Short rides from hotels beyond walking distance.", href: "/makkah/makkah-hotel-to-haram-transfer", photo: "courtyard" as Pk, here: false },
      { day: "A free morning", title: "Makkah Ziyarat", text: "Jabal al-Nour, Thawr, Mina and Arafat with a driver.", href: "/makkah/makkah-ziyarat-tour", photo: "night" as Pk, here: false },
      { day: "Next", title: "Makkah to Madinah", text: "Hotel to hotel, about 436 km.", href: "/routes/makkah-to-madinah", photo: "nabawi" as Pk, here: false },
      { day: "Going home", title: "Makkah to Jeddah Airport", text: "Pickup time set back from your flight.", href: "/routes/makkah-to-jeddah-airport", photo: "t1" as Pk, here: false },
    ],
    here: "You are here",
    chips: [
      { href: "/airport-transfer/jeddah-airport", label: "All Jeddah Airport transfers" },
      { href: "/routes/jeddah-airport-to-madinah", label: "Madinah first? Jeddah Airport to Madinah" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/taxi-service/makkah", label: "Makkah taxi" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, arrival time, terminal, Makkah hotel, passengers and bags." },
    { title: "Pick the car", text: "Sedan, Hyundai Staria, Toyota HiAce or GMC Yukon XL." },
    { title: "Get the price and meeting point", text: "We confirm the car, total price and where to meet at your terminal." },
    { title: "Land and go", text: "Straight to your hotel. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Jeddah Airport to Makkah Car", text: "Send your flight number, arrival time, terminal, Makkah hotel, and how many passengers and bags. We reply with your car, price and meeting point." },
};

export const JAU_FAQS: Faq[] = [
  { question: "How much is a taxi from Jeddah Airport to Makkah?", answer: "From SAR 300 for a sedan, SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. Umrah travellers collected at the airport add SAR 90 for airport parking, so a sedan comes to SAR 390." },
  { question: "Why is there a SAR 90 parking charge?", answer: "It covers airport parking when we collect Umrah travellers at Jeddah Airport. Other travellers pay the fare shown." },
  { question: "How far is Makkah from Jeddah Airport?", answer: "About 95–100 km by road from Terminal 1 to the Haram, roughly 1¼ hours of driving. Traffic near the Haram, especially around prayers and in Ramadan, adds time." },
  { question: "Where will I meet the driver?", answer: "At a meeting point we agree with you on WhatsApp before you fly, for the terminal you land at. Send your flight number and terminal when you book." },
  { question: "Will you stop at a miqat?", answer: "Pilgrims flying in usually enter ihram before the plane crosses the miqat, so the car goes straight to Makkah. If you need a stop, tell us when you book." },
  { question: "Can you drop us at the hotel door?", answer: "Where cars are allowed, yes. Some hotels are inside streets around the Haram that are closed to cars; then we stop at the nearest open point." },
  { question: "Our flight lands in the middle of the night. Is that a problem?", answer: "No. We run 24 hours a day. Send your arrival time and we plan around it." },
  { question: "Can I book the return to the airport now?", answer: "Yes. Send your departure flight as well, and we'll plan the Makkah to Jeddah Airport ride back from it." },
];

export const JAU_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'm arriving at Jeddah Airport for Umrah and need a car to my Makkah hotel. My flight number and arrival time:",
  waLabel: "Prefer WhatsApp?",
  k: { receipt: "Prices", path: "After you land", ihram: "Ihram", terminals: "Terminals", areas: "Drop-off", send: "Checklist", stay: "Your Umrah", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah Airport to Makkah questions",
  th: { area: "Hotel area", km: "From Terminal 1", time: "Driving" },
  form: { serviceType: "Umrah Airport Transfer", route: "Jeddah Airport to Makkah", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", message: "Flight number and arrival time, terminal, Makkah hotel, passengers, bags, child seats" },
};

export const JAU_UI_AR: typeof JAU_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، سأصل إلى مطار جدة لأداء العمرة وأحتاج سيارة إلى فندقي في مكة. رقم رحلتي وموعد الوصول:",
  waLabel: "تفضّل واتساب؟",
  k: { receipt: "الأسعار", path: "بعد الهبوط", ihram: "الإحرام", terminals: "الصالات", areas: "التوصيل", send: "قائمة التحقق", stay: "عمرتك", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن التوصيل من مطار جدة إلى مكة",
  th: { area: "منطقة الفندق", km: "من الصالة 1", time: "القيادة" },
  form: { serviceType: "توصيل عمرة من المطار", route: "Jeddah Airport to Makkah", pickup: "Jeddah Airport (JED)", dropoff: "Makkah", message: "رقم الرحلة وموعد الوصول، الصالة، فندقك في مكة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const JAU_PHOTOS_AR: typeof JAU_PHOTOS = {
  hero: { ...JAU_PHOTOS.hero, alt: "حجاج يسيرون بحقائبهم تحت المظلات الخيمية البيضاء في صالة الحجاج بمطار الملك عبدالعزيز الدولي", caption: "صالة الحجاج في مطار الملك عبدالعزيز الدولي" },
  t1: { ...JAU_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  aquarium: { ...JAU_PHOTOS.aquarium, alt: "حوض الأسماك الأسطواني الكبير داخل الصالة 1 في مطار الملك عبدالعزيز الدولي", caption: "حوض الأسماك في الصالة 1" },
  kaia: { ...JAU_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة، مع الصالات والمدرجات ومواقف السيارات", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  gate: { ...JAU_PHOTOS.gate, alt: "قوس بوابة مكة (بوابة القرآن) فوق الطريق السريع عند مدخل مكة من جهة جدة", caption: "بوابة مكة على طريق جدة" },
  courtyard: { ...JAU_PHOTOS.courtyard, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  abraj: { ...JAU_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  marwa: { ...JAU_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  arches: { ...JAU_PHOTOS.arches, alt: "صفوف من الأقواس المنقوشة والفوانيس المعلقة داخل المسجد الحرام في مكة", caption: "أقواس داخل المسجد الحرام" },
  night: { ...JAU_PHOTOS.night, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  nabawi: { ...JAU_PHOTOS.nabawi, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
};

export const JAU_AR: typeof JAU = {
  h1: "توصيل العمرة من مطار جدة إلى مكة المكرمة",
  kicker: "الوصول للعمرة · من مطار جدة إلى فندقك في مكة",
  intro:
    "تهبط في مطار الملك عبدالعزيز الدولي محرمًا ومتعبًا، ومعك حقائب وعائلة. تنقلك سيارة خاصة من الصالة مباشرة إلى فندقك قرب الحرم، على بعد نحو 95 إلى 100 كم. من 300 ريال للسيارة كاملة، ويُضاف 90 ريالًا رسوم موقف المطار لمسافري العمرة.",
  summary:
    "تبلغ المسافة من مطار جدة إلى مكة المكرمة نحو 95 إلى 100 كم بالطريق من الصالة 1 في مطار الملك عبدالعزيز الدولي إلى المسجد الحرام، أي قرابة ساعة وربع من القيادة. سعر السيارة الخاصة من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. ويضيف مسافرو العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار، فيصبح السيدان 390 ريالًا. نتفق معك على نقطة اللقاء عبر واتساب قبل سفرك، ونعمل على مدار الساعة.",
  price: { label: "من", value: "300 ريال", note: "+ 90 ريالًا رسوم موقف المطار لمسافري العمرة" },
  formTitle: "أرسل رحلتك وفندقك",
  receipt: {
    heading: "كم ستدفع",
    intro: "السعر للسيارة كاملة في اتجاه واحد. ويضيف مسافرو العمرة الذين نستقبلهم في مطار جدة 90 ريالًا رسوم موقف المطار.",
    cols: { car: "السيارة", seats: "المقاعد", fare: "السعر من", parking: "الموقف", total: "الإجمالي من" },
    rows: [
      { car: "سيدان (تويوتا كامري أو ما يماثلها)", seats: "حتى 3", fare: "300", total: "390" },
      { car: "هيونداي ستاريا", seats: "حتى 7", fare: "350", total: "440" },
      { car: "تويوتا هايس", seats: "حتى 11", fare: "500", total: "590" },
      { car: "جي إم سي يوكن إكس إل", seats: "حتى 7", fare: "600", total: "690" },
    ],
    parking: "90",
    currency: "ريال",
    foot: "أسعار تبدأ منها. نؤكد لك السعر الدقيق عند الحجز.",
  },
  path: {
    heading: "من إشارة حزام الأمان إلى طوافك الأول",
    intro: "كيف تمضي الساعات الأولى خطوة بخطوة. مرّر للأسفل على طول الخط.",
    steps: [
      { t: "الهبوط", text: "شغّل هاتفك وأرسل لنا رسالة واتساب بأنك وصلت." },
      { t: "الجوازات", text: "تستغرق إجراءات الجوازات ما تستغرقه؛ وفي أشهر العمرة المزدحمة توقّع بعض الانتظار." },
      { t: "الحقائب", text: "استلم حقائبك وأبقِ العائلة معًا." },
      { t: "لقاء السائق", text: "في نقطة اللقاء التي اتفقنا عليها معك عبر واتساب قبل رحلتك، حسب صالتك." },
      { t: "الطريق إلى مكة", text: "نحو ساعة وربع شرقًا، وتمر تحت قوس بوابة القرآن عند وصولك إلى المدينة." },
      { t: "فندقك", text: "إلى الباب حيث يُسمح للسيارات، أو إلى أقرب نقطة مفتوحة قرب الحرم." },
      { t: "طوافك الأول", text: "استرح أولًا أو اذهب مباشرة إلى الحرم. تبدأ عمرتك." },
    ],
  },
  ihram: {
    heading: "الإحرام قبل الهبوط",
    text: "يُحرم مسافرو العمرة القادمون جوًا عادة قبل أن تحاذي الطائرة الميقات، وتنبّه كثير من شركات الطيران عند اقترابه. لذلك يتجه هذا التوصيل عادة مباشرة إلى مكة دون توقف عند ميقات. وإن احتجت إلى التوقف في الطريق فأخبرنا عند الحجز. وللأحكام الشرعية اتبع مرشد مجموعتك أو عالمك.",
    items: ["لبس ثياب الإحرام قبل الرحلة أو على متن الطائرة", "تصريح العمرة في تطبيق نسك، إن كان لديك", "نعال يسهل خلعها عند الحرم", "الماء والأدوية في حقيبة اليد"],
    source: { href: "https://www.nusuk.sa", label: "نسك (المنصة الرسمية للعمرة)" },
  },
  terminals: {
    heading: "في أي صالة تهبط؟",
    text: "في مطار جدة أكثر من صالة للمسافرين، وخلال عام 2026 انتقلت عدة شركات طيران بينها: بدأ تشغيل الصالة 4 في سبتمبر ونُقلت رحلات الصالة الشمالية في أكتوبر. تحقق من صالتك لدى شركة الطيران قبل السفر وأرسلها لنا مع رقم الرحلة، ونتفق على نقطة اللقاء في تلك الصالة.",
    items: [
      { name: "صالات الحج والعمرة", photo: "hero" },
      { name: "الصالة 1", photo: "t1" },
    ],
    source: { href: "https://www.kaia.sa", label: "مطار الملك عبدالعزيز الدولي (الموقع الرسمي)" },
  },
  areas: {
    heading: "أين فندقك في مكة؟",
    intro: "المسافة بالطريق من الصالة 1، قسناها لهذه الصفحة. ووقت القيادة في حركة سير خفيفة.",
    rows: [
      { area: "محطة قطار الحرمين، الرصيفة", km: "نحو 91 كم", time: "نحو ساعة وربع" },
      { area: "الششة", km: "نحو 95 كم", time: "نحو ساعة وربع" },
      { area: "أجياد", km: "نحو 95 كم", time: "نحو ساعة وربع" },
      { area: "كدي", km: "نحو 97 كم", time: "نحو ساعة وربع" },
      { area: "العزيزية", km: "نحو 98 كم", time: "نحو ساعة وربع" },
      { area: "منطقة المسجد الحرام", km: "نحو 99 كم", time: "نحو ساعة وربع" },
      { area: "العوالي", km: "نحو 99 كم", time: "نحو ساعة وربع" },
      { area: "جبل عمر", km: "نحو 100 كم", time: "نحو ساعة وربع" },
      { area: "النسيم", km: "نحو 100 كم", time: "نحو ساعة وربع" },
    ],
    note: "الفنادق الملاصقة للحرم كثيرًا ما تقع في شوارع مغلقة أمام السيارات، خصوصًا قرب أوقات الصلاة. يتوقف السائق عند أقرب نقطة مفتوحة وتكون الدقائق الأخيرة سيرًا على الأقدام.",
  },
  send: {
    heading: "ما ترسله لنا قبل السفر",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: ["رقم الرحلة وموعد الوصول", "صالتك، إن كنت تعرفها", "فندقك في مكة", "عدد الركاب", "عدد الحقائب، وأي شيء كبير الحجم", "مقاعد الأطفال مع أعمار الأطفال", "رقم واتساب ستستخدمه يوم الوصول"],
  },
  stay: {
    heading: "بقية عمرتك",
    intro: "هذا المشوار هو اليوم الأول، وهذه المشاوير التي تليه عادة.",
    items: [
      { day: "اليوم الأول", title: "من مطار جدة إلى مكة", text: "هذا المشوار.", href: "/makkah/jeddah-airport-to-makkah-umrah", photo: "gate", here: true },
      { day: "خلال إقامتك", title: "من الفندق إلى الحرم", text: "مشاوير قصيرة من الفنادق البعيدة عن الحرم.", href: "/makkah/makkah-hotel-to-haram-transfer", photo: "courtyard", here: false },
      { day: "صباح فارغ", title: "الزيارات في مكة", text: "جبل النور وثور ومنى وعرفات مع سائق.", href: "/makkah/makkah-ziyarat-tour", photo: "night", here: false },
      { day: "التالي", title: "من مكة إلى المدينة", text: "من الفندق إلى الفندق، نحو 436 كم.", href: "/routes/makkah-to-madinah", photo: "nabawi", here: false },
      { day: "العودة", title: "من مكة إلى مطار جدة", text: "وقت الاستلام محسوب من موعد رحلتك.", href: "/routes/makkah-to-jeddah-airport", photo: "t1", here: false },
    ],
    here: "أنت هنا",
    chips: [
      { href: "/airport-transfer/jeddah-airport", label: "كل خدمات التوصيل من مطار جدة" },
      { href: "/routes/jeddah-airport-to-madinah", label: "المدينة أولًا؟ من مطار جدة إلى المدينة" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/taxi-service/makkah", label: "تاكسي مكة" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة وموعد الوصول والصالة وفندقك في مكة وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان أو هيونداي ستاريا أو تويوتا هايس أو جي إم سي يوكن إكس إل." },
    { title: "استلم السعر ونقطة اللقاء", text: "نؤكد لك السيارة والسعر الإجمالي ومكان اللقاء في صالتك." },
    { title: "اهبط وانطلق", text: "مباشرة إلى فندقك. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار جدة إلى مكة", text: "أرسل رقم رحلتك وموعد الوصول والصالة وفندقك في مكة وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر ونقطة اللقاء." },
};

export const JAU_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار جدة إلى مكة؟", answer: "من 300 ريال للسيدان، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. ويضيف مسافرو العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار، فيصبح السيدان 390 ريالًا." },
  { question: "لماذا تُضاف 90 ريالًا رسوم موقف؟", answer: "تغطي موقف المطار حين نستقبل مسافري العمرة في مطار جدة. أما باقي المسافرين فيدفعون السعر الظاهر." },
  { question: "كم تبعد مكة عن مطار جدة؟", answer: "نحو 95 إلى 100 كم بالطريق من الصالة 1 إلى الحرم، أي قرابة ساعة وربع من القيادة. وتزيد حركة السير قرب الحرم الوقت، خصوصًا قرب أوقات الصلاة وفي رمضان." },
  { question: "أين ألتقي بالسائق؟", answer: "في نقطة لقاء نتفق عليها معك عبر واتساب قبل سفرك، حسب الصالة التي تهبط فيها. أرسل رقم رحلتك وصالتك عند الحجز." },
  { question: "هل تتوقفون عند ميقات؟", answer: "يُحرم القادمون جوًا عادة قبل أن تحاذي الطائرة الميقات، فتتجه السيارة مباشرة إلى مكة. وإن احتجت إلى التوقف فأخبرنا عند الحجز." },
  { question: "هل توصلوننا إلى باب الفندق؟", answer: "حيث يُسمح للسيارات، نعم. وبعض الفنادق تقع في شوارع حول الحرم مغلقة أمام السيارات، فنتوقف عند أقرب نقطة مفتوحة." },
  { question: "تصل رحلتنا في منتصف الليل، فهل في ذلك مشكلة؟", answer: "لا. نعمل على مدار الساعة. أرسل موعد وصولك ونخطط حوله." },
  { question: "هل أحجز العودة إلى المطار الآن؟", answer: "نعم. أرسل رحلة المغادرة أيضًا، ونخطط مشوار العودة من مكة إلى مطار جدة بالرجوع من موعدها." },
];
