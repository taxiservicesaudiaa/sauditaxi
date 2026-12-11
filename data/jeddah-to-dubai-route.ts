import type { Faq } from "@/data/faqs";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { MP } from "@/data/makkah-photos";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";

/**
 * /routes/jeddah-to-dubai and its Arabic page — copy for components/routes/JeddahDubaiRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: is driving Jeddah → Dubai sensible or should I
 * fly; what does it cost and in which car; how long is the day really; where are the stops and the border; what
 * documents; can you collect me from my Makkah hotel after Umrah; where in Dubai can you drop me.
 * The reverse page (data/dubai-to-jeddah-route.ts) covers Dubai pickups, the Al-Ahsa road, entering Saudi Arabia,
 * the miqat for Umrah travellers and arrivals in Jeddah and Makkah; FAQs do not repeat.
 *
 * OWNER (11 Dec 2026): GMC Yukon from SAR 8,000, same car and driver all the way (as Riyadh–Dubai); inclusions as
 * Riyadh–Dubai (fuel, tolls, the vehicle's UAE insurance and permits, border help with the car's papers and
 * inspection, luggage help, stops on request). Other vehicles on request (ask on WhatsApp). One long day with
 * stops on request; NO overnight stays; do not mention the number of drivers. Pricing rule: Jeddah = Makkah
 * (same starting price from a Makkah hotel). Drivers speak Arabic and Urdu. 24/7.
 * NOT stated: crossing times, arrival-time guarantees, flight comparisons with exact times.
 * Routing (OSRM, 11 Dec 2026), central Jeddah (21.5433, 39.1728) → Downtown Dubai 1,934.9 km / 1,240 min
 *   (≈94 km/h average, no stops). Along the line: Makkah bypass ≈85 · Al Muwayh ≈360 · Al Quwayiyah ≈781 ·
 *   Riyadh ring road ≈934 · Al-Kharj ≈1,037 · Haradh ≈1,220 · Al Batha ≈1,473 · Ruwais ≈1,607 · Abu Dhabi
 *   (bypass) ≈1,796 · Downtown Dubai ≈1,935. From Jeddah centre: Dubai Marina 1,916 · Palm Jumeirah 1,923 ·
 *   Al Barsha 1,924 · Business Bay 1,933 · Deira 1,946 · DXB 1,950 · Sharjah 1,958 · Abu Dhabi Corniche 1,844.
 *   KAIA → Downtown Dubai 1,940; Makkah (Haram) → Downtown Dubai 1,855. UAE is UTC+4, Saudi Arabia UTC+3.
 */

export const JDX_PATH = "/routes/jeddah-to-dubai";
export const JDX_REVIEWED = "2026-12-11";

export const JDX_PHOTOS = {
  jeddah: MP.fountain,
  dubai: DUBAI_PHOTOS.sunrise,
  waterfront: MP.jeddahWaterfront,
  kaia: JED_PHOTOS.aerial,
  makkah: MP.abraj,
  gate: MP.gate,
  tuwaiq: MP.tuwaiq,
  fuel: MP.fuelStop,
  desert: DUBAI_PHOTOS.desert,
  abuDhabi: DUBAI_PHOTOS.mosque,
  downtown: DUBAI_PHOTOS.downtownAerial,
  marina: DUBAI_PHOTOS.marina,
  dxb: DUBAI_PHOTOS.dxb,
  creek: DUBAI_PHOTOS.creek,
};
type Pk = keyof typeof JDX_PHOTOS;

