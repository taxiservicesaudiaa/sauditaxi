import type { Faq } from "@/data/faqs";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";
import { DMB_PHOTOS, DMB_PHOTOS_AR } from "@/data/dammam-airport-to-bahrain-route";

/**
 * /routes/dammam-airport-to-khobar and its Arabic page: copy for components/routes/DmmKhobarRouteView.tsx (rebuilt
 * 14 Dec 2026). Angle: landing at King Fahd International Airport (DMM) and going to a door in Al Khobar or Dhahran.
 * A distance ladder of districts, the arrival in three steps, fares, a Bahrain note that links the existing page, a
 * checklist with the ride back to the airport, and links.
 *
 * PRICES: data/route-vehicle-fares.ts: sedan (Camry, up to 3) from SAR 200, Toyota Fortuner (up to 5) from SAR 250.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. No meet-and-greet, flight
 * tracking or free-waiting claims (the old page's "meet-and-greet" and "driver tracks your flight" were removed, and
 * its "35 km / 30 min" was wrong).
 * Routing (OSRM, 14 Dec 2026; coordinates from OpenStreetMap Nominatim): King Fahd International Airport (26.4689,
 *   49.7968) → central Khobar, Al Khobar Al Shamaliyah (26.2911, 50.2143) 56.9 km 45 min; reverse 57.9 km 43 min.
 *   → Ithra, Dhahran (26.3358, 50.1203) 45.9 km 36 min · → KFUPM (26.3063, 50.1520) 51.1 km 39 min · → Ar Rakah
 *   (26.3508, 50.2014) 52.7 km 44 min · → Al Aqrabiyah (26.2950, 50.1924) 55.1 km 42 min · → Ath Thuqbah (26.2730,
 *   50.1928) 55.3 km 42 min · → Khobar Water Tower, Corniche (26.3077, 50.2318) 58.5 km 46 min · → Al Aziziyah
 *   (26.1806, 50.1943) 65.0 km 48 min. Road: King Fahd Road (Route 605) from the airport ≈29 km, then the
 *   Dhahran–Jubail expressway and King Salman Road into Khobar. Light traffic.
 */

export const DKB_PATH = "/routes/dammam-airport-to-khobar";
export const DKB_REVIEWED = "2026-12-14";

export const DKB_PHOTOS = {
  waterTower: DK_PHOTOS.waterTower,
  skyline: DK_PHOTOS.skyline,
  lawns: DK_PHOTOS.lawns,
  ithra: DK_PHOTOS.ithra,
  causeway: DK_PHOTOS.causeway,
  fishermen: DK_PHOTOS.fishermen,
  terminal: DK_PHOTOS.airport,
  apron: DMB_PHOTOS.hero,
  dammam: DK_PHOTOS.dammam,
};
export type DkbPk = keyof typeof DKB_PHOTOS;

export const DKB_PHOTOS_AR: typeof DKB_PHOTOS = {
  waterTower: DK_PHOTOS_AR.waterTower,
  skyline: DK_PHOTOS_AR.skyline,
  lawns: DK_PHOTOS_AR.lawns,
  ithra: DK_PHOTOS_AR.ithra,
  causeway: DK_PHOTOS_AR.causeway,
  fishermen: DK_PHOTOS_AR.fishermen,
  terminal: DK_PHOTOS_AR.airport,
  apron: DMB_PHOTOS_AR.hero,
  dammam: DK_PHOTOS_AR.dammam,
};

