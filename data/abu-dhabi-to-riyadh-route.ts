import type { Faq } from "@/data/faqs";
import { AD_PHOTOS, AD_PHOTOS_AR } from "@/data/riyadh-to-abu-dhabi-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { UAE_PHOTO } from "@/data/uae-border-page";

/**
 * /routes/abu-dhabi-to-riyadh and its Arabic page — copy for components/routes/AbuDhabiRiyadhRouteView.tsx
 * (rebuilt 11 Dec 2026). Angle: leaving Abu Dhabi for the Saudi capital — pickups across Abu Dhabi (including
 * Zayed International Airport after a flight), the two roads home, entering Saudi Arabia at Al Batha, Riyadh
 * arrival points. The forward page (data/riyadh-to-abu-dhabi-route.ts) covers the options, the road south,
 * Abu Dhabi drop-offs and Abu Dhabi vs Dubai; FAQs do not repeat.
 *
 * OWNER (11 Dec 2026): from SAR 3,700 (reverse = same price); SUV for the same-car option, sedan for the
 * car-change option (price on request); any vehicle on request. 24/7, stops on request, no overnight stays.
 * Routing (OSRM, 11 Dec 2026) from the Abu Dhabi Corniche (24.48, 54.35), OSRM's preferred road via
 *   Salwa, Al-Ahsa (Hofuf) and Highway 40: King Khalid International Airport 951.6 km · KAFD 953.7 km ·
 *   Al Malaz 956.5 km · Olaya 958.7 km (578 min) · Diriyah 959.9 km · Diplomatic Quarter 967.3 km.
 *   The forward measurement via Haradh (Route 10 / 65) is ≈902 km (576 min), so both roads take about the
 *   same driving time; the driver chooses on the day. Border Al Ghuwaifat / Al Batha ≈366 km from the Corniche
 *   (902 − 536). Pickup distances to Riyadh are the reverse of the forward figures (≈).
 * Saudi entry: ksavisa.sa; customs ZATCA; residents need a valid Iqama and re-entry visa.
 */

export const ADR_PATH = "/routes/abu-dhabi-to-riyadh";
export const ADR_REVIEWED = "2026-12-11";

export const ADR_PHOTOS = {
  hero: AD_PHOTOS.palace,
  airport: AD_PHOTOS.airport,
  skyline: AD_PHOTOS.skyline,
  desert: UAE_PHOTO,
  highway: RB_PHOTOS.highway,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  ruh: RIYADH_PHOTOS.airport,
  turaif: RIYADH_PHOTOS.turaif,
};
type Pk = keyof typeof ADR_PHOTOS;

