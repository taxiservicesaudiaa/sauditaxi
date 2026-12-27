import type { Faq } from "@/data/faqs";
import { R2Q_PHOTOS, R2Q_PHOTOS_AR } from "@/data/riyadh-to-doha-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /routes/al-khobar-to-doha and its Arabic page: copy for components/routes/KhobarDohaRouteView.tsx and the departure
 * planner in components/routes/KhobarDohaPlanner.tsx (rebuilt 27 Dec 2026).
 *
 * Intent: "I'm in Al Khobar (or Dhahran / Dammam) and need to get to Doha by road: how far, how long, how much, do I
 * change cars, what do I need to leave Saudi Arabia and enter Qatar?" Angle: "plan your departure": a Doha West Bay
 * hero; a departure planner that turns a chosen start time into clock times along the road; what happens at Salwa for
 * each option, then fares; pickups across the Eastern Province and Doha drop-offs as tiles; leaving Saudi Arabia and
 * entering Qatar (documents, official links); Qatar on arrival; return; related; FAQs. Distinct from
 * /routes/doha-to-al-khobar (ruler with two tracks, pickup and drop-off lists) and /routes/riyadh-to-doha.
 *
 * OWNER (27 Dec 2026): same two options as Doha → Al Khobar, reverse = same price: Toyota Fortuner from SAR 1,100 =
 *   change cars at the border; GMC Yukon from SAR 2,200 = the same car and driver from Al Khobar to Doha. Starting
 *   prices for the whole car, one way. 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu.
 * NOT stated: where exactly the car change happens, waiting at the border, what is included (toll, Qatar insurance or
 *   permits), crossing times, Qatar visa help, airport meeting arrangements at Hamad.
 *
 * ROUTING (OSRM, 27 Dec 2026), light traffic. Khobar Corniche (26.2794, 50.2083) → Souq Waqif (25.2870, 51.5330):
 *   332.6 km, 234 min. Steps (cumulative km / min): Gulf Cooperation Council Road (95) from 7.7 km; King Fahd Road (617)
 *   from 27 km; Highway 95 "طريق الخبر سلوى الساحلي" (Khobar–Salwa coastal road) 46.5–210 km (38–150 min); Salwa–Hofuf
 *   road (615) past Salwa ≈211–237 km; Saudi border post ≈228 km (165 min); Salwa Road (Q5) in Qatar from 237 km (171 min)
 *   into Doha.
 *   Pickups → Souq Waqif: Half Moon Bay 304.8 km 211 min · Ithra, Dhahran 326.4 km 234 · KFUPM 329.9 km 232 · Khobar
 *   Corniche 332.6 km 234 · Al Rakah 334.4 km 238 · central Dammam 334.5 km 235 · Khobar Water Tower 335.8 km 237 ·
 *   King Fahd International Airport 351.1 km 246.
 *   Khobar Corniche → Doha: Education City 332.5 km 239 · Souq Waqif 332.6 km 234 · West Bay 337.5 km 239 · Hamad
 *   International Airport 343.2 km 245 · Al Wakrah 345.0 km 246 · The Pearl 345.4 km 246 · Lusail 348.0 km 249.
 *   The old page said "400–420 km, 4.5–5.5 hours" and "the fare is fixed": both replaced.
 * FACTS: Salwa (Saudi side) / Abu Samra (Qatar side), the only land border between the two countries
 *   (data/qatar-border-page.ts). Time: both UTC+3. 1 QAR ≈ 1.03 SAR (3.64 and 3.75 per US dollar). Weekend Friday–Saturday
 *   in both. Emergency in Qatar: 999. Official sources (checked 27 Dec 2026): hayya.qa, visitqatar.com visa page,
 *   portal.moi.gov.qa, zatca.gov.sa.
 */

export const K2Q_PATH = "/routes/al-khobar-to-doha";
export const K2Q_REVIEWED = "2026-12-27";

export const K2Q_PHOTOS = {
  doha: R2Q_PHOTOS.hero,
  road: R2Q_PHOTOS.road,
  gulf: R2Q_PHOTOS.gulf,
  tower: DK_PHOTOS.waterTower,
  ithra: DK_PHOTOS.ithra,
  marjan: DK_PHOTOS.marjan,
  skyline: DK_PHOTOS.skyline,
  airport: DK_PHOTOS.airport,
};
export type K2qPk = keyof typeof K2Q_PHOTOS;

