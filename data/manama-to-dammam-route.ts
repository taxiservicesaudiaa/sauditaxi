import type { Faq } from "@/data/faqs";
import { BKH_PHOTOS, BKH_PHOTOS_AR } from "@/data/bahrain-to-khobar-route";
import { DMC_PHOTOS, DMC_PHOTOS_AR } from "@/data/dammam-city-page";

/**
 * /routes/manama-to-dammam and its Arabic page: copy for components/routes/ManamaDammamRouteView.tsx (rebuilt
 * 27 Dec 2026). Previously rendered by the generic GccToSaudiRouteView (data/gcc-to-saudi-route-content.ts, kept).
 *
 * Intent: "I'm in Manama (or elsewhere in Bahrain) and need to get to Dammam: how far, how long, how much, what at the
 * border?" Angle: "70 km in four stretches": a Dammam Corniche hero with a stretch bar; the road in four stretches with
 * the real road names; a pickup × destination distance table; fares; entering Saudi Arabia; arrival notes; one car door
 * to door; return; related; FAQs. Distinct from /routes/bahrain-to-khobar (split hero, drawn causeway map, crossing
 * planner, weather), /routes/khobar-to-bahrain (arrive-by planner, vertical stop line), /routes/dammam-to-bahrain and
 * /routes/bahrain-airport-to-dammam.
 *
 * PRICE (owner price list, data/route-vehicle-fares.ts "manama-to-dammam"): sedan from SAR 500, GMC Yukon from SAR 600,
 *   whole car, one way. Same as Dammam → Bahrain (reverse = same) and Bahrain Airport → Dammam. Other cars on request.
 * OWNER-CONFIRMED (1 Dec 2026): Bahrain → Saudi is the same one-car service, same driver all the way; 24/7; stops on
 *   request; no overnight stays; drivers speak Arabic and Urdu. Toll wording chosen by the owner: "The causeway toll and
 *   the vehicle's Bahrain insurance and permits are included in your quotation."
 *   NOT stated: crossing times, "the driver handles the border", peak-time claims, flight tracking at BAH, fixed prices.
 * ROUTING (OSRM, 27 Dec 2026), light traffic. Manama (Bab Al Bahrain, 26.2361, 50.5765) → central Dammam (26.4344,
 *   50.1033) 70.2 km / 54 min. Steps: King Faisal Hwy → Shaikh Khalifa bin Salman Hwy (1.7–8.4 km) → Shaikh Isa bin
 *   Salman Hwy (11.3–17.8) → King Fahd Causeway (17.8 km, onto the causeway at Al Jasra) → off the causeway ≈42 km →
 *   King Khalid Rd (43–50) → Custodian of the Two Holy Mosques Rd (51–55) → Prince Mohammed bin Fahd Rd (56–57) →
 *   central Dammam 70 km. Passport Island ≈29 km (26.1827, 50.3332), Umm an Nasan ≈21 km (data/bahrain-to-khobar-route.ts
 *   measured 16 / 20 / 28 / 40 km for Al Jasra / Umm an Nasan / Passport Island / Saudi shore from the same start).
 *   Matrix (km / min), pickups → central Dammam · railway station (26.4097, 50.1263) · Dammam Corniche (26.4628, 50.1131)
 *   · King Abdulaziz Port (26.5112, 50.2032) · King Fahd International Airport (26.4674, 49.7989):
 *   Manama 70.2/54 · 66.8/53 · 76.1/61 · 78.5/62 · 102.6/72
 *   Seef (26.2335, 50.5512) 68.4/54 · 65.0/52 · 74.3/60 · 76.7/62 · 100.8/71
 *   Juffair (26.2160, 50.6050) 73.2/57 · 69.8/56 · 79.1/64 · 81.4/65 · 105.6/75
 *   Bahrain Bay (26.2470, 50.5880) 72.1/57 · 68.7/56 · 78.0/64 · 80.3/65 · 104.5/75
 *   Riffa (26.1300, 50.5550) 70.3/54 · 66.9/53 · 76.2/61 · 78.6/62 · 102.7/72
 *   Budaiya (26.2180, 50.4500) 61.3/50 · 58.0/48 · 67.3/56 · 69.6/57 · 93.7/67
 *   Bahrain International Airport (26.2697, 50.6329) 77.2/62 · 73.8/60 · 83.1/68 · 85.4/70 · 109.6/79
 *   Amwaj Islands (26.2900, 50.6620) 85.1/67 · 81.7/65 · 91.0/73 · 93.3/75 · 117.5/84
 *   Agrees with data/dammam-to-bahrain-route.ts (Dammam → Manama 72.8 km) and bahrain-airport-to-dammam (77.2 km).
 * FACTS: Wikipedia "King Fahd Causeway" (25 km, opened 1986, checks for both countries on the artificial island midway,
 *   known as Passport Island). Official sources (checked 1 Dec 2026): ksavisa.sa, zatca.gov.sa, kfca.sa/en.
 *   Both countries use UTC+3 and a Friday–Saturday weekend and drive on the right; 1 BHD ≈ 9.97 SAR (both pegged to the
 *   US dollar); Eastern Province emergency 911. Customs: SAR 60,000 or more in cash or valuables must be declared (ZATCA).
 */