export const ADR = {
  h1: "Abu Dhabi to Riyadh Private Transfer",
  kicker: "Abu Dhabi → Riyadh · home to the Saudi capital",
  summary:
    "A private car from anywhere in Abu Dhabi to your door in Riyadh: about 900–960 km depending on the road, roughly 9½ hours of driving plus the Al Ghuwaifat–Al Batha border. From SAR 3,700 for an SUV all the way, or change to a sedan at the border. Any other vehicle on request.",
  intro: "We collect you from your hotel, home or straight off a flight at Zayed International Airport and drive you to Riyadh in one day, crossing at Al Ghuwaifat and Al Batha.",
  price: { label: "From", value: "SAR 3,700", note: "SUV, whole car" },
  stats: [
    { k: "≈900–960 km", v: "depending on the road" },
    { k: "about 9½ h", v: "of driving + border" },
    { k: "−1 hour", v: "Saudi time is behind the UAE" },
  ],
  formTitle: "Get your Abu Dhabi to Riyadh price",
  pickups: {
    heading: "Pickup anywhere in Abu Dhabi",
    intro: "Approximate road distance to central Riyadh (Olaya) on the shorter road.",
    items: [
      { name: "Mussafah", km: "≈874 km" },
      { name: "Khalifa City", km: "≈886 km" },
      { name: "Zayed International Airport", km: "≈886 km" },
      { name: "Yas Island", km: "≈897 km" },
      { name: "Al Reem Island", km: "≈901 km" },
      { name: "The Corniche", km: "≈902 km" },
      { name: "Saadiyat Island", km: "≈907 km" },
    ],
    airport: "Landing at Zayed International Airport and going straight on to Riyadh? Send your flight number when you book.",
  },
  roads: {
    heading: "Two roads home",
    intro: "After the border there are two sensible ways to Riyadh. They take about the same time; your driver picks on the day, or tell us if you prefer one.",
    items: [
      { title: "Via Haradh", km: "≈900 km", text: "Straight west from Al Batha on Route 10 through Haradh, then north on Route 65 via Al-Kharj into Riyadh. The shorter road, through open desert.", photo: "desert" as Pk },
      { title: "Via Al-Ahsa", km: "≈960 km", text: "North past Salwa to Al-Ahsa (Hofuf), then west on Highway 40 into Riyadh. A little longer, with more towns and service stations on the way.", photo: "highway" as Pk },
    ],
  },
  entry: {
    heading: "Entering Saudi Arabia at Al Batha",
    intro: "About 366 km from the Abu Dhabi Corniche you leave the UAE at Al Ghuwaifat and enter Saudi Arabia at Al Batha. Your watch goes back an hour.",
    items: [
      "A valid passport for every traveller, children included",
      "A Saudi visa if your nationality needs one: check the KSA Visa platform",
      "Saudi residents: a valid Iqama and re-entry visa",
      "Anything you need to declare at Saudi customs",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visa platform)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE exit and entry)" },
    ],
    note: "Entry decisions belong to the UAE and Saudi authorities. We don't promise a crossing time.",
  },
  riyadh: {
    heading: "Where in Riyadh?",
    intro: "Road distance from the Abu Dhabi Corniche on the Al-Ahsa road; about 50 km less via Haradh.",
    items: [
      { name: "King Khalid International Airport", km: "≈952 km", photo: "ruh" as Pk },
      { name: "KAFD", km: "≈954 km", photo: "kafd" as Pk },
      { name: "Olaya & the Kingdom Centre", km: "≈959 km", photo: "kingdom" as Pk },
      { name: "Diriyah", km: "≈960 km", photo: "turaif" as Pk },
    ],
    more: "Al Malaz is about 957 km and the Diplomatic Quarter about 967 km on the same road.",
  },
  related: "Going the other way later? [Riyadh to Abu Dhabi](/routes/riyadh-to-abu-dhabi) is the outbound trip. Starting from Dubai instead? [Dubai to Riyadh](/routes/dubai-to-riyadh) has its own page, and our [UAE border guide](/border-transfers/uae-border) explains the Ghuwaifat and Al Batha crossing. Once you're in the capital, our [Riyadh taxi service](/taxi-service/riyadh) and [Riyadh Airport transfers](/airport-transfer/riyadh-airport) cover the rest.",
  steps: [
    { title: "Send the trip", text: "Abu Dhabi pickup (or flight number), Riyadh address, date, passengers and bags." },
    { title: "Pick your option", text: "The same SUV all the way, or a change of car at the border." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 3,700." },
    { title: "Travel", text: "Your driver collects you at the agreed time. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Abu Dhabi to Riyadh Car", text: "Send your Abu Dhabi pickup, Riyadh address, date, number of passengers and the option you'd like. We reply with your price." },
};

export const ADR_FAQS: Faq[] = [
  { question: "How much is a taxi from Abu Dhabi to Riyadh?", answer: "From SAR 3,700, one way for the whole car, for an SUV that takes you all the way to Riyadh. A change of car at the border is priced on request. We confirm the exact price when you book." },
  { question: "Which road do you take from Abu Dhabi to Riyadh?", answer: "Either the shorter road via Haradh (about 900 km) or the road via Al-Ahsa and Highway 40 (about 960 km). Both take about 9½ hours of driving; tell us if you prefer one." },
  { question: "Can you collect me at Zayed International Airport?", answer: "Yes. Send your flight number when you book. The airport is about 886 km from central Riyadh by the shorter road." },
  { question: "What do I need to enter Saudi Arabia?", answer: "A valid passport and a Saudi visa if your nationality needs one; check the KSA Visa platform. Saudi residents need a valid Iqama and re-entry visa." },
  { question: "How far is the border from Abu Dhabi?", answer: "About 366 km from the Abu Dhabi Corniche to Al Ghuwaifat and Al Batha." },
  { question: "Can you drop me at King Khalid International Airport?", answer: "Yes. It's about 952 km from the Abu Dhabi Corniche on the Al-Ahsa road. Leave a generous margin for the border before your flight." },
  { question: "Which car will I get?", answer: "An SUV for the same-car option, and sedans if you choose to change cars at the border. Any other vehicle can be arranged on request." },
  { question: "Do you drive at night?", answer: "Yes. We work 24/7, and we don't provide overnight stays on the way." },
];

export const ADR_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Abu Dhabi to Riyadh. Option (same SUV / car change at the border):",
  waLabel: "Prefer WhatsApp?",
  waFlight: "Send your flight on WhatsApp",
  k: { pickups: "Pickup", roads: "The road", entry: "The border", riyadh: "Arrival", booking: "Booking", faq: "Questions", more: "Related" },
  stepsTitle: "Book in four steps",
  faqTitle: "Abu Dhabi to Riyadh questions",
  form: { serviceType: "Cross-border Transfer", route: "Abu Dhabi to Riyadh", pickup: "Abu Dhabi", dropoff: "Riyadh", message: "Option (same SUV or car change), your Abu Dhabi address or flight, Riyadh address, bags" },
};

