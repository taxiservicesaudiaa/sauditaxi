import type { Faq } from "@/data/faqs";
import { R2Q_PHOTOS, R2Q_PHOTOS_AR } from "@/data/riyadh-to-doha-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /routes/doha-to-al-khobar and its Arabic page: copy for components/routes/DohaKhobarRouteView.tsx (rebuilt 27 Dec 2026).
 *
 * Intent: "I'm in Doha and need to get to Al Khobar by road: how far, how long, how much, do I change cars?"
 * Angle: "two tracks, one road": the same 331 km drawn twice, once with a car change at the border and once with one
 * car all the way; Doha pickups and Khobar/Dhahran drop-offs with measured distances; fares; the Abu Samra–Salwa
 * crossing and documents; Qatar vs Saudi Arabia at a glance; return; related; FAQs. Distinct from /routes/doha-to-riyadh
 * (compare table, kilometre milestones to Riyadh) and /routes/dammam-to-qatar-border (ride ends at Salwa).
 *
 * OWNER-CONFIRMED (27 Dec 2026, same model as Doha–Riyadh): Toyota Fortuner from SAR 1,100 = change cars at the border;
 *   GMC Yukon from SAR 2,200 = the same car and driver from Doha to Al Khobar. Starting prices for the whole car, one way.
 *   24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu.
 * NOT stated: where exactly the car change happens, waiting at the border, what is included (toll, Qatar insurance or
 *   permits), crossing times, visa help, Hamad airport meeting arrangements or flight tracking.
 *
 * ROUTING (OSRM, 27 Dec 2026), light traffic. Souq Waqif (25.2870, 51.5330) → Khobar Corniche (26.2794, 50.2083):
 *   330.6 km, 233 min. Steps: Salwa Road (Q5) from 2 km to ≈95 km; Abu Samra (Qatar exit) ≈98 km; Saudi side, Highway
 *   615 past Salwa village ≈103–121 km; Highway 95 "طريق الخبر سلوى الساحلي" (Khobar–Salwa coastal road) ≈121–284 km
 *   (162.6 km); King Fahd Road (617) and Highway 615 ≈284–319 km; Custodian of the Two Holy Mosques Road (619) into Khobar.
 *   Doha pickups → Khobar Corniche: Education City 330.0 km 237 min · Souq Waqif 330.6 km 233 · West Bay 336.1 km 239 ·
 *   Hamad International Airport 341.6 km 246 · The Pearl 343.5 km 245 · Al Wakrah 344.0 km 246 · Lusail 347.4 km 250.
 *   Souq Waqif → drop-offs: Half Moon Bay 301.6 km 210 · Ithra, Dhahran 321.8 km 231 · KFUPM 326.2 km 231 · Al Rakah
 *   330.5 km 237 · Khobar Corniche 330.6 km 233 · Khobar Water Tower 331.5 km 236 · central Dammam 332.8 km 236.
 *   The old page said "400–420 km, 4.5–5.5 hours": replaced by the measured figures.
 * FACTS: Abu Samra (Qatar) / Salwa (Saudi Arabia) is the only land border between the two countries (data/qatar-border-page.ts).
 *   Time: both UTC+3. Currency: the Qatari riyal is pegged at 3.64 per US dollar and the Saudi riyal at 3.75, so
 *   1 QAR ≈ 1.03 SAR. Weekend Friday–Saturday in both. Emergency: Qatar 999; Eastern Province 911 unified.
 *   Customs: cash and valuables worth SAR 60,000 or more must be declared on entering Saudi Arabia (ZATCA rule).
 *   Official sources (checked 10 and 27 Dec 2026): ksavisa.sa, zatca.gov.sa, portal.moi.gov.qa.
 */

export const Q2K_PATH = "/routes/doha-to-al-khobar";
export const Q2K_REVIEWED = "2026-12-27";

export const Q2K_PHOTOS = {
  lawns: DK_PHOTOS.lawns,
  doha: R2Q_PHOTOS.hero,
  road: R2Q_PHOTOS.road,
  gulf: R2Q_PHOTOS.gulf,
  tower: DK_PHOTOS.waterTower,
  ithra: DK_PHOTOS.ithra,
  skyline: DK_PHOTOS.skyline,
  fishermen: DK_PHOTOS.fishermen,
  marjan: DK_PHOTOS.marjan,
};
export type Q2kPk = keyof typeof Q2K_PHOTOS;

