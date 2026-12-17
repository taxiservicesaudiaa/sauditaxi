import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { TIF_PHOTOS } from "@/data/taif-airport-page";
import { MKK_PHOTOS } from "@/data/makkah-city-hub";

/**
 * /routes/taif-airport-to-makkah and its Arabic page: copy for components/routes/TifMakkahRouteView.tsx (rebuilt
 * 17 Dec 2026). Angle: landing at Taif International Airport (TIF) for Umrah, with the Qarn al-Manazil miqat right
 * on the road. An "arrivals board" hero, TIF vs JED as gateways, gate-to-Haram steps around the miqat photo,
 * Makkah drop-offs with measured distances, fares, three notes, a carry-on checklist with the trip back up, and
 * links. Replaces the 29 Nov 2026 layout (TifToMakkahView in components/makkah/TaifRiyadhRouteViews.tsx, no
 * longer routed). Distinct from /routes/taif-to-makkah and /routes/makkah-to-taif.
 *
 * PRICES: data/route-vehicle-fares.ts "taif-airport-to-makkah": sedan (Camry, up to 3) from SAR 500, van (up to 7)
 *   from SAR 500, Toyota Fortuner (up to 5) from SAR 600, one way for the whole car (airport = city rule).
 * ROUTING (OSRM, 17 Dec 2026; Taif International Airport 21.4855, 40.5394; Al-Masjid al-Haram 21.4225, 39.8262):
 *   TIF → Haram 111.4 km 89 min on Route 40 (Makkah Road): airport access ≈8 km, north-west to As-Sail al-Kabir,
 *   Qarn al-Manazil miqat (21.6335, 40.4270) at 28.8 km, ≈31 min; then Route 40 down to Makkah (≈63 km), King
 *   Faisal Road, King Abdulaziz Road. Via Qarn al-Manazil explicitly: 112.4 km 94 min.
 *   Via Wadi Muharram on the Al Hada road instead: 118.0 km 105 min (miqat at 43.1 km).
 *   Makkah drop-offs from TIF: Al Aziziyah 108.3 km 84 min · Ajyad 110.6 km 86 min · Kudai 111.0 km 86 min ·
 *   Jabal Omar 111.8 km 87 min · Haramain station (Ar Rusaifah) 114.5 km 91 min · Al Awali 116.0 km 91 min ·
 *   Ash Shawqiyah 118.2 km 93 min. Points as in data/taif-to-makkah-route.ts.
 *   TIF → central Taif 36.1 km 38 min. KAIA (21.6796, 39.1565) → Haram 101.4 km; the site says "about 90–100 km"
 *   for Jeddah Airport (data/makkah-pages/service-pages.ts), so this page says "about 100 km".
 * From data/jeddah-to-taif-route.ts (verified 24 Nov 2026): non-Muslims may not enter Makkah; Hajj-season permits.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed: flight tracking,
 *   meet-and-greet or name boards, free waiting, fixed prices, a fiqh ruling on where to enter ihram.
 */

export const TAM_PATH = "/routes/taif-airport-to-makkah";
export const TAM_REVIEWED = "2026-12-17";

export const TAM_PHOTOS = {
  pilgrims: RMC_NEW_PHOTOS.pilgrims,
  muharram: MP.wadiMuharram,
  space: TIF_PHOTOS.space,
  city: TIF_PHOTOS.city,
  abraj: MKK_PHOTOS.abraj,
  arches: MP.arches,
  makkahAerial: RMC_NEW_PHOTOS.makkahAerial,
  nabawi: MP.nabawi,
};
export type TamPk = keyof typeof TAM_PHOTOS;

