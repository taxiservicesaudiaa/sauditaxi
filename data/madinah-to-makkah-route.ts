import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";

/**
 * /routes/madinah-to-makkah and its Arabic page: copy for components/routes/MadinahToMakkahRouteView.tsx (rebuilt
 * 12 Dec 2026, replacing the 29 Nov quote-only version). Angle: Umrah begins on this drive. An arch motif around the
 * miqat at Dhul Hulaifah (Abyar Ali): the journey as four zones (before ihram, the miqat, in ihram, Makkah), a
 * ribbon of example departure times, an "ihram ready" tick list, Madinah pickups, arriving in Makkah, the train and the
 * miqat, fares, and arch-topped link cards.
 *
 * PRICES: data/route-vehicle-fares.ts "madinah-to-makkah": sedan 350, van 450, Fortuner 600, GMC Yukon 1,000
 * (partner sheet: Makkah ⇄ Madinah 350 / 450 / 600 / 1,000).
 * Owner operations: 24/7, stops anywhere on request, no overnight stays, drivers speak Arabic and Urdu.
 * Routing (OSRM, 12 Dec 2026): Prophet's Mosque → Dhul Hulaifah mosque (24.4136, 39.5436) 13.7 km (≈15 min);
 *   Dhul Hulaifah → Al-Masjid al-Haram 429.2 km (≈4¾ h). Prophet's Mosque → Haram via the miqat 442.9 km (300 min);
 *   direct 440.8 km. Quba → miqat 12.2 km (total 441.5); MED airport → miqat 29.3 km (total 458.6 km, 314 min).
 * Religious guidance is kept general ("ask your scholar or group leader"); the "around half an hour" at the miqat and
 * "the train does not stop at a miqat" come from the 29 Nov page.
 */

export const MDM_PATH = "/routes/madinah-to-makkah";
export const MDM_REVIEWED = "2026-12-12";

export const MDM_PHOTOS = {
  hero: MP.dhulHulaifah,
  plaza: MED_PHOTOS.plaza,
  gate: MP.nabawiGate,
  quba: MED_PHOTOS.quba,
  medAirport: MED_AIRPORT_PHOTOS.terminal,
  courtyard: MP.courtyard,
  abraj: MP.abraj,
  arches: MP.arches,
  night: MP.night,
  train: MP.train,
  marwa: MP.marwa,
  t1: MP.t1,
};
type Pk = keyof typeof MDM_PHOTOS;