export const ADR_UI_AR: typeof ADR_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من أبوظبي إلى الرياض. الخيار (السيارة نفسها / تبديل السيارة عند الحدود):",
  waLabel: "تفضّل واتساب؟",
  waFlight: "أرسل رحلتك عبر واتساب",
  k: { pickups: "الاستلام", roads: "الطريق", entry: "الحدود", riyadh: "الوصول", booking: "الحجز", faq: "أسئلة", more: "رحلات ذات صلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من أبوظبي إلى الرياض",
  form: { serviceType: "نقل عبر الحدود", route: "Abu Dhabi to Riyadh", pickup: "Abu Dhabi", dropoff: "Riyadh", message: "الخيار (السيارة نفسها أو تبديل السيارة)، عنوانك أو رحلتك في أبوظبي، العنوان في الرياض، الحقائب" },
};

export const ADR_PHOTOS_AR: typeof ADR_PHOTOS = {
  hero: AD_PHOTOS_AR.palace,
  airport: AD_PHOTOS_AR.airport,
  skyline: AD_PHOTOS_AR.skyline,
  desert: { ...ADR_PHOTOS.desert, alt: "كثبان رملية عند الغروب", caption: "صحراء مفتوحة في الطريق عبر حرض" },
  highway: { ...ADR_PHOTOS.highway, alt: "محطة خدمة مضاءة بجانب الطريق 40 عند الغروب", caption: "محطة خدمة على الطريق 40" },
  kingdom: { ...ADR_PHOTOS.kingdom, alt: "برج المملكة في العليا بالرياض", caption: "برج المملكة، العليا" },
  kafd: { ...ADR_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي في الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  ruh: { ...ADR_PHOTOS.ruh, alt: "واجهة مبنى الركاب في مطار الملك خالد الدولي", caption: "مطار الملك خالد الدولي" },
  turaif: { ...ADR_PHOTOS.turaif, alt: "مباني حي الطريف الطينية في الدرعية", caption: "حي الطريف في الدرعية" },
};

export const ADR_AR: typeof ADR = {
  h1: "نقل خاص من أبوظبي إلى الرياض",
  kicker: "أبوظبي ← الرياض · العودة إلى العاصمة السعودية",
  summary:
    "سيارة خاصة من أي مكان في أبوظبي إلى بابك في الرياض: نحو 900 إلى 960 كم حسب الطريق، وقرابة 9 ساعات ونصف من القيادة إضافة إلى منفذ الغويفات ـ البطحاء. يبدأ السعر من 3,700 ريال لسيارة SUV طوال الطريق، أو بدّل إلى سيدان عند الحدود. وأي سيارة أخرى عند الطلب.",
  intro: "نستلمك من فندقك أو منزلك أو مباشرة بعد رحلتك في مطار زايد الدولي، ونوصلك إلى الرياض في يوم واحد عبر الغويفات والبطحاء.",
  price: { label: "يبدأ من", value: "3,700 ريال", note: "SUV، للسيارة كاملة" },
  stats: [
    { k: "900 إلى 960 كم", v: "حسب الطريق" },
    { k: "نحو 9 ساعات ونصف", v: "قيادة + الحدود" },
    { k: "ساعة للوراء", v: "توقيت السعودية متأخر ساعة عن الإمارات" },
  ],
  formTitle: "اطلب سعر رحلتك من أبوظبي إلى الرياض",
  pickups: {
    heading: "الاستلام من أي مكان في أبوظبي",
    intro: "المسافة التقريبية بالطريق إلى وسط الرياض (العليا) على الطريق الأقصر.",
    items: [
      { name: "مصفح", km: "نحو 874 كم" },
      { name: "مدينة خليفة", km: "نحو 886 كم" },
      { name: "مطار زايد الدولي", km: "نحو 886 كم" },
      { name: "جزيرة ياس", km: "نحو 897 كم" },
      { name: "جزيرة الريم", km: "نحو 901 كم" },
      { name: "الكورنيش", km: "نحو 902 كم" },
      { name: "جزيرة السعديات", km: "نحو 907 كم" },
    ],
    airport: "ستهبط في مطار زايد الدولي وتكمل مباشرة إلى الرياض؟ أرسل رقم رحلتك عند الحجز.",
  },
  roads: {
    heading: "طريقان إلى الرياض",
    intro: "بعد الحدود هناك طريقان مناسبان إلى الرياض، ويستغرقان الوقت نفسه تقريبًا؛ يختار السائق في يومها، أو أخبرنا إن كنت تفضّل أحدهما.",
    items: [
      { title: "عبر حرض", km: "نحو 900 كم", text: "غربًا من البطحاء على الطريق 10 مرورًا بحرض، ثم شمالًا على الطريق 65 عبر الخرج إلى الرياض. الطريق الأقصر، عبر صحراء مفتوحة.", photo: "desert" as Pk },
      { title: "عبر الأحساء", km: "نحو 960 كم", text: "شمالًا مرورًا بسلوى إلى الأحساء (الهفوف)، ثم غربًا على الطريق 40 إلى الرياض. أطول قليلًا، وفيه مدن ومحطات خدمة أكثر.", photo: "highway" as Pk },
    ],
  },
  entry: {
    heading: "دخول السعودية من منفذ البطحاء",
    intro: "على بعد نحو 366 كم من كورنيش أبوظبي تغادر الإمارات من الغويفات وتدخل السعودية من البطحاء. تتأخر ساعتك ساعة واحدة.",
    items: [
      "جواز سفر ساري لكل مسافر بمن فيهم الأطفال",
      "تأشيرة السعودية إذا كانت جنسيتك تحتاجها: تحقق عبر منصة التأشيرات السعودية",
      "المقيمون في السعودية: إقامة سارية وتأشيرة عودة",
      "أي شيء يلزم الإفصاح عنه في الجمارك السعودية",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية" },
      { href: "https://zatca.gov.sa/en/", label: "هيئة الزكاة والضريبة والجمارك" },
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية" },
    ],
    note: "قرارات الدخول تعود إلى السلطات الإماراتية والسعودية. لا نَعِد بوقت محدد للعبور.",
  },
  riyadh: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق من كورنيش أبوظبي على طريق الأحساء؛ وأقل بنحو 50 كم عبر حرض.",
    items: [
      { name: "مطار الملك خالد الدولي", km: "نحو 952 كم", photo: "ruh" as Pk },
      { name: "كافد", km: "نحو 954 كم", photo: "kafd" as Pk },
      { name: "العليا وبرج المملكة", km: "نحو 959 كم", photo: "kingdom" as Pk },
      { name: "الدرعية", km: "نحو 960 كم", photo: "turaif" as Pk },
    ],
    more: "الملز على بعد نحو 957 كم والحي الدبلوماسي نحو 967 كم على الطريق نفسه.",
  },
  related: "ستسافر في الاتجاه المعاكس لاحقًا؟ رحلة [من الرياض إلى أبوظبي](/routes/riyadh-to-abu-dhabi) هي رحلة الذهاب. تنطلق من دبي بدلًا من ذلك؟ لرحلة [من دبي إلى الرياض](/routes/dubai-to-riyadh) صفحتها الخاصة، ويشرح [دليل الحدود الإماراتية](/border-transfers/uae-border) عبور الغويفات والبطحاء. وبعد وصولك إلى العاصمة، تغطي [خدمة التاكسي في الرياض](/taxi-service/riyadh) و[النقل من مطار الرياض](/airport-transfer/riyadh-airport) بقية تنقلاتك.",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في أبوظبي (أو رقم رحلتك)، والعنوان في الرياض، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر الخيار", text: "سيارة SUV نفسها طوال الطريق، أو تبديل السيارة عند الحدود." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، ويبدأ من 3,700 ريال." },
    { title: "انطلق", text: "يستلمك سائقك في الموعد المتفق عليه. يتحدث سائقونا العربية والأوردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من أبوظبي إلى الرياض", text: "أرسل مكان الاستلام في أبوظبي والعنوان في الرياض والتاريخ وعدد الركاب والخيار الذي تفضله، ونرد عليك بالسعر." },
};

