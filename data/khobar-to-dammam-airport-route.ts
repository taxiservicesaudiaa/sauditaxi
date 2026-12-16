import type { Faq } from "@/data/faqs";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";
import { DMB_PHOTOS, DMB_PHOTOS_AR } from "@/data/dammam-airport-to-bahrain-route";

/**
 * /routes/khobar-to-dammam-airport and its Arabic page: copy for components/routes/KhobarDmmRouteView.tsx (rebuilt
 * 16 Dec 2026). Angle: catching a flight from King Fahd International Airport (DMM): when to leave Khobar. A leave-by
 * board, pickup districts with measured distances, the terminal, fares, a checklist with the ride back, and links.
 * Stays distinct from /routes/dammam-airport-to-khobar (arrivals, distance ladder).
 *
 * PRICES: data/route-vehicle-fares.ts: sedan (Camry, up to 3) from SAR 200, Toyota Fortuner (up to 5) from SAR 250.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. No flight tracking or waiting
 * claims.
 * Leave-by rule (same as the Hofuf → Riyadh flight calculator): be at the airport 3 h before an international or 2 h
 * before a domestic departure; about 45 min of driving from central Khobar plus 15 min to load = leave 1 h earlier.
 * Shown as a guide; the airline's own advice comes first.
 * Routing (OSRM, 16 Dec 2026; same coordinates as data/dammam-airport-to-khobar-route.ts) to King Fahd International
 *   Airport (26.4689, 49.7968): Ithra, Dhahran 49.0 km 39 min · KFUPM 52.6 km 40 min · Ar Rakah 52.3 km 41 min ·
 *   Al Aqrabiyah 55.7 km 42 min · Ath Thuqbah 56.2 km 43 min · central Khobar, Al Khobar Al Shamaliyah 57.9 km 43 min ·
 *   Khobar Corniche, Water Tower 58.9 km 47 min · Al Aziziyah 67.8 km 50 min. Light traffic.
 */

export const KDB_PATH = "/routes/khobar-to-dammam-airport";
export const KDB_REVIEWED = "2026-12-16";

export const KDB_PHOTOS = {
  skyline: DK_PHOTOS.skyline,
  apron: DMB_PHOTOS.hero,
  terminal: DK_PHOTOS.airport,
  waterTower: DK_PHOTOS.waterTower,
  lawns: DK_PHOTOS.lawns,
  causeway: DK_PHOTOS.causeway,
  fishermen: DK_PHOTOS.fishermen,
  dammam: DK_PHOTOS.dammam,
};
export type KdbPk = keyof typeof KDB_PHOTOS;

export const KDB_PHOTOS_AR: typeof KDB_PHOTOS = {
  skyline: DK_PHOTOS_AR.skyline,
  apron: DMB_PHOTOS_AR.hero,
  terminal: DK_PHOTOS_AR.airport,
  waterTower: DK_PHOTOS_AR.waterTower,
  lawns: DK_PHOTOS_AR.lawns,
  causeway: DK_PHOTOS_AR.causeway,
  fishermen: DK_PHOTOS_AR.fishermen,
  dammam: DK_PHOTOS_AR.dammam,
};