export const JDX = {
  h1: "Jeddah to Dubai by Private Car",
  kicker: "Red Sea → Arabian Gulf · one car, door to door",
  summary:
    "A private car from Jeddah to Dubai: about 1,935 km, roughly 20 hours of driving plus stops and the Al Batha–Al Ghuwaifat border, done as one long day. A GMC Yukon for up to 7 passengers costs from SAR 8,000 one way for the whole car, the same car and driver all the way, with fuel, tolls and the car's UAE insurance and permits included. Pickup in Jeddah or from your hotel in Makkah at the same starting price; other vehicles on request.",
  intro:
    "Across the whole Arabian Peninsula in one car: from your door in Jeddah, or your hotel in Makkah, to your address in Dubai. One GMC Yukon, one driver, every bag you own in the boot.",
  stats: [
    { v: "≈1,935 km", k: "Jeddah to Downtown Dubai" },
    { v: "≈20 h", k: "of driving, plus stops and the border" },
    { v: "+1 h", k: "UAE clocks are an hour ahead" },
  ],
  price: { label: "From", value: "SAR 8,000", note: "GMC Yukon, whole car, one way" },
  formTitle: "Get your Jeddah to Dubai price",
  decide: {
    heading: "Drive or fly? An honest answer",
    intro: "A flight is quicker. The road wins for some trips, and we'd rather you knew which one yours is.",
    road: {
      title: "The road makes sense when",
      items: [
        "You're a family or group of up to 7 and want to travel together",
        "You have more luggage than an airline will take, or you're moving",
        "You've finished Umrah and want to go straight from your Makkah hotel",
        "Someone in the group can't fly, or would rather not",
        "You want door to door, with no check-in, transfers or baggage belts",
      ],
    },
    fly: {
      title: "Flying is better when",
      items: [
        "You're travelling alone or as a couple with light bags",
        "You need to be in Dubai the same morning",
        "A 20-hour day in a car isn't for you",
      ],
    },
    note: "Still not sure? Send us your group size and bags on WhatsApp and we'll tell you honestly.",
  },
  others: {
    heading: "Another car? Ask for its price",
    intro: "The GMC Yukon is our usual car for this trip. If it doesn't fit your group, these can be arranged; send us your date and we'll reply with the price.",
    ask: "Ask for a price",
  },
  day: {
    heading: "Your day on the road",
    intro: "Driving time from central Jeddah without stops. Add your prayer, food and rest stops, and the border. We don't plan overnight stays: it's one long day.",
    items: [
      { h: "0 h", km: "0", title: "Jeddah", text: "Pickup at your door, the airport or your Makkah hotel.", photo: "gate" as Pk },
      { h: "≈4 h", km: "≈360", title: "Al Muwayh", text: "East on Highway 40 across the Hejaz plateau.", photo: "fuel" as Pk },
      { h: "≈8½ h", km: "≈781", title: "Al Quwayiyah", text: "Halfway through the Saudi part; down the Tuwaiq escarpment next.", photo: "tuwaiq" as Pk },
      { h: "≈10 h", km: "≈934", title: "Riyadh ring road", text: "Round the capital, then south to Al-Kharj.", photo: null },
      { h: "≈13 h", km: "≈1,220", title: "Haradh", text: "East across the desert on Route 10; a good place for a long stop.", photo: null },
      { h: "≈15¾ h", km: "≈1,473", title: "Al Batha → Al Ghuwaifat", text: "Saudi exit, then UAE entry. Clocks go forward one hour.", photo: "desert" as Pk },
      { h: "≈19 h", km: "≈1,796", title: "Abu Dhabi", text: "Along the E11 past Ruwais and round Abu Dhabi.", photo: "abuDhabi" as Pk },
      { h: "≈20½ h", km: "≈1,935", title: "Dubai", text: "Your hotel, home or the airport.", photo: "downtown" as Pk },
    ],
  },
  included: {
    heading: "In the fare",
    items: [
      "The GMC Yukon for your group alone",
      "The same driver and car from Jeddah to Dubai",
      "Fuel and road tolls",
      "The car's UAE insurance and permits",
      "Help at the border with the car's papers and inspection",
      "Help with your luggage",
      "Stops for prayer, food and rest whenever you ask",
    ],
    not: ["Passports, visas and any immigration fees", "Meals and drinks on the way"],
  },
  border: {
    heading: "Crossing into the UAE",
    intro: "About 1,470 km from Jeddah you leave Saudi Arabia at Al Batha and enter the UAE at Al Ghuwaifat. You stay with the car; your driver handles its papers and inspection.",
    items: [
      "A valid passport for every traveller, children included",
      "A UAE visa if your nationality needs one",
      "Saudi residents: Iqama and an exit/re-entry visa if you're coming back",
      "If you're in Saudi Arabia on a visit or Umrah visa, check it allows you to leave and the UAE lets you in",
      "Documents in a bag inside the car, not in the boot",
    ],
    sources: [
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE visas and entry)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
    ],
    note: "Entry decisions belong to the Saudi and UAE authorities. We don't promise a crossing time.",
  },
  pickups: {
    heading: "Where we collect you",
    items: [
      { name: "Central Jeddah", km: "≈1,935 km to Dubai", text: "Al-Balad, the Corniche, Al Hamra, Al Rawdah or anywhere in the city.", photo: "waterfront" as Pk },
      { name: "King Abdulaziz International Airport", km: "≈1,940 km", text: "Straight from your arrival, with your flight number.", photo: "kaia" as Pk },
      { name: "Your hotel in Makkah", km: "≈1,855 km", text: "After Umrah, from the hotel door. Same starting price as Jeddah.", photo: "makkah" as Pk },
    ],
  },
  drops: {
    heading: "Where in Dubai?",
    intro: "Road distance from central Jeddah.",
    cards: [
      { name: "Downtown Dubai", km: "≈1,935 km", photo: "downtown" as Pk },
      { name: "Dubai Marina", km: "≈1,916 km", photo: "marina" as Pk },
      { name: "Dubai International Airport (DXB)", km: "≈1,950 km", photo: "dxb" as Pk },
      { name: "Deira and the Creek", km: "≈1,946 km", photo: "creek" as Pk },
    ],
    more: [
      { name: "Palm Jumeirah", km: "≈1,923 km" },
      { name: "Al Barsha", km: "≈1,924 km" },
      { name: "Business Bay", km: "≈1,933 km" },
      { name: "Sharjah", km: "≈1,958 km" },
    ],
    note: "Stopping in Abu Dhabi instead? It's about 1,844 km from Jeddah; ask us for the price.",
  },
  related:
    "Coming back? [Dubai to Jeddah](/routes/dubai-to-jeddah) is the return trip. If you're starting in the capital, [Riyadh to Dubai](/routes/riyadh-to-dubai) is half the distance, and from the Eastern Province there's [Dammam to Dubai](/routes/dammam-to-dubai). Only going as far as the capital? See [Jeddah to Riyadh](/routes/jeddah-to-riyadh). Our [UAE border guide](/border-transfers/uae-border) explains the Al Batha crossing, and for getting around before you leave there's [Jeddah taxi](/taxi-service/jeddah), [Jeddah Airport transfers](/airport-transfer/jeddah-airport) and our [Umrah taxi service](/umrah-taxi-service).",
  steps: [
    { title: "Send the trip", text: "Pickup in Jeddah or Makkah, Dubai address, date, passengers and bags." },
    { title: "Choose the car", text: "The GMC Yukon from SAR 8,000, or ask for another car." },
    { title: "Get the price", text: "We confirm the car, pickup time and your price." },
    { title: "Travel", text: "Same car to your door in Dubai. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Jeddah to Dubai Car", text: "Send your pickup in Jeddah or Makkah, your Dubai address, date, number of passengers and bags. We reply with your car and price." },
};

