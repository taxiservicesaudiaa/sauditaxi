import type { Faq } from "@/data/faqs";
import { AL_EXPERIENCE, AL_PHOTOS, AL_PHOTOS_AR, type AlPk } from "@/data/madinah-alula-shared";

/**
 * /routes/madinah-to-alula and its Arabic page: copy for components/routes/MadinahAlulaRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: after Madinah, the rock city. "AlUla at a glance" (the town with Hegra and the airport about
 * 30 km either side), drop-off photo cards, planning the visit (Hegra by ticketed tour, no overnight driver stays),
 * the road, fares, a checklist and links. Facts and sources: data/madinah-alula-shared.ts.
 */

export const MAL_PATH = "/routes/madinah-to-alula";
export const MAL_REVIEWED = "2026-12-13";
export const MAL_PHOTOS = AL_PHOTOS;
export const MAL_PHOTOS_AR = AL_PHOTOS_AR;

export const MAL = {
  h1: "Madinah to AlUla by Private Car",
  kicker: "From the Prophet's city to the rock city",
  intro:
    "Your days in Madinah are done, and the sandstone valleys of AlUla are a morning's drive away. A private car collects you at your Madinah hotel and drives you about 340 km north-west to your hotel or resort in AlUla. From SAR 800 for the whole car.",
  summary:
    "Madinah to AlUla is about 340 km by road from the Prophet's Mosque to AlUla town, roughly 3½–4 hours of driving plus stops. The road heads north on the Madinah–Tabuk road, then north-west through open desert into Wadi al-Qura and AlUla. A private sedan for up to 3 passengers costs from SAR 800, one way for the whole car; ask us for a larger car. Hegra, the Nabataean city, is about 30 km north of AlUla town and is visited on ticketed tours. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 800", note: "sedan, whole car · larger cars on request" },
  formTitle: "Get your price for Madinah to AlUla",
  glance: {
    heading: "AlUla at a glance",
    intro: "AlUla is a long valley, not a single spot. Distances are by road from AlUla town.",
    center: "AlUla town",
    points: [
      { name: "Hegra (Mada'in Salih)", km: "≈30 km north", pos: "top" },
      { name: "AlUla International Airport", km: "≈31 km south-east", pos: "bottom" },
      { name: "Madinah", km: "≈340 km south-east", pos: "corner" },
    ],
    note: "Many resorts sit in the valleys outside town, so send the exact hotel name.",
  },
  drop: {
    heading: "Where in AlUla?",
    intro: "From the Prophet's Mosque. The driver goes straight to the address you give.",
    cards: [
      { name: "AlUla Old Town", km: "≈339 km", text: "Mud-brick lanes under the fort, with cafés and small hotels nearby.", photo: "oldTown" as AlPk },
      { name: "Elephant Rock area", km: "≈337–344 km", text: "The famous elephant-shaped rock, with resorts and seating around it.", photo: "elephant" as AlPk },
      { name: "Valley resorts", km: "send the address", text: "Camps and resorts in the canyons around Wadi Ashar and beyond.", photo: "wadi" as AlPk },
      { name: "AlUla International Airport (ULH)", km: "≈324–334 km", text: "Flying out of AlUla? Send the flight time and we plan back from it.", photo: "station" as AlPk },
    ],
  },
  plan: {
    heading: "Planning your AlUla visit",
    items: [
      { t: "Hegra is by tour", text: "Hegra is visited on ticketed tours booked through Experience AlUla. Book your slot before you travel, then tell us where to drop you." },
      { t: "Stay a night or two", text: "AlUla rewards slow visits. The driver doesn't stay over, so book the ride back to Madinah, or onward, as a separate trip." },
      { t: "Leave early", text: "Setting off after Fajr puts you in AlUla by late morning, with the afternoon light on the cliffs." },
      { t: "Coming from Umrah?", text: "Many visitors add AlUla after Madinah. There's no miqat on this road; you're heading away from Makkah." },
    ],
    source: AL_EXPERIENCE,
  },
  road: {
    heading: "The road north-west",
    text: "Out of Madinah on the Tabuk road, past the city's northern edge, then a long, quiet desert drive with fuel stations spaced along the way. In the last hour the land changes: sandstone outcrops rise either side, and the green line of palms in Wadi al-Qura leads you into AlUla. Stop whenever you like for prayer, coffee or the view.",
    photo: "valley" as AlPk,
  },
  checklist: {
    heading: "Before you leave Madinah",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Madinah hotel and the AlUla hotel or resort name",
      "Your Hegra tour time, if you have one",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Water and snacks for the long middle stretch",
      "Book the return or onward ride separately",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/alula-to-madinah", label: "AlUla to Madinah", photo: "plaza" as AlPk },
      { href: "/routes/alula-airport-to-madinah", label: "AlUla Airport to Madinah", photo: "medDusk" as AlPk },
      { href: "/routes/tabuk-to-alula", label: "Tabuk to AlUla", photo: "hegra" as AlPk },
      { href: "/ziyarat-taxi-service", label: "Madinah Ziyarat", photo: "quba" as AlPk },
    ],
    chips: [
      { href: "/taxi-service/alula", label: "AlUla taxi" },
      { href: "/taxi-service/madinah", label: "Madinah taxi" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/distance/madinah-to-alula-distance", label: "Madinah to AlUla distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Madinah hotel, AlUla hotel or resort, date, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or ask us for a larger car." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 800." },
    { title: "Travel", text: "Hotel to hotel, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Madinah to AlUla Car", text: "Send your Madinah hotel, your AlUla hotel or resort, the date, and how many passengers and bags. We reply with your car and price." },
};