export const DKB = {
  h1: "Dammam Airport to Khobar by Private Car",
  kicker: "King Fahd International (DMM) → Al Khobar · about 45 minutes",
  intro:
    "Landing at King Fahd International Airport and staying in Khobar? A private car takes you about 57 km from the airport to your hotel, home or office in Al Khobar or Dhahran. From SAR 200 for the whole car.",
  summary:
    "Dammam Airport to Khobar is about 57 km by road from King Fahd International Airport (DMM) to central Al Khobar, roughly 45 minutes of driving in light traffic, south on King Fahd Road and then the Dhahran–Jubail expressway. Ithra in Dhahran is about 46 km and the Khobar Corniche about 59 km. A private sedan for up to 3 passengers costs from SAR 200 and a Toyota Fortuner for up to 5 from SAR 250, one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 200", note: "Sedan · Toyota Fortuner from 250" },
  formTitle: "Get your price for Dammam Airport to Khobar",
  ladder: {
    heading: "How far is your door?",
    intro: "Road distance and driving time from King Fahd International Airport, measured for this page. Light traffic.",
    rows: [
      { place: "Ithra, Dhahran", km: 45.9, time: "36 min" },
      { place: "KFUPM, Dhahran", km: 51.1, time: "39 min" },
      { place: "Ar Rakah", km: 52.7, time: "44 min" },
      { place: "Al Aqrabiyah", km: 55.1, time: "42 min" },
      { place: "Ath Thuqbah", km: 55.3, time: "42 min" },
      { place: "Central Khobar", km: 56.9, time: "45 min" },
      { place: "Khobar Corniche, Water Tower", km: 58.5, time: "46 min" },
      { place: "Al Aziziyah", km: 65.0, time: "48 min" },
    ],
    unit: "km",
    note: "Compound or hotel with a gate? Send its name or a location pin.",
  },
  arrival: {
    heading: "From the plane to your door",
    steps: [
      { title: "Book with your flight", text: "Send your flight number, landing time and where you're going in Khobar." },
      { title: "We agree the pickup", text: "We confirm the car, the price and the pickup time with you on WhatsApp." },
      { title: "About 45 minutes", text: "South on King Fahd Road and the Dhahran–Jubail expressway to your door." },
    ],
  },
  bahrain: {
    heading: "Going on to Bahrain?",
    text: "Al Khobar is the Saudi end of the King Fahd Causeway. If Bahrain is your final stop, see the airport-to-Bahrain page for that journey.",
    link: { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain" },
  },
  askCars: "More than 5 people or a lot of luggage? Send us the number of passengers and bags on WhatsApp and we'll suggest a car.",
  checklist: {
    heading: "Before you land",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your flight number and landing time",
      "The address in Khobar or Dhahran: hotel, compound, district or a location pin",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Flying out later? The time for the ride back to the airport",
    ],
  },
  back: {
    heading: "Flying out of Dammam later?",
    text: "Book Khobar to Dammam Airport as a second ride, at the same starting prices. Send your departure time and we'll suggest when to leave Khobar.",
    link: { href: "/routes/khobar-to-dammam-airport", label: "Khobar to Dammam Airport" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers", text: "Every destination from DMM", photo: "apron" as DkbPk },
      { href: "/taxi-service/khobar", label: "Khobar taxi", text: "Rides around Khobar and Dhahran", photo: "fishermen" as DkbPk },
      { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar", text: "From the city, not the airport", photo: "skyline" as DkbPk },
      { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain", text: "Over the King Fahd Causeway", photo: "causeway" as DkbPk },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-jubail", label: "Dammam Airport to Jubail" },
      { href: "/routes/dammam-airport-to-hofuf", label: "Dammam Airport to Hofuf" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Flight number, landing time, address in Khobar, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 200." },
    { title: "Travel", text: "Straight to your door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Dammam Airport to Khobar Car", text: "Send your flight number and landing time, the address in Khobar or Dhahran, and how many passengers and bags. We reply with your car and price." },
};

export const DKB_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam Airport to Khobar?", answer: "From SAR 200 for a sedan (up to 3 passengers) and SAR 250 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Khobar from Dammam Airport?", answer: "About 57 km by road from King Fahd International Airport to central Al Khobar, roughly 45 minutes in light traffic. The Corniche is about 59 km and Al Aziziyah about 65 km." },
  { question: "Can you take me to Dhahran instead?", answer: "Yes. Ithra is about 46 km and KFUPM about 51 km from the airport. Send the address or a location pin." },
  { question: "What should I send when I book?", answer: "Your flight number, landing time, the address in Khobar, and how many passengers and bags. We confirm the pickup time with you." },
  { question: "Which road does the car take?", answer: "South from the airport on King Fahd Road, then the Dhahran–Jubail expressway into Khobar." },
  { question: "Can you take me back to the airport too?", answer: "Yes. Book Khobar to Dammam Airport as a second ride, at the same starting prices." },
  { question: "Can I go on to Bahrain from the airport?", answer: "See our Dammam Airport to Bahrain page for that journey over the King Fahd Causeway." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day, including late-night and early-morning flights." },
];

export const DKB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam Airport to Khobar. My flight and date:",
  waLabel: "Prefer WhatsApp?",
  k: { ladder: "Drop-off", arrival: "Arrival", bahrain: "Bahrain", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam Airport to Khobar questions",
  form: { serviceType: "Airport Transfer", route: "Dammam Airport to Khobar", pickup: "King Fahd International Airport (DMM)", dropoff: "Al Khobar", message: "Flight number and landing time, address in Khobar, passengers, bags, child seats" },
};

export const DKB_UI_AR: typeof DKB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الدمام إلى الخبر. رحلتي والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { ladder: "التوصيل", arrival: "الوصول", bahrain: "البحرين", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الدمام إلى الخبر",
  form: { serviceType: "نقل من المطار", route: "Dammam Airport to Khobar", pickup: "King Fahd International Airport (DMM)", dropoff: "Al Khobar", message: "رقم الرحلة وموعد الهبوط، العنوان في الخبر، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DKB_AR: typeof DKB = {
  h1: "من مطار الدمام إلى الخبر بسيارة خاصة",
  kicker: "مطار الملك فهد الدولي (DMM) ← الخبر · نحو 45 دقيقة",
  intro:
    "واصل إلى مطار الملك فهد الدولي وإقامتك في الخبر؟ تأخذك سيارة خاصة نحو 57 كم من المطار إلى فندقك أو بيتك أو مكتبك في الخبر أو الظهران. من 200 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الدمام إلى الخبر نحو 57 كم بالطريق من مطار الملك فهد الدولي (DMM) إلى وسط الخبر، أي قرابة 45 دقيقة من القيادة في حركة سير خفيفة، جنوبًا على طريق الملك فهد ثم طريق الظهران ـ الجبيل السريع. ومركز إثراء في الظهران على بعد نحو 46 كم، وكورنيش الخبر نحو 59 كم. سعر السيدان الخاصة (حتى 3 ركاب) من 200 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 250 ريالًا، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "200 ريال", note: "سيدان · تويوتا فورتشنر من 250" },
  formTitle: "اعرف سعر رحلتك من مطار الدمام إلى الخبر",
  ladder: {
    heading: "كم يبعد بابك؟",
    intro: "المسافة بالطريق ووقت القيادة من مطار الملك فهد الدولي، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    rows: [
      { place: "إثراء، الظهران", km: 45.9, time: "36 دقيقة" },
      { place: "جامعة الملك فهد، الظهران", km: 51.1, time: "39 دقيقة" },
      { place: "الراكة", km: 52.7, time: "44 دقيقة" },
      { place: "العقربية", km: 55.1, time: "42 دقيقة" },
      { place: "الثقبة", km: 55.3, time: "42 دقيقة" },
      { place: "وسط الخبر", km: 56.9, time: "45 دقيقة" },
      { place: "كورنيش الخبر، برج المياه", km: 58.5, time: "46 دقيقة" },
      { place: "العزيزية", km: 65.0, time: "48 دقيقة" },
    ],
    unit: "كم",
    note: "مجمع أو فندق ببوابة؟ أرسل اسمه أو موقعًا على الخريطة.",
  },
  arrival: {
    heading: "من الطائرة إلى بابك",
    steps: [
      { title: "احجز مع بيانات رحلتك", text: "أرسل رقم الرحلة وموعد الهبوط ووجهتك في الخبر." },
      { title: "نتفق على الاستلام", text: "نؤكد لك السيارة والسعر ووقت الاستلام عبر واتساب." },
      { title: "نحو 45 دقيقة", text: "جنوبًا على طريق الملك فهد وطريق الظهران ـ الجبيل السريع حتى بابك." },
    ],
  },
  bahrain: {
    heading: "متجه بعدها إلى البحرين؟",
    text: "الخبر هي الطرف السعودي لجسر الملك فهد. إذا كانت البحرين وجهتك الأخيرة، فاطّلع على صفحة الرحلة من المطار إلى البحرين.",
    link: { href: "/routes/dammam-airport-to-bahrain", label: "من مطار الدمام إلى البحرين" },
  },
  askCars: "أكثر من 5 أشخاص أو حقائب كثيرة؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونقترح عليك السيارة المناسبة.",
  checklist: {
    heading: "قبل الهبوط",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "رقم رحلتك وموعد الهبوط",
      "العنوان في الخبر أو الظهران: فندق أو مجمع أو حي أو موقع على الخريطة",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "مسافر لاحقًا؟ وقت مشوار العودة إلى المطار",
    ],
  },
  back: {
    heading: "مسافر من الدمام لاحقًا؟",
    text: "احجز من الخبر إلى مطار الدمام مشوارًا ثانيًا بالأسعار الابتدائية نفسها. أرسل موعد إقلاع رحلتك ونقترح عليك وقت المغادرة من الخبر.",
    link: { href: "/routes/khobar-to-dammam-airport", label: "من الخبر إلى مطار الدمام" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام", text: "كل الوجهات من مطار الملك فهد", photo: "apron" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر", text: "مشاوير داخل الخبر والظهران", photo: "fishermen" },
      { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر", text: "من المدينة لا من المطار", photo: "skyline" },
      { href: "/routes/dammam-airport-to-bahrain", label: "من مطار الدمام إلى البحرين", text: "عبر جسر الملك فهد", photo: "causeway" },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-jubail", label: "من مطار الدمام إلى الجبيل" },
      { href: "/routes/dammam-airport-to-hofuf", label: "من مطار الدمام إلى الهفوف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "رقم الرحلة وموعد الهبوط والعنوان في الخبر وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 200 ريال." },
    { title: "سافر", text: "مباشرة إلى بابك، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار الدمام إلى الخبر", text: "أرسل رقم رحلتك وموعد الهبوط، والعنوان في الخبر أو الظهران، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DKB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الدمام إلى الخبر؟", answer: "من 200 ريال للسيدان (حتى 3 ركاب)، و250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الخبر عن مطار الدمام؟", answer: "نحو 57 كم بالطريق من مطار الملك فهد الدولي إلى وسط الخبر، أي قرابة 45 دقيقة في حركة سير خفيفة. والكورنيش على بعد نحو 59 كم، والعزيزية نحو 65 كم." },
  { question: "هل توصلونني إلى الظهران بدلًا من ذلك؟", answer: "نعم. مركز إثراء على بعد نحو 46 كم، وجامعة الملك فهد نحو 51 كم من المطار. أرسل العنوان أو موقعًا على الخريطة." },
  { question: "ماذا أرسل عند الحجز؟", answer: "رقم رحلتك وموعد الهبوط والعنوان في الخبر وعدد الركاب والحقائب. ونؤكد معك وقت الاستلام." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "جنوبًا من المطار على طريق الملك فهد، ثم طريق الظهران ـ الجبيل السريع إلى الخبر." },
  { question: "هل توصلونني إلى المطار في العودة أيضًا؟", answer: "نعم. احجز من الخبر إلى مطار الدمام مشوارًا ثانيًا بالأسعار الابتدائية نفسها." },
  { question: "هل يمكنني المتابعة إلى البحرين من المطار؟", answer: "اطّلع على صفحة الرحلة من مطار الدمام إلى البحرين عبر جسر الملك فهد." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة، بما في ذلك رحلات آخر الليل والفجر." },
];

export const DKB_MENTIONS = [
  { "@type": "Airport", name: "King Fahd International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_International_Airport" },
  { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
  { "@type": "City", name: "Dhahran", sameAs: "https://en.wikipedia.org/wiki/Dhahran" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
];