export const M2D_PATH = "/routes/manama-to-dammam";
export const M2D_REVIEWED = "2026-12-27";

export const M2D_PHOTOS = {
  marjan: DMC_PHOTOS.marjan,
  bay: BKH_PHOTOS.bay,
  causeway: BKH_PHOTOS.causeway,
  ithra: BKH_PHOTOS.ithra,
  street: DMC_PHOTOS.street,
  satellite: BKH_PHOTOS.satellite,
  bab: BKH_PHOTOS.bab,
  airport: BKH_PHOTOS.airport,
};
export type M2dPk = keyof typeof M2D_PHOTOS;

export const M2D_PHOTOS_AR: typeof M2D_PHOTOS = {
  marjan: DMC_PHOTOS_AR.marjan,
  bay: BKH_PHOTOS_AR.bay,
  causeway: BKH_PHOTOS_AR.causeway,
  ithra: BKH_PHOTOS_AR.ithra,
  street: DMC_PHOTOS_AR.street,
  satellite: BKH_PHOTOS_AR.satellite,
  bab: { ...BKH_PHOTOS_AR.bab, caption: "باب البحرين في وسط المنامة" },
  airport: BKH_PHOTOS_AR.airport,
};

/* ── Measured numbers ───────────────────────────────────────────────────────────────────────────── */

export const M2D_TOTAL = 70;
/** The four stretches, km from Bab Al Bahrain. */
export const M2D_STRETCHES = [
  { id: "manama", from: 0, to: 18, photo: "bay" as M2dPk },
  { id: "causeway", from: 18, to: 42, photo: "causeway" as M2dPk },
  { id: "ring", from: 42, to: 57, photo: "ithra" as M2dPk },
  { id: "dammam", from: 57, to: 70, photo: "street" as M2dPk },
] as const;
export type M2dStretch = (typeof M2D_STRETCHES)[number]["id"];

export const M2D_DESTS = ["centre", "rail", "corniche", "port", "kfia"] as const;
export type M2dDest = (typeof M2D_DESTS)[number];

/** Road km / driving minutes, light traffic, border time not included. */
export const M2D_MATRIX: { id: string; cells: Record<M2dDest, [number, number]> }[] = [
  { id: "manama", cells: { centre: [70, 54], rail: [67, 53], corniche: [76, 61], port: [79, 62], kfia: [103, 72] } },
  { id: "seef", cells: { centre: [68, 54], rail: [65, 52], corniche: [74, 60], port: [77, 62], kfia: [101, 71] } },
  { id: "juffair", cells: { centre: [73, 57], rail: [70, 56], corniche: [79, 64], port: [81, 65], kfia: [106, 75] } },
  { id: "bay", cells: { centre: [72, 57], rail: [69, 56], corniche: [78, 64], port: [80, 65], kfia: [105, 75] } },
  { id: "riffa", cells: { centre: [70, 54], rail: [67, 53], corniche: [76, 61], port: [79, 62], kfia: [103, 72] } },
  { id: "budaiya", cells: { centre: [61, 50], rail: [58, 48], corniche: [67, 56], port: [70, 57], kfia: [94, 67] } },
  { id: "airport", cells: { centre: [77, 62], rail: [74, 60], corniche: [83, 68], port: [85, 70], kfia: [110, 79] } },
  { id: "amwaj", cells: { centre: [85, 67], rail: [82, 65], corniche: [91, 73], port: [93, 75], kfia: [118, 84] } },
];

