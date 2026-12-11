import type { Faq } from "@/data/faqs";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { UAE_PHOTO } from "@/data/uae-border-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /routes/riyadh-to-abu-dhabi and its Arabic page — copy for components/routes/RiyadhAbuDhabiRouteView.tsx
 * (rebuilt 11 Dec 2026). Angle: from the Saudi capital to the UAE capital — the two ways to cross, the road
 * south via Al-Kharj and Haradh to Al Batha, Abu Dhabi drop-offs, a photo gallery and "Abu Dhabi or Dubai?".
 * The reverse page (data/abu-dhabi-to-riyadh-route.ts) covers Abu Dhabi pickups, the two roads home and
 * entering Saudi Arabia; FAQs do not repeat.
 *
 * OWNER (11 Dec 2026): starting price SAR 3,700; long transfer, so any SUV, same car; with the car-change
 * option a sedan is used (price on request); any vehicle on request. Starting prices for the whole car.
 * 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu (owner operations / Riyadh–Dubai).
 * NOT stated: a price for the car-change option, inclusions (not confirmed for this route), crossing times.
 * Routing (OSRM, 11 Dec 2026) from the Kingdom Centre, Olaya (24.7114, 46.6744): Mussafah 873.7 km ·
 *   Khalifa City 885.6 km · Zayed International Airport (AUH) 886.1 km · Sheikh Zayed Grand Mosque 887.8 km ·
 *   Yas Island 897.1 km · Al Reem Island 901.4 km · Abu Dhabi Corniche 901.7 km (576 min) · Saadiyat 907.1 km ·
 *   Al Ain 995.6 km. Along the line: Al-Kharj ≈95 km, Haradh ≈278 km, Al Batha ≈536 km, Ruwais ≈664 km,
 *   Mirfa ≈738 km. Roads: 65 → 10 (via Haradh) → 95 → E11. Riyadh → Downtown Dubai 995 km (riyadh-to-dubai).
 * Time zones: Saudi Arabia UTC+3, UAE UTC+4. Photos: Wikimedia Commons, credits on /image-credits.
 */