export const MAL_FAQS: Faq[] = [
  { question: "How much is a taxi from Madinah to AlUla?", answer: "From SAR 800 for a sedan (up to 3 passengers), one way for the whole car. Ask us for a larger car for families and groups. We confirm your exact price when you book." },
  { question: "How far is AlUla from Madinah?", answer: "About 340 km by road from the Prophet's Mosque to AlUla town, roughly 3½–4 hours of driving plus stops." },
  { question: "Can you drop us at our resort outside AlUla town?", answer: "Yes. Many resorts are in the valleys around AlUla; send the exact name or a location pin." },
  { question: "Can you take us to Hegra?", answer: "Hegra is about 30 km north of AlUla town and is visited on ticketed tours booked through Experience AlUla. Book your tour first, then tell us where to drop you." },
  { question: "Will the driver wait while we visit AlUla?", answer: "The driver doesn't stay overnight. Book the ride back to Madinah, or onward, as a separate trip on the day you need it." },
  { question: "Is there a miqat on the way?", answer: "No. The miqat applies when you travel towards Makkah for Umrah; this road goes away from Makkah." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run early in the morning?", answer: "Yes, 24 hours a day. Many people leave after Fajr to reach AlUla by late morning." },
];

export const MAL_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Madinah to AlUla. My hotel and date:",
  waLabel: "Prefer WhatsApp?",
  k: { glance: "AlUla", drop: "Drop-off", plan: "Planning", road: "The road", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Madinah to AlUla questions",
  form: { serviceType: "Intercity Transfer", route: "Madinah to AlUla", pickup: "Madinah", dropoff: "AlUla", message: "Madinah hotel, AlUla hotel or resort, passengers, bags, child seats" },
};

export const MAL_UI_AR: typeof MAL_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من المدينة المنورة إلى العلا. الفندق والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { glance: "العلا", drop: "التوصيل", plan: "التخطيط", road: "الطريق", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من المدينة إلى العلا",
  form: { serviceType: "نقل بين المدن", route: "Madinah to AlUla", pickup: "Madinah", dropoff: "AlUla", message: "فندقك في المدينة، الفندق أو المنتجع في العلا، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const MAL_AR: typeof MAL = {
  h1: "من المدينة المنورة إلى العلا بسيارة خاصة",
  kicker: "من مدينة النبي ﷺ إلى مدينة الصخور",
  intro:
    "انتهت أيامك في المدينة، ووديان العلا الرملية على بعد صباح واحد بالسيارة. تستلمك سيارة خاصة من فندقك في المدينة وتقطع بك نحو 340 كم شمالًا غربًا حتى فندقك أو منتجعك في العلا. من 800 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من المدينة المنورة إلى العلا نحو 340 كم بالطريق من المسجد النبوي إلى بلدة العلا، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات. يتجه الطريق شمالًا على طريق المدينة تبوك، ثم شمالًا غربًا عبر صحراء مفتوحة حتى وادي القرى والعلا. سعر السيارة السيدان حتى 3 ركاب من 800 ريال للاتجاه الواحد وللسيارة كاملة، واسألنا عن سيارة أكبر. والحِجر، المدينة النبطية، على بعد نحو 30 كم شمال بلدة العلا، وتُزار بجولات بتذاكر. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "800 ريال", note: "سيدان، للسيارة كاملة · السيارات الأكبر عند الطلب" },
  formTitle: "اعرف سعر رحلتك من المدينة إلى العلا",
  glance: {
    heading: "العلا في لمحة",
    intro: "العلا وادٍ طويل وليست نقطة واحدة. المسافات بالطريق من بلدة العلا.",
    center: "بلدة العلا",
    points: [
      { name: "الحِجر (مدائن صالح)", km: "نحو 30 كم شمالًا", pos: "top" },
      { name: "مطار العلا الدولي", km: "نحو 31 كم جنوبًا شرقًا", pos: "bottom" },
      { name: "المدينة المنورة", km: "نحو 340 كم جنوبًا شرقًا", pos: "corner" },
    ],
    note: "كثير من المنتجعات في الأودية خارج البلدة، فأرسل اسم الفندق بالضبط.",
  },
  drop: {
    heading: "إلى أين في العلا؟",
    intro: "من المسجد النبوي. يتجه السائق مباشرة إلى العنوان الذي تعطيه.",
    cards: [
      { name: "البلدة القديمة في العلا", km: "نحو 339 كم", text: "أزقة من الطين تحت القلعة، وحولها مقاهٍ وفنادق صغيرة.", photo: "oldTown" },
      { name: "منطقة جبل الفيل", km: "من 337 إلى 344 كم", text: "الصخرة الشهيرة على شكل فيل، وحولها منتجعات وجلسات.", photo: "elephant" },
      { name: "منتجعات الأودية", km: "أرسل العنوان", text: "مخيمات ومنتجعات في الأودية حول وادي عشار وما بعده.", photo: "wadi" },
      { name: "مطار العلا الدولي (ULH)", km: "من 324 إلى 334 كم", text: "مسافر من العلا؟ أرسل موعد رحلتك ونخطط بالرجوع منه.", photo: "station" },
    ],
  },
  plan: {
    heading: "تخطيط زيارتك للعلا",
    items: [
      { t: "الحِجر بجولة", text: "تُزار الحِجر بجولات بتذاكر تُحجز عبر Experience AlUla. احجز موعدك قبل السفر، ثم أخبرنا أين نوصلك." },
      { t: "ابقَ ليلة أو ليلتين", text: "العلا تستحق زيارة متمهلة. والسائق لا يبيت، فاحجز العودة إلى المدينة أو المشوار التالي رحلة منفصلة." },
      { t: "انطلق مبكرًا", text: "الانطلاق بعد الفجر يوصلك إلى العلا قبل الظهر، مع ضوء العصر على الجروف." },
      { t: "قادم من العمرة؟", text: "يضيف كثير من الزوار العلا بعد المدينة. ولا ميقات على هذا الطريق، فأنت تبتعد عن مكة." },
    ],
    source: AL_EXPERIENCE,
  },
  road: {
    heading: "الطريق شمالًا غربًا",
    text: "تخرج من المدينة على طريق تبوك، مرورًا بطرفها الشمالي، ثم طريق صحراوي طويل هادئ تتوزع عليه محطات الوقود. وفي الساعة الأخيرة تتغير الأرض: ترتفع صخور الحجر الرملي على الجانبين، ويقودك خط النخيل الأخضر في وادي القرى إلى العلا. توقف متى شئت للصلاة أو القهوة أو المنظر.",
    photo: "valley",
  },
  checklist: {
    heading: "قبل مغادرة المدينة",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "فندقك في المدينة واسم الفندق أو المنتجع في العلا",
      "موعد جولة الحِجر، إن كان لديك",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "ماء ووجبات خفيفة للمرحلة الوسطى الطويلة",
      "احجز العودة أو المشوار التالي منفصلًا",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/alula-to-madinah", label: "من العلا إلى المدينة", photo: "plaza" },
      { href: "/routes/alula-airport-to-madinah", label: "من مطار العلا إلى المدينة", photo: "medDusk" },
      { href: "/routes/tabuk-to-alula", label: "من تبوك إلى العلا", photo: "hegra" },
      { href: "/ziyarat-taxi-service", label: "الزيارات في المدينة", photo: "quba" },
    ],
    chips: [
      { href: "/taxi-service/alula", label: "تاكسي العلا" },
      { href: "/taxi-service/madinah", label: "تاكسي المدينة" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/distance/madinah-to-alula-distance", label: "المسافة من المدينة إلى العلا" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "فندقك في المدينة، والفندق أو المنتجع في العلا، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو اسألنا عن سيارة أكبر." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 800 ريال." },
    { title: "سافر", text: "من الفندق إلى الفندق، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من المدينة إلى العلا", text: "أرسل فندقك في المدينة، والفندق أو المنتجع في العلا، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const MAL_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من المدينة المنورة إلى العلا؟", answer: "من 800 ريال للسيدان (حتى 3 ركاب)، للاتجاه الواحد وللسيارة كاملة. واسألنا عن سيارة أكبر للعائلات والمجموعات. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد العلا عن المدينة المنورة؟", answer: "نحو 340 كم بالطريق من المسجد النبوي إلى بلدة العلا، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات." },
  { question: "هل توصلوننا إلى منتجعنا خارج بلدة العلا؟", answer: "نعم. كثير من المنتجعات في الأودية حول العلا؛ أرسل الاسم بالضبط أو موقعًا على الخريطة." },
  { question: "هل توصلوننا إلى الحِجر؟", answer: "تقع الحِجر على بعد نحو 30 كم شمال بلدة العلا، وتُزار بجولات بتذاكر تُحجز عبر Experience AlUla. احجز جولتك أولًا، ثم أخبرنا أين نوصلك." },
  { question: "هل ينتظر السائق ونحن نزور العلا؟", answer: "السائق لا يبيت. احجز العودة إلى المدينة أو المشوار التالي رحلة منفصلة في اليوم الذي تحتاجه." },
  { question: "هل يوجد ميقات في الطريق؟", answer: "لا. الميقات لمن يتجه إلى مكة للعمرة، وهذا الطريق يبتعد عن مكة." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون في الصباح الباكر؟", answer: "نعم، على مدار الساعة. وكثيرون ينطلقون بعد الفجر ليصلوا إلى العلا قبل الظهر." },
];