export const TAM_PHOTOS_AR: typeof TAM_PHOTOS = {
  pilgrims: { ...TAM_PHOTOS.pilgrims, alt: "رجال بملابس الإحرام البيضاء يمشون على ممر بجانب مباني ميقات قرن المنازل", caption: "معتمرون بالإحرام في ميقات قرن المنازل بالسيل الكبير" },
  muharram: { ...TAM_PHOTOS.muharram, alt: "صورة جوية لمسجد ميقات وادي محرم على الطريق الجبلي قرب الطائف، تحيط به الطرق والمواقف", caption: "ميقات وادي محرم على طريق الطائف" },
  space: { ...TAM_PHOTOS.space, alt: "أضواء الطائف ومكة المكرمة وجدة ليلًا كما صُوّرت من محطة الفضاء الدولية", caption: "الطائف ومكة المكرمة وجدة ليلًا من محطة الفضاء الدولية" },
  city: { ...TAM_PHOTOS.city, alt: "بيوت الطائف وشوارعها مضاءة عند الغروب كما تبدو من جبل الهدا، وخلفها جبال داكنة", caption: "الطائف عند الغروب من جبل الهدا" },
  abraj: { ...TAM_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة ترتفع بجوار مآذن المسجد الحرام في مكة المكرمة", caption: "أبراج البيت وبرج الساعة بجوار الحرم" },
  arches: { ...TAM_PHOTOS.arches, alt: "صفوف من الأقواس المنقوشة والفوانيس المعلقة داخل المسجد الحرام في مكة المكرمة", caption: "أقواس داخل المسجد الحرام" },
  makkahAerial: { ...TAM_PHOTOS.makkahAerial, alt: "مكة المكرمة من سفح جبل: صفوف من المباني تملأ الأودية بين الجبال الصخرية، وبرج الساعة في البعيد", caption: "مكة المكرمة من الجبال، وبرج الساعة في البعيد" },
  nabawi: { ...TAM_PHOTOS.nabawi, alt: "صحن المسجد النبوي في المدينة المنورة عند الغروب، بمآذنه والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
};

export const TAM = {
  h1: "Taif Airport to Makkah by Private Car",
  kicker: "Arrivals · TIF → Makkah",
  intro:
    "Flying into Taif for Umrah? A private car takes you from Taif International Airport down to your hotel in Makkah, about 111 km, with a stop at the Qarn al-Manazil miqat, which is right on the road. From SAR 500 for the whole car.",
  summary:
    "Taif Airport to Makkah is about 111 km by road from Taif International Airport (TIF) to Al-Masjid al-Haram, roughly 1 hour 30 minutes of driving on Route 40 through As-Sail al-Kabir. The Qarn al-Manazil miqat is on that road, about 29 km from the airport. A private sedan for up to 3 passengers or a van for up to 7 costs from SAR 500, and a Toyota Fortuner for up to 5 from SAR 600, one way for the whole car. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  board: {
    title: "Arrivals · Taif International (TIF)",
    head: { to: "To", km: "Km", time: "Drive" },
    rows: [
      { to: "Qarn al-Manazil miqat", km: "29", time: "30 min", tag: "Miqat" },
      { to: "Al Aziziyah, Makkah", km: "108", time: "1 h 25" },
      { to: "Al-Masjid al-Haram", km: "111", time: "1 h 30" },
      { to: "Haramain station, Makkah", km: "115", time: "1 h 30" },
    ],
    priceLabel: "From",
    price: "SAR 500",
    priceNote: "Sedan or van · Fortuner from 600",
  },
  formTitle: "Get your price from Taif Airport to Makkah",
  gateways: {
    heading: "Taif or Jeddah: two airports for Makkah",
    intro: "Most pilgrims land in Jeddah. Taif is the quieter option to the east.",
    items: [
      { code: "TIF", name: "Taif International Airport", rows: [{ k: "To the Haram", v: "≈111 km, about 1 h 30" }, { k: "Miqat on the road", v: "Qarn al-Manazil, ≈29 km from the airport" }, { k: "The airport", v: "Smaller and quieter" }], here: true },
      { code: "JED", name: "King Abdulaziz International Airport, Jeddah", rows: [{ k: "To the Haram", v: "About 90–100 km" }, { k: "Flights", v: "Far more routes and airlines" }, { k: "The airport", v: "The main gateway for Umrah" }], link: { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Jeddah Airport to Makkah" } },
    ],
    photo: "space" as TamPk,
  },
  journey: {
    heading: "From the arrivals hall to the Haram",
    steps: [
      { title: "Book with your flight", text: "Send your flight number, landing time and your hotel in Makkah. We agree the pickup point with you on WhatsApp." },
      { title: "Out of the airport", text: "The car heads north-west on Route 40, the Makkah road, towards As-Sail al-Kabir." },
      { title: "Qarn al-Manazil, about 29 km", text: "Around half an hour from the airport. The driver stops so you can wash, change into ihram and pray.", miqat: true },
      { title: "Down to Makkah", text: "About an hour more on Route 40, then into the city to your hotel, or the nearest point open to cars that day." },
    ],
    photo: "pilgrims" as TamPk,
  },
  dropoffs: {
    heading: "Where in Makkah?",
    intro: "From Taif International Airport, measured for this page. Light traffic.",
    items: [
      { place: "Al Aziziyah", km: 108, time: "1 h 25" },
      { place: "Ajyad, by the Haram", km: 111, time: "1 h 25" },
      { place: "Kudai", km: 111, time: "1 h 25" },
      { place: "Jabal Omar", km: 112, time: "1 h 30" },
      { place: "Haramain train station, Ar Rusaifah", km: 115, time: "1 h 30" },
      { place: "Al Awali", km: 116, time: "1 h 30" },
      { place: "Ash Shawqiyah", km: 118, time: "1 h 35" },
    ],
    unit: "km",
    note: "The road from Taif comes into Makkah from the north-east, so southern districts like Al Awali are a little further than the Haram.",
    photo: "makkahAerial" as TamPk,
  },
  notesHeading: "Three things to know",
  notes: [
    { title: "Entry to Makkah", text: "Only Muslims may enter Makkah. In the weeks around Hajj, entry can also be limited to people with permits, so check before you book in that season." },
    { title: "Prefer Wadi Muharram?", text: "The other miqat mosque near Taif is on the Al Hada road. Going that way from the airport is about 118 km, roughly 1 hour 45 minutes. Tell us when you book." },
    { title: "If your flight changes", text: "Delays happen. Message us on WhatsApp with the new landing time as soon as you know it, and we'll arrange the pickup again." },
  ],
  checklist: {
    heading: "In your hand luggage",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Ihram clothes, so you can change at the miqat without opening the suitcase",
      "Slippers that come off easily at the mosque",
      "Your flight number and landing time, sent to us",
      "Your hotel name in Makkah",
      "A phone that works on WhatsApp when you land",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Flying home from Taif?",
    text: "Book Makkah to Taif for the ride back up. Taif International Airport is about 114 km from the Haram, around 1 hour 30 minutes. Send us your flight time and we'll suggest when to leave.",
    link: { href: "/routes/makkah-to-taif", label: "Makkah to Taif" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/taif-airport", label: "Taif Airport transfers", text: "Every ride from Taif International Airport", photo: "city" as TamPk },
      { href: "/routes/taif-to-makkah", label: "Taif to Makkah", text: "From a hotel or home in Taif instead", photo: "muharram" as TamPk },
      { href: "/routes/taif-airport-to-madinah", label: "Taif Airport to Madinah", text: "Straight to Madinah instead", photo: "nabawi" as TamPk },
      { href: "/umrah-taxi-service", label: "Umrah taxi service", text: "Cars for every part of your Umrah trip", photo: "arches" as TamPk },
    ],
    chips: [
      { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to the Haram" },
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" },
      { href: "/taxi-service/taif", label: "Taxi in Taif" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Flight number, landing time, your Makkah hotel, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, a van for up to 7 or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, the pickup point and the price, from SAR 500." },
    { title: "Travel", text: "Airport to your hotel, with the miqat stop. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Taif Airport to Makkah Car", text: "Send your flight number, landing time, your hotel in Makkah, and how many passengers and bags. We reply with your car and price." },
};

export const TAM_FAQS: Faq[] = [
  { question: "How much is a taxi from Taif Airport to Makkah?", answer: "From SAR 500 for a sedan (up to 3 passengers) or a van (up to 7), and from SAR 600 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Makkah from Taif Airport?", answer: "About 111 km by road from Taif International Airport to Al-Masjid al-Haram, on Route 40 through As-Sail al-Kabir." },
  { question: "How long does the drive take?", answer: "About 1 hour 30 minutes of driving in light traffic, plus your time at the miqat." },
  { question: "Is there a miqat on the way?", answer: "Yes. Qarn al-Manazil at As-Sail al-Kabir is about 29 km from the airport, around half an hour, right on the road to Makkah. The driver stops there." },
  { question: "Can we use the Wadi Muharram miqat instead?", answer: "Yes. That means taking the Al Hada road, about 118 km in total, roughly 1 hour 45 minutes. Tell us when you book." },
  { question: "Where will we meet the driver?", answer: "We agree the pickup point with you on WhatsApp before you fly. Send us your flight number and landing time when you book." },
  { question: "What if my flight is delayed?", answer: "Message us on WhatsApp with the new landing time as soon as you know it, and we'll arrange the pickup again." },
  { question: "Is Taif or Jeddah Airport closer to Makkah?", answer: "Jeddah Airport is a little closer, about 90–100 km from the Haram. Taif Airport is about 111 km, with the miqat on the road." },
  { question: "Can you take us to our hotel next to the Haram?", answer: "We take you to your hotel, or to the nearest point open to vehicles that day if your hotel is in the central area." },
  { question: "My flight lands at night. Is that a problem?", answer: "No. We run 24 hours a day. Send your landing time when you book." },
];

export const TAM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Taif Airport (TIF) to Makkah with a miqat stop. My flight, landing time and hotel:",
  waLabel: "Prefer WhatsApp?",
  k: { gateways: "Two airports", journey: "The journey", dropoffs: "Drop-off", notes: "Good to know", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Taif Airport to Makkah questions",
  miqatTag: "Miqat",
  youAreHere: "This page",
  form: { serviceType: "Airport Transfer", route: "Taif Airport to Makkah", pickup: "Taif International Airport (TIF)", dropoff: "Makkah", message: "Flight number and landing time, hotel in Makkah, passengers, bags, child seats" },
};

export const TAM_UI_AR: typeof TAM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الطائف إلى مكة المكرمة مع التوقف في الميقات. رقم رحلتي وموعد الهبوط والفندق:",
  waLabel: "تفضّل واتساب؟",
  k: { gateways: "مطاران", journey: "الرحلة", dropoffs: "التوصيل", notes: "معلومات مهمة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الطائف إلى مكة المكرمة",
  miqatTag: "الميقات",
  youAreHere: "هذه الصفحة",
  form: { serviceType: "نقل من المطار", route: "Taif Airport to Makkah", pickup: "Taif International Airport (TIF)", dropoff: "Makkah", message: "رقم الرحلة وموعد الهبوط، الفندق في مكة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const TAM_AR: typeof TAM = {
  h1: "من مطار الطائف إلى مكة المكرمة بسيارة خاصة",
  kicker: "الوصول · مطار الطائف ← مكة المكرمة",
  intro:
    "قادم جوًا إلى الطائف لأداء العمرة؟ سيارة خاصة تنقلك من مطار الطائف الدولي إلى فندقك في مكة المكرمة، نحو 111 كم، مع التوقف في ميقات قرن المنازل الواقع على الطريق نفسه. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الطائف إلى مكة المكرمة نحو 111 كم بالطريق من مطار الطائف الدولي إلى المسجد الحرام، أي قرابة ساعة ونصف من القيادة على الطريق 40 مرورًا بالسيل الكبير. ويقع ميقات قرن المنازل على هذا الطريق على بعد نحو 29 كم من المطار. سعر السيدان الخاصة (حتى 3 ركاب) أو الفان (حتى 7 ركاب) من 500 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 600 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  board: {
    title: "الوصول · مطار الطائف الدولي",
    head: { to: "إلى", km: "كم", time: "القيادة" },
    rows: [
      { to: "ميقات قرن المنازل", km: "29", time: "30 دقيقة", tag: "الميقات" },
      { to: "العزيزية، مكة", km: "108", time: "ساعة و25 د" },
      { to: "المسجد الحرام", km: "111", time: "ساعة ونصف" },
      { to: "محطة قطار الحرمين، مكة", km: "115", time: "ساعة ونصف" },
    ],
    priceLabel: "من",
    price: "500 ريال",
    priceNote: "سيدان أو فان · فورتشنر من 600",
  },
  formTitle: "اعرف سعر رحلتك من مطار الطائف إلى مكة المكرمة",
  gateways: {
    heading: "الطائف أو جدة: مطاران إلى مكة المكرمة",
    intro: "يصل معظم المعتمرين عبر جدة. والطائف هو الخيار الأهدأ من جهة الشرق.",
    items: [
      { code: "TIF", name: "مطار الطائف الدولي", rows: [{ k: "إلى الحرم", v: "نحو 111 كم، قرابة ساعة ونصف" }, { k: "الميقات على الطريق", v: "قرن المنازل، نحو 29 كم من المطار" }, { k: "المطار", v: "أصغر وأهدأ" }], here: true },
      { code: "JED", name: "مطار الملك عبدالعزيز الدولي، جدة", rows: [{ k: "إلى الحرم", v: "نحو 90 إلى 100 كم" }, { k: "الرحلات", v: "وجهات وشركات طيران أكثر بكثير" }, { k: "المطار", v: "البوابة الرئيسية للعمرة" }], link: { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "من مطار جدة إلى مكة المكرمة" } },
    ],
    photo: "space",
  },
  journey: {
    heading: "من صالة الوصول إلى الحرم",
    steps: [
      { title: "احجز مع رقم رحلتك", text: "أرسل رقم الرحلة وموعد الهبوط وفندقك في مكة. ونتفق معك على مكان الاستلام عبر واتساب." },
      { title: "الخروج من المطار", text: "تتجه السيارة شمالًا غربًا على الطريق 40، طريق مكة، نحو السيل الكبير." },
      { title: "قرن المنازل، نحو 29 كم", text: "قرابة نصف ساعة من المطار. يتوقف السائق لتغتسل وتلبس الإحرام وتصلي.", miqat: true },
      { title: "النزول إلى مكة", text: "قرابة ساعة أخرى على الطريق 40، ثم إلى فندقك داخل المدينة، أو أقرب نقطة مفتوحة للسيارات في ذلك اليوم." },
    ],
    photo: "pilgrims",
  },
  dropoffs: {
    heading: "أين في مكة المكرمة؟",
    intro: "من مطار الطائف الدولي، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    items: [
      { place: "العزيزية", km: 108, time: "ساعة و25 دقيقة" },
      { place: "أجياد، بجوار الحرم", km: 111, time: "ساعة و25 دقيقة" },
      { place: "كدي", km: 111, time: "ساعة و25 دقيقة" },
      { place: "جبل عمر", km: 112, time: "ساعة ونصف" },
      { place: "محطة قطار الحرمين، الرصيفة", km: 115, time: "ساعة ونصف" },
      { place: "العوالي", km: 116, time: "ساعة ونصف" },
      { place: "الشوقية", km: 118, time: "ساعة و35 دقيقة" },
    ],
    unit: "كم",
    note: "يدخل الطريق القادم من الطائف مكة من الشمال الشرقي، لذا فالأحياء الجنوبية مثل العوالي أبعد قليلًا من الحرم.",
    photo: "makkahAerial",
  },
  notesHeading: "ثلاثة أمور يجب معرفتها",
  notes: [
    { title: "دخول مكة المكرمة", text: "لا يدخل مكة المكرمة إلا المسلمون. وفي الأسابيع المحيطة بالحج قد يقتصر الدخول على حاملي التصاريح، فتحقق من ذلك قبل الحجز في ذلك الموسم." },
    { title: "تفضّل وادي محرم؟", text: "مسجد الميقات الآخر قرب الطائف يقع على طريق الهدا. والذهاب من المطار عبره نحو 118 كم، قرابة ساعة و45 دقيقة. أخبرنا عند الحجز." },
    { title: "إن تغيّر موعد رحلتك", text: "التأخير يحدث. راسلنا عبر واتساب بموعد الهبوط الجديد فور معرفته، ونرتب الاستلام من جديد." },
  ],
  checklist: {
    heading: "في حقيبة اليد",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "ملابس الإحرام، لتلبسها في الميقات دون فتح الحقيبة الكبيرة",
      "نعال يسهل خلعها عند المسجد",
      "رقم رحلتك وموعد الهبوط، مرسلَين إلينا",
      "اسم فندقك في مكة",
      "هاتف يعمل عليه واتساب عند وصولك",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "مسافر إلى بلدك من الطائف؟",
    text: "احجز من مكة المكرمة إلى الطائف لرحلة الصعود. يبعد مطار الطائف الدولي نحو 114 كم عن الحرم، قرابة ساعة ونصف. أرسل لنا موعد رحلتك ونقترح عليك وقت الانطلاق.",
    link: { href: "/routes/makkah-to-taif", label: "من مكة المكرمة إلى الطائف" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/taif-airport", label: "التوصيل من وإلى مطار الطائف", text: "كل الرحلات من مطار الطائف الدولي", photo: "city" },
      { href: "/routes/taif-to-makkah", label: "من الطائف إلى مكة المكرمة", text: "من فندق أو منزل في الطائف بدلًا من ذلك", photo: "muharram" },
      { href: "/routes/taif-airport-to-madinah", label: "من مطار الطائف إلى المدينة المنورة", text: "مباشرة إلى المدينة بدلًا من ذلك", photo: "nabawi" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة", text: "سيارات لكل مراحل رحلة العمرة", photo: "arches" },
    ],
    chips: [
      { href: "/makkah/makkah-hotel-to-haram-transfer", label: "من الفندق إلى الحرم" },
      { href: "/routes/makkah-to-madinah", label: "من مكة المكرمة إلى المدينة المنورة" },
      { href: "/taxi-service/taif", label: "تاكسي الطائف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "رقم الرحلة وموعد الهبوط وفندقك في مكة وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ومكان الاستلام والسعر، من 500 ريال." },
    { title: "سافر", text: "من المطار إلى فندقك، مع التوقف في الميقات. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار الطائف إلى مكة المكرمة", text: "أرسل رقم رحلتك وموعد الهبوط وفندقك في مكة وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const TAM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الطائف إلى مكة المكرمة؟", answer: "من 500 ريال للسيدان (حتى 3 ركاب) أو الفان (حتى 7)، ومن 600 ريال لتويوتا فورتشنر (حتى 5)، للاتجاه الواحد وللسيارة كاملة. ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم تبعد مكة المكرمة عن مطار الطائف؟", answer: "نحو 111 كم بالطريق من مطار الطائف الدولي إلى المسجد الحرام، على الطريق 40 مرورًا بالسيل الكبير." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة ساعة ونصف من القيادة في حركة سير خفيفة، إضافة إلى وقتك في الميقات." },
  { question: "هل يوجد ميقات في الطريق؟", answer: "نعم. قرن المنازل في السيل الكبير على بعد نحو 29 كم من المطار، قرابة نصف ساعة، على طريق مكة مباشرة. ويتوقف السائق هناك." },
  { question: "هل يمكننا الإحرام من وادي محرم بدلًا من ذلك؟", answer: "نعم. يعني ذلك سلوك طريق الهدا، نحو 118 كم إجمالًا، قرابة ساعة و45 دقيقة. أخبرنا عند الحجز." },
  { question: "أين نلتقي بالسائق؟", answer: "نتفق معك على مكان الاستلام عبر واتساب قبل سفرك. أرسل لنا رقم رحلتك وموعد الهبوط عند الحجز." },
  { question: "ماذا لو تأخرت رحلتي؟", answer: "راسلنا عبر واتساب بموعد الهبوط الجديد فور معرفته، ونرتب الاستلام من جديد." },
  { question: "أيهما أقرب إلى مكة: مطار الطائف أم مطار جدة؟", answer: "مطار جدة أقرب قليلًا، نحو 90 إلى 100 كم من الحرم. ومطار الطائف نحو 111 كم، والميقات على الطريق." },
  { question: "هل توصلوننا إلى فندقنا بجوار الحرم؟", answer: "نوصلك إلى فندقك، أو إلى أقرب نقطة مفتوحة للسيارات في ذلك اليوم إن كان فندقك في المنطقة المركزية." },
  { question: "رحلتي تهبط ليلًا. هل هذه مشكلة؟", answer: "لا. نعمل على مدار الساعة. أرسل موعد الهبوط عند الحجز." },
];

const W = "https://en.wikipedia.org/wiki/";
export const TAM_MENTIONS = [
  { "@type": "Airport", name: "Taif International Airport", iataCode: "TIF", sameAs: `${W}Taif_International_Airport` },
  { "@type": "City", name: "Mecca", sameAs: `${W}Mecca` },
  { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: `${W}Great_Mosque_of_Mecca` },
  { "@type": "Place", name: "Qarn al-Manazil (As-Sail al-Kabir)" },
  { "@type": "Thing", name: "Umrah", sameAs: `${W}Umrah` },
  { "@type": "Thing", name: "Miqat", sameAs: `${W}Miqat` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