export const JDX_FAQS: Faq[] = [
  { question: "How much is a private car from Jeddah to Dubai?", answer: "From SAR 8,000 one way for a GMC Yukon (up to 7 passengers), for the whole car. Other vehicles are priced on request. We confirm your exact price when you book." },
  { question: "How far is Dubai from Jeddah by road?", answer: "About 1,935 km from central Jeddah to Downtown Dubai, roughly 20 hours of driving before stops and the border." },
  { question: "Is it done in one day?", answer: "Yes. It's one long day with stops wherever you ask. We don't plan overnight stays on the way." },
  { question: "Do I keep the same car to Dubai?", answer: "Yes. The same GMC Yukon and driver take you from Jeddah through Al Batha and Al Ghuwaifat to your address in Dubai." },
  { question: "Can you collect me from my hotel in Makkah?", answer: "Yes, at the same starting price as Jeddah. It's about 1,855 km from the Haram area to Downtown Dubai." },
  { question: "Which way does the car go?", answer: "East on Highway 40 past Al Muwayh and Al Quwayiyah, round Riyadh, south to Al-Kharj, east via Haradh to the Al Batha border, then along the E11 past Abu Dhabi to Dubai." },
  { question: "What's included in the fare?", answer: "The car and driver for the whole trip, fuel and road tolls, the car's UAE insurance and permits, help at the border with the car's papers and inspection, and help with your luggage." },
  { question: "Can I book a bigger car or a van?", answer: "Yes. A sedan, a Hyundai Staria, a Toyota HiAce or a Mercedes S-Class can be arranged on request. Ask on WhatsApp and we'll send the price." },
  { question: "Should I fly instead?", answer: "If you're travelling light and in a hurry, yes. The road suits families, groups with lots of luggage and anyone who wants to go door to door without flying." },
];

