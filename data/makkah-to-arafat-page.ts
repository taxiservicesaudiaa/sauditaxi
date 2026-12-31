import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";

/**
 * /makkah/makkah-to-arafat and its Arabic page: copy for components/makkah/ArafatVisitView.tsx (rebuilt 31 Dec 2026).
 * Replaces the report-83 ArafatView layout (components/makkah/MakkahSiteViews.tsx keeps the other site pages).
 *
 * Intent: "I'm staying in Makkah and want to see Arafat and Jabal al-Rahmah: how far, how long, how much, can I go
 * during Hajj?" Angle: "a 3-hour visit": an Arafat hero with the Ziyarat price; five facts; what you see at Arafat
 * (Jabal al-Rahmah, Masjid Namirah, the plain); the visit drawn as a 3-hour bar; distances from five hotel districts;
 * the Ziyarat time-block prices; Mina and Muzdalifah on the same road; Arafat in the Hajj; comfort checklist; related;
 * steps; FAQs. Photos: MP (credited under "Makkah transfer pages" on /image-credits).
 *
 * PRICES: the owner's Ziyarat time blocks (data/ziyarat-prices.ts, sheet "Umrah & Ziyarat"): car and driver for the
 *   time shown, from the hotel and back: sedan from SAR 250 / full-size SUV from SAR 400 for up to 3 hours; SAR 600 /
 *   SAR 1,000 for a full day (6–8 hours). Arafat is one of the Makkah Ziyarat sites; a visit to Arafat alone fits the
 *   3-hour block. Starting prices for the whole car.
 * OWNER: 24/7; stops on request; drivers speak Arabic and Urdu; not a guided tour.
 * ROUTING (31 Dec 2026), light traffic. From Al-Masjid al-Haram (21.4225, 39.8262) to the foot of Jabal al-Rahmah
 *   (21.3544, 39.9839): OSRM 23.9 km 25 min, Valhalla 25.3 km 30 min, both via King Abdulaziz Road and Prince Sultan
 *   Road (15), then the Arafat Ring Road. Masjid Namirah (21.3533, 39.9661): OSRM 24.4 km 33 min.
 *   Masjid al-Mash'ar al-Haram (21.3862, 39.9125): 12.4 km 16 min. OSRM from hotel districts to Jabal al-Rahmah /
 *   Namirah / Mash'ar: Kudai (21.4016, 39.8290) 24.3 km 23 min / 26.9 km 32 / 13.9 km 14 · Al Shisha (21.4267, 39.8575)
 *   21.9 km 21 / 20.7 km 26 / 10.2 km 11 · Al Aziziyah (21.4140, 39.8730) 19.8 km 27 / 21.8 km 32 / 9.1 km 17 ·
 *   Al Awali (21.3398, 39.9045) 13.8 km 14 / 22.3 km 27 / 13.3 km 14. Mina → Muzdalifah 6.9 km; Muzdalifah → Arafat
 *   9.8 km (data/makkah-pages/makkah-sites.ts). The old page said "about 30 km"; replaced by the measured figures.
 * FACTS: the Day of Arafah (9 Dhu al-Hijjah) is the central rite of Hajj; pilgrims stand at Arafat from midday to
 *   sunset. The Prophet's Farewell Sermon was given at Arafat. Jabal al-Rahmah is a small granite hill with a white
 *   pillar on top. Masjid Namirah is at the western edge of Arafat, where the Hajj sermon is given (Wikipedia "Mount
 *   Arafat", "Masjid al-Namirah", "Farewell Sermon").
 * NOT claimed: entry during the Hajj days (existing site rule: reserved for pilgrims and official transport), guided
 *   commentary, opening hours of Masjid Namirah, free waiting beyond the booked time.
 */

export const ARF_PATH = "/makkah/makkah-to-arafat";
export const ARF_REVIEWED = "2026-12-31";

export const ARF_PHOTOS = {
  arafat: MP.arafat,
  namirah: MP.namirah,
  mashar: MP.mashar,
  mina: MP.minaTents,
  jamarat: MP.jamarat,
  dawn: MP.muzdalifahDawn,
};
export type ArfPk = keyof typeof ARF_PHOTOS;