export const MDM = {
  h1: "Madinah to Makkah by Private Car",
  kicker: "Madinah → Dhul Hulaifah → Makkah",
  intro:
    "You've prayed in the Prophet's Mosque, and now Umrah begins. The car collects you at your Madinah hotel, stops at Dhul Hulaifah so you can enter ihram, and takes you about 440 km south to your hotel in Makkah. From SAR 350 for the whole car.",
  summary:
    "Madinah to Makkah is about 443 km by road from the Prophet's Mosque to Al-Masjid al-Haram by way of the Dhul Hulaifah miqat (Abyar Ali), roughly 5 hours of driving plus your time at the miqat and any stops. The miqat mosque is 14 km from the Prophet's Mosque, about 15 minutes; from there it's 429 km to the Haram on Highway 15, the Hijrah Road. A private car costs from SAR 350 for a sedan (up to 3 passengers), SAR 450 for a van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon, one way for the whole car, hotel to hotel, with the miqat stop included when you ask for it.",
  price: { label: "From", value: "SAR 350", note: "sedan, whole car · miqat stop on request" },
  facts: [
    { k: "To the miqat", v: "≈14 km", s: "about 15 minutes" },
    { k: "Miqat to the Haram", v: "≈429 km", s: "about 4¾ hours" },
    { k: "Whole trip", v: "≈443 km", s: "plus the miqat and stops" },
  ],
  formTitle: "Get your price for Madinah to Makkah",
  zones: {
    heading: "One drive, four stages",
    intro: "The miqat divides the journey. Everything before it is preparation; everything after it is Umrah.",
    items: [
      { tag: "Before ihram", km: "0 km", title: "Your Madinah hotel", text: "Bathe and get ready before you leave. Some pilgrims put on their ihram clothes at the hotel and make the intention at the miqat.", photo: "gate" as Pk | null, gate: false },
      { tag: "The miqat", km: "≈14 km", title: "Dhul Hulaifah (Abyar Ali)", text: "The miqat mosque on Madinah's southern edge. Pray, make your intention for Umrah and begin the Talbiyah. Many families take around half an hour here.", photo: "hero" as Pk | null, gate: true },
      { tag: "In ihram", km: "≈14–440 km", title: "The Hijrah Road south", text: "About 4¾ hours on Highway 15. Stop for prayer, food or rest whenever your group needs to.", photo: null as Pk | null, gate: false },
      { tag: "Makkah", km: "≈443 km", title: "Your Makkah hotel", text: "Drop the bags first, or go as close to the Haram as cars may go that day.", photo: "courtyard" as Pk | null, gate: false },
    ],
  },
  ribbon: {
    heading: "When will we reach Makkah?",
    intro: "Three example departures from the Prophet's Mosque, with half an hour at the miqat. Driving only: add the time for any rest stops.",
    cols: { leave: "Leave the hotel", miqat: "At the miqat", go: "Leave the miqat", arrive: "Reach Makkah" },
    rows: [
      { name: "Early start", leave: "06:00", miqat: "06:15", go: "06:45", arrive: "≈11:30" },
      { name: "Mid-morning", leave: "09:00", miqat: "09:15", go: "09:45", arrive: "≈14:30" },
      { name: "Afternoon", leave: "15:00", miqat: "15:15", go: "15:45", arrive: "≈20:30" },
    ],
    note: "Tell us when you'd like to reach Makkah, and we'll suggest a pickup time.",
  },
  ready: {
    heading: "Ihram ready: your checklist",
    intro: "Tick as you pack. Nothing is saved or sent. For rulings, ask your scholar or group leader.",
    groups: [
      { title: "Keep with you in the car", items: ["Ihram clothes (for men, the two white cloths) in a small bag, not in the boot", "A belt or pins to keep the ihram in place", "Slippers or sandals that are easy to take off at the mosque", "Your Umrah permit in the Nusuk app, if you have one"] },
      { title: "Before you leave the hotel", items: ["Bathe and get ready", "Pack unscented soap and toiletries for after ihram begins", "Water and a light snack for the long stretch south", "Medicines in their original packs"] },
      { title: "Tell us when you book", items: ["That you'll stop at Dhul Hulaifah", "Your Makkah hotel, and whether it's right by the Haram", "Passengers, bags and any wheelchair", "Child seats, with the children's ages"] },
    ],
    source: { href: "https://www.nusuk.sa", label: "Nusuk (official Umrah platform)" },
  },
  pickups: {
    heading: "Collected anywhere in Madinah",
    intro: "Road distance to Al-Masjid al-Haram by way of the miqat, measured for this page.",
    rows: [
      { area: "Quba", miqat: "≈12 km", km: "≈442 km" },
      { area: "The Central Area, Prophet's Mosque", miqat: "≈14 km", km: "≈443 km" },
      { area: "Madinah Airport (MED)", miqat: "≈29 km", km: "≈459 km" },
    ],
    th: { area: "Pickup", miqat: "To the miqat", km: "To the Haram" },
    airport: "Landing at Madinah Airport and going straight to Makkah for Umrah? Send your flight, tell us you'll enter ihram on the way, and the miqat stop is planned in.",
    photos: ["plaza", "quba", "medAirport"] as Pk[],
  },
  arrive: {
    heading: "Arriving in Makkah in ihram",
    paragraphs: [
      "Most pilgrims go to the hotel first, leave the bags and rest a little before Umrah. If your hotel is in the streets around the Haram that cars can't enter that day, the driver takes you to the nearest open point, and the last few minutes are on foot.",
      "Staying further out, in Aziziyah, Shoqiyah or Awali? The car goes to the hotel door, and you can book a short ride to the Haram when you're ready.",
    ],
    photo: "abraj" as Pk,
  },
  train: {
    heading: "Going by train instead?",
    text: "The Haramain train does not stop at a miqat. If you're travelling by train, ask your scholar or group leader how to handle ihram before you board. By car, Dhul Hulaifah is simply part of the drive.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official site)" },
  },
  arches: {
    heading: "Before and after this drive",
    intro: "Where you might be coming from, and where you go once Umrah is done.",
    items: [
      { href: "/routes/makkah-to-madinah", tag: "The other way", title: "Makkah to Madinah", photo: "plaza" as Pk },
      { href: "/routes/makkah-to-jeddah-airport", tag: "Flying home", title: "Makkah to Jeddah Airport", photo: "t1" as Pk },
      { href: "/ziyarat-taxi-service", tag: "In Makkah", title: "Ziyarat tours", photo: "night" as Pk },
      { href: "/umrah-taxi-service", tag: "Umrah by car", title: "Umrah taxi", photo: "marwa" as Pk },
    ],
    chips: [
      { href: "/airport-transfer/madinah-airport", label: "Madinah airport transfers" },
      { href: "/routes/madinah-to-jeddah", label: "Madinah to Jeddah" },
      { href: "/taxi-service/makkah", label: "Makkah taxi" },
      { href: "/distance/madinah-to-makkah-distance", label: "Madinah to Makkah distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Madinah hotel or flight, Makkah hotel, date, passengers and bags." },
    { title: "Ask for the miqat stop", text: "Tell us you'll enter ihram at Dhul Hulaifah." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 350." },
    { title: "Travel", text: "Hotel to hotel, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Madinah to Makkah Car", text: "Send your Madinah pickup, your Makkah hotel, the date, passengers and bags, and whether you need the miqat stop. We reply with your car and price." },
};

export const MDM_FAQS: Faq[] = [
  { question: "How much is a taxi from Madinah to Makkah?", answer: "From SAR 350 for a sedan (up to 3 passengers), SAR 450 for a van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon, one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Makkah from Madinah?", answer: "About 441 km by road from the Prophet's Mosque to Al-Masjid al-Haram, or about 443 km by way of the Dhul Hulaifah miqat." },
  { question: "How long does the journey take?", answer: "About 5 hours of driving, plus your time at the miqat and any rest stops. Leaving at 09:00 with half an hour at the miqat, you'd reach Makkah at about 14:30 without other stops." },
  { question: "Can we stop at Dhul Hulaifah (Abyar Ali) to enter ihram?", answer: "Yes. Tell us when you book and the stop is planned in. The miqat mosque is about 14 km, roughly 15 minutes, from the Prophet's Mosque." },
  { question: "How long should we allow at the miqat?", answer: "It depends on your group. Many families take around half an hour to pray and make their intention." },
  { question: "Can you collect us from Madinah Airport and go straight to Makkah?", answer: "Yes. Madinah Airport to the Haram by way of the miqat is about 459 km. Send your flight and tell us you'll enter ihram on the way." },
  { question: "Can you drop us at the Haram?", answer: "We take you to your hotel, or to the nearest point open to cars that day if your hotel is in the central area around the Haram." },
  { question: "Does the Haramain train stop at the miqat?", answer: "No. If you go by train, ask your scholar or group leader how to handle ihram before boarding. By car, the miqat stop is part of the drive." },
];

export const MDM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Madinah to Makkah with the miqat stop. My hotel and date:",
  waLabel: "Prefer WhatsApp?",
  k: { zones: "The journey", ribbon: "Timing", ready: "Checklist", pickups: "Pickup", arrive: "Makkah", train: "The train", arches: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Madinah to Makkah questions",
  form: { serviceType: "Umrah Transfer", route: "Madinah to Makkah", pickup: "Madinah", dropoff: "Makkah", message: "Madinah hotel or flight, Makkah hotel, passengers, bags, miqat stop at Dhul Hulaifah, child seats" },
};

export const MDM_UI_AR: typeof MDM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من المدينة المنورة إلى مكة مع التوقف عند الميقات. الفندق والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { zones: "الرحلة", ribbon: "التوقيت", ready: "قائمة التحقق", pickups: "الاستلام", arrive: "مكة", train: "القطار", arches: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من المدينة إلى مكة",
  form: { serviceType: "نقل العمرة", route: "Madinah to Makkah", pickup: "Madinah", dropoff: "Makkah", message: "فندقك في المدينة أو رحلتك، فندقك في مكة، عدد الركاب، الحقائب، التوقف عند ميقات ذي الحليفة، مقاعد الأطفال" },
};

export const MDM_PHOTOS_AR: typeof MDM_PHOTOS = {
  hero: { ...MDM_PHOTOS.hero, alt: "المدخل المقوّس الأبيض والمئذنتان لمسجد ذي الحليفة (أبيار علي) مع النخيل والسيارات أمامه", caption: "مسجد الميقات في ذي الحليفة (أبيار علي)" },
  plaza: { ...MDM_PHOTOS.plaza, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  gate: { ...MDM_PHOTOS.gate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  quba: { ...MDM_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  medAirport: { ...MDM_PHOTOS.medAirport, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلتها البيضاء على شكل سعف النخيل فوق واجهة زجاجية", caption: "مطار الأمير محمد بن عبدالعزيز الدولي (MED)" },
  courtyard: { ...MDM_PHOTOS.courtyard, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  abraj: { ...MDM_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  arches: { ...MDM_PHOTOS.arches, alt: "صفوف من الأقواس المنقوشة والفوانيس المعلقة داخل المسجد الحرام في مكة", caption: "أقواس داخل المسجد الحرام" },
  night: { ...MDM_PHOTOS.night, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  train: { ...MDM_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
  marwa: { ...MDM_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  t1: { ...MDM_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
};

export const MDM_AR: typeof MDM = {
  h1: "من المدينة المنورة إلى مكة المكرمة بسيارة خاصة",
  kicker: "المدينة المنورة ← ذو الحليفة ← مكة المكرمة",
  intro:
    "صليت في المسجد النبوي، والآن تبدأ عمرتك. تستلمك السيارة من فندقك في المدينة، وتتوقف عند ذي الحليفة لتُحرم، ثم تقطع بك نحو 440 كم جنوبًا حتى فندقك في مكة. من 350 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من المدينة المنورة إلى مكة المكرمة نحو 443 كم بالطريق من المسجد النبوي إلى المسجد الحرام مرورًا بميقات ذي الحليفة (أبيار علي)، أي قرابة 5 ساعات من القيادة إضافة إلى وقتك في الميقات وأي توقف. يبعد مسجد الميقات 14 كم عن المسجد النبوي، أي نحو ربع ساعة، ومنه 429 كم إلى الحرم عبر طريق الهجرة. سعر السيارة الخاصة من 350 ريالًا للسيدان (حتى 3 ركاب)، و450 ريالًا للفان، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن، للاتجاه الواحد وللسيارة كاملة، من الفندق إلى الفندق، مع التوقف عند الميقات متى طلبته.",
  price: { label: "من", value: "350 ريالًا", note: "سيدان، للسيارة كاملة · التوقف عند الميقات عند الطلب" },
  facts: [
    { k: "إلى الميقات", v: "نحو 14 كم", s: "نحو ربع ساعة" },
    { k: "من الميقات إلى الحرم", v: "نحو 429 كم", s: "نحو 4 ساعات و45 دقيقة" },
    { k: "الرحلة كاملة", v: "نحو 443 كم", s: "يضاف إليها الميقات والتوقفات" },
  ],
  formTitle: "اعرف سعر رحلتك من المدينة إلى مكة",
  zones: {
    heading: "رحلة واحدة بأربع مراحل",
    intro: "الميقات يقسم الرحلة: ما قبله استعداد، وما بعده عمرة.",
    items: [
      { tag: "قبل الإحرام", km: "0 كم", title: "فندقك في المدينة", text: "اغتسل واستعد قبل المغادرة. بعض الحجاج يلبسون ثياب الإحرام في الفندق وينوون عند الميقات.", photo: "gate", gate: false },
      { tag: "الميقات", km: "نحو 14 كم", title: "ذو الحليفة (أبيار علي)", text: "مسجد الميقات على الطرف الجنوبي للمدينة. صلِّ، وانوِ العمرة، وابدأ التلبية. وكثير من العائلات يمضون هنا نحو نصف ساعة.", photo: "hero", gate: true },
      { tag: "في الإحرام", km: "من 14 إلى 440 كم", title: "طريق الهجرة جنوبًا", text: "نحو 4 ساعات و45 دقيقة على الطريق 15. توقف للصلاة أو الطعام أو الراحة متى احتاجت مجموعتك.", photo: null, gate: false },
      { tag: "مكة", km: "نحو 443 كم", title: "فندقك في مكة", text: "أنزل الحقائب أولًا، أو اقترب من الحرم بقدر ما يُسمح للسيارات في ذلك اليوم.", photo: "courtyard", gate: false },
    ],
  },
  ribbon: {
    heading: "متى نصل إلى مكة؟",
    intro: "ثلاثة أمثلة للمغادرة من المسجد النبوي مع نصف ساعة في الميقات. وقت القيادة فقط، فأضف وقت أي توقف للراحة.",
    cols: { leave: "المغادرة من الفندق", miqat: "عند الميقات", go: "المغادرة من الميقات", arrive: "الوصول إلى مكة" },
    rows: [
      { name: "انطلاق مبكر", leave: "06:00", miqat: "06:15", go: "06:45", arrive: "نحو 11:30" },
      { name: "منتصف الصباح", leave: "09:00", miqat: "09:15", go: "09:45", arrive: "نحو 14:30" },
      { name: "بعد الظهر", leave: "15:00", miqat: "15:15", go: "15:45", arrive: "نحو 20:30" },
    ],
    note: "أخبرنا متى تريد الوصول إلى مكة، ونقترح عليك وقت الاستلام.",
  },
  ready: {
    heading: "جاهز للإحرام: قائمة التحقق",
    intro: "ضع علامة على كل بند وأنت تجهّز أغراضك. لا يُحفظ شيء ولا يُرسل. وللأحكام الشرعية اسأل عالمك أو مرشد مجموعتك.",
    groups: [
      { title: "معك في السيارة", items: ["ثياب الإحرام (للرجال الإزار والرداء الأبيضان) في حقيبة صغيرة، لا في الصندوق", "حزام أو دبابيس لتثبيت الإحرام", "نعال أو صندل يسهل خلعه عند المسجد", "تصريح العمرة في تطبيق نسك، إن كان لديك"] },
      { title: "قبل مغادرة الفندق", items: ["الاغتسال والاستعداد", "صابون ومستلزمات بلا عطر لما بعد الإحرام", "ماء ووجبة خفيفة للطريق الطويل جنوبًا", "الأدوية في عبواتها الأصلية"] },
      { title: "أخبرنا عند الحجز", items: ["أنك ستتوقف عند ذي الحليفة", "فندقك في مكة، وهل هو ملاصق للحرم", "عدد الركاب والحقائب وأي كرسي متحرك", "مقاعد الأطفال مع أعمار الأطفال"] },
    ],
    source: { href: "https://www.nusuk.sa", label: "نسك (المنصة الرسمية للعمرة)" },
  },
  pickups: {
    heading: "نستلمك من أي مكان في المدينة",
    intro: "المسافة بالطريق إلى المسجد الحرام مرورًا بالميقات، قسناها لهذه الصفحة.",
    rows: [
      { area: "قباء", miqat: "نحو 12 كم", km: "نحو 442 كم" },
      { area: "المنطقة المركزية، المسجد النبوي", miqat: "نحو 14 كم", km: "نحو 443 كم" },
      { area: "مطار المدينة المنورة (MED)", miqat: "نحو 29 كم", km: "نحو 459 كم" },
    ],
    th: { area: "الاستلام", miqat: "إلى الميقات", km: "إلى الحرم" },
    airport: "تهبط في مطار المدينة وتتجه مباشرة إلى مكة للعمرة؟ أرسل رحلتك وأخبرنا أنك ستُحرم في الطريق، ونُدرج التوقف عند الميقات في الخطة.",
    photos: ["plaza", "quba", "medAirport"],
  },
  arrive: {
    heading: "الوصول إلى مكة وأنت محرم",
    paragraphs: [
      "يتجه أكثر الحجاج إلى الفندق أولًا، فيتركون الحقائب ويرتاحون قليلًا قبل العمرة. وإن كان فندقك في الشوارع المحيطة بالحرم التي لا تدخلها السيارات في ذلك اليوم، يوصلك السائق إلى أقرب نقطة مفتوحة، وتكون الدقائق الأخيرة سيرًا على الأقدام.",
      "تقيم أبعد قليلًا في العزيزية أو الششة أو العوالي؟ تصل السيارة إلى باب الفندق، ويمكنك حجز مشوار قصير إلى الحرم حين تكون جاهزًا.",
    ],
    photo: "abraj",
  },
  train: {
    heading: "تسافر بالقطار؟",
    text: "قطار الحرمين لا يتوقف عند ميقات. إن كنت ستسافر بالقطار فاسأل عالمك أو مرشد مجموعتك عن الإحرام قبل الصعود. أما بالسيارة فذو الحليفة جزء من الطريق.",
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  arches: {
    heading: "قبل هذه الرحلة وبعدها",
    intro: "من أين قد تأتي، وإلى أين تذهب بعد أن تتم عمرتك.",
    items: [
      { href: "/routes/makkah-to-madinah", tag: "الاتجاه المعاكس", title: "من مكة إلى المدينة", photo: "plaza" },
      { href: "/routes/makkah-to-jeddah-airport", tag: "العودة جوًا", title: "من مكة إلى مطار جدة", photo: "t1" },
      { href: "/ziyarat-taxi-service", tag: "في مكة", title: "جولات الزيارات", photo: "night" },
      { href: "/umrah-taxi-service", tag: "العمرة بالسيارة", title: "تاكسي العمرة", photo: "marwa" },
    ],
    chips: [
      { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة" },
      { href: "/routes/madinah-to-jeddah", label: "من المدينة إلى جدة" },
      { href: "/taxi-service/makkah", label: "تاكسي مكة" },
      { href: "/distance/madinah-to-makkah-distance", label: "المسافة من المدينة إلى مكة" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "فندقك في المدينة أو رحلتك، وفندقك في مكة، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اطلب التوقف عند الميقات", text: "أخبرنا أنك ستُحرم من ذي الحليفة." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 350 ريالًا." },
    { title: "سافر", text: "من الفندق إلى الفندق، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من المدينة إلى مكة", text: "أرسل مكان الاستلام في المدينة، وفندقك في مكة، والتاريخ، وعدد الركاب والحقائب، وهل تحتاج التوقف عند الميقات، ونرد عليك بالسيارة والسعر." },
};

export const MDM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من المدينة المنورة إلى مكة؟", answer: "من 350 ريالًا للسيدان (حتى 3 ركاب)، و450 ريالًا للفان، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد مكة عن المدينة المنورة؟", answer: "نحو 441 كم بالطريق من المسجد النبوي إلى المسجد الحرام، أو نحو 443 كم مرورًا بميقات ذي الحليفة." },
  { question: "كم تستغرق الرحلة؟", answer: "نحو 5 ساعات من القيادة، إضافة إلى وقتك في الميقات وأي توقف للراحة. إن غادرت في التاسعة صباحًا وأمضيت نصف ساعة في الميقات، تصل إلى مكة نحو الثانية والنصف ظهرًا دون توقفات أخرى." },
  { question: "هل يمكننا التوقف عند ذي الحليفة (أبيار علي) للإحرام؟", answer: "نعم. أخبرنا عند الحجز ونُدرج التوقف في الخطة. يبعد مسجد الميقات نحو 14 كم، أي نحو ربع ساعة، عن المسجد النبوي." },
  { question: "كم من الوقت نحتاج في الميقات؟", answer: "يعتمد ذلك على مجموعتك. وكثير من العائلات يمضون نحو نصف ساعة للصلاة وعقد النية." },
  { question: "هل تستلموننا من مطار المدينة وتتجهون مباشرة إلى مكة؟", answer: "نعم. المسافة من مطار المدينة إلى الحرم مرورًا بالميقات نحو 459 كم. أرسل رحلتك وأخبرنا أنك ستُحرم في الطريق." },
  { question: "هل توصلوننا إلى الحرم؟", answer: "نوصلك إلى فندقك، أو إلى أقرب نقطة مفتوحة للسيارات في ذلك اليوم إن كان فندقك في المنطقة المركزية حول الحرم." },
  { question: "هل يتوقف قطار الحرمين عند الميقات؟", answer: "لا. إن سافرت بالقطار فاسأل عالمك أو مرشد مجموعتك عن الإحرام قبل الصعود. أما بالسيارة فالتوقف عند الميقات جزء من الرحلة." },
];