export const Q2K_PHOTOS_AR: typeof Q2K_PHOTOS = {
  lawns: DK_PHOTOS_AR.lawns,
  doha: R2Q_PHOTOS_AR.hero,
  road: R2Q_PHOTOS_AR.road,
  gulf: R2Q_PHOTOS_AR.gulf,
  tower: DK_PHOTOS_AR.waterTower,
  ithra: DK_PHOTOS_AR.ithra,
  skyline: DK_PHOTOS_AR.skyline,
  fishermen: DK_PHOTOS_AR.fishermen,
  marjan: DK_PHOTOS_AR.marjan,
};

/** The road from Souq Waqif to the Khobar Corniche, in km. */
export const Q2K_TOTAL = 331;
export const Q2K_BORDER = 100;
export const Q2K_SEGMENTS = [
  { id: "qatar", from: 0, to: 98 },
  { id: "border", from: 98, to: 121 },
  { id: "coast", from: 121, to: 284 },
  { id: "khobar", from: 284, to: 331 },
] as const;
export type Q2kSegId = (typeof Q2K_SEGMENTS)[number]["id"];

/** Doha pickups: km and minutes to the Khobar Corniche (OSRM, light traffic). */
export const Q2K_PICKUPS = [
  { id: "souq", km: 331, min: 233 },
  { id: "edu", km: 330, min: 237 },
  { id: "westbay", km: 336, min: 239 },
  { id: "hia", km: 342, min: 246 },
  { id: "pearl", km: 344, min: 245 },
  { id: "wakrah", km: 344, min: 246 },
  { id: "lusail", km: 347, min: 250 },
] as const;
export type Q2kPickupId = (typeof Q2K_PICKUPS)[number]["id"];

/** Eastern Province drop-offs: km and minutes from Souq Waqif (OSRM, light traffic). */
export const Q2K_DROPS = [
  { id: "halfmoon", km: 302, min: 210 },
  { id: "ithra", km: 322, min: 231 },
  { id: "kfupm", km: 326, min: 231 },
  { id: "rakah", km: 331, min: 237 },
  { id: "corniche", km: 331, min: 233 },
  { id: "tower", km: 332, min: 236 },
  { id: "dammam", km: 333, min: 236 },
] as const;
export type Q2kDropId = (typeof Q2K_DROPS)[number]["id"];

/* ── English ────────────────────────────────────────────────────────────────────────────────────── */

