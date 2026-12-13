import type { Faq } from "@/data/faqs";
import { AL_PHOTOS, AL_PHOTOS_AR, type AlPk } from "@/data/madinah-alula-shared";

/**
 * /routes/alula-to-madinah and its Arabic page: copy for components/routes/AlulaMadinahRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: from the canyons to the Prophet's Mosque. A sun-arc of three example departures and arrival
 * times, pickups around AlUla, drop-offs in Madinah (Central Area, Quba, MED airport), arriving near the Haram, Umrah
 * after Madinah, fares, a checklist and links. Facts and sources: data/madinah-alula-shared.ts. Example times assume
 * about 4 hours with one short stop.
 */

export const ALM_PATH = "/routes/alula-to-madinah";
export const ALM_REVIEWED = "2026-12-13";
export const ALM_PHOTOS = AL_PHOTOS;
export const ALM_PHOTOS_AR = AL_PHOTOS_AR;

export const ALM = {
  h1: "AlUla to Madinah by Private Car",
  kicker: "From the canyons to the Prophet's Mosque",
  intro:
    "You've seen the tombs of Hegra and the light on the cliffs; now Madinah is calling. A private car collects you at your AlUla hotel or resort and drives you about 340 km south-east to your hotel near the Prophet's Mosque. From SAR 800 for the whole car.",
  summary:
    "AlUla to Madinah is about 340 km by road from AlUla town to the Prophet's Mosque, roughly 3½–4 hours of driving plus stops. The road leaves AlUla through Wadi al-Qura, crosses open desert to the south-east and joins the Tabuk–Madinah road into the city. A private sedan for up to 3 passengers costs from SAR 800, one way for the whole car; ask us for a larger car. Madinah Airport (MED) is about 350 km from AlUla. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 800", note: "sedan, whole car · larger cars on request" },
  formTitle: "Get your price for AlUla to Madinah",
  arc: {
    heading: "Pick your departure",
    intro: "Three example days. Times assume about 4 hours on the road with one short stop.",
    rows: [
      { name: "Sunrise start", leave: "06:00", arrive: "≈10:00", note: "In Madinah well before the midday prayer." },
      { name: "After breakfast", leave: "09:00", arrive: "≈13:00", note: "Check in at your hotel in the early afternoon." },
      { name: "Afternoon light", leave: "15:00", arrive: "≈19:00", note: "Leave after a last morning in AlUla." },
    ],
    leaveLabel: "Leave AlUla",
    arriveLabel: "Reach Madinah",
  },
  pickups: {
    heading: "Collected anywhere around AlUla",
    intro: "Send the hotel, resort or camp name; many are outside town.",
    items: [
      { name: "AlUla Old Town and town hotels", photo: "oldTown" as AlPk },
      { name: "Resorts near Elephant Rock", photo: "elephant" as AlPk },
      { name: "Camps in the valleys", photo: "wadi" as AlPk },
    ],
    airportNote: "Landing at AlUla Airport instead? See the AlUla Airport to Madinah transfer.",
    airportHref: "/routes/alula-airport-to-madinah",
  },
  drop: {
    heading: "Where in Madinah?",
    intro: "Road distance from AlUla town, measured for this page.",
    rows: [
      { name: "The Central Area, Prophet's Mosque", km: "≈337–347 km", photo: "aerial" as AlPk },
      { name: "Quba", km: "≈343 km", photo: "quba" as AlPk },
      { name: "Madinah Airport (MED)", km: "≈350 km", photo: "medAirport" as AlPk },
    ],
    note: "Streets right by the Prophet's Mosque are often closed to cars; the driver stops at the nearest open point and you walk the last few minutes.",
  },
  umrah: {
    heading: "Going on to Makkah for Umrah?",
    text: "From Madinah, the road to Makkah passes the Dhul Hulaifah miqat about 14 km south of the Prophet's Mosque, where you can enter ihram. Book that leg separately when you're ready.",
    link: { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah, with the miqat stop" },
  },
  checklist: {
    heading: "Before you leave AlUla",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your AlUla hotel, resort or camp name, or a location pin",
      "Your Madinah hotel, or your flight time if you're going to MED",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Water and snacks for the long middle stretch",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/madinah-to-alula", label: "Madinah to AlUla", photo: "valley" as AlPk },
      { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah", photo: "gate" as AlPk },
      { href: "/airport-transfer/madinah-airport", label: "Madinah Airport transfers", photo: "medDusk" as AlPk },
      { href: "/ziyarat-taxi-service", label: "Madinah Ziyarat", photo: "uhud" as AlPk },
    ],
    chips: [
      { href: "/taxi-service/madinah", label: "Madinah taxi" },
      { href: "/taxi-service/alula", label: "AlUla taxi" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "AlUla pickup, Madinah hotel or flight, date, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or ask us for a larger car." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 800." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your AlUla to Madinah Car", text: "Send your AlUla pickup, your Madinah hotel or flight, the date, and how many passengers and bags. We reply with your car and price." },
};

export const ALM_FAQS: Faq[] = [
  { question: "How much is a taxi from AlUla to Madinah?", answer: "From SAR 800 for a sedan (up to 3 passengers), one way for the whole car. Ask us for a larger car. We confirm your exact price when you book." },
  { question: "How far is Madinah from AlUla?", answer: "About 340 km by road from AlUla town to the Prophet's Mosque, roughly 3½–4 hours of driving plus stops." },
  { question: "Can you collect us from a resort outside AlUla town?", answer: "Yes. Send the resort or camp name, or a location pin, and the car comes to you." },
  { question: "Can you drop us at our hotel by the Prophet's Mosque?", answer: "Where cars are allowed, yes. Streets right by the mosque are often closed to cars; then we stop at the nearest open point." },
  { question: "Can you take us to Madinah Airport?", answer: "Yes. Madinah Airport is about 350 km from AlUla. Send your flight time and we'll suggest a pickup time." },
  { question: "We're going on to Makkah for Umrah. Can you help?", answer: "Yes. Book Madinah to Makkah as a separate ride; the car stops at the Dhul Hulaifah miqat so you can enter ihram." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run early in the morning?", answer: "Yes, 24 hours a day. A sunrise start puts you in Madinah by mid-morning." },
];

export const ALM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from AlUla to Madinah. My pickup and date:",
  waLabel: "Prefer WhatsApp?",
  k: { arc: "Timing", pickups: "Pickup", drop: "Drop-off", umrah: "Umrah", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "AlUla to Madinah questions",
  form: { serviceType: "Intercity Transfer", route: "AlUla to Madinah", pickup: "AlUla", dropoff: "Madinah", message: "AlUla pickup, Madinah hotel or flight time, passengers, bags, child seats" },
};

export const ALM_UI_AR: typeof ALM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من العلا إلى المدينة المنورة. مكان الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { arc: "التوقيت", pickups: "الاستلام", drop: "التوصيل", umrah: "العمرة", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من العلا إلى المدينة",
  form: { serviceType: "نقل بين المدن", route: "AlUla to Madinah", pickup: "AlUla", dropoff: "Madinah", message: "مكان الاستلام في العلا، فندقك في المدينة أو موعد رحلتك، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const ALM_AR: typeof ALM = {
  h1: "من العلا إلى المدينة المنورة بسيارة خاصة",
  kicker: "من الأودية الصخرية إلى المسجد النبوي",
  intro:
    "رأيت مقابر الحِجر والضوء على الجروف، والآن تناديك المدينة. تستلمك سيارة خاصة من فندقك أو منتجعك في العلا وتقطع بك نحو 340 كم جنوبًا شرقًا حتى فندقك قرب المسجد النبوي. من 800 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من العلا إلى المدينة المنورة نحو 340 كم بالطريق من بلدة العلا إلى المسجد النبوي، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات. يخرج الطريق من العلا عبر وادي القرى، ويعبر صحراء مفتوحة جنوبًا شرقًا، ثم ينضم إلى طريق تبوك المدينة حتى المدينة. سعر السيارة السيدان حتى 3 ركاب من 800 ريال للاتجاه الواحد وللسيارة كاملة، واسألنا عن سيارة أكبر. ومطار المدينة المنورة على بعد نحو 350 كم من العلا. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "800 ريال", note: "سيدان، للسيارة كاملة · السيارات الأكبر عند الطلب" },
  formTitle: "اعرف سعر رحلتك من العلا إلى المدينة",
  arc: {
    heading: "اختر موعد انطلاقك",
    intro: "ثلاثة أيام نموذجية. الأوقات على أساس نحو 4 ساعات على الطريق مع توقف قصير.",
    rows: [
      { name: "انطلاق مع الشروق", leave: "06:00", arrive: "نحو 10:00", note: "في المدينة قبل صلاة الظهر بوقت كافٍ." },
      { name: "بعد الإفطار", leave: "09:00", arrive: "نحو 13:00", note: "تسجيل الدخول في فندقك أول العصر." },
      { name: "ضوء العصر", leave: "15:00", arrive: "نحو 19:00", note: "انطلق بعد صباح أخير في العلا." },
    ],
    leaveLabel: "المغادرة من العلا",
    arriveLabel: "الوصول إلى المدينة",
  },
  pickups: {
    heading: "نستلمك من أي مكان حول العلا",
    intro: "أرسل اسم الفندق أو المنتجع أو المخيم؛ فكثير منها خارج البلدة.",
    items: [
      { name: "البلدة القديمة وفنادق البلدة", photo: "oldTown" },
      { name: "المنتجعات قرب جبل الفيل", photo: "elephant" },
      { name: "مخيمات الأودية", photo: "wadi" },
    ],
    airportNote: "ستهبط في مطار العلا بدل ذلك؟ راجع صفحة التوصيل من مطار العلا إلى المدينة.",
    airportHref: "/routes/alula-airport-to-madinah",
  },
  drop: {
    heading: "إلى أين في المدينة؟",
    intro: "المسافة بالطريق من بلدة العلا، قسناها لهذه الصفحة.",
    rows: [
      { name: "المنطقة المركزية، المسجد النبوي", km: "من 337 إلى 347 كم", photo: "aerial" },
      { name: "قباء", km: "نحو 343 كم", photo: "quba" },
      { name: "مطار المدينة المنورة (MED)", km: "نحو 350 كم", photo: "medAirport" },
    ],
    note: "الشوارع الملاصقة للمسجد النبوي كثيرًا ما تُغلق أمام السيارات؛ يتوقف السائق عند أقرب نقطة مفتوحة وتكون الدقائق الأخيرة سيرًا على الأقدام.",
  },
  umrah: {
    heading: "متجه بعدها إلى مكة للعمرة؟",
    text: "من المدينة يمر الطريق إلى مكة بميقات ذي الحليفة على بعد نحو 14 كم جنوب المسجد النبوي، حيث يمكنك الإحرام. احجز ذلك المشوار منفصلًا حين تكون جاهزًا.",
    link: { href: "/routes/madinah-to-makkah", label: "من المدينة إلى مكة مع التوقف عند الميقات" },
  },
  checklist: {
    heading: "قبل مغادرة العلا",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "اسم الفندق أو المنتجع أو المخيم في العلا، أو موقع على الخريطة",
      "فندقك في المدينة، أو موعد رحلتك إن كنت متجهًا إلى المطار",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "ماء ووجبات خفيفة للمرحلة الوسطى الطويلة",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/madinah-to-alula", label: "من المدينة إلى العلا", photo: "valley" },
      { href: "/routes/madinah-to-makkah", label: "من المدينة إلى مكة", photo: "gate" },
      { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة", photo: "medDusk" },
      { href: "/ziyarat-taxi-service", label: "الزيارات في المدينة", photo: "uhud" },
    ],
    chips: [
      { href: "/taxi-service/madinah", label: "تاكسي المدينة" },
      { href: "/taxi-service/alula", label: "تاكسي العلا" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في العلا، وفندقك في المدينة أو رحلتك، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو اسألنا عن سيارة أكبر." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 800 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من العلا إلى المدينة", text: "أرسل مكان الاستلام في العلا، وفندقك في المدينة أو رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const ALM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من العلا إلى المدينة المنورة؟", answer: "من 800 ريال للسيدان (حتى 3 ركاب)، للاتجاه الواحد وللسيارة كاملة. واسألنا عن سيارة أكبر. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد المدينة المنورة عن العلا؟", answer: "نحو 340 كم بالطريق من بلدة العلا إلى المسجد النبوي، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات." },
  { question: "هل تستلموننا من منتجع خارج بلدة العلا؟", answer: "نعم. أرسل اسم المنتجع أو المخيم أو موقعًا على الخريطة، وتأتي السيارة إليك." },
  { question: "هل توصلوننا إلى فندقنا قرب المسجد النبوي؟", answer: "حيث يُسمح للسيارات، نعم. والشوارع الملاصقة للمسجد كثيرًا ما تكون مغلقة؛ فنتوقف عند أقرب نقطة مفتوحة." },
  { question: "هل توصلوننا إلى مطار المدينة؟", answer: "نعم. يبعد مطار المدينة نحو 350 كم عن العلا. أرسل موعد رحلتك ونقترح وقت الاستلام." },
  { question: "نحن متجهون بعدها إلى مكة للعمرة، فهل تساعدوننا؟", answer: "نعم. احجز مشوار المدينة إلى مكة منفصلًا؛ وتتوقف السيارة عند ميقات ذي الحليفة لتُحرم." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون في الصباح الباكر؟", answer: "نعم، على مدار الساعة. والانطلاق مع الشروق يوصلك إلى المدينة في منتصف الصباح." },
];