export const ARF_PHOTOS_AR: typeof ARF_PHOTOS = {
  arafat: { ...MP.arafat, alt: "حجاج بملابس الإحرام البيضاء على سفوح جبل الرحمة في عرفات، وخلفهم مظلات وحشود", caption: "حجاج على جبل الرحمة في عرفات" },
  namirah: { ...MP.namirah, alt: "الجدار الطويل المزخرف ومئذنة عالية لمسجد نمرة في عرفات بجانب طريق خالٍ", caption: "مسجد نمرة في عرفات" },
  mashar: { ...MP.mashar, alt: "البوابة المقوسة الكريمية لمسجد المشعر الحرام في مزدلفة، وفوقها اسمه بالعربية", caption: "مسجد المشعر الحرام في مزدلفة" },
  mina: { ...MP.minaTents, alt: "آلاف الخيام البيضاء تملأ وادي منى، كما تبدو من سفح جبل والجبال في الضباب", caption: "خيام منى من السفح" },
  jamarat: { ...MP.jamarat, alt: "منظر جوي لجسر الجمرات متعدد الطوابق في منى بمظلاته البيضاء ومنحدراته وأبراجه", caption: "جسر الجمرات في منى" },
  dawn: { ...MP.muzdalifahDawn, alt: "حجاج بالأبيض مجتمعون في صعيد مزدلفة عند الفجر تحت أعمدة إنارة عالية والجبال خلفهم", caption: "الفجر في مزدلفة خلال الحج" },
};

/** The 3-hour visit, in minutes. */
export const ARF_PLAN = [
  { id: "out", min: 30 },
  { id: "namirah", min: 15 },
  { id: "rahmah", min: 60 },
  { id: "plain", min: 15 },
  { id: "back", min: 30 },
] as const;
export type ArfPlanId = (typeof ARF_PLAN)[number]["id"];
export const ARF_BLOCK = 180;

/** Hotel districts: [km, min] to Jabal al-Rahmah, Masjid Namirah and Masjid al-Mash'ar al-Haram. */
export const ARF_DISTRICTS = [
  { id: "haram", rahmah: [24, 25], namirah: [24, 33], mashar: [12, 16] },
  { id: "kudai", rahmah: [24, 23], namirah: [27, 32], mashar: [14, 14] },
  { id: "shisha", rahmah: [22, 21], namirah: [21, 26], mashar: [10, 11] },
  { id: "aziziyah", rahmah: [20, 27], namirah: [22, 32], mashar: [9, 17] },
  { id: "awali", rahmah: [14, 14], namirah: [22, 27], mashar: [13, 14] },
] as const;
export type ArfDistrictId = (typeof ARF_DISTRICTS)[number]["id"];

/* ── English ────────────────────────────────────────────────────────────────────────────────────── */