export const Q2K = {
  h1: "Doha to Al Khobar by Private Car",
  kicker: "Doha → Al Khobar · via Abu Samra and Salwa",
  intro:
    "From Doha to Al Khobar is about 331 km: 100 km to the Saudi border, then the coastal road north to the Corniche. Just under 4 hours of driving plus your time at the border. Change cars at the border from SAR 1,100, or keep one car and one driver all the way from SAR 2,200.",
  summary:
    "Doha to Al Khobar is about 331 km by road from Souq Waqif to the Khobar Corniche, and 330–347 km from most parts of Doha. Driving takes just under 4 hours in light traffic, plus the time at the Abu Samra–Salwa border, which depends on traffic and the officers on duty, so we don't promise it. There are two private options, both for the whole car, one way: change cars at the border, from SAR 1,100 (Toyota Fortuner or similar, up to 5 passengers), or the same car and driver from Doha to your door in Al Khobar, from SAR 2,200 (GMC Yukon or similar, up to 7). We run 24 hours a day and stop wherever you ask.",
  formTitle: "Get your price from Doha to Al Khobar",
  options: [
    { id: "change", tag: "Option 1", title: "Change cars at the border", car: "Toyota Fortuner or similar", price: "1,100" },
    { id: "same", tag: "Option 2", title: "Same car all the way", car: "GMC Yukon or similar", price: "2,200" },
  ],
  facts: [
    { k: "Doha → Al Khobar", v: "≈331 km" },
    { k: "Driving", v: "≈3 h 55 + border" },
    { k: "Border", v: "Abu Samra → Salwa" },
    { k: "Car change", v: "From SAR 1,100" },
    { k: "Same car", v: "From SAR 2,200" },
  ],
  tracks: {
    heading: "One road, two ways to ride it",
    intro: "Both options use the same road and the same border. The only difference is what happens at the border.",
    scale: "km from Souq Waqif",
    segments: {
      qatar: { name: "Salwa Road, Qatar", text: "South-west out of Doha on Salwa Road to Abu Samra." },
      border: { name: "Abu Samra · Salwa", text: "Qatari exit, then Saudi passport control and customs." },
      coast: { name: "Khobar–Salwa coastal road", text: "163 km north on Highway 95 through open desert." },
      khobar: { name: "Into Al Khobar", text: "King Fahd Road and the ring roads to your address." },
    },
    rows: [
      {
        id: "change",
        title: "Option 1 · Car change",
        price: "from SAR 1,100",
        a: "Your first car, Doha to the border",
        b: "A second car, the border to Al Khobar",
        mark: "Change cars",
        points: ["Toyota Fortuner or similar, up to 5 passengers", "Your bags move to the second car at the border", "The lower fare, good for light luggage"],
      },
      {
        id: "same",
        title: "Option 2 · Same car",
        price: "from SAR 2,200",
        a: "One car and one driver, Doha to your door in Al Khobar",
        b: "",
        mark: "",
        points: ["GMC Yukon or similar, up to 7 passengers", "Your bags stay in the boot the whole way", "No change at the border, good for families"],
      },
    ],
    note: "Want a different car for either option? Ask us on WhatsApp and we'll arrange it if we can.",
  },
  places: {
    heading: "From your door in Doha to your door in the Eastern Province",
    intro: "Road distance and driving time in light traffic. Add your time at the border.",
    pickupTitle: "Pickups in Doha",
    pickupNote: "to the Khobar Corniche",
    dropTitle: "Drop-offs in Khobar, Dhahran and Dammam",
    dropNote: "from Souq Waqif",
    pickups: { souq: "Souq Waqif & the Corniche", edu: "Education City", westbay: "West Bay", hia: "Hamad International Airport", pearl: "The Pearl", wakrah: "Al Wakrah", lusail: "Lusail" },
    drops: { halfmoon: "Half Moon Bay", ithra: "Ithra, Dhahran", kfupm: "KFUPM, Dhahran", rakah: "Al Rakah", corniche: "Khobar Corniche", tower: "Khobar Water Tower", dammam: "Central Dammam" },
    tip: "Send the exact address or a map pin when you book. Half Moon Bay comes first on the way in, about 30 km before the Corniche.",
  },
  fares: {
    note: "Prices are for the whole car, one way, from anywhere in Doha. Need a van or a sedan? Ask on WhatsApp.",
  },
  border: {
    heading: "Crossing at Abu Samra and Salwa",
    paragraphs: [
      "About 100 km from Doha you reach Abu Samra, the Qatari side of the only land border between Qatar and Saudi Arabia. You clear the Qatari exit first, then Saudi passport control and customs at Salwa.",
      "With the same-car option your driver crosses with you. With the car-change option you continue to Al Khobar in a second car after the border. Time at the border depends on traffic and the officers on duty, so we don't promise a crossing time.",
    ],
    docsTitle: "Have these with you in the car",
    docs: [
      { title: "Passports for everyone", text: "Every traveller, children included, needs a valid passport." },
      { title: "Saudi entry permission", text: "If your nationality needs a visa, get it before the day. The KSA Visa platform tells you what applies." },
      { title: "Saudi residents", text: "Your Iqama and a valid exit and re-entry permission." },
      { title: "SAR 60,000 or more? Declare it", text: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to Saudi customs." },
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visa platform)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
    ],
    note: "Entry decisions belong to the Qatari and Saudi authorities, and the rules can change. Check the rules for your nationality before you travel.",
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
  },
  compare: {
    heading: "Qatar and Saudi Arabia at a glance",
    cols: ["", "Qatar", "Saudi Arabia"],
    rows: [
      { k: "Clock", a: "UTC+3", b: "UTC+3, no change" },
      { k: "Money", a: "Qatari riyal (QAR)", b: "Saudi riyal (SAR), 1 QAR ≈ 1.03 SAR" },
      { k: "Weekend", a: "Friday–Saturday", b: "Friday–Saturday" },
      { k: "Emergency", a: "999", b: "911 in the Eastern Province" },
    ],
  },
  day: {
    heading: "On the day",
    items: [
      { title: "Stops when you ask", text: "Prayer, food, fuel or a rest, wherever you need." },
      { title: "One drive, no overnight", text: "About 4 hours plus the border, straight through to Al Khobar." },
      { title: "Any hour", text: "We work 24/7, so early starts and late arrivals are fine." },
      { title: "Your driver", text: "Our drivers speak Arabic and Urdu." },
    ],
  },
  back: {
    heading: "Going back to Doha?",
    text: "Al Khobar to Doha is the same road the other way, with the same two options.",
    link: { href: "/routes/al-khobar-to-doha", label: "Al Khobar to Doha" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/doha-to-dammam-airport", label: "Doha to Dammam Airport", text: "For a flight from King Fahd International", photo: "marjan" as Q2kPk },
      { href: "/routes/doha-to-riyadh", label: "Doha to Riyadh", text: "≈584 km, same two options", photo: "road" as Q2kPk },
      { href: "/border-transfers/qatar-border", label: "Qatar border guide", text: "Abu Samra and Salwa explained", photo: "gulf" as Q2kPk },
      { href: "/taxi-service/khobar", label: "Taxi in Al Khobar", text: "Getting around once you're there", photo: "tower" as Q2kPk },
    ],
    chips: [
      { href: "/distance/doha-to-al-khobar-distance", label: "Doha to Al Khobar distance" },
      { href: "/routes/dammam-to-qatar-border", label: "Dammam to the Qatar border" },
      { href: "/border-transfers", label: "All border transfers" },
    ],
  },
  steps: [
    { title: "Send your trip", text: "Your Doha pickup, your address in Al Khobar, the date and time." },
    { title: "Pick your option", text: "Car change at the border, or the same car all the way." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 1,100." },
    { title: "Travel", text: "Your driver collects you in Doha at the agreed time." },
  ],
  cta: {
    heading: "Book your Doha to Al Khobar car",
    text: "Send your Doha pickup, your address in Al Khobar, the date, the number of passengers and the option you'd like. We reply with your price.",
  },
};

export const Q2K_FAQS: Faq[] = [
  { question: "How much is a taxi from Doha to Al Khobar?", answer: "From SAR 1,100 if you change cars at the border, or from SAR 2,200 for the same car all the way from Doha to Al Khobar. Prices are one way for the whole car, not per person, and we confirm your exact price when you book." },
  { question: "How far is Al Khobar from Doha by road?", answer: "About 331 km from Souq Waqif to the Khobar Corniche, and 330–347 km from most parts of Doha. The Abu Samra–Salwa border is about 100 km from Doha." },
  { question: "How long does the drive take?", answer: "Just under 4 hours of driving in light traffic, plus your time at the border. The border time depends on traffic and the officers on duty, so we can't promise it." },
  { question: "Do I have to change cars at the border?", answer: "Only if you choose that option. Changing cars costs less. Staying in the same car from Doha to Al Khobar costs more, and your bags stay in the boot." },
  { question: "Which option suits a family?", answer: "The same-car option: a GMC Yukon or similar for up to 7 passengers, with no change at the border." },
  { question: "Which border do you use?", answer: "Abu Samra on the Qatari side and Salwa on the Saudi side, the only land border between Qatar and Saudi Arabia." },
  { question: "Which road do you take after the border?", answer: "Highway 95, the Khobar–Salwa coastal road, for about 163 km, then King Fahd Road and the ring roads into Al Khobar." },
  { question: "What documents do I need to enter Saudi Arabia?", answer: "A valid passport for every passenger and any Saudi entry permission your nationality needs; check the KSA Visa platform. Saudi residents need their Iqama and a valid exit and re-entry permission." },
  { question: "I'm flying into Doha. Can I go straight to Al Khobar?", answer: "Hamad International Airport is about 342 km from the Khobar Corniche. Send us your flight details and we'll confirm the pickup arrangements with your price." },
  { question: "Can you drop me in Dhahran or Dammam instead?", answer: "Yes. Ithra in Dhahran is about 322 km from central Doha and central Dammam about 333 km. Tell us the address when you book." },
  { question: "Can we stop on the way?", answer: "Yes, the driver stops wherever you need. We don't provide overnight stays." },
  { question: "Do you drive from Al Khobar to Doha too?", answer: "Yes, with the same two options." },
];

export const Q2K_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Doha to Al Khobar. Option (car change at the border / same car all the way), my Doha pickup, address in Al Khobar, date and time:",
  waLabel: "Prefer WhatsApp?",
  compareBtn: "Compare the two options",
  from: "from",
  sar: "SAR",
  k: { tracks: "Your options", places: "Pickups and drop-offs", border: "The border", glance: "At a glance", day: "On the day", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", sources: "Official sources" },
  stepsTitle: "Book in four steps",
  faqTitle: "Doha to Al Khobar questions",
  km: (n: number) => `${n} km`,
  time: (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Cross-border Transfer", route: "Doha to Al Khobar", pickup: "Doha, Qatar", dropoff: "Al Khobar", message: "Option (car change or same car), your Doha address, address in Al Khobar, passengers, bags, child seats" },
};

/* ── Arabic ─────────────────────────────────────────────────────────────────────────────────────── */

export const Q2K_AR: typeof Q2K = {
  h1: "من الدوحة إلى الخبر بسيارة خاصة",
  kicker: "الدوحة ← الخبر · عبر أبو سمرة وسلوى",
  intro:
    "المسافة من الدوحة إلى الخبر نحو 331 كم: 100 كم حتى الحدود السعودية، ثم الطريق الساحلي شمالًا حتى الكورنيش. أقل بقليل من 4 ساعات قيادة إضافة إلى وقتك عند الحدود. بدّل السيارة عند الحدود من 1,100 ريال، أو ابقَ في سيارة واحدة مع سائق واحد طوال الطريق من 2,200 ريال.",
  summary:
    "المسافة من الدوحة إلى الخبر نحو 331 كم بالطريق من سوق واقف إلى كورنيش الخبر، و330–347 كم من أغلب مناطق الدوحة. تستغرق القيادة أقل بقليل من 4 ساعات في حركة سير خفيفة، إضافة إلى وقت المنفذ الحدودي بين أبو سمرة وسلوى، وهو يتوقف على الازدحام والموظفين المناوبين فلا نَعِد به. هناك خياران خاصان، كلاهما للسيارة كاملة وللاتجاه الواحد: تبديل السيارة عند الحدود من 1,100 ريال (تويوتا فورتشنر أو ما يماثلها، حتى 5 ركاب)، أو السيارة نفسها والسائق نفسه من الدوحة حتى بابك في الخبر من 2,200 ريال (جي إم سي يوكن أو ما يماثلها، حتى 7 ركاب). نعمل على مدار الساعة ونتوقف أينما طلبت.",
  formTitle: "اعرف سعر رحلتك من الدوحة إلى الخبر",
  options: [
    { id: "change", tag: "الخيار 1", title: "تبديل السيارة عند الحدود", car: "تويوتا فورتشنر أو ما يماثلها", price: "1,100" },
    { id: "same", tag: "الخيار 2", title: "السيارة نفسها طوال الطريق", car: "جي إم سي يوكن أو ما يماثلها", price: "2,200" },
  ],
  facts: [
    { k: "الدوحة ← الخبر", v: "نحو 331 كم" },
    { k: "القيادة", v: "نحو 3:55 ساعة + الحدود" },
    { k: "المنفذ", v: "أبو سمرة ← سلوى" },
    { k: "تبديل السيارة", v: "من 1,100 ريال" },
    { k: "السيارة نفسها", v: "من 2,200 ريال" },
  ],
  tracks: {
    heading: "طريق واحد وطريقتان لقطعه",
    intro: "الخياران على الطريق نفسه وعبر المنفذ نفسه. الفرق الوحيد هو ما يحدث عند الحدود.",
    scale: "كم من سوق واقف",
    segments: {
      qatar: { name: "طريق سلوى في قطر", text: "جنوب غرب الدوحة على طريق سلوى حتى أبو سمرة." },
      border: { name: "أبو سمرة · سلوى", text: "إجراءات الخروج القطرية، ثم الجوازات والجمارك السعودية." },
      coast: { name: "طريق الخبر سلوى الساحلي", text: "163 كم شمالًا على الطريق 95 عبر الصحراء المفتوحة." },
      khobar: { name: "إلى الخبر", text: "طريق الملك فهد والطرق الدائرية حتى عنوانك." },
    },
    rows: [
      {
        id: "change",
        title: "الخيار 1 · تبديل السيارة",
        price: "من 1,100 ريال",
        a: "سيارتك الأولى من الدوحة إلى الحدود",
        b: "سيارة ثانية من الحدود إلى الخبر",
        mark: "تبديل السيارة",
        points: ["تويوتا فورتشنر أو ما يماثلها، حتى 5 ركاب", "تُنقل حقائبك إلى السيارة الثانية عند الحدود", "السعر الأقل، ويناسب الأمتعة الخفيفة"],
      },
      {
        id: "same",
        title: "الخيار 2 · السيارة نفسها",
        price: "من 2,200 ريال",
        a: "سيارة واحدة وسائق واحد من الدوحة حتى بابك في الخبر",
        b: "",
        mark: "",
        points: ["جي إم سي يوكن أو ما يماثلها، حتى 7 ركاب", "تبقى حقائبك في صندوق السيارة طوال الطريق", "لا تبديل عند الحدود، ويناسب العائلات"],
      },
    ],
    note: "تريد سيارة مختلفة لأي من الخيارين؟ اسألنا عبر واتساب وسنرتّبها إن أمكن.",
  },
  places: {
    heading: "من بابك في الدوحة إلى بابك في المنطقة الشرقية",
    intro: "المسافة بالطريق ووقت القيادة في حركة سير خفيفة. أضف وقتك عند الحدود.",
    pickupTitle: "الاستلام في الدوحة",
    pickupNote: "إلى كورنيش الخبر",
    dropTitle: "التوصيل في الخبر والظهران والدمام",
    dropNote: "من سوق واقف",
    pickups: { souq: "سوق واقف والكورنيش", edu: "المدينة التعليمية", westbay: "الخليج الغربي", hia: "مطار حمد الدولي", pearl: "اللؤلؤة", wakrah: "الوكرة", lusail: "لوسيل" },
    drops: { halfmoon: "شاطئ نصف القمر", ithra: "إثراء، الظهران", kfupm: "جامعة الملك فهد للبترول والمعادن", rakah: "الراكة", corniche: "كورنيش الخبر", tower: "برج مياه الخبر", dammam: "وسط الدمام" },
    tip: "أرسل العنوان الدقيق أو موقعًا على الخريطة عند الحجز. شاطئ نصف القمر يأتي أولًا على الطريق، قبل الكورنيش بنحو 30 كم.",
  },
  fares: {
    note: "الأسعار للسيارة كاملة وللاتجاه الواحد، من أي مكان في الدوحة. تحتاج فانًا أو سيارة سيدان؟ اسألنا عبر واتساب.",
  },
  border: {
    heading: "العبور من أبو سمرة وسلوى",
    paragraphs: [
      "على بعد نحو 100 كم من الدوحة تصل إلى أبو سمرة، الجانب القطري من المنفذ البري الوحيد بين قطر والسعودية. تنهي إجراءات الخروج القطرية أولًا، ثم الجوازات والجمارك السعودية في سلوى.",
      "في خيار السيارة نفسها يعبر سائقك معك. وفي خيار تبديل السيارة تكمل إلى الخبر في سيارة ثانية بعد الحدود. يتوقف الوقت عند الحدود على الازدحام والموظفين المناوبين، لذلك لا نَعِد بمدة العبور.",
    ],
    docsTitle: "احتفظ بهذه معك في السيارة",
    docs: [
      { title: "جوازات سفر للجميع", text: "يحتاج كل مسافر، ومنهم الأطفال، إلى جواز سفر ساري." },
      { title: "إذن الدخول إلى السعودية", text: "إن كانت جنسيتك تحتاج تأشيرة فاحصل عليها قبل يوم السفر. توضح لك منصة التأشيرات الرسمية ما ينطبق عليك." },
      { title: "المقيمون في السعودية", text: "الإقامة، وتأشيرة خروج وعودة سارية." },
      { title: "60,000 ريال أو أكثر؟ أفصح عنها", text: "يجب الإفصاح للجمارك السعودية عن النقود والذهب والمقتنيات الثمينة التي تبلغ قيمتها 60,000 ريال أو أكثر." },
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية (KSA Visa)" },
      { href: "https://zatca.gov.sa/ar/", label: "الجمارك السعودية (هيئة الزكاة والضريبة والجمارك)" },
      { href: "https://portal.moi.gov.qa", label: "وزارة الداخلية القطرية" },
    ],
    note: "قرارات الدخول تعود إلى السلطات القطرية والسعودية، وقد تتغير القواعد. تحقق من القواعد الخاصة بجنسيتك قبل السفر.",
    privacy: "يُرجى عدم إرسال أرقام الجوازات أو التأشيرات، أو صور وثائق الهوية، عبر نموذج الاستفسار.",
  },
  compare: {
    heading: "قطر والسعودية في لمحة",
    cols: ["", "قطر", "السعودية"],
    rows: [
      { k: "الساعة", a: "UTC+3", b: "UTC+3، بلا فرق" },
      { k: "العملة", a: "الريال القطري", b: "الريال السعودي، 1 ريال قطري ≈ 1.03 ريال سعودي" },
      { k: "العطلة", a: "الجمعة والسبت", b: "الجمعة والسبت" },
      { k: "الطوارئ", a: "999", b: "911 في المنطقة الشرقية" },
    ],
  },
  day: {
    heading: "يوم الرحلة",
    items: [
      { title: "التوقف متى طلبت", text: "للصلاة أو الطعام أو الوقود أو الراحة، أينما احتجت." },
      { title: "رحلة واحدة بلا مبيت", text: "نحو 4 ساعات إضافة إلى الحدود، مباشرة إلى الخبر." },
      { title: "في أي ساعة", text: "نعمل على مدار الساعة، فلا مشكلة في الانطلاق المبكر أو الوصول المتأخر." },
      { title: "سائقك", text: "يتحدث سائقونا العربية والأردية." },
    ],
  },
  back: {
    heading: "عائد إلى الدوحة؟",
    text: "من الخبر إلى الدوحة هو الطريق نفسه في الاتجاه المعاكس، بالخيارين أنفسهما.",
    link: { href: "/routes/al-khobar-to-doha", label: "من الخبر إلى الدوحة" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/doha-to-dammam-airport", label: "من الدوحة إلى مطار الدمام", text: "للحاق برحلة من مطار الملك فهد الدولي", photo: "marjan" as Q2kPk },
      { href: "/routes/doha-to-riyadh", label: "من الدوحة إلى الرياض", text: "نحو 584 كم، بالخيارين أنفسهما", photo: "road" as Q2kPk },
      { href: "/border-transfers/qatar-border", label: "دليل الحدود القطرية", text: "أبو سمرة وسلوى بالتفصيل", photo: "gulf" as Q2kPk },
      { href: "/taxi-service/khobar", label: "تاكسي في الخبر", text: "تنقلاتك بعد الوصول", photo: "tower" as Q2kPk },
    ],
    chips: [
      { href: "/distance/doha-to-al-khobar-distance", label: "المسافة من الدوحة إلى الخبر" },
      { href: "/routes/dammam-to-qatar-border", label: "من الدمام إلى الحدود القطرية" },
      { href: "/border-transfers", label: "كل رحلات الحدود" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "مكان الاستلام في الدوحة، وعنوانك في الخبر، والتاريخ والوقت." },
    { title: "اختر الخيار", text: "تبديل السيارة عند الحدود، أو السيارة نفسها طوال الطريق." },
    { title: "احصل على السعر", text: "نؤكد لك السيارة والسعر، من 1,100 ريال." },
    { title: "سافر", text: "يستلمك سائقك في الدوحة في الوقت المتفق عليه." },
  ],
  cta: {
    heading: "احجز سيارتك من الدوحة إلى الخبر",
    text: "أرسل مكان الاستلام في الدوحة، وعنوانك في الخبر، والتاريخ، وعدد الركاب، والخيار الذي تفضله. نرد عليك بالسعر.",
  },
};

export const Q2K_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدوحة إلى الخبر؟", answer: "من 1,100 ريال إذا بدّلت السيارة عند الحدود، أو من 2,200 ريال للسيارة نفسها طوال الطريق من الدوحة إلى الخبر. الأسعار للاتجاه الواحد وللسيارة كاملة وليست للشخص، ونؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم المسافة بين الدوحة والخبر بالطريق؟", answer: "نحو 331 كم من سوق واقف إلى كورنيش الخبر، و330–347 كم من أغلب مناطق الدوحة. يبعد منفذ أبو سمرة وسلوى نحو 100 كم عن الدوحة." },
  { question: "كم تستغرق الرحلة؟", answer: "أقل بقليل من 4 ساعات قيادة في حركة سير خفيفة، إضافة إلى وقتك عند الحدود. وقت الحدود يتوقف على الازدحام والموظفين المناوبين، فلا نستطيع أن نَعِد به." },
  { question: "هل يجب أن أبدّل السيارة عند الحدود؟", answer: "فقط إذا اخترت ذلك. تبديل السيارة أقل سعرًا، أما البقاء في السيارة نفسها من الدوحة إلى الخبر فسعره أعلى، وتبقى حقائبك في صندوق السيارة." },
  { question: "أي خيار يناسب العائلة؟", answer: "خيار السيارة نفسها: جي إم سي يوكن أو ما يماثلها حتى 7 ركاب، بلا تبديل عند الحدود." },
  { question: "أي منفذ حدودي تستخدمون؟", answer: "أبو سمرة على الجانب القطري وسلوى على الجانب السعودي، وهو المنفذ البري الوحيد بين قطر والسعودية." },
  { question: "أي طريق تسلكون بعد الحدود؟", answer: "الطريق 95، طريق الخبر سلوى الساحلي، لنحو 163 كم، ثم طريق الملك فهد والطرق الدائرية إلى الخبر." },
  { question: "ما الوثائق المطلوبة لدخول السعودية؟", answer: "جواز سفر ساري لكل راكب، وأي إذن دخول سعودي تحتاجه جنسيتك؛ تحقق من منصة التأشيرات السعودية. ويحتاج المقيمون في السعودية إلى الإقامة وتأشيرة خروج وعودة سارية." },
  { question: "سأصل جوًا إلى الدوحة، هل يمكنني التوجه مباشرة إلى الخبر؟", answer: "يبعد مطار حمد الدولي نحو 342 كم عن كورنيش الخبر. أرسل لنا تفاصيل رحلتك وسنؤكد لك ترتيبات الاستلام مع السعر." },
  { question: "هل يمكنكم توصيلي إلى الظهران أو الدمام بدلًا من الخبر؟", answer: "نعم. يبعد إثراء في الظهران نحو 322 كم عن وسط الدوحة، ووسط الدمام نحو 333 كم. أخبرنا بالعنوان عند الحجز." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم، يتوقف السائق أينما احتجت. لا نوفر المبيت." },
  { question: "هل توفرون رحلات من الخبر إلى الدوحة أيضًا؟", answer: "نعم، بالخيارين أنفسهما." },
];

export const Q2K_UI_AR: typeof Q2K_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدوحة إلى الخبر. الخيار (تبديل السيارة عند الحدود / السيارة نفسها طوال الطريق)، ومكان الاستلام في الدوحة، والعنوان في الخبر، والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  compareBtn: "قارن بين الخيارين",
  from: "يبدأ من",
  sar: "ريال",
  k: { tracks: "خياراتك", places: "الاستلام والتوصيل", border: "الحدود", glance: "في لمحة", day: "يوم الرحلة", back: "العودة", related: "روابط", booking: "الحجز", faq: "أسئلة", sources: "مصادر رسمية" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن رحلة الدوحة إلى الخبر",
  km: (n: number) => `${n} كم`,
  time: (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} ساعة`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "Cross-border Transfer", route: "Doha to Al Khobar", pickup: "الدوحة، قطر", dropoff: "الخبر", message: "الخيار (تبديل السيارة أو السيارة نفسها)، عنوانك في الدوحة، العنوان في الخبر، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

const W = "https://en.wikipedia.org/wiki/";
export const Q2K_MENTIONS = [
  { "@type": "City", name: "Doha", sameAs: `${W}Doha` },
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "Place", name: "Abu Samra", sameAs: `${W}Abu_Samra` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
  { "@type": "Airport", name: "Hamad International Airport", iataCode: "DOH", sameAs: `${W}Hamad_International_Airport` },
  { "@type": "Country", name: "Qatar", sameAs: `${W}Qatar` },
];