export const JDX_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Jeddah to Dubai. Pickup (Jeddah / Makkah), date and passengers:",
  waAsk: "Hello! Please send me the price from Jeddah to Dubai for this car:",
  waLabel: "Prefer WhatsApp?",
  k: { decide: "Before you book", others: "Other cars", day: "The road", included: "Included", border: "The border", pickups: "Pickup", drops: "Drop-off", related: "Related trips", booking: "Booking", faq: "Questions" },
  notTitle: "Not included",
  more: "Also in Dubai and nearby",
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah to Dubai questions",
  relatedTitle: "Other trips you might need",
  form: { serviceType: "Cross-border Transfer", route: "Jeddah to Dubai", pickup: "Jeddah", dropoff: "Dubai", message: "Pickup in Jeddah or Makkah, your Dubai address, passengers, bags, child seats" },
};

export const JDX_UI_AR: typeof JDX_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من جدة إلى دبي. مكان الاستلام (جدة / مكة) والتاريخ وعدد الركاب:",
  waAsk: "مرحبًا، أرجو إرسال سعر الرحلة من جدة إلى دبي لهذه السيارة:",
  waLabel: "تفضّل واتساب؟",
  k: { decide: "قبل الحجز", others: "سيارات أخرى", day: "الطريق", included: "يشمل السعر", border: "الحدود", pickups: "الاستلام", drops: "الوصول", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  notTitle: "لا يشمل",
  more: "وفي دبي وما حولها أيضًا",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من جدة إلى دبي",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  form: { serviceType: "نقل عبر الحدود", route: "Jeddah to Dubai", pickup: "Jeddah", dropoff: "Dubai", message: "الاستلام من جدة أو مكة، عنوانك في دبي، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const JDX_PHOTOS_AR: typeof JDX_PHOTOS = {
  jeddah: { ...JDX_PHOTOS.jeddah, alt: "نافورة الملك فهد في جدة تقذف الماء في سماء الغروب البرتقالية فوق النخيل", caption: "نافورة الملك فهد، جدة" },
  dubai: { ...JDX_PHOTOS.dubai, alt: "أفق دبي وبرج خليفة مع أول ضوء الصباح", caption: "أفق دبي مع أول ضوء" },
  waterfront: { ...JDX_PHOTOS.waterfront, alt: "منظر جوي لواجهة جدة البحرية والكورنيش ومسجد على الشاطئ والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  kaia: { ...JDX_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة مع المباني والمواقف", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  makkah: { ...JDX_PHOTOS.makkah, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  gate: { ...JDX_PHOTOS.gate, alt: "بوابة مكة على الطريق السريع القادم من جدة", caption: "بوابة مكة على طريق جدة" },
  tuwaiq: { ...JDX_PHOTOS.tuwaiq, alt: "طريق الرياض ـ مكة يشق منحدرات جبال طويق غرب الرياض", caption: "الطريق عبر جبال طويق" },
  fuel: { ...JDX_PHOTOS.fuel, alt: "محطة وقود مضاءة على الطريق 40 عند الغروب", caption: "استراحة على الطريق عند الغروب" },
  desert: { ...JDX_PHOTOS.desert, alt: "كثبان الربع الخالي عند الغروب", caption: "الصحراء في الطريق إلى البطحاء" },
  abuDhabi: { ...JDX_PHOTOS.abuDhabi, alt: "جامع الشيخ زايد الكبير في أبوظبي ليلًا", caption: "جامع الشيخ زايد الكبير، أبوظبي" },
  downtown: { ...JDX_PHOTOS.downtown, alt: "وسط دبي وبرج خليفة من الجو", caption: "وسط دبي وبرج خليفة" },
  marina: { ...JDX_PHOTOS.marina, alt: "أبراج دبي مارينا على القناة المائية", caption: "دبي مارينا" },
  dxb: { ...JDX_PHOTOS.dxb, alt: "ممر المبنى 3 في مطار دبي الدولي", caption: "المبنى 3، مطار دبي الدولي (DXB)" },
  creek: { ...JDX_PHOTOS.creek, alt: "خور دبي ومنطقة ديرة على الضفة المقابلة", caption: "خور دبي وديرة" },
};

export const JDX_AR: typeof JDX = {
  h1: "من جدة إلى دبي بسيارة خاصة",
  kicker: "من البحر الأحمر إلى الخليج العربي · سيارة واحدة من الباب إلى الباب",
  summary:
    "سيارة خاصة من جدة إلى دبي: نحو 1,935 كم، وقرابة 20 ساعة من القيادة إضافة إلى التوقفات ومنفذ البطحاء ـ الغويفات، في يوم واحد طويل. يبدأ سعر GMC Yukon (حتى 7 ركاب) من 8,000 ريال في اتجاه واحد للسيارة كاملة، بالسيارة والسائق أنفسهما طوال الطريق، ويشمل الوقود ورسوم الطرق وتأمين السيارة وتصاريحها في الإمارات. الاستلام من جدة أو من فندقك في مكة بالسعر المبدئي نفسه، وسيارات أخرى عند الطلب.",
  intro:
    "عبر شبه الجزيرة العربية كلها بسيارة واحدة: من بابك في جدة أو فندقك في مكة إلى عنوانك في دبي. سيارة GMC Yukon واحدة، وسائق واحد، وكل حقائبك في صندوق السيارة.",
  stats: [
    { v: "نحو 1,935 كم", k: "من جدة إلى وسط دبي" },
    { v: "نحو 20 ساعة", k: "من القيادة، إضافة إلى التوقفات والحدود" },
    { v: "ساعة للأمام", k: "توقيت الإمارات متقدم ساعة" },
  ],
  price: { label: "يبدأ من", value: "8,000 ريال", note: "GMC Yukon، للسيارة كاملة، اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك من جدة إلى دبي",
  decide: {
    heading: "السيارة أم الطائرة؟ إجابة صريحة",
    intro: "الطائرة أسرع. لكن الطريق هو الخيار الأفضل لبعض الرحلات، ونفضّل أن تعرف أيهما يناسب رحلتك.",
    road: {
      title: "الطريق مناسب عندما",
      items: [
        "تكونون عائلة أو مجموعة حتى 7 أشخاص وتريدون السفر معًا",
        "تحمل أمتعة أكثر مما تسمح به شركات الطيران، أو تنتقل للسكن",
        "أنهيت العمرة وتريد الانطلاق مباشرة من فندقك في مكة",
        "أحد أفراد المجموعة لا يستطيع الطيران أو لا يفضّله",
        "تريد رحلة من الباب إلى الباب دون إجراءات مطار أو تنقلات أو انتظار حقائب",
      ],
    },
    fly: {
      title: "الطائرة أفضل عندما",
      items: [
        "تسافر وحدك أو مع شخص واحد بحقائب خفيفة",
        "تحتاج أن تكون في دبي صباح اليوم نفسه",
        "لا يناسبك يوم من 20 ساعة في السيارة",
      ],
    },
    note: "ما زلت مترددًا؟ أرسل لنا عدد المسافرين والحقائب عبر واتساب ونخبرك بصراحة.",
  },
  others: {
    heading: "سيارة أخرى؟ اسأل عن سعرها",
    intro: "سيارة GMC Yukon هي سيارتنا المعتادة لهذه الرحلة. إن لم تناسب مجموعتك فيمكن ترتيب هذه السيارات؛ أرسل لنا التاريخ ونرد عليك بالسعر.",
    ask: "اسأل عن السعر",
  },
  day: {
    heading: "يومك على الطريق",
    intro: "مدة القيادة من وسط جدة دون توقف. أضف توقفات الصلاة والطعام والراحة ووقت الحدود. لا نخطط للمبيت في الطريق: إنه يوم واحد طويل.",
    items: [
      { h: "0", km: "0", title: "جدة", text: "الاستلام من بابك أو من المطار أو من فندقك في مكة.", photo: "gate" as Pk },
      { h: "نحو 4 ساعات", km: "≈360", title: "المويه", text: "شرقًا على الطريق 40 عبر هضبة الحجاز.", photo: "fuel" as Pk },
      { h: "نحو 8 ساعات ونصف", km: "≈781", title: "القويعية", text: "منتصف الجزء السعودي تقريبًا، ثم النزول عبر جبال طويق.", photo: "tuwaiq" as Pk },
      { h: "نحو 10 ساعات", km: "≈934", title: "الطريق الدائري في الرياض", text: "حول العاصمة ثم جنوبًا إلى الخرج.", photo: null },
      { h: "نحو 13 ساعة", km: "≈1,220", title: "حرض", text: "شرقًا عبر الصحراء على الطريق 10، ومكان مناسب لاستراحة طويلة.", photo: null },
      { h: "نحو 15 ساعة و45 دقيقة", km: "≈1,473", title: "البطحاء ← الغويفات", text: "الخروج من السعودية ثم الدخول إلى الإمارات. تتقدم الساعة ساعة واحدة.", photo: "desert" as Pk },
      { h: "نحو 19 ساعة", km: "≈1,796", title: "أبوظبي", text: "على الطريق E11 مرورًا بالرويس وحول أبوظبي.", photo: "abuDhabi" as Pk },
      { h: "نحو 20 ساعة ونصف", km: "≈1,935", title: "دبي", text: "فندقك أو منزلك أو المطار.", photo: "downtown" as Pk },
    ],
  },
  included: {
    heading: "ما يشمله السعر",
    items: [
      "سيارة GMC Yukon لمجموعتك وحدها",
      "السائق والسيارة أنفسهما من جدة إلى دبي",
      "الوقود ورسوم الطرق",
      "تأمين السيارة وتصاريحها في الإمارات",
      "المساعدة عند الحدود في أوراق السيارة وتفتيشها",
      "المساعدة في حمل الأمتعة",
      "التوقف للصلاة والطعام والراحة متى طلبت",
    ],
    not: ["جوازات السفر والتأشيرات وأي رسوم جوازات", "الوجبات والمشروبات في الطريق"],
  },
  border: {
    heading: "العبور إلى الإمارات",
    intro: "على بعد نحو 1,470 كم من جدة تغادر السعودية من منفذ البطحاء وتدخل الإمارات من الغويفات. تبقى مع السيارة، ويتولى السائق أوراقها وتفتيشها.",
    items: [
      "جواز سفر ساري لكل مسافر بمن فيهم الأطفال",
      "تأشيرة الإمارات إذا كانت جنسيتك تحتاجها",
      "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة إن كنت ستعود",
      "إن كنت في السعودية بتأشيرة زيارة أو عمرة، فتأكد أنها تسمح لك بالمغادرة وأن الإمارات تسمح لك بالدخول",
      "المستندات في حقيبة داخل السيارة لا في صندوقها",
    ],
    sources: [
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية (تأشيرات الإمارات)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرة الخروج والعودة)" },
    ],
    note: "قرارات الدخول بيد السلطات السعودية والإماراتية. لا نعد بمدة محددة للعبور.",
  },
  pickups: {
    heading: "من أين نستلمك",
    items: [
      { name: "وسط جدة", km: "نحو 1,935 كم إلى دبي", text: "البلد والكورنيش والحمراء والروضة أو أي مكان في المدينة.", photo: "waterfront" as Pk },
      { name: "مطار الملك عبدالعزيز الدولي", km: "نحو 1,940 كم", text: "مباشرة بعد وصولك، برقم رحلتك.", photo: "kaia" as Pk },
      { name: "فندقك في مكة", km: "نحو 1,855 كم", text: "بعد العمرة من باب الفندق، بالسعر المبدئي نفسه من جدة.", photo: "makkah" as Pk },
    ],
  },
  drops: {
    heading: "إلى أين في دبي؟",
    intro: "المسافة بالطريق من وسط جدة.",
    cards: [
      { name: "وسط دبي", km: "نحو 1,935 كم", photo: "downtown" as Pk },
      { name: "دبي مارينا", km: "نحو 1,916 كم", photo: "marina" as Pk },
      { name: "مطار دبي الدولي (DXB)", km: "نحو 1,950 كم", photo: "dxb" as Pk },
      { name: "ديرة والخور", km: "نحو 1,946 كم", photo: "creek" as Pk },
    ],
    more: [
      { name: "نخلة جميرا", km: "نحو 1,923 كم" },
      { name: "البرشاء", km: "نحو 1,924 كم" },
      { name: "الخليج التجاري", km: "نحو 1,933 كم" },
      { name: "الشارقة", km: "نحو 1,958 كم" },
    ],
    note: "تريد التوقف في أبوظبي بدلًا من ذلك؟ تبعد نحو 1,844 كم عن جدة؛ اسألنا عن السعر.",
  },
  related:
    "ستعود لاحقًا؟ رحلة [من دبي إلى جدة](/routes/dubai-to-jeddah) هي رحلة العودة. إن كنت تنطلق من العاصمة فرحلة [من الرياض إلى دبي](/routes/riyadh-to-dubai) نصف المسافة، ومن المنطقة الشرقية هناك رحلة [من الدمام إلى دبي](/routes/dammam-to-dubai). تريد الوصول إلى العاصمة فقط؟ اطّلع على رحلة [من جدة إلى الرياض](/routes/jeddah-to-riyadh). ويشرح [دليل الحدود الإماراتية](/border-transfers/uae-border) عبور البطحاء، ولتنقلاتك قبل السفر هناك [تاكسي جدة](/taxi-service/jeddah) و[النقل من مطار جدة](/airport-transfer/jeddah-airport) و[خدمة تاكسي العمرة](/umrah-taxi-service).",
  steps: [
    { title: "أرسل الرحلة", text: "الاستلام من جدة أو مكة، والعنوان في دبي، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "GMC Yukon ابتداءً من 8,000 ريال، أو اسأل عن سيارة أخرى." },
    { title: "احصل على السعر", text: "نؤكد السيارة ووقت الاستلام والسعر." },
    { title: "سافر", text: "السيارة نفسها حتى بابك في دبي. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنتأكد من توفرها.",
  cta: { heading: "احجز سيارتك من جدة إلى دبي", text: "أرسل مكان الاستلام في جدة أو مكة، وعنوانك في دبي، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const JDX_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من جدة إلى دبي؟", answer: "يبدأ من 8,000 ريال في اتجاه واحد لسيارة GMC Yukon (حتى 7 ركاب) للسيارة كاملة. أسعار السيارات الأخرى عند الطلب، ونؤكد السعر النهائي عند الحجز." },
  { question: "كم المسافة بين جدة ودبي بالسيارة؟", answer: "نحو 1,935 كم من وسط جدة إلى وسط دبي، وقرابة 20 ساعة من القيادة قبل التوقفات والحدود." },
  { question: "هل تتم الرحلة في يوم واحد؟", answer: "نعم. إنها يوم واحد طويل مع التوقف أينما طلبت، ولا نخطط للمبيت في الطريق." },
  { question: "هل أبقى في السيارة نفسها حتى دبي؟", answer: "نعم. سيارة GMC Yukon والسائق أنفسهما يوصلانك من جدة عبر البطحاء والغويفات إلى عنوانك في دبي." },
  { question: "هل تستلمونني من فندقي في مكة؟", answer: "نعم، بالسعر المبدئي نفسه من جدة. المسافة نحو 1,855 كم من منطقة الحرم إلى وسط دبي." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "شرقًا على الطريق 40 مرورًا بالمويه والقويعية، حول الرياض، جنوبًا إلى الخرج، ثم شرقًا عبر حرض إلى منفذ البطحاء، ثم على الطريق E11 مرورًا بأبوظبي إلى دبي." },
  { question: "ماذا يشمل السعر؟", answer: "السيارة والسائق طوال الرحلة، والوقود ورسوم الطرق، وتأمين السيارة وتصاريحها في الإمارات، والمساعدة عند الحدود في أوراق السيارة وتفتيشها، والمساعدة في الأمتعة." },
  { question: "هل يمكنني حجز سيارة أكبر أو فان؟", answer: "نعم. يمكن ترتيب سيدان أو هيونداي ستاريا أو تويوتا هايس أو مرسيدس الفئة S عند الطلب. اسأل عبر واتساب ونرسل لك السعر." },
  { question: "هل الأفضل أن أسافر بالطائرة؟", answer: "إن كنت تسافر بحقائب خفيفة وعلى عجلة فنعم. أما الطريق فيناسب العائلات والمجموعات ذات الأمتعة الكثيرة ومن يريد الرحلة من الباب إلى الباب دون طيران." },
];
