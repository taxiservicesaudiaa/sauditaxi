import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";

/**
 * /routes/jeddah-airport-to-madinah and its Arabic page — copy for components/routes/JedMadinahRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: what it costs, and what the Umrah airport-parking
 * supplement adds; what happens after I land and where I meet the driver; which terminal; how far and how long;
 * car or the train from the airport station; where in Madinah you drop me. The city page (/routes/jeddah-to-madinah)
 * covers Jeddah pickups, the road map and "Madinah first"; FAQs do not repeat between the two.
 *
 * PRICES (data/route-vehicle-fares.ts; partner rate sheet Dec 2026, Jeddah ⇄ Madinah, airport = city): Camry 350 ·
 *   Hyundai Staria/H1 van 450 · Toyota Fortuner 600 · GMC Yukon 1,000. SAR, whole car, one way, starting prices.
 *   Umrah travellers collected at Jeddah Airport add 90 SAR airport parking; other travellers pay the fare shown.
 * JED (owner): pickup at the airport; NOT confirmed: flight tracking, name board, arrivals-hall meeting, free waiting,
 *   luggage help. The meeting point is confirmed individually. 24/7; stops on request; no overnight stays.
 * Routing (OSRM, 11 Dec 2026) KAIA Terminal 1 (21.6673, 39.1712) → Prophet's Mosque 397.4 km / 4.6 h free-flow:
 *   Haramain road (Route 5) from km 6, Highway 5 north from km 24, link road near Thuwal at km 81, Hijrah road
 *   (Route 15) from km 94. No toll sections. Terminals: T4 (former South Terminal) opened in phases from Sep 2026 and
 *   North Terminal flights moved in Oct 2026 (Khaleej Times, Gulf News, Saudi Gazette); no airline mapping published.
 * NOT stated: fixed prices, flight tracking, meet-and-greet, waiting time, luggage help, immigration times, train
 *   times or fares, English-speaking drivers.
 */

export const JAM_PATH = "/routes/jeddah-airport-to-madinah";
export const JAM_REVIEWED = "2026-12-11";

export const JAM_PHOTOS = {
  hero: JPORT_PHOTOS.t1,
  aquarium: JED_PHOTOS.aquarium,
  hajj: { ...JEDDAH_PHOTOS.airport, w: 1600, h: 1195 },
  station: JED_PHOTOS.station,
  gate: MP.nabawiGate,
  plaza: MED_PHOTOS.plaza,
  aerial: MED_PHOTOS.aerial,
};