export const K2Q_PHOTOS_AR: typeof K2Q_PHOTOS = {
  doha: R2Q_PHOTOS_AR.hero,
  road: R2Q_PHOTOS_AR.road,
  gulf: R2Q_PHOTOS_AR.gulf,
  tower: DK_PHOTOS_AR.waterTower,
  ithra: DK_PHOTOS_AR.ithra,
  marjan: DK_PHOTOS_AR.marjan,
  skyline: DK_PHOTOS_AR.skyline,
  airport: DK_PHOTOS_AR.airport,
};

/** Milestones from the Khobar Corniche to Souq Waqif: km and driving minutes (OSRM, light traffic). */
export const K2Q_STOPS = [
  { id: "pickup", km: 0, min: 0, border: false },
  { id: "coast", km: 47, min: 38, border: false },
  { id: "salwa", km: 228, min: 165, border: false },
  { id: "abusamra", km: 237, min: 171, border: true },
  { id: "doha", km: 333, min: 234, border: true },
] as const;
export type K2qStopId = (typeof K2Q_STOPS)[number]["id"];

/** Eastern Province pickups: km and minutes to Souq Waqif. */
export const K2Q_PICKUPS = [
  { id: "corniche", km: 333, min: 234 },
  { id: "tower", km: 336, min: 237 },
  { id: "rakah", km: 334, min: 238 },
  { id: "halfmoon", km: 305, min: 211 },
  { id: "ithra", km: 326, min: 234 },
  { id: "kfupm", km: 330, min: 232 },
  { id: "dammam", km: 335, min: 235 },
  { id: "dmm", km: 351, min: 246 },
] as const;
export type K2qPickupId = (typeof K2Q_PICKUPS)[number]["id"];

/** Doha drop-offs: km and minutes from the Khobar Corniche. */
export const K2Q_DROPS = [
  { id: "souq", km: 333, min: 234 },
  { id: "edu", km: 333, min: 239 },
  { id: "westbay", km: 338, min: 239 },
  { id: "hia", km: 343, min: 245 },
  { id: "wakrah", km: 345, min: 246 },
  { id: "pearl", km: 345, min: 246 },
  { id: "lusail", km: 348, min: 249 },
] as const;
export type K2qDropId = (typeof K2Q_DROPS)[number]["id"];

/* ── English ────────────────────────────────────────────────────────────────────────────────────── */