/* ── English ────────────────────────────────────────────────────────────────────────────────────── */

export const M2D = {
  h1: "Manama to Dammam by Private Car",
  kicker: "Manama → Dammam · across the King Fahd Causeway",
  intro:
    "One car and one driver from your hotel, home or office in Manama to your address in Dammam. It's about 70 km: 18 km of Bahrain highway, 25 km of causeway over the sea, then the ring roads into Dammam. Around 55 minutes of driving plus your time at the border. Sedan from SAR 500 for the whole car.",
  summary:
    "Manama to Dammam is about 70 km by road from Bab Al Bahrain to central Dammam, and 61–85 km from most places in Bahrain. Driving takes around 50–65 minutes in light traffic, plus the time at the border checks on Passport Island, which depends on traffic and the officers on duty, so we don't promise it. A private sedan for up to 3 passengers costs from SAR 500 and a GMC Yukon for up to 7 from SAR 600, for the whole car, one way. The same driver and car take you all the way, we run 24 hours a day, and the causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation.",
  formTitle: "Get your price from Manama to Dammam",
  facts: [
    { k: "Manama → Dammam", v: "≈70 km" },
    { k: "Driving", v: "≈55 min + border" },
    { k: "Over the sea", v: "25 km causeway" },
    { k: "Sedan", v: "From SAR 500" },
    { k: "GMC Yukon", v: "From SAR 600" },
  ],
  strip: { label: "The road from Bab Al Bahrain", km: "km" },
  stretches: {
    heading: "70 km in four stretches",
    intro: "Distances from Bab Al Bahrain in central Manama, measured along the road. From elsewhere in Bahrain, only the first stretch changes.",
    items: {
      manama: { name: "Out of Manama", roads: "King Faisal Highway · Shaikh Khalifa bin Salman Highway · Shaikh Isa bin Salman Highway", text: "West out of the city on Bahrain's main highways to Al Jasra, where the causeway leaves the island." },
      causeway: { name: "The King Fahd Causeway", roads: "Al Jasra · Umm an Nasan · Passport Island · Saudi shore", text: "25 km of bridges and embankments over the sea. You cross the island of Umm an Nasan, then stop on Passport Island for the Bahraini exit, Saudi entry and customs, all on the same island." },
      ring: { name: "Around Khobar and Dhahran", roads: "King Khalid Road · Custodian of the Two Holy Mosques Road · Prince Mohammed bin Fahd Road", text: "Off the causeway and north along the main roads on the western side of Khobar and Dhahran." },
      dammam: { name: "Into Dammam", roads: "Your address in the city", text: "The last stretch through Dammam's streets to your door: a hotel, an office, the railway station or the Corniche." },
    },
  },
  matrix: {
    heading: "From anywhere in Bahrain to anywhere in Dammam",
    intro: "Road distance and driving time in light traffic. Add your time at the border.",
    corner: "From ↓ / To →",
    pickups: { manama: "Manama (Bab Al Bahrain)", seef: "Seef", juffair: "Juffair", bay: "Bahrain Bay", riffa: "Riffa", budaiya: "Budaiya", airport: "Bahrain International Airport", amwaj: "Amwaj Islands" },
    dests: { centre: "Central Dammam", rail: "Railway station", corniche: "Dammam Corniche", port: "King Abdulaziz Port", kfia: "King Fahd Int'l Airport" },
    note: "Flying into Bahrain? We also collect you at Bahrain International Airport.",
    airport: { href: "/routes/bahrain-airport-to-dammam", label: "Bahrain Airport to Dammam" },
  },
  fares: { note: "Prices are for the whole car, one way, and they're the same from anywhere in Bahrain. Need a van or more room for bags? Ask on WhatsApp." },
  entry: {
    heading: "Entering Saudi Arabia: have these ready",
    intro: "You clear Saudi entry on Passport Island, in the middle of the causeway. Keep these in the car with you, not in a suitcase in the boot.",
    items: [
      { title: "Passports for everyone", text: "Every traveller, children included, needs valid travel documents." },
      { title: "A Saudi visa, if you need one", text: "Depending on your nationality, get it before the day. The official visa platform tells you what applies." },
      { title: "Saudi residents", text: "Your Iqama, and a valid exit and re-entry permission from when you left." },
      { title: "Bahrain residents", text: "Your Bahrain residency documents as well as your passport." },
      { title: "SAR 60,000 or more? Declare it", text: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to Saudi customs." },
    ],
    note: "Entry rules depend on nationality and residence, and they can change. The Bahraini and Saudi authorities make every decision at the border. This is general information, not immigration advice.",
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
    sources: [
      { href: "https://ksavisa.sa", label: "Saudi visa platform (ksavisa.sa)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
    ],
  },
  arrive: {
    heading: "When you arrive in Dammam",
    items: [
      { k: "Clock", v: "No change", d: "Bahrain and Saudi Arabia both use UTC+3." },
      { k: "Money", v: "1 BHD ≈ 9.97 SAR", d: "Both currencies are pegged to the US dollar." },
      { k: "Weekend", v: "Friday–Saturday", d: "The same in both countries." },
      { k: "Emergency", v: "911", d: "The unified emergency number in the Eastern Province." },
    ],
  },
  oneCar: {
    heading: "One car from Manama to your door",
    points: [
      { title: "No change at the border", text: "The same driver and car take you from your pickup in Bahrain to your address in Dammam. Your bags stay in the boot." },
      { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { title: "Day or night", text: "We work 24/7, so early starts and late crossings are fine." },
      { title: "Stops when you ask", text: "The driver stops wherever you need, for prayer, food or rest. Drivers speak Arabic and Urdu." },
    ],
  },
  back: {
    heading: "Heading back to Bahrain?",
    text: "Dammam to Bahrain is the same one-car service the other way, at the same starting prices: from SAR 500 for a sedan.",
    link: { href: "/routes/dammam-to-bahrain", label: "Dammam to Bahrain" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/bahrain-airport-to-dammam", label: "Bahrain Airport to Dammam", text: "Straight from the BAH terminal", photo: "airport" as M2dPk },
      { href: "/routes/bahrain-to-khobar", label: "Bahrain to Khobar", text: "≈48 km to the Khobar Corniche", photo: "causeway" as M2dPk },
      { href: "/border-transfers/bahrain-causeway", label: "King Fahd Causeway transfers", text: "Every route across the causeway", photo: "satellite" as M2dPk },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam", text: "Getting around once you're there", photo: "marjan" as M2dPk },
    ],
    chips: [
      { href: "/routes/bahrain-to-riyadh", label: "Bahrain to Riyadh" },
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your trip", text: "Your pickup in Bahrain, your Dammam address, the date and time." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car and the price, from SAR 500 for a sedan." },
    { title: "Cross together", text: "One driver and one car from your door in Bahrain to your door in Dammam." },
  ],
  cta: { heading: "Book Your Manama to Dammam Car", text: "Send your pickup in Bahrain, your address in Dammam, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const M2D_FAQS: Faq[] = [
  { question: "How much is a taxi from Manama to Dammam?", answer: "A private sedan for up to 3 passengers starts from SAR 500 and a GMC Yukon for up to 7 from SAR 600, for the whole car, one way. Vans and other cars are priced on request." },
  { question: "How far is Dammam from Manama?", answer: "About 70 km by road from Bab Al Bahrain to central Dammam. From Seef it's about 68 km, from Juffair 73 km and from Bahrain International Airport 77 km." },
  { question: "How long does Manama to Dammam take?", answer: "Around 50–65 minutes of driving in light traffic, plus your time at the border checks on Passport Island. That depends on traffic and the officers on duty, so we can't promise it; the King Fahd Causeway Authority publishes current averages." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from your pickup in Bahrain across the King Fahd Causeway to your address in Dammam." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "Is the price per person?", answer: "No. It's for the whole car, so everyone travelling together pays one price, as long as all the passengers and bags fit." },
  { question: "What do I need to enter Saudi Arabia?", answer: "Valid travel documents for everyone, a Saudi visa or entry permission if your nationality needs one, and for Saudi residents an Iqama with valid exit and re-entry permission. Check the official visa platform before you travel." },
  { question: "Can you drop me at King Fahd International Airport?", answer: "Yes. The airport is about 103 km from central Manama, around 72 minutes of driving plus the border. Send your flight time and we'll confirm the price." },
  { question: "Can you collect me from Bahrain International Airport?", answer: "Yes. It's about 77 km from the airport to central Dammam. See our Bahrain Airport to Dammam page for that trip." },
  { question: "Is there a time difference between Bahrain and Saudi Arabia?", answer: "No. Both use UTC+3, so your watch doesn't change on the causeway." },
  { question: "Can I travel at night?", answer: "Yes. We work 24/7." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
  { question: "Can you take me back to Bahrain later?", answer: "Yes. Book Dammam to Bahrain: the same one-car service in the other direction, from SAR 500 for a sedan." },
];

export const M2D_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Manama to Dammam. My pickup in Bahrain, address in Dammam, date and time:",
  waLabel: "Prefer WhatsApp?",
  table: "See the distance table",
  k: { stretches: "The road", matrix: "Distances", fares: "Fares", entry: "At the border", arrive: "On arrival", oneCar: "How it works", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", sources: "Official sources" },
  stepsTitle: "Book in four steps",
  faqTitle: "Manama to Dammam questions",
  km: (n: number) => `${n} km`,
  min: (n: number) => `${n} min`,
  kmRange: (a: number, b: number) => `${a}–${b} km`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Cross-Border Transfer", route: "Manama to Dammam", pickup: "Manama, Bahrain", dropoff: "Dammam", message: "Pickup address in Bahrain, address in Dammam, passengers, bags, child seats" },
};

/* ── Arabic ─────────────────────────────────────────────────────────────────────────────────────── */

export const M2D_AR: typeof M2D = {
  h1: "من المنامة إلى الدمام بسيارة خاصة",
  kicker: "المنامة ← الدمام · عبر جسر الملك فهد",
  intro:
    "سيارة واحدة وسائق واحد من فندقك أو منزلك أو مكتبك في المنامة إلى عنوانك في الدمام. المسافة نحو 70 كم: 18 كم من طرق البحرين السريعة، و25 كم من الجسر فوق البحر، ثم الطرق الدائرية إلى الدمام. نحو 55 دقيقة من القيادة إضافة إلى وقتك عند الحدود. السيدان من 500 ريال للسيارة كاملة.",
  summary:
    "المسافة من المنامة إلى الدمام نحو 70 كم بالطريق من باب البحرين إلى وسط الدمام، و61–85 كم من أغلب مناطق البحرين. تستغرق القيادة نحو 50–65 دقيقة في حركة سير خفيفة، إضافة إلى وقت إجراءات الحدود في جزيرة الجوازات، وهو يتوقف على الازدحام والموظفين المناوبين فلا نَعِد به. سعر السيدان الخاصة حتى 3 ركاب من 500 ريال، وجي إم سي يوكن حتى 7 ركاب من 600 ريال، للسيارة كاملة وللاتجاه الواحد. السائق نفسه والسيارة نفسها معك طوال الطريق، ونعمل على مدار الساعة، ورسوم عبور الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر.",
  formTitle: "اعرف سعر رحلتك من المنامة إلى الدمام",
  facts: [
    { k: "المنامة ← الدمام", v: "نحو 70 كم" },
    { k: "القيادة", v: "نحو 55 دقيقة + الحدود" },
    { k: "فوق البحر", v: "جسر بطول 25 كم" },
    { k: "السيدان", v: "من 500 ريال" },
    { k: "جي إم سي يوكن", v: "من 600 ريال" },
  ],
  strip: { label: "الطريق من باب البحرين", km: "كم" },
  stretches: {
    heading: "70 كم في أربعة مقاطع",
    intro: "المسافات من باب البحرين في وسط المنامة، مقيسة على الطريق. إن انطلقت من مكان آخر في البحرين يتغير المقطع الأول فقط.",
    items: {
      manama: { name: "الخروج من المنامة", roads: "شارع الملك فيصل · شارع الشيخ خليفة بن سلمان · شارع الشيخ عيسى بن سلمان", text: "غربًا خارج المدينة على طرق البحرين الرئيسية حتى الجسرة، حيث يغادر الجسر الجزيرة." },
      causeway: { name: "جسر الملك فهد", roads: "الجسرة · أم النعسان · جزيرة الجوازات · الساحل السعودي", text: "25 كم من الجسور والردميات فوق البحر. تعبر جزيرة أم النعسان، ثم تتوقف في جزيرة الجوازات لإجراءات الخروج من البحرين والدخول إلى السعودية والجمارك، وكلها في الجزيرة نفسها." },
      ring: { name: "حول الخبر والظهران", roads: "طريق الملك خالد · طريق خادم الحرمين الشريفين · طريق الأمير محمد بن فهد", text: "تنزل من الجسر ثم شمالًا على الطرق الرئيسية في الجهة الغربية من الخبر والظهران." },
      dammam: { name: "إلى الدمام", roads: "عنوانك في المدينة", text: "المقطع الأخير عبر شوارع الدمام حتى بابك: فندق أو مكتب أو محطة القطار أو الكورنيش." },
    },
  },
  matrix: {
    heading: "من أي مكان في البحرين إلى أي مكان في الدمام",
    intro: "المسافة بالطريق ووقت القيادة في حركة سير خفيفة. أضف وقتك عند الحدود.",
    corner: "من ↓ / إلى ←",
    pickups: { manama: "المنامة (باب البحرين)", seef: "السيف", juffair: "الجفير", bay: "خليج البحرين", riffa: "الرفاع", budaiya: "البديع", airport: "مطار البحرين الدولي", amwaj: "جزر أمواج" },
    dests: { centre: "وسط الدمام", rail: "محطة القطار", corniche: "كورنيش الدمام", port: "ميناء الملك عبدالعزيز", kfia: "مطار الملك فهد الدولي" },
    note: "قادم جوًا إلى البحرين؟ نستقبلك أيضًا من مطار البحرين الدولي.",
    airport: { href: "/routes/bahrain-airport-to-dammam", label: "من مطار البحرين إلى الدمام" },
  },
  fares: { note: "الأسعار للسيارة كاملة وللاتجاه الواحد، وهي نفسها من أي مكان في البحرين. تحتاج فانًا أو مساحة أكبر للحقائب؟ اسألنا عبر واتساب." },
  entry: {
    heading: "الدخول إلى السعودية: جهّز هذه الأمور",
    intro: "تُنهي إجراءات الدخول إلى السعودية في جزيرة الجوازات وسط الجسر. احتفظ بها معك في السيارة لا في حقيبة في صندوق السيارة.",
    items: [
      { title: "جوازات سفر للجميع", text: "يحتاج كل مسافر، ومنهم الأطفال، إلى وثائق سفر سارية." },
      { title: "تأشيرة سعودية إن احتجتها", text: "حسب جنسيتك، احصل عليها قبل يوم السفر. توضح لك منصة التأشيرات الرسمية ما ينطبق عليك." },
      { title: "المقيمون في السعودية", text: "الإقامة، وتأشيرة خروج وعودة سارية من وقت مغادرتك." },
      { title: "المقيمون في البحرين", text: "وثائق إقامتك في البحرين إلى جانب جواز سفرك." },
      { title: "60,000 ريال أو أكثر؟ صرّح بها", text: "يجب التصريح للجمارك السعودية عن النقد والذهب والمقتنيات الثمينة التي تبلغ قيمتها 60,000 ريال أو أكثر." },
    ],
    note: "تختلف قواعد الدخول حسب الجنسية والإقامة وقد تتغير. السلطات البحرينية والسعودية هي صاحبة القرار عند الحدود. هذه معلومات عامة وليست استشارة في شؤون الهجرة.",
    privacy: "يُرجى عدم إرسال أرقام الجوازات أو التأشيرات أو صور وثائق الهوية عبر نموذج الاستفسار.",
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية (ksavisa.sa)" },
      { href: "https://zatca.gov.sa/ar/", label: "الجمارك السعودية (هيئة الزكاة والضريبة والجمارك)" },
      { href: "https://www.kfca.sa/ar", label: "المؤسسة العامة لجسر الملك فهد" },
    ],
  },
  arrive: {
    heading: "عند وصولك إلى الدمام",
    items: [
      { k: "الساعة", v: "لا تغيير", d: "البحرين والسعودية كلتاهما على توقيت UTC+3." },
      { k: "العملة", v: "1 دينار ≈ 9.97 ريال", d: "العملتان مربوطتان بالدولار الأمريكي." },
      { k: "العطلة الأسبوعية", v: "الجمعة والسبت", d: "هي نفسها في البلدين." },
      { k: "الطوارئ", v: "911", d: "رقم الطوارئ الموحد في المنطقة الشرقية." },
    ],
  },
  oneCar: {
    heading: "سيارة واحدة من المنامة إلى بابك",
    points: [
      { title: "لا تغيير عند الحدود", text: "السائق نفسه والسيارة نفسها من مكان استلامك في البحرين إلى عنوانك في الدمام، وحقائبك تبقى في صندوق السيارة." },
      { title: "رسوم الجسر والتأمين والتصاريح", text: "رسوم عبور الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
      { title: "ليلًا أو نهارًا", text: "نعمل على مدار الساعة، فلا مشكلة في الانطلاق المبكر أو العبور المتأخر." },
      { title: "التوقف متى طلبت", text: "يتوقف السائق أينما احتجت للصلاة أو الطعام أو الراحة. يتحدث السائقون العربية والأردية." },
    ],
  },
  back: {
    heading: "عائد إلى البحرين؟",
    text: "من الدمام إلى البحرين الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس، وبالأسعار نفسها: السيدان من 500 ريال.",
    link: { href: "/routes/dammam-to-bahrain", label: "من الدمام إلى البحرين" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/bahrain-airport-to-dammam", label: "من مطار البحرين إلى الدمام", text: "مباشرة من مبنى مطار البحرين", photo: "airport" as M2dPk },
      { href: "/routes/bahrain-to-khobar", label: "من البحرين إلى الخبر", text: "نحو 48 كم إلى كورنيش الخبر", photo: "causeway" as M2dPk },
      { href: "/border-transfers/bahrain-causeway", label: "النقل عبر جسر الملك فهد", text: "كل الرحلات عبر الجسر", photo: "satellite" as M2dPk },
      { href: "/taxi-service/dammam", label: "تاكسي في الدمام", text: "التنقل بعد وصولك", photo: "marjan" as M2dPk },
    ],
    chips: [
      { href: "/routes/bahrain-to-riyadh", label: "من البحرين إلى الرياض" },
      { href: "/airport-transfer/dammam-airport", label: "مطار الدمام" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "مكان الاستلام في البحرين وعنوانك في الدمام والتاريخ والوقت." },
    { title: "من سيسافر", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، السيدان من 500 ريال." },
    { title: "اعبروا معًا", text: "سائق واحد وسيارة واحدة من بابك في البحرين إلى بابك في الدمام." },
  ],
  cta: { heading: "احجز سيارتك من المنامة إلى الدمام", text: "أرسل مكان الاستلام في البحرين وعنوانك في الدمام والتاريخ والوقت وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const M2D_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من المنامة إلى الدمام؟", answer: "السيدان الخاصة حتى 3 ركاب من 500 ريال، وجي إم سي يوكن حتى 7 ركاب من 600 ريال، للسيارة كاملة وللاتجاه الواحد. الفانات والسيارات الأخرى بسعر عند الطلب." },
  { question: "كم تبعد الدمام عن المنامة؟", answer: "نحو 70 كم بالطريق من باب البحرين إلى وسط الدمام. ومن السيف نحو 68 كم، ومن الجفير 73 كم، ومن مطار البحرين الدولي 77 كم." },
  { question: "كم تستغرق الرحلة من المنامة إلى الدمام؟", answer: "نحو 50–65 دقيقة من القيادة في حركة سير خفيفة، إضافة إلى وقتك عند إجراءات الحدود في جزيرة الجوازات. وهو يتوقف على الازدحام والموظفين المناوبين فلا نستطيع أن نَعِد به؛ وتنشر المؤسسة العامة لجسر الملك فهد متوسطات العبور الحالية." },
  { question: "هل أغيّر السيارة عند الحدود؟", answer: "لا. السائق نفسه والسيارة نفسها من مكان استلامك في البحرين عبر جسر الملك فهد إلى عنوانك في الدمام." },
  { question: "هل رسوم الجسر والتأمين مشمولة؟", answer: "نعم. رسوم عبور الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة كاملة، فيدفع المسافرون معًا سعرًا واحدًا ما دام الركاب والحقائب يتسعون فيها." },
  { question: "ماذا أحتاج للدخول إلى السعودية؟", answer: "وثائق سفر سارية للجميع، وتأشيرة سعودية أو إذن دخول إن كانت جنسيتك تتطلبه، وللمقيمين في السعودية الإقامة مع تأشيرة خروج وعودة سارية. راجع منصة التأشيرات الرسمية قبل السفر." },
  { question: "هل توصلونني إلى مطار الملك فهد الدولي؟", answer: "نعم. يبعد المطار نحو 103 كم عن وسط المنامة، أي نحو 72 دقيقة من القيادة إضافة إلى الحدود. أرسل موعد رحلتك ونؤكد لك السعر." },
  { question: "هل تستقبلونني من مطار البحرين الدولي؟", answer: "نعم. المسافة من المطار إلى وسط الدمام نحو 77 كم. اطّلع على صفحة الرحلة من مطار البحرين إلى الدمام." },
  { question: "هل يوجد فرق في التوقيت بين البحرين والسعودية؟", answer: "لا. كلتاهما على توقيت UTC+3، فلا تتغير ساعتك على الجسر." },
  { question: "هل يمكنني السفر ليلًا؟", answer: "نعم. نعمل على مدار الساعة." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. يتوقف السائق أينما احتجت. لا نقدم رحلات تتضمن المبيت." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "هل يمكنكم إعادتي إلى البحرين لاحقًا؟", answer: "نعم. احجز رحلة من الدمام إلى البحرين: الخدمة نفسها بسيارة واحدة في الاتجاه المعاكس، والسيدان من 500 ريال." },
];

export const M2D_UI_AR: typeof M2D_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من المنامة إلى الدمام. مكان الاستلام في البحرين والعنوان في الدمام والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  table: "اطّلع على جدول المسافات",
  k: { stretches: "الطريق", matrix: "المسافات", fares: "الأسعار", entry: "عند الحدود", arrive: "عند الوصول", oneCar: "كيف تعمل الخدمة", back: "العودة", related: "رحلات أخرى", booking: "الحجز", faq: "أسئلة", sources: "مصادر رسمية" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من المنامة إلى الدمام",
  km: (n: number) => `${n} كم`,
  min: (n: number) => `${n} دقيقة`,
  kmRange: (a: number, b: number) => `${a}–${b} كم`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "النقل عبر الحدود", route: "Manama to Dammam", pickup: "المنامة، البحرين", dropoff: "الدمام", message: "عنوان الاستلام في البحرين، العنوان في الدمام، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

const W = "https://en.wikipedia.org/wiki/";
export const M2D_MENTIONS = [
  { "@type": "City", name: "Manama", sameAs: `${W}Manama` },
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "Place", name: "King Fahd Causeway", sameAs: `${W}King_Fahd_Causeway` },
  { "@type": "Place", name: "Umm an Nasan", sameAs: `${W}Umm_an_Nasan` },
  { "@type": "Airport", name: "Bahrain International Airport", iataCode: "BAH", sameAs: `${W}Bahrain_International_Airport` },
  { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: `${W}King_Fahd_International_Airport` },
  { "@type": "Country", name: "Bahrain", sameAs: `${W}Bahrain` },
];
