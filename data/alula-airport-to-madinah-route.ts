import type { Faq } from "@/data/faqs";
import { AL_PHOTOS, AL_PHOTOS_AR, type AlPk } from "@/data/madinah-alula-shared";

/**
 * /routes/alula-airport-to-madinah and its Arabic page: copy for components/routes/UlhMadinahRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: you've flown into AlUla and Madinah is next. Flip cards for the six steps from landing to the
 * Prophet's Mosque, the meeting point agreed on WhatsApp (no flight tracking, name boards or meet-and-greet; the old
 * page's "meet-and-greet", "flight tracking" and "fixed price" are gone), drop-offs in Madinah, MED as the alternative,
 * fares, a checklist and links. Facts and sources: data/madinah-alula-shared.ts.
 */

export const ULM_PATH = "/routes/alula-airport-to-madinah";
export const ULM_REVIEWED = "2026-12-13";
export const ULM_PHOTOS = AL_PHOTOS;
export const ULM_PHOTOS_AR = AL_PHOTOS_AR;

export const ULM = {
  h1: "AlUla Airport to Madinah Transfer",
  kicker: "ULH arrivals → the Prophet's city",
  intro:
    "Your flight has landed at AlUla International Airport and Madinah is where you're heading. A private car takes you from the terminal about 330 km south-east to your hotel near the Prophet's Mosque. From SAR 800 for the whole car.",
  summary:
    "AlUla International Airport (ULH) to Madinah is about 325–335 km by road to the Prophet's Mosque, roughly 3½–4 hours of driving plus stops. The airport is about 31 km south-east of AlUla town, so the car heads straight for the Madinah road without going into AlUla. A private sedan for up to 3 passengers costs from SAR 800, one way for the whole car; ask us for a larger car. The meeting point is agreed with you on WhatsApp before you fly, and we run 24 hours a day.",
  price: { label: "From", value: "SAR 800", note: "sedan, whole car · larger cars on request" },
  formTitle: "Send your flight, get your price",
  flip: {
    heading: "From the runway to the Prophet's Mosque",
    intro: "Hover over or tap each card to turn it over.",
    cards: [
      { t: "Land at ULH", back: "Switch your phone on and send us a WhatsApp message to say you've landed." },
      { t: "Collect your bags", back: "Collect your suitcases and keep the family together." },
      { t: "Meet your driver", back: "At the meeting point we agreed with you on WhatsApp before you flew." },
      { t: "Head south-east", back: "Straight onto the Madinah road, about 3½–4 hours with stops when you want." },
      { t: "Into Madinah", back: "The road joins the Tabuk–Madinah road and comes into the city from the north." },
      { t: "Your hotel", back: "To the door where cars are allowed, or the nearest open point near the Prophet's Mosque." },
    ],
  },
  drop: {
    heading: "Where in Madinah?",
    intro: "Road distance from AlUla International Airport, measured for this page.",
    rows: [
      { name: "The Central Area, Prophet's Mosque", km: "≈324–334 km", photo: "plaza" as AlPk },
      { name: "Quba and south Madinah", km: "a few km beyond the Central Area", photo: "quba" as AlPk },
      { name: "Uhud and north Madinah", km: "send the address", photo: "uhud" as AlPk },
    ],
    note: "Streets right by the Prophet's Mosque are often closed to cars; the driver stops at the nearest open point.",
  },
  med: {
    heading: "Flying into Madinah instead?",
    text: "If your ticket can land at Madinah's own airport (MED), the hotel is about 20 minutes away rather than 3½–4 hours. If AlUla was the point of the trip, landing at ULH and driving to Madinah afterwards lets you see both.",
    link: { href: "/airport-transfer/madinah-airport", label: "Madinah Airport transfers" },
    photo: "medDusk" as AlPk,
  },
  checklist: {
    heading: "Before you fly to AlUla",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Send your flight number and landing time",
      "Your Madinah hotel name",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Save our WhatsApp number for the day",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/alula-to-madinah", label: "AlUla to Madinah", photo: "oldTown" as AlPk },
      { href: "/routes/madinah-to-alula", label: "Madinah to AlUla", photo: "valley" as AlPk },
      { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah", photo: "gate" as AlPk },
      { href: "/taxi-service/alula", label: "AlUla taxi", photo: "elephant" as AlPk },
    ],
    chips: [
      { href: "/taxi-service/madinah", label: "Madinah taxi" },
      { href: "/ziyarat-taxi-service", label: "Madinah Ziyarat" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, landing time, Madinah hotel, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or ask us for a larger car." },
    { title: "Get the price and meeting point", text: "We confirm the car, price (from SAR 800) and where to meet." },
    { title: "Land and go", text: "Straight to Madinah. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your AlUla Airport to Madinah Car", text: "Send your flight number, landing time, Madinah hotel, and how many passengers and bags. We reply with your car, price and meeting point." },
};

export const ULM_FAQS: Faq[] = [
  { question: "How much is a taxi from AlUla Airport to Madinah?", answer: "From SAR 800 for a sedan (up to 3 passengers), one way for the whole car. Ask us for a larger car. We confirm your exact price when you book." },
  { question: "How far is Madinah from AlUla Airport?", answer: "About 325–335 km by road to the Prophet's Mosque, roughly 3½–4 hours of driving plus stops." },
  { question: "Where do I meet the driver at AlUla Airport?", answer: "At a meeting point we agree with you on WhatsApp before you fly. Send your flight number and landing time when you book." },
  { question: "Do we have to go into AlUla town first?", answer: "No. The airport is about 31 km south-east of AlUla town, and the car heads straight for the Madinah road." },
  { question: "Can you drop us at our hotel by the Prophet's Mosque?", answer: "Where cars are allowed, yes. Streets right by the mosque are often closed to cars; then we stop at the nearest open point." },
  { question: "Is there a miqat on this road?", answer: "No. If you're going on to Makkah for Umrah, the Dhul Hulaifah miqat is on the Madinah–Makkah road, and we can stop there on that leg." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run for late flights?", answer: "Yes, 24 hours a day. Send your landing time and we plan around it." },
];

export const ULM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'm landing at AlUla Airport and need a car to Madinah. My flight number and landing time:",
  waLabel: "Prefer WhatsApp?",
  k: { flip: "After you land", drop: "Drop-off", med: "Other airport", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "AlUla Airport to Madinah questions",
  turn: "Turn over",
  form: { serviceType: "Airport Transfer", route: "AlUla Airport to Madinah", pickup: "AlUla Airport (ULH)", dropoff: "Madinah", message: "Flight number and landing time, Madinah hotel, passengers, bags, child seats" },
};

export const ULM_UI_AR: typeof ULM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، سأهبط في مطار العلا وأحتاج سيارة إلى المدينة المنورة. رقم رحلتي وموعد الهبوط:",
  waLabel: "تفضّل واتساب؟",
  k: { flip: "بعد الهبوط", drop: "التوصيل", med: "مطار آخر", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن التوصيل من مطار العلا إلى المدينة",
  turn: "اقلب البطاقة",
  form: { serviceType: "توصيل المطار", route: "AlUla Airport to Madinah", pickup: "AlUla Airport (ULH)", dropoff: "Madinah", message: "رقم الرحلة وموعد الهبوط، فندقك في المدينة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const ULM_AR: typeof ULM = {
  h1: "التوصيل من مطار العلا إلى المدينة المنورة",
  kicker: "صالة الوصول في مطار العلا ← مدينة النبي ﷺ",
  intro:
    "هبطت رحلتك في مطار العلا الدولي ووجهتك المدينة المنورة. تنقلك سيارة خاصة من الصالة نحو 330 كم جنوبًا شرقًا حتى فندقك قرب المسجد النبوي. من 800 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار العلا الدولي (ULH) إلى المدينة المنورة نحو 325 إلى 335 كم بالطريق حتى المسجد النبوي، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات. يقع المطار على بعد نحو 31 كم جنوب شرق بلدة العلا، فتتجه السيارة مباشرة إلى طريق المدينة دون دخول العلا. سعر السيارة السيدان حتى 3 ركاب من 800 ريال للاتجاه الواحد وللسيارة كاملة، واسألنا عن سيارة أكبر. نتفق معك على نقطة اللقاء عبر واتساب قبل سفرك، ونعمل على مدار الساعة.",
  price: { label: "من", value: "800 ريال", note: "سيدان، للسيارة كاملة · السيارات الأكبر عند الطلب" },
  formTitle: "أرسل رحلتك واعرف السعر",
  flip: {
    heading: "من المدرج إلى المسجد النبوي",
    intro: "مرّر المؤشر فوق كل بطاقة أو المسها لتقلبها.",
    cards: [
      { t: "الهبوط في مطار العلا", back: "شغّل هاتفك وأرسل لنا رسالة واتساب بأنك وصلت." },
      { t: "استلام الحقائب", back: "استلم حقائبك وأبقِ العائلة معًا." },
      { t: "لقاء السائق", back: "في نقطة اللقاء التي اتفقنا عليها معك عبر واتساب قبل سفرك." },
      { t: "جنوبًا شرقًا", back: "مباشرة إلى طريق المدينة، نحو 3 ساعات ونصف إلى 4 ساعات مع التوقف متى شئت." },
      { t: "إلى المدينة", back: "ينضم الطريق إلى طريق تبوك المدينة ويدخل المدينة من الشمال." },
      { t: "فندقك", back: "إلى الباب حيث يُسمح للسيارات، أو إلى أقرب نقطة مفتوحة قرب المسجد النبوي." },
    ],
  },
  drop: {
    heading: "إلى أين في المدينة؟",
    intro: "المسافة بالطريق من مطار العلا الدولي، قسناها لهذه الصفحة.",
    rows: [
      { name: "المنطقة المركزية، المسجد النبوي", km: "من 324 إلى 334 كم", photo: "plaza" },
      { name: "قباء وجنوب المدينة", km: "بضعة كيلومترات بعد المنطقة المركزية", photo: "quba" },
      { name: "أحد وشمال المدينة", km: "أرسل العنوان", photo: "uhud" },
    ],
    note: "الشوارع الملاصقة للمسجد النبوي كثيرًا ما تُغلق أمام السيارات؛ يتوقف السائق عند أقرب نقطة مفتوحة.",
  },
  med: {
    heading: "تهبط في المدينة بدل ذلك؟",
    text: "إن كانت تذكرتك تسمح بالهبوط في مطار المدينة نفسه (MED)، فالفندق على بعد نحو 20 دقيقة بدل 3 ساعات ونصف إلى 4 ساعات. وإن كانت العلا هدف الرحلة، فالهبوط في مطار العلا ثم القيادة إلى المدينة يتيح لك رؤية الاثنتين.",
    link: { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة" },
    photo: "medDusk",
  },
  checklist: {
    heading: "قبل سفرك إلى العلا",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "أرسل رقم رحلتك وموعد الهبوط",
      "اسم فندقك في المدينة",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "احفظ رقم واتساب الخاص بنا ليوم الوصول",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/alula-to-madinah", label: "من العلا إلى المدينة", photo: "oldTown" },
      { href: "/routes/madinah-to-alula", label: "من المدينة إلى العلا", photo: "valley" },
      { href: "/routes/madinah-to-makkah", label: "من المدينة إلى مكة", photo: "gate" },
      { href: "/taxi-service/alula", label: "تاكسي العلا", photo: "elephant" },
    ],
    chips: [
      { href: "/taxi-service/madinah", label: "تاكسي المدينة" },
      { href: "/ziyarat-taxi-service", label: "الزيارات في المدينة" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة وموعد الهبوط وفندقك في المدينة وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو اسألنا عن سيارة أكبر." },
    { title: "استلم السعر ونقطة اللقاء", text: "نؤكد لك السيارة والسعر (من 800 ريال) ومكان اللقاء." },
    { title: "اهبط وانطلق", text: "مباشرة إلى المدينة. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار العلا إلى المدينة", text: "أرسل رقم رحلتك وموعد الهبوط وفندقك في المدينة وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر ونقطة اللقاء." },
};

export const ULM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار العلا إلى المدينة المنورة؟", answer: "من 800 ريال للسيدان (حتى 3 ركاب)، للاتجاه الواحد وللسيارة كاملة. واسألنا عن سيارة أكبر. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد المدينة المنورة عن مطار العلا؟", answer: "نحو 325 إلى 335 كم بالطريق حتى المسجد النبوي، أي قرابة 3 ساعات ونصف إلى 4 ساعات من القيادة إضافة إلى التوقفات." },
  { question: "أين ألتقي بالسائق في مطار العلا؟", answer: "في نقطة لقاء نتفق عليها معك عبر واتساب قبل سفرك. أرسل رقم رحلتك وموعد الهبوط عند الحجز." },
  { question: "هل يجب أن ندخل بلدة العلا أولًا؟", answer: "لا. يقع المطار على بعد نحو 31 كم جنوب شرق بلدة العلا، وتتجه السيارة مباشرة إلى طريق المدينة." },
  { question: "هل توصلوننا إلى فندقنا قرب المسجد النبوي؟", answer: "حيث يُسمح للسيارات، نعم. والشوارع الملاصقة للمسجد كثيرًا ما تكون مغلقة؛ فنتوقف عند أقرب نقطة مفتوحة." },
  { question: "هل يوجد ميقات على هذا الطريق؟", answer: "لا. وإن كنت متجهًا بعدها إلى مكة للعمرة، فميقات ذي الحليفة على طريق المدينة مكة، ويمكننا التوقف عنده في ذلك المشوار." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون مع الرحلات المتأخرة؟", answer: "نعم، على مدار الساعة. أرسل موعد هبوطك ونخطط حوله." },
];