export const KDB = {
  h1: "Khobar to Dammam Airport by Private Car",
  kicker: "Al Khobar → King Fahd International (DMM) · about 45 minutes",
  intro:
    "Flying out of Dammam? A private car collects you from your hotel, home or office in Al Khobar or Dhahran and takes you about 58 km to King Fahd International Airport. From SAR 200 for the whole car.",
  summary:
    "Khobar to Dammam Airport is about 58 km by road from central Al Khobar to King Fahd International Airport (DMM), roughly 45 minutes of driving in light traffic. From Dhahran it is a little shorter, about 49 to 53 km; from Al Aziziyah about 68 km. A private sedan for up to 3 passengers costs from SAR 200 and a Toyota Fortuner for up to 5 from SAR 250, one way for the whole car, door to door. We run 24 hours a day, including early-morning flights, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 200", note: "Sedan · Toyota Fortuner from 250" },
  formTitle: "Get your price for Khobar to Dammam Airport",
  board: {
    heading: "When to leave Khobar",
    intro: "A guide from central Khobar: at the airport 3 hours before an international flight, 2 hours before a domestic one, with about 45 minutes of driving and a few minutes to load the bags.",
    cols: { flight: "Your flight", intl: "International", dom: "Domestic" },
    leave: "Leave by",
    rows: [
      { flight: "06:00", intl: "02:00", dom: "03:00" },
      { flight: "10:00", intl: "06:00", dom: "07:00" },
      { flight: "14:30", intl: "10:30", dom: "11:30" },
      { flight: "19:00", intl: "15:00", dom: "16:00" },
      { flight: "23:45", intl: "19:45", dom: "20:45" },
    ],
    note: "Your airline's advice comes first. Leave earlier at busy times, and tell us if you'd like more time.",
  },
  pickups: {
    heading: "From your district",
    intro: "Road distance and driving time to King Fahd International Airport, measured for this page. Light traffic.",
    rows: [
      { place: "Ithra, Dhahran", km: "≈49 km", time: "39 min" },
      { place: "Ar Rakah", km: "≈52 km", time: "41 min" },
      { place: "KFUPM, Dhahran", km: "≈53 km", time: "40 min" },
      { place: "Al Aqrabiyah", km: "≈56 km", time: "42 min" },
      { place: "Ath Thuqbah", km: "≈56 km", time: "43 min" },
      { place: "Central Khobar", km: "≈58 km", time: "43 min" },
      { place: "Khobar Corniche, Water Tower", km: "≈59 km", time: "47 min" },
      { place: "Al Aziziyah", km: "≈68 km", time: "50 min" },
    ],
  },
  terminal: {
    heading: "Straight to the terminal",
    text: "The car takes you from your door to the terminal at King Fahd International Airport. Tell us your airline and flight time when you book so we can plan the pickup with you.",
  },
  askCars: "More than 5 people or a lot of luggage? Send us the number of passengers and bags on WhatsApp and we'll suggest a car.",
  checklist: {
    heading: "Before you go",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your flight number and departure time",
      "The pickup address in Khobar or Dhahran, or a location pin",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Coming back? Your landing time for the ride from the airport",
    ],
  },
  back: {
    heading: "Landing back in Dammam?",
    text: "Book Dammam Airport to Khobar for your return, at the same starting prices. Send your landing time and we'll plan the pickup.",
    link: { href: "/routes/dammam-airport-to-khobar", label: "Dammam Airport to Khobar" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers", text: "Every destination from DMM", photo: "terminal" as KdbPk },
      { href: "/taxi-service/khobar", label: "Khobar taxi", text: "Rides around Khobar and Dhahran", photo: "fishermen" as KdbPk },
      { href: "/routes/khobar-to-dammam", label: "Khobar to Dammam", text: "Into the city, not the airport", photo: "dammam" as KdbPk },
      { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain", text: "Over the King Fahd Causeway", photo: "causeway" as KdbPk },
    ],
    chips: [
      { href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh" },
      { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup address, flight number and departure time, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 200." },
    { title: "Travel", text: "Door to the terminal, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Khobar to Dammam Airport Car", text: "Send your pickup address in Khobar or Dhahran, your flight number and departure time, and how many passengers and bags. We reply with your car and price." },
};

export const KDB_FAQS: Faq[] = [
  { question: "How much is a taxi from Khobar to Dammam Airport?", answer: "From SAR 200 for a sedan (up to 3 passengers) and SAR 250 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Dammam Airport from Khobar?", answer: "About 58 km by road from central Al Khobar to King Fahd International Airport, roughly 45 minutes in light traffic. From Al Aziziyah it is about 68 km." },
  { question: "When should I leave Khobar for my flight?", answer: "As a guide, about 4 hours before an international flight and 3 hours before a domestic one: 3 or 2 hours at the airport, plus the drive. Follow your airline's advice, and leave earlier at busy times." },
  { question: "Can you collect me in Dhahran?", answer: "Yes. Ithra is about 49 km and KFUPM about 53 km from the airport. Send the address or a location pin." },
  { question: "Do you do early-morning airport runs?", answer: "Yes, 24 hours a day. Tell us your flight time and we agree the pickup time with you." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver if you need a stop, and allow for it in your leaving time." },
  { question: "Can you collect me when I land back in Dammam?", answer: "Yes. Book Dammam Airport to Khobar for your return, at the same starting prices." },
  { question: "What should I send when I book?", answer: "Your pickup address, flight number and departure time, and how many passengers and bags." },
];

export const KDB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Khobar to Dammam Airport. My pickup area and flight time:",
  waLabel: "Prefer WhatsApp?",
  k: { board: "Timing", pickups: "Pickup", terminal: "The airport", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Khobar to Dammam Airport questions",
  form: { serviceType: "Airport Transfer", route: "Khobar to Dammam Airport", pickup: "Al Khobar", dropoff: "King Fahd International Airport (DMM)", message: "Pickup address in Khobar, flight number and departure time, passengers, bags, child seats" },
};

export const KDB_UI_AR: typeof KDB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الخبر إلى مطار الدمام. منطقة الاستلام وموعد الرحلة:",
  waLabel: "تفضّل واتساب؟",
  k: { board: "التوقيت", pickups: "الاستلام", terminal: "المطار", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الخبر إلى مطار الدمام",
  form: { serviceType: "نقل إلى المطار", route: "Khobar to Dammam Airport", pickup: "Al Khobar", dropoff: "King Fahd International Airport (DMM)", message: "عنوان الاستلام في الخبر، رقم الرحلة وموعد الإقلاع، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const KDB_AR: typeof KDB = {
  h1: "من الخبر إلى مطار الدمام بسيارة خاصة",
  kicker: "الخبر ← مطار الملك فهد الدولي (DMM) · نحو 45 دقيقة",
  intro:
    "مسافر من الدمام؟ تستلمك سيارة خاصة من فندقك أو بيتك أو مكتبك في الخبر أو الظهران وتقطع بك نحو 58 كم حتى مطار الملك فهد الدولي. من 200 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الخبر إلى مطار الدمام نحو 58 كم بالطريق من وسط الخبر إلى مطار الملك فهد الدولي (DMM)، أي قرابة 45 دقيقة من القيادة في حركة سير خفيفة. ومن الظهران أقصر قليلًا، نحو 49 إلى 53 كم، ومن العزيزية نحو 68 كم. سعر السيدان الخاصة (حتى 3 ركاب) من 200 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 250 ريالًا، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة بما في ذلك رحلات الصباح الباكر، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "200 ريال", note: "سيدان · تويوتا فورتشنر من 250" },
  formTitle: "اعرف سعر رحلتك من الخبر إلى مطار الدمام",
  board: {
    heading: "متى تغادر الخبر؟",
    intro: "دليل من وسط الخبر: في المطار قبل 3 ساعات من الرحلة الدولية وساعتين من الرحلة الداخلية، مع نحو 45 دقيقة من القيادة ودقائق لتحميل الحقائب.",
    cols: { flight: "موعد رحلتك", intl: "دولية", dom: "داخلية" },
    leave: "غادر قبل",
    rows: [
      { flight: "06:00", intl: "02:00", dom: "03:00" },
      { flight: "10:00", intl: "06:00", dom: "07:00" },
      { flight: "14:30", intl: "10:30", dom: "11:30" },
      { flight: "19:00", intl: "15:00", dom: "16:00" },
      { flight: "23:45", intl: "19:45", dom: "20:45" },
    ],
    note: "تعليمات شركة الطيران تأتي أولًا. غادر مبكرًا في أوقات الازدحام، وأخبرنا إن أردت وقتًا أطول.",
  },
  pickups: {
    heading: "من حيّك",
    intro: "المسافة بالطريق ووقت القيادة إلى مطار الملك فهد الدولي، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    rows: [
      { place: "إثراء، الظهران", km: "نحو 49 كم", time: "39 دقيقة" },
      { place: "الراكة", km: "نحو 52 كم", time: "41 دقيقة" },
      { place: "جامعة الملك فهد، الظهران", km: "نحو 53 كم", time: "40 دقيقة" },
      { place: "العقربية", km: "نحو 56 كم", time: "42 دقيقة" },
      { place: "الثقبة", km: "نحو 56 كم", time: "43 دقيقة" },
      { place: "وسط الخبر", km: "نحو 58 كم", time: "43 دقيقة" },
      { place: "كورنيش الخبر، برج المياه", km: "نحو 59 كم", time: "47 دقيقة" },
      { place: "العزيزية", km: "نحو 68 كم", time: "50 دقيقة" },
    ],
  },
  terminal: {
    heading: "مباشرة إلى مبنى الركاب",
    text: "تأخذك السيارة من بابك إلى مبنى الركاب في مطار الملك فهد الدولي. أخبرنا بشركة الطيران وموعد الرحلة عند الحجز لنخطط معك وقت الاستلام.",
  },
  askCars: "أكثر من 5 أشخاص أو حقائب كثيرة؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونقترح عليك السيارة المناسبة.",
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "رقم رحلتك وموعد الإقلاع",
      "عنوان الاستلام في الخبر أو الظهران، أو موقع على الخريطة",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ موعد هبوطك لمشوار العودة من المطار",
    ],
  },
  back: {
    heading: "عائد إلى الدمام جوًا؟",
    text: "احجز من مطار الدمام إلى الخبر لعودتك بالأسعار الابتدائية نفسها. أرسل موعد هبوطك ونخطط معك وقت الاستلام.",
    link: { href: "/routes/dammam-airport-to-khobar", label: "من مطار الدمام إلى الخبر" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام", text: "كل الوجهات من مطار الملك فهد", photo: "terminal" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر", text: "مشاوير داخل الخبر والظهران", photo: "fishermen" },
      { href: "/routes/khobar-to-dammam", label: "من الخبر إلى الدمام", text: "إلى المدينة لا إلى المطار", photo: "dammam" },
      { href: "/routes/dammam-airport-to-bahrain", label: "من مطار الدمام إلى البحرين", text: "عبر جسر الملك فهد", photo: "causeway" },
    ],
    chips: [
      { href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض" },
      { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوان الاستلام ورقم الرحلة وموعد الإقلاع وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 200 ريال." },
    { title: "سافر", text: "من الباب إلى مبنى الركاب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الخبر إلى مطار الدمام", text: "أرسل عنوان الاستلام في الخبر أو الظهران، ورقم رحلتك وموعد الإقلاع، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const KDB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الخبر إلى مطار الدمام؟", answer: "من 200 ريال للسيدان (حتى 3 ركاب)، و250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم يبعد مطار الدمام عن الخبر؟", answer: "نحو 58 كم بالطريق من وسط الخبر إلى مطار الملك فهد الدولي، أي قرابة 45 دقيقة في حركة سير خفيفة. ومن العزيزية نحو 68 كم." },
  { question: "متى أغادر الخبر للحاق برحلتي؟", answer: "كدليل عام، قبل نحو 4 ساعات من الرحلة الدولية و3 ساعات من الرحلة الداخلية: 3 ساعات أو ساعتان في المطار، إضافة إلى الطريق. اتبع تعليمات شركة الطيران، وغادر مبكرًا في أوقات الازدحام." },
  { question: "هل تستلمونني من الظهران؟", answer: "نعم. مركز إثراء على بعد نحو 49 كم، وجامعة الملك فهد نحو 53 كم من المطار. أرسل العنوان أو موقعًا على الخريطة." },
  { question: "هل توصلون إلى المطار في الصباح الباكر؟", answer: "نعم، على مدار الساعة. أخبرنا بموعد رحلتك ونتفق معك على وقت الاستلام." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق إن احتجت إلى التوقف، واحسب ذلك في وقت مغادرتك." },
  { question: "هل تستلمونني عند عودتي إلى الدمام؟", answer: "نعم. احجز من مطار الدمام إلى الخبر لعودتك بالأسعار الابتدائية نفسها." },
  { question: "ماذا أرسل عند الحجز؟", answer: "عنوان الاستلام ورقم الرحلة وموعد الإقلاع وعدد الركاب والحقائب." },
];

export const KDB_MENTIONS = [
  { "@type": "City", name: "Khobar", sameAs: "https://en.wikipedia.org/wiki/Khobar" },
  { "@type": "Airport", name: "King Fahd International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Fahd_International_Airport" },
  { "@type": "City", name: "Dhahran", sameAs: "https://en.wikipedia.org/wiki/Dhahran" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
];