export const JAM = {
  h1: "Jeddah Airport to Madinah by Private Car",
  kicker: "Landing at JED · straight to Madinah",
  summary:
    "Jeddah Airport to Madinah is about 397 km by road from Terminal 1 of King Abdulaziz International Airport to the Prophet's Mosque, around 4½ hours of driving. A private car costs from SAR 350 one way for a Toyota Camry (whole car), SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon; Umrah travellers collected at the airport add SAR 90 for airport parking. Available 24/7, with the meeting point confirmed with you before you fly.",
  intro:
    "You land in Jeddah, your hotel is in Madinah. Send us your flight and we'll have a car for your group and your bags, with the meeting point agreed before you travel.",
  price: { label: "From", value: "SAR 350", note: "Toyota Camry · whole car · one way" },
  umrahChip: "Umrah travellers: + SAR 90 airport parking",
  formTitle: "Get your price from Jeddah Airport",
  fareTable: {
    heading: "Your fare, with and without airport parking",
    intro: "Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking. Everyone else pays the starting fare.",
    th: { car: "Car", seats: "Seats", fare: "From", umrah: "Umrah travellers, from" },
    rows: [
      { car: "Toyota Camry", seats: "3", fare: "SAR 350", umrah: "SAR 440" },
      { car: "Hyundai Staria or H1", seats: "7", fare: "SAR 450", umrah: "SAR 540" },
      { car: "Toyota Fortuner", seats: "5", fare: "SAR 600", umrah: "SAR 690" },
      { car: "GMC Yukon", seats: "7", fare: "SAR 1,000", umrah: "SAR 1,090" },
    ],
    note: "Prices are for the whole car, one way. We confirm your exact price when you book.",
  },
  landing: {
    heading: "From the plane to your hotel",
    items: [
      { title: "Before you fly", text: "Send your flight number, landing time, terminal, Madinah hotel, passengers and bags. We confirm the car, the price and where you'll meet the driver." },
      { title: "Land and collect your bags", text: "Go through passport control and baggage reclaim at your own pace." },
      { title: "Message us on WhatsApp", text: "Let us know you've landed. If your flight changes, tell us as soon as you know." },
      { title: "Meet the driver", text: "At the meeting point agreed with you for your terminal." },
      { title: "On the road", text: "About 397 km, around 4½ hours. The driver stops whenever you ask." },
      { title: "Your hotel in Madinah", text: "Drop-off at your hotel, or the nearest point a car can reach." },
    ],
  },
  terminals: {
    heading: "Check your arrival terminal",
    text: "Jeddah Airport has several passenger terminals, and airlines moved between them during 2026: Terminal 4 began opening in September and the North Terminal's flights moved in October. Your airline can tell you which terminal you land at. Send it to us with your flight number so the meeting point is right.",
    items: [
      { name: "Terminal 1", photo: "aquarium" as const },
      { name: "Hajj and Umrah terminals", photo: "hajj" as const },
    ],
    source: { href: "https://www.kaia.sa", label: "King Abdulaziz International Airport (official)" },
  },
  train: {
    heading: "The train from the airport, or a car?",
    text: "The Haramain High Speed Railway has a station at Jeddah Airport with trains to Madinah. Madinah station is about 9 km from the Prophet's Mosque, so you'd need another ride to your hotel at the other end. A car takes you, your family and your bags from the terminal to the hotel in one go.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official)" },
  },
  arrive: {
    heading: "Where in Madinah",
    items: [
      { name: "Central Area hotels", km: "≈397 km", photo: "gate" as const, text: "Around the Prophet's Mosque. If a car can't reach your entrance, we agree the nearest drop-off point." },
      { name: "Elsewhere in Madinah", km: "", photo: "aerial" as const, text: "Hotels, flats and homes anywhere in the city. Send the exact address." },
    ],
  },
  tired: {
    heading: "After a long flight",
    items: [
      "Ask for a stop for food or prayer whenever you need one.",
      "Families with small children: request child seats when you book.",
      "Lots of luggage after a long trip? The van or the GMC Yukon takes up to 7 people with bags.",
      "Landing late at night is fine: we work 24/7.",
    ],
  },
  related:
    "Starting in Jeddah city instead? See [Jeddah to Madinah](/routes/jeddah-to-madinah). Flying home later from Jeddah? Book [Madinah to Jeddah Airport](/routes/madinah-to-jeddah-airport). Going on to Makkah from Madinah? See [Madinah to Makkah](/routes/madinah-to-makkah). More about arriving at JED on our [Jeddah Airport transfers](/airport-transfer/jeddah-airport) page, and for Madinah itself, [Ziyarat tours](/ziyarat-taxi-service).",
  steps: [
    { title: "Send your flight", text: "Flight number, landing time, terminal and your Madinah hotel." },
    { title: "Choose the car", text: "From SAR 350 for a sedan to SAR 1,000 for a GMC Yukon." },
    { title: "Get the price", text: "We confirm the car, the meeting point and your price." },
    { title: "Travel", text: "Meet the driver after landing and drive to Madinah." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Car from Jeddah Airport to Madinah", text: "Send your flight number, landing time, terminal, Madinah hotel, passengers and bags. We reply with your car, meeting point and price." },
};

export const JAM_FAQS: Faq[] = [
  { question: "How much is a car from Jeddah Airport to Madinah?", answer: "From SAR 350 one way for a Toyota Camry, SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. Umrah travellers collected at the airport add SAR 90 for airport parking. Prices are for the whole car." },
  { question: "Who pays the SAR 90 airport parking?", answer: "Umrah travellers we collect at Jeddah Airport. Other travellers pay the fare shown." },
  { question: "Where do I meet the driver?", answer: "At a meeting point we agree with you before you fly, based on your terminal. Send us your flight number and terminal when you book." },
  { question: "What if my flight is delayed?", answer: "Tell us on WhatsApp as soon as you know the new landing time and we rearrange the pickup. We work 24/7." },
  { question: "How far is Madinah from Jeddah Airport?", answer: "About 397 km by road from Terminal 1 to the Prophet's Mosque, around 4½ hours of driving before stops." },
  { question: "Which terminal will I land at?", answer: "Your airline tells you. Airlines moved between Jeddah Airport's terminals during 2026, so check shortly before you fly and send us the terminal." },
  { question: "Can I take the train from the airport instead?", answer: "Yes, the Haramain railway has a station at Jeddah Airport. Madinah station is about 9 km from the Prophet's Mosque, so you'd need a ride to your hotel from there." },
  { question: "Do we need ihram if we go to Madinah first?", answer: "Pilgrims who go to Madinah first usually put on ihram later, at Dhul Hulaifah on the road from Madinah to Makkah." },
];

export const JAM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I need a car from Jeddah Airport to Madinah. Flight number, landing time, terminal, Madinah hotel and passengers:",
  waLabel: "Prefer WhatsApp?",
  k: { fares: "Prices", landing: "After you land", terminals: "Terminals", train: "Car or train", arrive: "Drop-off", tired: "Good to know", related: "Related trips", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah Airport to Madinah questions",
  relatedTitle: "Other trips you might need",
  form: { serviceType: "Airport Transfer", route: "Jeddah Airport to Madinah", pickup: "Jeddah Airport (JED)", dropoff: "Madinah", message: "Flight number, landing time, terminal, Madinah hotel, passengers, bags, child seats, Umrah trip?" },
};

export const JAM_UI_AR: typeof JAM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أحتاج سيارة من مطار جدة إلى المدينة المنورة. رقم الرحلة ووقت الوصول والصالة والفندق في المدينة وعدد الركاب:",
  waLabel: "تفضّل واتساب؟",
  k: { fares: "الأسعار", landing: "بعد الوصول", terminals: "الصالات", train: "سيارة أم قطار", arrive: "الوصول", tired: "معلومات مفيدة", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار جدة إلى المدينة المنورة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  form: { serviceType: "نقل المطار", route: "Jeddah Airport to Madinah", pickup: "Jeddah Airport (JED)", dropoff: "Madinah", message: "رقم الرحلة، وقت الوصول، الصالة، فندقك في المدينة، عدد الركاب، الحقائب، مقاعد الأطفال، هل الرحلة للعمرة؟" },
};

export const JAM_PHOTOS_AR: typeof JAM_PHOTOS = {
  hero: { ...JAM_PHOTOS.hero, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  aquarium: { ...JAM_PHOTOS.aquarium, alt: "حوض الأسماك الأسطواني الكبير داخل الصالة 1 في مطار الملك عبدالعزيز الدولي", caption: "داخل الصالة 1 في مطار جدة" },
  hajj: { ...JAM_PHOTOS.hajj, alt: "حجاج يسيرون بحقائبهم تحت المظلات الخيمية البيضاء في صالة الحجاج بمطار الملك عبدالعزيز الدولي", caption: "صالة الحجاج في مطار الملك عبدالعزيز الدولي" },
  station: { ...JAM_PHOTOS.station, alt: "السقف الأبيض المضلع وصالة محطة قطار الحرمين في مطار جدة", caption: "محطة قطار الحرمين في مطار جدة" },
  gate: { ...JAM_PHOTOS.gate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  plaza: { ...JAM_PHOTOS.plaza, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  aerial: { ...JAM_PHOTOS.aerial, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
};

export const JAM_AR: typeof JAM = {
  h1: "من مطار جدة إلى المدينة المنورة بسيارة خاصة",
  kicker: "الوصول إلى مطار جدة · مباشرة إلى المدينة",
  summary:
    "المسافة من مطار جدة إلى المدينة المنورة نحو 397 كم بالطريق من الصالة 1 في مطار الملك عبدالعزيز الدولي إلى المسجد النبوي، أي قرابة 4 ساعات ونصف من القيادة. تبدأ أسعار السيارة الخاصة من 350 ريالًا للاتجاه الواحد لتويوتا كامري (السيارة كاملة)، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن، ويُضاف لمسافري العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار. متاحون على مدار الساعة، ونتفق معك على نقطة اللقاء قبل سفرك.",
  intro:
    "تصل إلى جدة وفندقك في المدينة المنورة. أرسل لنا بيانات رحلتك وسنجهز سيارة لمجموعتك وحقائبك، مع الاتفاق على نقطة اللقاء قبل سفرك.",
  price: { label: "يبدأ من", value: "350 ريالًا", note: "تويوتا كامري · السيارة كاملة · اتجاه واحد" },
  umrahChip: "لمسافري العمرة: + 90 ريالًا رسوم موقف المطار",
  formTitle: "اطلب سعر رحلتك من مطار جدة",
  fareTable: {
    heading: "سعرك مع رسوم موقف المطار ومن دونها",
    intro: "يُضاف لمسافري العمرة الذين نستقبلهم في مطار جدة 90 ريالًا رسوم موقف المطار، وباقي المسافرين يدفعون السعر المبدئي.",
    th: { car: "السيارة", seats: "المقاعد", fare: "يبدأ من", umrah: "لمسافري العمرة، يبدأ من" },
    rows: [
      { car: "تويوتا كامري", seats: "3", fare: "350 ريالًا", umrah: "440 ريالًا" },
      { car: "هيونداي ستاريا أو H1", seats: "7", fare: "450 ريالًا", umrah: "540 ريالًا" },
      { car: "تويوتا فورتشنر", seats: "5", fare: "600 ريال", umrah: "690 ريالًا" },
      { car: "جي إم سي يوكن", seats: "7", fare: "1,000 ريال", umrah: "1,090 ريالًا" },
    ],
    note: "الأسعار للسيارة كاملة واتجاه واحد، ونؤكد لك السعر النهائي عند الحجز.",
  },
  landing: {
    heading: "من الطائرة إلى فندقك",
    items: [
      { title: "قبل السفر", text: "أرسل رقم الرحلة ووقت الوصول والصالة وفندقك في المدينة وعدد الركاب والحقائب. نؤكد لك السيارة والسعر ومكان لقاء السائق." },
      { title: "الوصول واستلام الحقائب", text: "أنهِ إجراءات الجوازات واستلام الأمتعة دون استعجال." },
      { title: "راسلنا عبر واتساب", text: "أخبرنا بوصولك، وإن تغير موعد رحلتك فأبلغنا فور علمك." },
      { title: "لقاء السائق", text: "في نقطة اللقاء المتفق عليها لصالتك." },
      { title: "على الطريق", text: "نحو 397 كم، قرابة 4 ساعات ونصف، ويتوقف السائق متى طلبت." },
      { title: "فندقك في المدينة", text: "التوصيل إلى فندقك أو أقرب نقطة تصل إليها السيارة." },
    ],
  },
  terminals: {
    heading: "تحقق من صالة وصولك",
    text: "في مطار جدة عدة صالات للمسافرين، وقد انتقلت شركات طيران بينها خلال 2026: بدأ تشغيل الصالة 4 في سبتمبر ونُقلت رحلات الصالة الشمالية في أكتوبر. شركة الطيران تخبرك بصالة وصولك، فأرسلها لنا مع رقم الرحلة لتكون نقطة اللقاء صحيحة.",
    items: [
      { name: "الصالة 1", photo: "aquarium" },
      { name: "صالات الحج والعمرة", photo: "hajj" },
    ],
    source: { href: "https://www.kaia.sa", label: "مطار الملك عبدالعزيز الدولي (الموقع الرسمي)" },
  },
  train: {
    heading: "القطار من المطار أم السيارة؟",
    text: "لقطار الحرمين السريع محطة في مطار جدة تنطلق منها القطارات إلى المدينة المنورة. وتبعد محطة المدينة نحو 9 كم عن المسجد النبوي، فتحتاج إلى وسيلة أخرى إلى فندقك. أما السيارة فتنقلك مع عائلتك وحقائبك من الصالة إلى الفندق مباشرة.",
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  arrive: {
    heading: "إلى أين في المدينة المنورة",
    items: [
      { name: "فنادق المنطقة المركزية", km: "نحو 397 كم", photo: "gate", text: "حول المسجد النبوي. إن تعذر وصول السيارة إلى المدخل نتفق معك على أقرب نقطة نزول." },
      { name: "في أي مكان آخر بالمدينة", km: "", photo: "aerial", text: "الفنادق والشقق والمنازل في أنحاء المدينة. أرسل العنوان بدقة." },
    ],
  },
  tired: {
    heading: "بعد رحلة طيران طويلة",
    items: [
      "اطلب التوقف للطعام أو الصلاة متى احتجت.",
      "للعائلات مع أطفال صغار: اطلب مقاعد الأطفال عند الحجز.",
      "حقائب كثيرة بعد سفر طويل؟ الفان أو جي إم سي يوكن يتسع حتى 7 أشخاص مع الحقائب.",
      "الوصول في وقت متأخر من الليل لا مشكلة فيه: نعمل على مدار الساعة.",
    ],
  },
  related:
    "تبدأ من مدينة جدة بدلًا من المطار؟ راجع [من جدة إلى المدينة المنورة](/routes/jeddah-to-madinah). ستغادر لاحقًا من جدة؟ احجز [من المدينة إلى مطار جدة](/routes/madinah-to-jeddah-airport). متجه إلى مكة بعد المدينة؟ راجع [من المدينة إلى مكة](/routes/madinah-to-makkah). ولمزيد عن الوصول إلى مطار جدة راجع [التوصيل من مطار جدة وإليه](/airport-transfer/jeddah-airport)، وفي المدينة [جولات الزيارات](/ziyarat-taxi-service).",
  steps: [
    { title: "أرسل بيانات رحلتك", text: "رقم الرحلة ووقت الوصول والصالة وفندقك في المدينة." },
    { title: "اختر السيارة", text: "من 350 ريالًا للسيدان حتى 1,000 ريال لجي إم سي يوكن." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ونقطة اللقاء والسعر." },
    { title: "انطلق", text: "التقِ بالسائق بعد الوصول وانطلق إلى المدينة." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار جدة إلى المدينة المنورة", text: "أرسل رقم الرحلة ووقت الوصول والصالة وفندقك في المدينة وعدد الركاب والحقائب. نرد عليك بالسيارة ونقطة اللقاء والسعر." },
};

export const JAM_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة من مطار جدة إلى المدينة المنورة؟", answer: "يبدأ من 350 ريالًا للاتجاه الواحد لتويوتا كامري، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. ويُضاف لمسافري العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار. الأسعار للسيارة كاملة." },
  { question: "من يدفع رسوم موقف المطار البالغة 90 ريالًا؟", answer: "مسافرو العمرة الذين نستقبلهم في مطار جدة. أما باقي المسافرين فيدفعون السعر الظاهر." },
  { question: "أين ألتقي بالسائق؟", answer: "في نقطة لقاء نتفق عليها معك قبل سفرك حسب صالتك. أرسل لنا رقم الرحلة والصالة عند الحجز." },
  { question: "ماذا لو تأخرت رحلتي؟", answer: "أخبرنا عبر واتساب فور معرفتك بموعد الوصول الجديد ونعيد ترتيب الاستلام. نعمل على مدار الساعة." },
  { question: "كم تبعد المدينة المنورة عن مطار جدة؟", answer: "نحو 397 كم بالطريق من الصالة 1 إلى المسجد النبوي، أي قرابة 4 ساعات ونصف من القيادة قبل التوقفات." },
  { question: "في أي صالة سأصل؟", answer: "تخبرك بذلك شركة الطيران. انتقلت شركات طيران بين صالات مطار جدة خلال 2026، فتحقق قبل السفر بقليل وأرسل لنا الصالة." },
  { question: "هل يمكنني ركوب القطار من المطار بدلًا من ذلك؟", answer: "نعم، لقطار الحرمين محطة في مطار جدة. وتبعد محطة المدينة نحو 9 كم عن المسجد النبوي، فتحتاج إلى وسيلة من هناك إلى فندقك." },
  { question: "هل نحتاج إلى الإحرام إن ذهبنا إلى المدينة أولًا؟", answer: "من يذهب إلى المدينة أولًا يُحرم عادةً لاحقًا من ذي الحليفة على طريق المدينة إلى مكة." },
];