export const K2Q = {
  h1: "Al Khobar to Doha by Private Car",
  kicker: "Al Khobar → Doha · via Salwa and Abu Samra",
  intro:
    "From the Khobar Corniche to central Doha is about 333 km: down the coastal road to Salwa, across the border at Abu Samra, then Salwa Road into Doha. Just under 4 hours of driving plus your time at the border. Change cars at the border from SAR 1,100, or keep one car and one driver all the way from SAR 2,200.",
  summary:
    "Al Khobar to Doha is about 333 km by road from the Khobar Corniche to Souq Waqif, and 305–351 km from most places in Khobar, Dhahran and Dammam. Driving takes just under 4 hours in light traffic, plus the time at the Salwa–Abu Samra border, which depends on traffic and the officers on duty, so we don't promise it. There are two private options, both for the whole car, one way: change cars at the border, from SAR 1,100 (Toyota Fortuner or similar, up to 5 passengers), or the same car and driver from your door in Al Khobar to your address in Doha, from SAR 2,200 (GMC Yukon or similar, up to 7). We run 24 hours a day and stop wherever you ask.",
  formTitle: "Get your price from Al Khobar to Doha",
  facts: [
    { k: "Khobar → Doha", v: "≈333 km" },
    { k: "Driving", v: "≈3 h 55 + border" },
    { k: "Saudi border post", v: "≈228 km" },
    { k: "Car change", v: "From SAR 1,100" },
    { k: "Same car", v: "From SAR 2,200" },
  ],
  planner: {
    heading: "Plan your departure",
    intro: "Pick a start time from the Khobar Corniche and see roughly when you reach each point. Times are driving only, in light traffic. After the border, add your time there.",
    label: "Leaving at",
    plusBorder: "+ border time",
    stops: {
      pickup: { name: "Your pickup in Al Khobar", text: "Home, hotel or office. From Dhahran or Dammam it's much the same." },
      coast: { name: "Onto the coastal road", text: "Highway 95, the Khobar–Salwa coastal road: 164 km south through open desert." },
      salwa: { name: "Salwa", text: "Saudi passport control and customs on the way out." },
      abusamra: { name: "Abu Samra", text: "Qatari entry and customs. With the car-change option, your second car takes over here." },
      doha: { name: "Doha", text: "Salwa Road into the city and on to your address." },
    },
    note: "Flying out of Hamad International? Leave a generous margin for the border.",
  },
  options: {
    heading: "What happens at the border",
    intro: "Both options are private cars booked for you alone, on the same road.",
    items: [
      { id: "change", tag: "Option 1", title: "Change cars at the border", price: "1,100", text: "Our car takes you from Al Khobar to the border. After the border you carry on to Doha in a second car, and your bags move with you.", who: "Good for light luggage and the lower fare." },
      { id: "same", tag: "Option 2", title: "Same car all the way", price: "2,200", text: "One car and one driver from your door in Al Khobar to your address in Doha. Your bags stay in the boot.", who: "Good for families, lots of bags, or anyone who'd rather not change." },
    ],
  },
  fares: {
    note: "Prices are for the whole car, one way, from anywhere in Khobar, Dhahran or Dammam. Need a van or a sedan? Ask on WhatsApp.",
  },
  places: {
    heading: "Pickups and drop-offs",
    intro: "Road distance and driving time in light traffic. Add your time at the border.",
    pickupTitle: "From the Eastern Province",
    pickupNote: "to Souq Waqif, central Doha",
    dropTitle: "To Doha",
    dropNote: "from the Khobar Corniche",
    pickups: { corniche: "Khobar Corniche", tower: "Khobar Water Tower", rakah: "Al Rakah", halfmoon: "Half Moon Bay", ithra: "Ithra, Dhahran", kfupm: "KFUPM, Dhahran", dammam: "Central Dammam", dmm: "King Fahd International Airport" },
    drops: { souq: "Souq Waqif & the Corniche", edu: "Education City", westbay: "West Bay", hia: "Hamad International Airport", wakrah: "Al Wakrah", pearl: "The Pearl", lusail: "Lusail" },
    airport: { text: "Landing at King Fahd International and going straight to Qatar?", label: "Dammam Airport to Doha", href: "/routes/dammam-airport-to-doha" },
  },
  docs: {
    heading: "Leaving Saudi Arabia, entering Qatar",
    intro: "You go through Saudi exit at Salwa first, then Qatari entry and customs at Abu Samra. Keep these in the car with you, not in a suitcase in the boot.",
    items: [
      { title: "Passports for everyone", text: "Every traveller, children included, needs a valid passport." },
      { title: "Qatar entry permission", text: "If your nationality needs a visa or permit, sort it out before the day. Hayya and Visit Qatar tell you what applies." },
      { title: "Saudi residents", text: "Your Iqama and a valid exit and re-entry permission, so you can come back." },
      { title: "Customs", text: "Declare anything you need to declare at Qatari customs." },
    ],
    sources: [
      { href: "https://www.hayya.qa", label: "Hayya (Qatar visas and entry)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "Visit Qatar visa check" },
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Qatari authorities, and the rules can change. Check the rules for your nationality before you travel. Time at the border depends on traffic and the officers on duty, so we don't promise a crossing time.",
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
  },
  arrive: {
    heading: "When you arrive in Qatar",
    items: [
      { k: "Clock", v: "No change", d: "Qatar and Saudi Arabia both use UTC+3." },
      { k: "Money", v: "1 QAR ≈ 1.03 SAR", d: "Both currencies are pegged to the US dollar." },
      { k: "Weekend", v: "Friday–Saturday", d: "The same in both countries." },
      { k: "Emergency", v: "999", d: "The emergency number in Qatar." },
    ],
  },
  day: {
    heading: "On the day",
    items: [
      { title: "Stops when you ask", text: "Prayer, food, fuel or a rest, wherever you need." },
      { title: "One drive, no overnight", text: "About 4 hours plus the border, straight through to Doha." },
      { title: "Any hour", text: "We work 24/7, so early starts and late arrivals are fine." },
      { title: "Your driver", text: "Our drivers speak Arabic and Urdu." },
    ],
  },
  back: {
    heading: "Coming back from Doha?",
    text: "Doha to Al Khobar is the same road the other way, with the same two options.",
    link: { href: "/routes/doha-to-al-khobar", label: "Doha to Al Khobar" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/dammam-airport-to-doha", label: "Dammam Airport to Doha", text: "Straight from King Fahd International", photo: "airport" as K2qPk },
      { href: "/routes/riyadh-to-doha", label: "Riyadh to Doha", text: "≈583 km, same two options", photo: "road" as K2qPk },
      { href: "/border-transfers/qatar-border", label: "Qatar border guide", text: "Salwa and Abu Samra explained", photo: "gulf" as K2qPk },
      { href: "/taxi-service/khobar", label: "Taxi in Al Khobar", text: "Getting around before you leave", photo: "tower" as K2qPk },
    ],
    chips: [
      { href: "/distance/al-khobar-to-doha-distance", label: "Al Khobar to Doha distance" },
      { href: "/routes/dammam-to-qatar-border", label: "Dammam to the Qatar border" },
      { href: "/border-transfers", label: "All border transfers" },
    ],
  },
  steps: [
    { title: "Send your trip", text: "Your pickup in Al Khobar, your address in Doha, the date and time." },
    { title: "Pick your option", text: "Car change at the border, or the same car all the way." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 1,100." },
    { title: "Travel", text: "Your driver collects you at the agreed time." },
  ],
  cta: {
    heading: "Book your Al Khobar to Doha car",
    text: "Send your pickup in Al Khobar, your address in Doha, the date, the number of passengers and the option you'd like. We reply with your price.",
  },
};

export const K2Q_FAQS: Faq[] = [
  { question: "How much is a taxi from Al Khobar to Doha?", answer: "From SAR 1,100 if you change cars at the border, or from SAR 2,200 for the same car all the way from Al Khobar to Doha. Prices are one way for the whole car, not per person, and we confirm your exact price when you book." },
  { question: "How far is Doha from Al Khobar by road?", answer: "About 333 km from the Khobar Corniche to Souq Waqif in central Doha. The Saudi border post at Salwa is about 228 km from Al Khobar." },
  { question: "How long does the drive take?", answer: "Just under 4 hours of driving in light traffic, plus your time at the border. The border time depends on traffic and the officers on duty, so we can't promise it." },
  { question: "Do I have to change cars at the border?", answer: "Only if you choose that option. Changing cars costs less. Staying in the same car from Al Khobar to Doha costs more, and your bags stay in the boot." },
  { question: "Which option suits a family?", answer: "The same-car option: a GMC Yukon or similar for up to 7 passengers, with no change at the border." },
  { question: "Which road do you take?", answer: "Highway 95, the Khobar–Salwa coastal road, south to Salwa, then across the border at Abu Samra and along Salwa Road into Doha." },
  { question: "What documents do I need for Qatar?", answer: "A valid passport for every passenger and any Qatar entry permission your nationality needs; check Hayya or Visit Qatar before you travel. Saudi residents should also carry their Iqama and a valid exit and re-entry permission." },
  { question: "Can you take me to Hamad International Airport?", answer: "Yes. It's about 343 km from the Khobar Corniche, around 4 hours of driving plus the border. Leave a generous margin before your flight." },
  { question: "Can you collect me in Dhahran or Dammam?", answer: "Yes. From Ithra in Dhahran it's about 326 km to central Doha, and from central Dammam about 335 km. Tell us the address when you book." },
  { question: "What time should I leave?", answer: "Any time suits us, as we work 24/7. Use the departure planner on this page to see roughly when you'd reach the border and Doha, then add your time at the border." },
  { question: "Can we stop on the way?", answer: "Yes, the driver stops wherever you need. We don't provide overnight stays." },
  { question: "Do you drive from Doha to Al Khobar too?", answer: "Yes, with the same two options." },
];

export const K2Q_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Al Khobar to Doha. Option (car change at the border / same car all the way), my pickup in Al Khobar, address in Doha, date and time:",
  waLabel: "Prefer WhatsApp?",
  planBtn: "Plan your departure",
  from: "from",
  sar: "SAR",
  k: { planner: "Timing", options: "Your options", places: "Distances", docs: "The border", arrive: "On arrival", day: "On the day", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", sources: "Official sources" },
  stepsTitle: "Book in four steps",
  faqTitle: "Al Khobar to Doha questions",
  km: (n: number) => `${n} km`,
  time: (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Cross-border Transfer", route: "Al Khobar to Doha", pickup: "Al Khobar", dropoff: "Doha, Qatar", message: "Option (car change or same car), your address in Al Khobar, address in Doha, passengers, bags, child seats" },
};

/* ── Arabic ─────────────────────────────────────────────────────────────────────────────────────── */

export const K2Q_AR: typeof K2Q = {
  h1: "من الخبر إلى الدوحة بسيارة خاصة",
  kicker: "الخبر ← الدوحة · عبر سلوى وأبو سمرة",
  intro:
    "المسافة من كورنيش الخبر إلى وسط الدوحة نحو 333 كم: جنوبًا على الطريق الساحلي حتى سلوى، ثم الحدود عند أبو سمرة، ثم طريق سلوى إلى الدوحة. أقل بقليل من 4 ساعات قيادة إضافة إلى وقتك عند الحدود. بدّل السيارة عند الحدود من 1,100 ريال، أو ابقَ في سيارة واحدة مع سائق واحد طوال الطريق من 2,200 ريال.",
  summary:
    "المسافة من الخبر إلى الدوحة نحو 333 كم بالطريق من كورنيش الخبر إلى سوق واقف، و305–351 كم من أغلب مناطق الخبر والظهران والدمام. تستغرق القيادة أقل بقليل من 4 ساعات في حركة سير خفيفة، إضافة إلى وقت المنفذ الحدودي بين سلوى وأبو سمرة، وهو يتوقف على الازدحام والموظفين المناوبين فلا نَعِد به. هناك خياران خاصان، كلاهما للسيارة كاملة وللاتجاه الواحد: تبديل السيارة عند الحدود من 1,100 ريال (تويوتا فورتشنر أو ما يماثلها، حتى 5 ركاب)، أو السيارة نفسها والسائق نفسه من بابك في الخبر حتى عنوانك في الدوحة من 2,200 ريال (جي إم سي يوكن أو ما يماثلها، حتى 7 ركاب). نعمل على مدار الساعة ونتوقف أينما طلبت.",
  formTitle: "اعرف سعر رحلتك من الخبر إلى الدوحة",
  facts: [
    { k: "الخبر ← الدوحة", v: "نحو 333 كم" },
    { k: "القيادة", v: "نحو 3:55 ساعة + الحدود" },
    { k: "المنفذ السعودي", v: "نحو 228 كم" },
    { k: "تبديل السيارة", v: "من 1,100 ريال" },
    { k: "السيارة نفسها", v: "من 2,200 ريال" },
  ],
  planner: {
    heading: "خطّط لموعد انطلاقك",
    intro: "اختر وقت الانطلاق من كورنيش الخبر لترى تقريبًا متى تصل إلى كل نقطة. الأوقات للقيادة فقط في حركة سير خفيفة، وبعد الحدود أضف وقتك هناك.",
    label: "الانطلاق الساعة",
    plusBorder: "+ وقت الحدود",
    stops: {
      pickup: { name: "الاستلام في الخبر", text: "من المنزل أو الفندق أو المكتب. ومن الظهران أو الدمام الأمر متقارب." },
      coast: { name: "على الطريق الساحلي", text: "الطريق 95، طريق الخبر سلوى الساحلي: 164 كم جنوبًا عبر الصحراء المفتوحة." },
      salwa: { name: "سلوى", text: "الجوازات والجمارك السعودية عند المغادرة." },
      abusamra: { name: "أبو سمرة", text: "إجراءات الدخول والجمارك القطرية. وفي خيار تبديل السيارة تتولى سيارتك الثانية الرحلة من هنا." },
      doha: { name: "الدوحة", text: "طريق سلوى إلى المدينة ثم إلى عنوانك." },
    },
    note: "مسافر من مطار حمد الدولي؟ اترك هامشًا كافيًا لوقت الحدود.",
  },
  options: {
    heading: "ماذا يحدث عند الحدود",
    intro: "الخياران سيارتان خاصتان محجوزتان لك وحدك، على الطريق نفسه.",
    items: [
      { id: "change", tag: "الخيار 1", title: "تبديل السيارة عند الحدود", price: "1,100", text: "تنقلك سيارتنا من الخبر إلى الحدود، وبعد الحدود تكمل إلى الدوحة في سيارة ثانية، وتنتقل حقائبك معك.", who: "مناسب للأمتعة الخفيفة والسعر الأقل." },
      { id: "same", tag: "الخيار 2", title: "السيارة نفسها طوال الطريق", price: "2,200", text: "سيارة واحدة وسائق واحد من بابك في الخبر حتى عنوانك في الدوحة، وتبقى حقائبك في صندوق السيارة.", who: "مناسب للعائلات والأمتعة الكثيرة ولمن لا يرغب في التبديل." },
    ],
  },
  fares: {
    note: "الأسعار للسيارة كاملة وللاتجاه الواحد، من أي مكان في الخبر أو الظهران أو الدمام. تحتاج فانًا أو سيارة سيدان؟ اسألنا عبر واتساب.",
  },
  places: {
    heading: "الاستلام والتوصيل",
    intro: "المسافة بالطريق ووقت القيادة في حركة سير خفيفة. أضف وقتك عند الحدود.",
    pickupTitle: "من المنطقة الشرقية",
    pickupNote: "إلى سوق واقف في وسط الدوحة",
    dropTitle: "إلى الدوحة",
    dropNote: "من كورنيش الخبر",
    pickups: { corniche: "كورنيش الخبر", tower: "برج مياه الخبر", rakah: "الراكة", halfmoon: "شاطئ نصف القمر", ithra: "إثراء، الظهران", kfupm: "جامعة الملك فهد للبترول والمعادن", dammam: "وسط الدمام", dmm: "مطار الملك فهد الدولي" },
    drops: { souq: "سوق واقف والكورنيش", edu: "المدينة التعليمية", westbay: "الخليج الغربي", hia: "مطار حمد الدولي", wakrah: "الوكرة", pearl: "اللؤلؤة", lusail: "لوسيل" },
    airport: { text: "تهبط في مطار الملك فهد الدولي وتتجه مباشرة إلى قطر؟", label: "من مطار الدمام إلى الدوحة", href: "/routes/dammam-airport-to-doha" },
  },
  docs: {
    heading: "مغادرة السعودية ودخول قطر",
    intro: "تنهي إجراءات الخروج السعودية في سلوى أولًا، ثم الدخول والجمارك القطرية في أبو سمرة. احتفظ بهذه معك في السيارة لا في حقيبة في صندوق السيارة.",
    items: [
      { title: "جوازات سفر للجميع", text: "يحتاج كل مسافر، ومنهم الأطفال، إلى جواز سفر ساري." },
      { title: "إذن الدخول إلى قطر", text: "إن كانت جنسيتك تحتاج تأشيرة أو تصريحًا فأنهِه قبل يوم السفر. توضح لك منصة هيّا وموقع زوروا قطر ما ينطبق عليك." },
      { title: "المقيمون في السعودية", text: "الإقامة، وتأشيرة خروج وعودة سارية لتتمكن من العودة." },
      { title: "الجمارك", text: "أفصح للجمارك القطرية عما يلزم الإفصاح عنه." },
    ],
    sources: [
      { href: "https://www.hayya.qa", label: "منصة هيّا (التأشيرات والدخول إلى قطر)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "زوروا قطر: متطلبات التأشيرة" },
      { href: "https://portal.moi.gov.qa", label: "وزارة الداخلية القطرية" },
      { href: "https://zatca.gov.sa/ar/", label: "الجمارك السعودية (هيئة الزكاة والضريبة والجمارك)" },
    ],
    note: "قرارات الدخول تعود إلى السلطات السعودية والقطرية، وقد تتغير القواعد. تحقق من القواعد الخاصة بجنسيتك قبل السفر. يتوقف الوقت عند الحدود على الازدحام والموظفين المناوبين، لذلك لا نَعِد بمدة العبور.",
    privacy: "يُرجى عدم إرسال أرقام الجوازات أو التأشيرات، أو صور وثائق الهوية، عبر نموذج الاستفسار.",
  },
  arrive: {
    heading: "عند وصولك إلى قطر",
    items: [
      { k: "الساعة", v: "بلا فرق", d: "تعتمد قطر والسعودية كلتاهما توقيت UTC+3." },
      { k: "العملة", v: "1 ريال قطري ≈ 1.03 ريال سعودي", d: "العملتان مربوطتان بالدولار الأمريكي." },
      { k: "العطلة", v: "الجمعة والسبت", d: "كما في السعودية." },
      { k: "الطوارئ", v: "999", d: "رقم الطوارئ في قطر." },
    ],
  },
  day: {
    heading: "يوم الرحلة",
    items: [
      { title: "التوقف متى طلبت", text: "للصلاة أو الطعام أو الوقود أو الراحة، أينما احتجت." },
      { title: "رحلة واحدة بلا مبيت", text: "نحو 4 ساعات إضافة إلى الحدود، مباشرة إلى الدوحة." },
      { title: "في أي ساعة", text: "نعمل على مدار الساعة، فلا مشكلة في الانطلاق المبكر أو الوصول المتأخر." },
      { title: "سائقك", text: "يتحدث سائقونا العربية والأردية." },
    ],
  },
  back: {
    heading: "عائد من الدوحة؟",
    text: "من الدوحة إلى الخبر هو الطريق نفسه في الاتجاه المعاكس، بالخيارين أنفسهما.",
    link: { href: "/routes/doha-to-al-khobar", label: "من الدوحة إلى الخبر" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/dammam-airport-to-doha", label: "من مطار الدمام إلى الدوحة", text: "مباشرة من مطار الملك فهد الدولي", photo: "airport" as K2qPk },
      { href: "/routes/riyadh-to-doha", label: "من الرياض إلى الدوحة", text: "نحو 583 كم، بالخيارين أنفسهما", photo: "road" as K2qPk },
      { href: "/border-transfers/qatar-border", label: "دليل الحدود القطرية", text: "سلوى وأبو سمرة بالتفصيل", photo: "gulf" as K2qPk },
      { href: "/taxi-service/khobar", label: "تاكسي في الخبر", text: "تنقلاتك قبل السفر", photo: "tower" as K2qPk },
    ],
    chips: [
      { href: "/distance/al-khobar-to-doha-distance", label: "المسافة من الخبر إلى الدوحة" },
      { href: "/routes/dammam-to-qatar-border", label: "من الدمام إلى الحدود القطرية" },
      { href: "/border-transfers", label: "كل رحلات الحدود" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "مكان الاستلام في الخبر، وعنوانك في الدوحة، والتاريخ والوقت." },
    { title: "اختر الخيار", text: "تبديل السيارة عند الحدود، أو السيارة نفسها طوال الطريق." },
    { title: "احصل على السعر", text: "نؤكد لك السيارة والسعر، من 1,100 ريال." },
    { title: "سافر", text: "يستلمك سائقك في الوقت المتفق عليه." },
  ],
  cta: {
    heading: "احجز سيارتك من الخبر إلى الدوحة",
    text: "أرسل مكان الاستلام في الخبر، وعنوانك في الدوحة، والتاريخ، وعدد الركاب، والخيار الذي تفضله. نرد عليك بالسعر.",
  },
};

export const K2Q_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الخبر إلى الدوحة؟", answer: "من 1,100 ريال إذا بدّلت السيارة عند الحدود، أو من 2,200 ريال للسيارة نفسها طوال الطريق من الخبر إلى الدوحة. الأسعار للاتجاه الواحد وللسيارة كاملة وليست للشخص، ونؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم المسافة بين الخبر والدوحة بالطريق؟", answer: "نحو 333 كم من كورنيش الخبر إلى سوق واقف في وسط الدوحة. يبعد المنفذ السعودي في سلوى نحو 228 كم عن الخبر." },
  { question: "كم تستغرق الرحلة؟", answer: "أقل بقليل من 4 ساعات قيادة في حركة سير خفيفة، إضافة إلى وقتك عند الحدود. وقت الحدود يتوقف على الازدحام والموظفين المناوبين، فلا نستطيع أن نَعِد به." },
  { question: "هل يجب أن أبدّل السيارة عند الحدود؟", answer: "فقط إذا اخترت ذلك. تبديل السيارة أقل سعرًا، أما البقاء في السيارة نفسها من الخبر إلى الدوحة فسعره أعلى، وتبقى حقائبك في صندوق السيارة." },
  { question: "أي خيار يناسب العائلة؟", answer: "خيار السيارة نفسها: جي إم سي يوكن أو ما يماثلها حتى 7 ركاب، بلا تبديل عند الحدود." },
  { question: "أي طريق تسلكون؟", answer: "الطريق 95، طريق الخبر سلوى الساحلي، جنوبًا حتى سلوى، ثم الحدود عند أبو سمرة، ثم طريق سلوى إلى الدوحة." },
  { question: "ما الوثائق المطلوبة لدخول قطر؟", answer: "جواز سفر ساري لكل راكب، وأي إذن دخول قطري تحتاجه جنسيتك؛ تحقق من منصة هيّا أو موقع زوروا قطر قبل السفر. ويحمل المقيمون في السعودية أيضًا الإقامة وتأشيرة خروج وعودة سارية." },
  { question: "هل توصلونني إلى مطار حمد الدولي؟", answer: "نعم. المسافة نحو 343 كم من كورنيش الخبر، أي نحو 4 ساعات قيادة إضافة إلى الحدود. اترك هامشًا كافيًا قبل موعد رحلتك." },
  { question: "هل يمكنكم استلامي من الظهران أو الدمام؟", answer: "نعم. من إثراء في الظهران نحو 326 كم إلى وسط الدوحة، ومن وسط الدمام نحو 335 كم. أخبرنا بالعنوان عند الحجز." },
  { question: "متى أنطلق؟", answer: "أي وقت يناسبنا لأننا نعمل على مدار الساعة. استخدم مخطط الانطلاق في هذه الصفحة لترى تقريبًا متى تصل إلى الحدود والدوحة، ثم أضف وقتك عند الحدود." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم، يتوقف السائق أينما احتجت. لا نوفر المبيت." },
  { question: "هل توفرون رحلات من الدوحة إلى الخبر أيضًا؟", answer: "نعم، بالخيارين أنفسهما." },
];

export const K2Q_UI_AR: typeof K2Q_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الخبر إلى الدوحة. الخيار (تبديل السيارة عند الحدود / السيارة نفسها طوال الطريق)، ومكان الاستلام في الخبر، والعنوان في الدوحة، والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  planBtn: "خطّط لموعد انطلاقك",
  from: "يبدأ من",
  sar: "ريال",
  k: { planner: "التوقيت", options: "خياراتك", places: "المسافات", docs: "الحدود", arrive: "عند الوصول", day: "يوم الرحلة", back: "العودة", related: "روابط", booking: "الحجز", faq: "أسئلة", sources: "مصادر رسمية" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن رحلة الخبر إلى الدوحة",
  km: (n: number) => `${n} كم`,
  time: (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} ساعة`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "Cross-border Transfer", route: "Al Khobar to Doha", pickup: "الخبر", dropoff: "الدوحة، قطر", message: "الخيار (تبديل السيارة أو السيارة نفسها)، عنوانك في الخبر، العنوان في الدوحة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

const W = "https://en.wikipedia.org/wiki/";
export const K2Q_MENTIONS = [
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "City", name: "Doha", sameAs: `${W}Doha` },
  { "@type": "Place", name: "Abu Samra", sameAs: `${W}Abu_Samra` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
  { "@type": "Airport", name: "Hamad International Airport", iataCode: "DOH", sameAs: `${W}Hamad_International_Airport` },
  { "@type": "Country", name: "Qatar", sameAs: `${W}Qatar` },
];