export const RAD_PATH = "/routes/riyadh-to-abu-dhabi";
export const RAD_REVIEWED = "2026-12-11";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const AD_PHOTOS = {
  skyline: {
    src: "/images/abu-dhabi/abu-dhabi-skyline-corniche.webp",
    alt: "The Abu Dhabi skyline along the Corniche under a blue sky, with glass towers above turquoise water and small sailing boats",
    caption: "Abu Dhabi's skyline from the water off the Corniche",
    w: 1280,
    h: 703,
    credit: { title: "Abu dhabi skylines 2014", author: "Wadiia", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Abu dhabi skylines 2014.jpg") },
  },
  palace: {
    src: "/images/abu-dhabi/emirates-palace-aerial.webp",
    alt: "Emirates Palace in Abu Dhabi from the air, with its central dome, gardens, a long beach and a marina beyond",
    caption: "Emirates Palace and the western end of the Corniche",
    w: 1280,
    h: 837,
    credit: { title: "Emirates Palace", author: "Chris Down", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", source: commons("Emirates Palace.jpg") },
  },
  airport: {
    src: "/images/abu-dhabi/zayed-airport-terminal-a.webp",
    alt: "The departures hall of Terminal A at Zayed International Airport, Abu Dhabi, with curved roof supports, shops and gate signs",
    caption: "Terminal A, Zayed International Airport (AUH)",
    w: 1280,
    h: 960,
    credit: { title: "Abu Dhabi (UAE), Zayed International Airport, Terminal A (01)", author: "Vincent van Zeijst", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Abu Dhabi (UAE), Zayed International Airport, Terminal A (01).jpg") },
  },
};

export const RAD_PHOTOS = {
  hero: AD_PHOTOS.skyline,
  palace: AD_PHOTOS.palace,
  mosque: DUBAI_PHOTOS.mosque,
  airport: AD_PHOTOS.airport,
  desert: UAE_PHOTO,
  riyadh: RIYADH_PHOTOS.skyline,
};
type Pk = keyof typeof RAD_PHOTOS;

export const RAD = {
  h1: "Riyadh to Abu Dhabi Private Transfer",
  kicker: "Riyadh → Abu Dhabi · capital to capital",
  summary:
    "A private car from Riyadh to Abu Dhabi: about 902 km to the Corniche, roughly 9½ hours of driving plus the Al Batha–Al Ghuwaifat border. From SAR 3,700 for an SUV that takes you all the way, or change to a sedan at the border. Any other vehicle on request.",
  intro: "From the Saudi capital to the UAE capital in one day. Keep the same SUV and driver from your door in Riyadh to your hotel in Abu Dhabi, or switch to a sedan at the border.",
  price: { label: "Starting price", value: "SAR 3,700", note: "whole car, one way" },
  facts: [
    { k: "Distance", v: "≈902 km" },
    { k: "Driving", v: "about 9½ h" },
    { k: "Border", v: "Al Batha → Al Ghuwaifat" },
  ],
  formTitle: "Get your Riyadh to Abu Dhabi price",
  options: {
    heading: "Two ways to cross",
    items: [
      { tag: "Best for a long trip", title: "Same SUV all the way", price: "from SAR 3,700", text: "One SUV and one driver from Riyadh, through Al Batha and Al Ghuwaifat, to your address in Abu Dhabi. Bags stay in the boot.", dark: true },
      { tag: "Ask for the price", title: "Change cars at the border", price: "price on request", text: "You change cars at the border and carry on to Abu Dhabi in a second car. Sedans are used for this option.", dark: false },
    ],
    note: "Need a bigger car, a van or something more comfortable? Any vehicle can be arranged on request.",
  },
  road: {
    heading: "The road, kilometre by kilometre",
    intro: "Distances from the Kingdom Centre in Olaya along the usual road.",
    items: [
      { km: "≈95", title: "Al-Kharj", text: "South out of Riyadh on Route 65." },
      { km: "≈278", title: "Haradh", text: "East on Route 10 across the desert." },
      { km: "≈536", title: "Al Batha → Al Ghuwaifat", text: "Saudi exit, then UAE entry. Your watch goes forward one hour." },
      { km: "≈664", title: "Ruwais", text: "Along the E11 by the coast of Al Dhafra." },
      { km: "≈738", title: "Mirfa", text: "A good last break before the city." },
      { km: "≈874–907", title: "Abu Dhabi", text: "Mussafah first, then the island and your address." },
    ],
  },
  gallery: {
    heading: "Arriving in Abu Dhabi",
    items: ["palace", "mosque", "airport"] as Pk[],
  },
  drops: {
    heading: "Where in Abu Dhabi?",
    intro: "Road distance from the Kingdom Centre in Riyadh. Driving time is about 9¼–9¾ hours; add the border.",
    items: [
      { name: "Mussafah", km: "≈874 km" },
      { name: "Khalifa City", km: "≈886 km" },
      { name: "Zayed International Airport (AUH)", km: "≈886 km" },
      { name: "Sheikh Zayed Grand Mosque", km: "≈888 km" },
      { name: "Yas Island", km: "≈897 km" },
      { name: "Al Reem Island", km: "≈901 km" },
      { name: "The Corniche", km: "≈902 km" },
      { name: "Saadiyat Island", km: "≈907 km" },
    ],
    alain: "Going to Al Ain instead? It's about 996 km from Riyadh; ask us for the price.",
  },
  vs: {
    heading: "Abu Dhabi or Dubai?",
    text: "Abu Dhabi is on the way to Dubai and about 90 km closer to Riyadh: roughly 902 km against 995 km to Downtown Dubai. If Dubai is your real destination, [Riyadh to Dubai](/routes/riyadh-to-dubai) has its own prices, and our [UAE border guide](/border-transfers/uae-border) explains the Al Batha crossing. Coming back later? [Abu Dhabi to Riyadh](/routes/abu-dhabi-to-riyadh) is the return trip. Landing in Riyadh first? We can collect you from [Riyadh Airport](/airport-transfer/riyadh-airport) and drive straight on, and if Qatar is next on your list, see [Riyadh to Doha](/routes/riyadh-to-doha).",
  },
  checklist: {
    heading: "Before you leave Riyadh",
    items: [
      "A valid passport for every traveller, children included",
      "A UAE visa if your nationality needs one (GCC citizens usually use their national ID)",
      "Saudi residents: Iqama and an exit/re-entry visa if you're coming back",
      "Your Abu Dhabi address or hotel name",
      "Water and snacks for a long day; tell us where you'd like to stop",
    ],
    sources: [
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE visas and entry)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
    ],
    note: "Entry decisions belong to the Saudi and UAE authorities. We don't promise a crossing time.",
  },
  steps: [
    { title: "Send the trip", text: "Riyadh pickup, Abu Dhabi address, date, passengers and bags." },
    { title: "Pick your option", text: "The same SUV all the way, or a change of car at the border." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 3,700." },
    { title: "Travel", text: "Your driver collects you at the agreed time. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Riyadh to Abu Dhabi Car", text: "Send your Riyadh pickup, Abu Dhabi address, date, number of passengers and the option you'd like. We reply with your price." },
};

export const RAD_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Abu Dhabi?", answer: "From SAR 3,700, one way for the whole car, for an SUV that takes you all the way to Abu Dhabi. A change of car at the border, using sedans, is priced on request. We confirm the exact price when you book." },
  { question: "How far is Abu Dhabi from Riyadh by road?", answer: "About 902 km from the Kingdom Centre in Riyadh to the Abu Dhabi Corniche, roughly 9½ hours of driving plus time at the Al Batha–Al Ghuwaifat border." },
  { question: "Do I have to change cars at the border?", answer: "No. You can keep the same SUV and driver all the way, or choose to change to a sedan at the border." },
  { question: "Which border do you cross?", answer: "Al Batha on the Saudi side and Al Ghuwaifat on the UAE side, about 536 km from Riyadh." },
  { question: "Which vehicles can I book?", answer: "For a trip this long we use an SUV for the same-car option and a sedan for the car-change option. Any other vehicle can be arranged on request." },
  { question: "Can you drop me at Zayed International Airport?", answer: "Yes. It's about 886 km from the Kingdom Centre in Riyadh. Leave a generous margin for the border before your flight." },
  { question: "Is Abu Dhabi closer than Dubai?", answer: "Yes, by about 90 km: roughly 902 km to the Abu Dhabi Corniche against 995 km to Downtown Dubai." },
  { question: "Does the time change on the way?", answer: "Yes. The UAE is one hour ahead of Saudi Arabia." },
  { question: "Can we stop on the way?", answer: "Yes, wherever you need. We don't provide overnight stays." },
];

export const RAD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Abu Dhabi. Option (same SUV / car change at the border):",
  waLabel: "Prefer WhatsApp?",
  k: { options: "Your options", road: "The road", gallery: "Abu Dhabi", drops: "Drop-off", vs: "Compare", check: "Checklist", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Abu Dhabi questions",
  askOption: "Ask about this option",
  form: { serviceType: "Cross-border Transfer", route: "Riyadh to Abu Dhabi", pickup: "Riyadh", dropoff: "Abu Dhabi", message: "Option (same SUV or car change), your Riyadh address, Abu Dhabi address, bags, child seats" },
};

export const RAD_UI_AR: typeof RAD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى أبوظبي. الخيار (السيارة نفسها / تبديل السيارة عند الحدود):",
  waLabel: "تفضّل واتساب؟",
  k: { options: "خياراتك", road: "الطريق", gallery: "أبوظبي", drops: "الوصول", vs: "مقارنة", check: "قائمة التحقق", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى أبوظبي",
  askOption: "اسأل عن هذا الخيار",
  form: { serviceType: "نقل عبر الحدود", route: "Riyadh to Abu Dhabi", pickup: "Riyadh", dropoff: "Abu Dhabi", message: "الخيار (السيارة نفسها أو تبديل السيارة)، عنوانك في الرياض، العنوان في أبوظبي، الحقائب، مقاعد الأطفال" },
};

export const AD_PHOTOS_AR: typeof AD_PHOTOS = {
  skyline: { ...AD_PHOTOS.skyline, alt: "أفق أبوظبي على امتداد الكورنيش تحت سماء زرقاء، وأبراج زجاجية فوق مياه فيروزية وقوارب شراعية صغيرة", caption: "أفق أبوظبي من البحر قبالة الكورنيش" },
  palace: { ...AD_PHOTOS.palace, alt: "قصر الإمارات في أبوظبي من الجو بقبته المركزية وحدائقه وشاطئه الطويل والمرسى خلفه", caption: "قصر الإمارات والطرف الغربي من الكورنيش" },
  airport: { ...AD_PHOTOS.airport, alt: "صالة المغادرة في المبنى A بمطار زايد الدولي في أبوظبي بدعاماتها المنحنية ومتاجرها ولوحات البوابات", caption: "المبنى A، مطار زايد الدولي (AUH)" },
};

export const RAD_PHOTOS_AR: typeof RAD_PHOTOS = {
  hero: AD_PHOTOS_AR.skyline,
  palace: AD_PHOTOS_AR.palace,
  mosque: { ...RAD_PHOTOS.mosque, alt: "جامع الشيخ زايد الكبير في أبوظبي ليلًا", caption: "جامع الشيخ زايد الكبير، أبوظبي" },
  airport: AD_PHOTOS_AR.airport,
  desert: { ...RAD_PHOTOS.desert, alt: "كثبان رملية عند الغروب", caption: "الصحراء في الطريق إلى البطحاء" },
  riyadh: { ...RAD_PHOTOS.riyadh, alt: "أفق الرياض عند الغروب مع برج المملكة ومركز الملك عبدالله المالي", caption: "الرياض، نقطة الانطلاق" },
};

export const RAD_AR: typeof RAD = {
  h1: "نقل خاص من الرياض إلى أبوظبي",
  kicker: "الرياض ← أبوظبي · من عاصمة إلى عاصمة",
  summary:
    "سيارة خاصة من الرياض إلى أبوظبي: نحو 902 كم إلى الكورنيش، وقرابة 9 ساعات ونصف من القيادة إضافة إلى منفذ البطحاء ـ الغويفات. يبدأ السعر من 3,700 ريال لسيارة SUV توصلك حتى النهاية، أو بدّل إلى سيدان عند الحدود. وأي سيارة أخرى عند الطلب.",
  intro: "من العاصمة السعودية إلى العاصمة الإماراتية في يوم واحد. ابقَ مع سيارة الـSUV والسائق نفسيهما من بابك في الرياض حتى فندقك في أبوظبي، أو بدّل إلى سيدان عند الحدود.",
  price: { label: "السعر يبدأ من", value: "3,700 ريال", note: "للسيارة كاملة، اتجاه واحد" },
  facts: [
    { k: "المسافة", v: "نحو 902 كم" },
    { k: "القيادة", v: "نحو 9 ساعات ونصف" },
    { k: "المنفذ", v: "البطحاء ← الغويفات" },
  ],
  formTitle: "اطلب سعر رحلتك من الرياض إلى أبوظبي",
  options: {
    heading: "طريقتان للعبور",
    items: [
      { tag: "الأنسب لرحلة طويلة", title: "سيارة SUV نفسها طوال الطريق", price: "من 3,700 ريال", text: "سيارة SUV واحدة وسائق واحد من الرياض، عبر البطحاء والغويفات، حتى عنوانك في أبوظبي. تبقى الحقائب في السيارة.", dark: true },
      { tag: "اسأل عن السعر", title: "تبديل السيارة عند الحدود", price: "السعر عند الطلب", text: "تبدّل السيارة عند الحدود وتكمل إلى أبوظبي بسيارة ثانية. تُستخدم سيارات السيدان لهذا الخيار.", dark: false },
    ],
    note: "تحتاج سيارة أكبر أو فانًا أو سيارة أكثر راحة؟ يمكن ترتيب أي سيارة عند الطلب.",
  },
  road: {
    heading: "الطريق كيلومترًا بكيلومتر",
    intro: "المسافات من برج المملكة في العليا على الطريق المعتاد.",
    items: [
      { km: "≈95", title: "الخرج", text: "جنوبًا من الرياض على الطريق 65." },
      { km: "≈278", title: "حرض", text: "شرقًا على الطريق 10 عبر الصحراء." },
      { km: "≈536", title: "البطحاء ← الغويفات", text: "الخروج من السعودية ثم دخول الإمارات. تتقدم ساعتك ساعة واحدة." },
      { km: "≈664", title: "الرويس", text: "على الطريق E11 بمحاذاة ساحل الظفرة." },
      { km: "≈738", title: "المرفأ", text: "استراحة أخيرة مناسبة قبل المدينة." },
      { km: "≈874–907", title: "أبوظبي", text: "مصفح أولًا، ثم الجزيرة وعنوانك." },
    ],
  },
  gallery: { heading: "الوصول إلى أبوظبي", items: ["palace", "mosque", "airport"] as Pk[] },
  drops: {
    heading: "إلى أين في أبوظبي؟",
    intro: "المسافة بالطريق من برج المملكة في الرياض. مدة القيادة نحو 9 ساعات وربع إلى 9 ساعات وثلاثة أرباع؛ أضف وقت الحدود.",
    items: [
      { name: "مصفح", km: "نحو 874 كم" },
      { name: "مدينة خليفة", km: "نحو 886 كم" },
      { name: "مطار زايد الدولي (AUH)", km: "نحو 886 كم" },
      { name: "جامع الشيخ زايد الكبير", km: "نحو 888 كم" },
      { name: "جزيرة ياس", km: "نحو 897 كم" },
      { name: "جزيرة الريم", km: "نحو 901 كم" },
      { name: "الكورنيش", km: "نحو 902 كم" },
      { name: "جزيرة السعديات", km: "نحو 907 كم" },
    ],
    alain: "متجه إلى العين بدلًا من ذلك؟ تبعد نحو 996 كم عن الرياض؛ اسألنا عن السعر.",
  },
  vs: {
    heading: "أبوظبي أم دبي؟",
    text: "أبوظبي في الطريق إلى دبي وأقرب إلى الرياض بنحو 90 كم: قرابة 902 كم مقابل 995 كم إلى وسط دبي. إن كانت دبي وجهتك الحقيقية فلرحلة [من الرياض إلى دبي](/routes/riyadh-to-dubai) أسعارها الخاصة، ويشرح [دليل الحدود الإماراتية](/border-transfers/uae-border) عبور البطحاء. ستعود لاحقًا؟ رحلة [من أبوظبي إلى الرياض](/routes/abu-dhabi-to-riyadh) هي رحلة العودة. تصل إلى الرياض جوًا أولًا؟ نستقبلك من [مطار الرياض](/airport-transfer/riyadh-airport) وننطلق مباشرة، وإن كانت قطر وجهتك التالية فاطّلع على رحلة [من الرياض إلى الدوحة](/routes/riyadh-to-doha).",
  },
  checklist: {
    heading: "قبل مغادرة الرياض",
    items: [
      "جواز سفر ساري لكل مسافر بمن فيهم الأطفال",
      "تأشيرة الإمارات إذا كانت جنسيتك تحتاجها (مواطنو الخليج يستخدمون الهوية الوطنية عادة)",
      "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة إن كنت ستعود",
      "عنوانك في أبوظبي أو اسم الفندق",
      "ماء ووجبات خفيفة ليوم طويل؛ وأخبرنا أين تريد التوقف",
    ],
    sources: [
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية (تأشيرات الإمارات)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرة الخروج والعودة)" },
    ],
    note: "قرارات الدخول تعود إلى السلطات السعودية والإماراتية. لا نَعِد بوقت محدد للعبور.",
  },
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الرياض، والعنوان في أبوظبي، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر الخيار", text: "سيارة SUV نفسها طوال الطريق، أو تبديل السيارة عند الحدود." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، ويبدأ من 3,700 ريال." },
    { title: "انطلق", text: "يستلمك سائقك في الموعد المتفق عليه. يتحدث سائقونا العربية والأوردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى أبوظبي", text: "أرسل مكان الاستلام في الرياض والعنوان في أبوظبي والتاريخ وعدد الركاب والخيار الذي تفضله، ونرد عليك بالسعر." },
};

export const RAD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى أبوظبي؟", answer: "يبدأ من 3,700 ريال، للاتجاه الواحد وللسيارة كاملة، لسيارة SUV توصلك حتى أبوظبي. أما تبديل السيارة عند الحدود بسيارات سيدان فسعره عند الطلب. نؤكد السعر النهائي عند الحجز." },
  { question: "كم المسافة بين الرياض وأبوظبي بالسيارة؟", answer: "نحو 902 كم من برج المملكة في الرياض إلى كورنيش أبوظبي، وقرابة 9 ساعات ونصف من القيادة إضافة إلى وقت منفذ البطحاء ـ الغويفات." },
  { question: "هل يجب أن أغيّر السيارة عند الحدود؟", answer: "لا. يمكنك البقاء مع سيارة الـSUV والسائق نفسيهما طوال الطريق، أو اختيار التبديل إلى سيدان عند الحدود." },
  { question: "من أي منفذ تعبرون؟", answer: "البطحاء على الجانب السعودي والغويفات على الجانب الإماراتي، على بعد نحو 536 كم من الرياض." },
  { question: "ما السيارات التي يمكنني حجزها؟", answer: "لرحلة بهذا الطول نستخدم سيارة SUV لخيار السيارة نفسها، وسيدان لخيار تبديل السيارة. ويمكن ترتيب أي سيارة أخرى عند الطلب." },
  { question: "هل توصلونني إلى مطار زايد الدولي؟", answer: "نعم. يبعد نحو 886 كم عن برج المملكة في الرياض. اترك هامشًا واسعًا للحدود قبل رحلتك." },
  { question: "هل أبوظبي أقرب من دبي؟", answer: "نعم، بنحو 90 كم: قرابة 902 كم إلى كورنيش أبوظبي مقابل 995 كم إلى وسط دبي." },
  { question: "هل يتغير التوقيت في الطريق؟", answer: "نعم. الإمارات متقدمة ساعة على السعودية." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم، حيث تحتاج. لا نوفر رحلات تتضمن المبيت." },
];