export const ADR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من أبوظبي إلى الرياض؟", answer: "يبدأ من 3,700 ريال، للاتجاه الواحد وللسيارة كاملة، لسيارة SUV توصلك حتى الرياض. أما تبديل السيارة عند الحدود فسعره عند الطلب. نؤكد السعر النهائي عند الحجز." },
  { question: "أي طريق تسلكون من أبوظبي إلى الرياض؟", answer: "إما الطريق الأقصر عبر حرض (نحو 900 كم) أو الطريق عبر الأحساء والطريق 40 (نحو 960 كم). كلاهما يستغرق نحو 9 ساعات ونصف من القيادة؛ أخبرنا إن كنت تفضّل أحدهما." },
  { question: "هل تستلمونني من مطار زايد الدولي؟", answer: "نعم. أرسل رقم رحلتك عند الحجز. يبعد المطار نحو 886 كم عن وسط الرياض على الطريق الأقصر." },
  { question: "ماذا أحتاج لدخول السعودية؟", answer: "جواز سفر ساري وتأشيرة السعودية إذا كانت جنسيتك تحتاجها؛ تحقق عبر منصة التأشيرات السعودية. ويحتاج المقيمون في السعودية إلى إقامة سارية وتأشيرة عودة." },
  { question: "كم تبعد الحدود عن أبوظبي؟", answer: "نحو 366 كم من كورنيش أبوظبي إلى الغويفات والبطحاء." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 952 كم عن كورنيش أبوظبي على طريق الأحساء. اترك هامشًا واسعًا للحدود قبل رحلتك." },
  { question: "أي سيارة سأحصل عليها؟", answer: "سيارة SUV لخيار السيارة نفسها، وسيارات سيدان إن اخترت تبديل السيارة عند الحدود. ويمكن ترتيب أي سيارة أخرى عند الطلب." },
  { question: "هل تعملون ليلًا؟", answer: "نعم. نعمل على مدار الساعة، ولا نوفر رحلات تتضمن المبيت في الطريق." },
];