export const ARF = {
  h1: "Makkah to Arafat by Private Car",
  kicker: "Arafat · Jabal al-Rahmah · Masjid Namirah",
  intro:
    "Arafat is about 24 km from the Haram, 25–30 minutes by car. Outside the Hajj days you can walk up Jabal al-Rahmah, see Masjid Namirah and stand on the plain where pilgrims spend the Day of Arafah. A car and driver from your hotel and back, from SAR 250 for up to 3 hours.",
  summary:
    "Arafat is about 24–25 km by road from Al-Masjid al-Haram to the foot of Jabal al-Rahmah, 25–30 minutes each way in light traffic, with Masjid Namirah about 24 km away. A private car and driver take you from your hotel and back, booked by time: a sedan for up to 3 passengers from SAR 250 for up to 3 hours, or a GMC Yukon for up to 7 from SAR 400. A full day costs from SAR 600 and SAR 1,000. During the Hajj days Arafat is reserved for pilgrims and their official transport, so these visits are for the rest of the year.",
  formTitle: "Get your price for Arafat",
  facts: [
    { k: "From the Haram", v: "≈24 km" },
    { k: "Each way", v: "25–30 min" },
    { k: "A typical visit", v: "2½–3 hours" },
    { k: "Sedan, up to 3 h", v: "From SAR 250" },
    { k: "GMC Yukon, up to 3 h", v: "From SAR 400" },
  ],
  see: {
    heading: "What you see at Arafat",
    intro: "Arafat is a wide plain east of Makkah, outside the city. Out of season it is quiet, and most visits centre on two places.",
    items: [
      { id: "rahmah", name: "Jabal al-Rahmah", sub: "The Mount of Mercy", text: "A small granite hill in the middle of the plain, with steps up to a white pillar on top. The climb is short, and from the top you see the whole of Arafat.", photo: "arafat" as ArfPk },
      { id: "namirah", name: "Masjid Namirah", sub: "At the western edge", text: "The large mosque where the Hajj sermon is given on the Day of Arafah. Out of season most visitors see it from outside.", photo: "namirah" as ArfPk },
    ],
    plain: { title: "The plain itself", text: "On the Day of Arafah, pilgrims stand here from midday to sunset. The rest of the year the roads are open and the plain is empty, which surprises many visitors." },
  },
  plan: {
    heading: "Your visit in 3 hours",
    intro: "A typical Arafat visit from a hotel near the Haram fits the 3-hour booking. You decide how long to stay at each place.",
    items: {
      out: { name: "To Arafat", text: "From your hotel along Prince Sultan Road." },
      namirah: { name: "Masjid Namirah", text: "A stop outside the mosque." },
      rahmah: { name: "Jabal al-Rahmah", text: "The climb, the view and time for dua." },
      plain: { name: "Around the plain", text: "A slow drive, or a stop at Muzdalifah on the way back." },
      back: { name: "Back to your hotel", text: "The car drops you at your door." },
    },
    scale: "minutes",
    note: "Want more time, or Mina, Muzdalifah, Jabal al-Nour and Jabal Thawr in the same trip? Book the full day.",
  },
  districts: {
    heading: "How far from your hotel",
    intro: "Road distance and driving time in light traffic, measured from each district.",
    cols: { place: "From", rahmah: "Jabal al-Rahmah", namirah: "Masjid Namirah", mashar: "Muzdalifah (Mash'ar mosque)" },
    names: { haram: "Al-Masjid al-Haram & Clock Tower", kudai: "Kudai", shisha: "Al Shisha", aziziyah: "Al Aziziyah", awali: "Al Awali" },
  },
  prices: {
    heading: "Prices for a car and driver",
    intro: "Your car and driver for the time you book, from your hotel and back. Each price is a starting price for the whole car.",
    tiers: { short: "Up to 3 hours", day: "Full day (6–8 hours)" },
    cars: [
      { id: "sedan" as const, name: "Sedan", detail: "Toyota Camry or similar, up to 3 passengers" },
      { id: "suv" as const, name: "GMC Yukon", detail: "Or similar, up to 7 passengers" },
    ],
    fits: "Arafat on its own fits in 3 hours",
    note: "Need a van or a different car? Ask on WhatsApp and we'll arrange it if we can.",
  },
  road: {
    heading: "Mina and Muzdalifah on the same road",
    intro: "The three Hajj sites lie one after another east of Makkah. Add Mina and Muzdalifah on the way and see all three in one trip.",
    items: [
      { id: "mina", name: "Mina", km: "≈8–10 km from the Haram", text: "The valley of tents and the Jamarat Bridge.", href: "/makkah/makkah-to-mina", photo: "jamarat" as ArfPk },
      { id: "muzdalifah", name: "Muzdalifah", km: "≈7 km further on", text: "The open plain and Masjid al-Mash'ar al-Haram.", href: "/makkah/makkah-to-muzdalifah", photo: "mashar" as ArfPk },
      { id: "arafat", name: "Arafat", km: "≈10 km further on", text: "Jabal al-Rahmah and Masjid Namirah.", href: "", photo: "namirah" as ArfPk },
    ],
    more: { href: "/makkah/makkah-ziyarat-tour", label: "The full Makkah Ziyarat tour" },
  },
  hajj: {
    heading: "Arafat and the Hajj",
    paragraphs: [
      "Standing at Arafat on the 9th of Dhu al-Hijjah is the heart of the Hajj. Pilgrims arrive from Mina in the morning, pray at Masjid Namirah or in their camps, and spend the afternoon in dua until sunset, then move on to Muzdalifah.",
      "The Prophet, peace be upon him, gave his Farewell Sermon at Arafat during his only Hajj.",
    ],
    note: "During the Hajj days, Mina, Muzdalifah and Arafat are reserved for pilgrims and their official transport, and the roads are controlled. Our Arafat visits are for the rest of the year.",
  },
  comfort: {
    heading: "For a comfortable visit",
    items: [
      { title: "Go early or late", text: "There is little shade on the plain, and the midday sun is strong for most of the year." },
      { title: "Water and a hat", text: "Bring water, a hat and sunscreen, even in winter." },
      { title: "Good shoes", text: "The steps on Jabal al-Rahmah are uneven in places." },
      { title: "Not climbing?", text: "Much of Arafat can be seen from the car. Tell us about wheelchairs when you book." },
    ],
  },
  related: {
    heading: "More places around Makkah",
    items: [
      { href: "/makkah/makkah-to-mina", label: "Mina" },
      { href: "/makkah/makkah-to-muzdalifah", label: "Muzdalifah" },
      { href: "/makkah/makkah-to-cave-of-hira", label: "Cave of Hira" },
      { href: "/makkah/makkah-to-jabal-thawr", label: "Jabal Thawr" },
      { href: "/makkah/makkah-historical-sites-tour", label: "Historical sites tour" },
      { href: "/ziyarat-taxi-service", label: "Ziyarat taxi service" },
    ],
  },
  steps: [
    { title: "Send your visit", text: "Your hotel, the date, the time and how many of you." },
    { title: "Choose the time", text: "Up to 3 hours for Arafat, or a full day for more places." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 250." },
    { title: "Go", text: "Your driver collects you at your hotel at the agreed time." },
  ],
  cta: {
    heading: "Book your car to Arafat",
    text: "Send your hotel, the date, the time, how many of you and any other places you'd like to add. We reply with your price.",
  },
};

export const ARF_FAQS: Faq[] = [
  { question: "How much is a taxi from Makkah to Arafat?", answer: "A private car and driver for up to 3 hours costs from SAR 250 in a sedan (up to 3 passengers) or from SAR 400 in a GMC Yukon (up to 7). That covers the drive from your hotel, the visit and the drive back. A full day costs from SAR 600 and SAR 1,000." },
  { question: "How far is Arafat from the Haram?", answer: "About 24–25 km by road to the foot of Jabal al-Rahmah, and about 24 km to Masjid Namirah, via Prince Sultan Road." },
  { question: "How long does it take to get there?", answer: "About 25–30 minutes each way in light traffic. Most visits take 2½ to 3 hours from hotel to hotel." },
  { question: "Can I visit Arafat during Hajj?", answer: "Not with us. During the Hajj days Arafat is reserved for pilgrims and their official transport, and the roads are controlled. Our visits are for the rest of the year." },
  { question: "Can I climb Jabal al-Rahmah?", answer: "Yes. It's a small hill with steps up to the white pillar on top, a short climb for most people. Wear shoes with grip, as the steps are uneven in places." },
  { question: "Will the car wait while we visit?", answer: "Yes. You book the car and driver for a block of time, so the driver waits while you visit and takes you back to your hotel." },
  { question: "Can we add Mina and Muzdalifah?", answer: "Yes. They're on the same road, Mina about 8–10 km from the Haram and Muzdalifah about 7 km further. With short stops all three can fit in a 3-hour booking; for longer stops, book the full day." },
  { question: "What's the best time to go?", answer: "Early morning or late afternoon, when it's cooler. There is little shade at Arafat. We work 24/7, so pick the time that suits you." },
  { question: "Is it a guided tour?", answer: "No. It's a private car with a driver who knows the way. Our drivers speak Arabic and Urdu." },
  { question: "Can you collect us from a hotel in Aziziyah or Al Awali?", answer: "Yes, from any hotel in Makkah. Arafat is about 20 km from Al Aziziyah and about 14 km from Al Awali." },
];

export const ARF_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a car and driver from my Makkah hotel to Arafat and back. My hotel, the date, the time and how many of us:",
  waLabel: "Prefer WhatsApp?",
  pricesBtn: "See the prices",
  from: "from",
  sar: "SAR",
  min: (n: number) => `${n} min`,
  km: (n: number) => `${n} km`,
  k: { see: "At Arafat", plan: "The visit", districts: "Distances", prices: "Prices", road: "The Hajj road", hajj: "The Hajj", comfort: "Before you go", related: "Around Makkah", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Makkah to Arafat questions",
  catalog: "Makkah to Arafat by private car: starting prices",
  offer: (car: string, tier: string) => `${car}, ${tier}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Ziyarat", route: "Makkah to Arafat", pickup: "Makkah hotel", dropoff: "Arafat", message: "Your hotel, how many of you, how long you want, other places to add (Mina, Muzdalifah)" },
};

/* ── Arabic ─────────────────────────────────────────────────────────────────────────────────────── */

export const ARF_AR: typeof ARF = {
  h1: "من مكة إلى عرفات بسيارة خاصة",
  kicker: "عرفات · جبل الرحمة · مسجد نمرة",
  intro:
    "تبعد عرفات نحو 24 كم عن الحرم، أي 25–30 دقيقة بالسيارة. في غير أيام الحج يمكنك صعود جبل الرحمة ورؤية مسجد نمرة والوقوف على الصعيد الذي يقضي فيه الحجاج يوم عرفة. سيارة وسائق من فندقك والعودة إليه، من 250 ريالًا لمدة حتى 3 ساعات.",
  summary:
    "المسافة من المسجد الحرام إلى سفح جبل الرحمة نحو 24–25 كم بالطريق، أي 25–30 دقيقة في كل اتجاه في حركة سير خفيفة، ومسجد نمرة على بعد نحو 24 كم. تنقلك سيارة خاصة مع سائق من فندقك وتعيدك إليه، والحجز بالوقت: سيدان حتى 3 ركاب من 250 ريالًا لمدة حتى 3 ساعات، أو جي إم سي يوكن حتى 7 ركاب من 400 ريال. ويبدأ اليوم الكامل من 600 ريال و1,000 ريال. في أيام الحج تكون عرفات مخصصة للحجاج ووسائل نقلهم الرسمية، لذلك هذه الزيارات لبقية أيام السنة.",
  formTitle: "اعرف سعر زيارتك لعرفات",
  facts: [
    { k: "من الحرم", v: "نحو 24 كم" },
    { k: "في كل اتجاه", v: "25–30 دقيقة" },
    { k: "الزيارة المعتادة", v: "2.5–3 ساعات" },
    { k: "سيدان، حتى 3 ساعات", v: "من 250 ريالًا" },
    { k: "جي إم سي يوكن، حتى 3 ساعات", v: "من 400 ريال" },
  ],
  see: {
    heading: "ماذا ترى في عرفات",
    intro: "عرفات صعيد واسع شرق مكة خارج المدينة. في غير الموسم يكون هادئًا، وتتمحور أغلب الزيارات حول مكانين.",
    items: [
      { id: "rahmah", name: "جبل الرحمة", sub: "في وسط الصعيد", text: "تل صغير من الجرانيت في وسط الصعيد، تصعد درجاته إلى عمود أبيض في أعلاه. الصعود قصير، ومن القمة ترى عرفات كلها.", photo: "arafat" as ArfPk },
      { id: "namirah", name: "مسجد نمرة", sub: "على الطرف الغربي", text: "المسجد الكبير الذي تُلقى فيه خطبة الحج يوم عرفة. في غير الموسم يراه أغلب الزوار من الخارج.", photo: "namirah" as ArfPk },
    ],
    plain: { title: "الصعيد نفسه", text: "يوم عرفة يقف الحجاج هنا من الظهر حتى غروب الشمس. وفي بقية السنة تكون الطرق مفتوحة والصعيد خاليًا، وهذا ما يفاجئ كثيرًا من الزوار." },
  },
  plan: {
    heading: "زيارتك في 3 ساعات",
    intro: "الزيارة المعتادة لعرفات من فندق قريب من الحرم تكفيها مدة الحجز لـ3 ساعات، وأنت تقرر كم تبقى في كل مكان.",
    items: {
      out: { name: "إلى عرفات", text: "من فندقك عبر طريق الأمير سلطان." },
      namirah: { name: "مسجد نمرة", text: "توقف خارج المسجد." },
      rahmah: { name: "جبل الرحمة", text: "الصعود والمشهد ووقت للدعاء." },
      plain: { name: "حول الصعيد", text: "جولة هادئة بالسيارة، أو توقف في مزدلفة في طريق العودة." },
      back: { name: "العودة إلى فندقك", text: "توصلك السيارة إلى باب الفندق." },
    },
    scale: "دقيقة",
    note: "تريد وقتًا أطول، أو منى ومزدلفة وجبل النور وجبل ثور في الرحلة نفسها؟ احجز اليوم الكامل.",
  },
  districts: {
    heading: "كم تبعد عن فندقك",
    intro: "المسافة بالطريق ووقت القيادة في حركة سير خفيفة، مقيسة من كل حي.",
    cols: { place: "من", rahmah: "جبل الرحمة", namirah: "مسجد نمرة", mashar: "مزدلفة (مسجد المشعر)" },
    names: { haram: "المسجد الحرام وبرج الساعة", kudai: "كدي", shisha: "الششة", aziziyah: "العزيزية", awali: "العوالي" },
  },
  prices: {
    heading: "أسعار السيارة مع السائق",
    intro: "سيارتك وسائقك للمدة التي تحجزها، من فندقك والعودة إليه. كل سعر هو سعر يبدأ منه للسيارة كاملة.",
    tiers: { short: "حتى 3 ساعات", day: "يوم كامل (6–8 ساعات)" },
    cars: [
      { id: "sedan" as const, name: "سيدان", detail: "تويوتا كامري أو ما يماثلها، حتى 3 ركاب" },
      { id: "suv" as const, name: "جي إم سي يوكن", detail: "أو ما يماثلها، حتى 7 ركاب" },
    ],
    fits: "زيارة عرفات وحدها تكفيها 3 ساعات",
    note: "تحتاج فانًا أو سيارة مختلفة؟ اسألنا عبر واتساب وسنرتّبها إن أمكن.",
  },
  road: {
    heading: "منى ومزدلفة على الطريق نفسه",
    intro: "المشاعر الثلاثة متتالية شرق مكة. أضف منى ومزدلفة في الطريق وزر الثلاثة في رحلة واحدة.",
    items: [
      { id: "mina", name: "منى", km: "نحو 8–10 كم من الحرم", text: "وادي الخيام وجسر الجمرات.", href: "/makkah/makkah-to-mina", photo: "jamarat" as ArfPk },
      { id: "muzdalifah", name: "مزدلفة", km: "نحو 7 كم بعدها", text: "الصعيد المفتوح ومسجد المشعر الحرام.", href: "/makkah/makkah-to-muzdalifah", photo: "mashar" as ArfPk },
      { id: "arafat", name: "عرفات", km: "نحو 10 كم بعدها", text: "جبل الرحمة ومسجد نمرة.", href: "", photo: "namirah" as ArfPk },
    ],
    more: { href: "/makkah/makkah-ziyarat-tour", label: "جولة الزيارة الكاملة في مكة" },
  },
  hajj: {
    heading: "عرفات والحج",
    paragraphs: [
      "الوقوف بعرفة في التاسع من ذي الحجة ركن الحج الأعظم. يصل الحجاج من منى صباحًا، ويصلّون في مسجد نمرة أو في مخيماتهم، ويقضون ما بعد الظهر في الدعاء حتى غروب الشمس، ثم ينفرون إلى مزدلفة.",
      "وفي عرفات ألقى النبي صلى الله عليه وسلم خطبة الوداع في حجته الوحيدة.",
    ],
    note: "في أيام الحج تكون منى ومزدلفة وعرفات مخصصة للحجاج ووسائل نقلهم الرسمية، وتكون الطرق منظمة. زياراتنا لعرفات لبقية أيام السنة.",
  },
  comfort: {
    heading: "لزيارة مريحة",
    items: [
      { title: "اذهب مبكرًا أو قبيل المغرب", text: "الظل قليل في الصعيد، وشمس الظهيرة قوية أغلب أيام السنة." },
      { title: "ماء وقبعة", text: "احمل الماء وقبعة وواقيًا من الشمس، حتى في الشتاء." },
      { title: "حذاء مريح", text: "درجات جبل الرحمة غير مستوية في بعض المواضع." },
      { title: "لن تصعد؟", text: "يمكن رؤية كثير من عرفات من السيارة. أخبرنا عن الكراسي المتحركة عند الحجز." },
    ],
  },
  related: {
    heading: "أماكن أخرى حول مكة",
    items: [
      { href: "/makkah/makkah-to-mina", label: "منى" },
      { href: "/makkah/makkah-to-muzdalifah", label: "مزدلفة" },
      { href: "/makkah/makkah-to-cave-of-hira", label: "غار حراء" },
      { href: "/makkah/makkah-to-jabal-thawr", label: "جبل ثور" },
      { href: "/makkah/makkah-historical-sites-tour", label: "جولة المواقع التاريخية" },
      { href: "/ziyarat-taxi-service", label: "نقل الزيارة" },
    ],
  },
  steps: [
    { title: "أرسل تفاصيل زيارتك", text: "فندقك، والتاريخ، والوقت، وعددكم." },
    { title: "اختر المدة", text: "حتى 3 ساعات لعرفات، أو يوم كامل لأماكن أكثر." },
    { title: "احصل على السعر", text: "نؤكد لك السيارة والسعر، من 250 ريالًا." },
    { title: "انطلق", text: "يستلمك سائقك من فندقك في الوقت المتفق عليه." },
  ],
  cta: {
    heading: "احجز سيارتك إلى عرفات",
    text: "أرسل فندقك، والتاريخ، والوقت، وعددكم، وأي أماكن أخرى تريد إضافتها. نرد عليك بالسعر.",
  },
};

export const ARF_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مكة إلى عرفات؟", answer: "سيارة خاصة مع سائق لمدة حتى 3 ساعات تبدأ من 250 ريالًا للسيدان (حتى 3 ركاب) أو من 400 ريال لجي إم سي يوكن (حتى 7 ركاب). يشمل ذلك الطريق من فندقك والزيارة والعودة. ويبدأ اليوم الكامل من 600 ريال و1,000 ريال." },
  { question: "كم تبعد عرفات عن الحرم؟", answer: "نحو 24–25 كم بالطريق إلى سفح جبل الرحمة، ونحو 24 كم إلى مسجد نمرة، عبر طريق الأمير سلطان." },
  { question: "كم يستغرق الوصول؟", answer: "نحو 25–30 دقيقة في كل اتجاه في حركة سير خفيفة. وتستغرق أغلب الزيارات من 2.5 إلى 3 ساعات من الفندق إلى الفندق." },
  { question: "هل يمكنني زيارة عرفات في الحج؟", answer: "ليس معنا. في أيام الحج تكون عرفات مخصصة للحجاج ووسائل نقلهم الرسمية، وتكون الطرق منظمة. زياراتنا لبقية أيام السنة." },
  { question: "هل يمكنني صعود جبل الرحمة؟", answer: "نعم. هو تل صغير بدرجات تصل إلى العمود الأبيض في أعلاه، والصعود قصير لأغلب الناس. البس حذاءً مناسبًا لأن الدرجات غير مستوية في بعض المواضع." },
  { question: "هل تنتظرنا السيارة أثناء الزيارة؟", answer: "نعم. تحجز السيارة والسائق لمدة محددة، فينتظرك السائق أثناء الزيارة ثم يعيدك إلى فندقك." },
  { question: "هل يمكن إضافة منى ومزدلفة؟", answer: "نعم. هما على الطريق نفسه؛ منى على بعد نحو 8–10 كم من الحرم ومزدلفة بعدها بنحو 7 كم. مع توقفات قصيرة يمكن زيارة الثلاثة في حجز 3 ساعات، وللتوقفات الأطول احجز اليوم الكامل." },
  { question: "ما أفضل وقت للزيارة؟", answer: "الصباح الباكر أو قبيل المغرب حين يكون الجو ألطف، فالظل قليل في عرفات. نعمل على مدار الساعة، فاختر الوقت الذي يناسبك." },
  { question: "هل هي جولة إرشادية؟", answer: "لا. هي سيارة خاصة مع سائق يعرف الطريق. يتحدث سائقونا العربية والأردية." },
  { question: "هل تستلموننا من فندق في العزيزية أو العوالي؟", answer: "نعم، من أي فندق في مكة. تبعد عرفات نحو 20 كم عن العزيزية ونحو 14 كم عن العوالي." },
];

export const ARF_UI_AR: typeof ARF_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في سيارة مع سائق من فندقي في مكة إلى عرفات والعودة. الفندق، والتاريخ، والوقت، وعددنا:",
  waLabel: "تفضّل واتساب؟",
  pricesBtn: "اطلع على الأسعار",
  from: "يبدأ من",
  sar: "ريال",
  min: (n: number) => `${n} دقيقة`,
  km: (n: number) => `${n} كم`,
  k: { see: "في عرفات", plan: "الزيارة", districts: "المسافات", prices: "الأسعار", road: "طريق المشاعر", hajj: "الحج", comfort: "قبل أن تذهب", related: "حول مكة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مكة إلى عرفات",
  catalog: "من مكة إلى عرفات بسيارة خاصة: أسعار تبدأ من",
  offer: (car: string, tier: string) => `${car}، ${tier}`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "Ziyarat", route: "Makkah to Arafat", pickup: "فندق في مكة", dropoff: "عرفات", message: "فندقك، وعددكم، والمدة التي تريدها، وأماكن أخرى تضيفها (منى، مزدلفة)" },
};
