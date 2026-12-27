import type { Faq } from "@/data/faqs";
import { MP, type MPhoto } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";

/**
 * /ziyarat-taxi-service and its Arabic page /ar/نقل-الزيارة (rebuilt 26 Dec 2026). Layout:
 * components/services/ZiyaratServiceHub.tsx.
 *
 * Prices: data/ziyarat-prices.ts (owner price list, sheet "Umrah & Ziyarat"): Makkah = Madinah; sedan from SAR 250
 * (up to 3 h) / SAR 600 (full day, 6–8 h); full-size SUV from SAR 400 / SAR 1,000. Other vehicles on request.
 *
 * Road distances (OpenStreetMap routing, OSRM):
 *  - Makkah loop (data/makkah-ziyarat-tour.ts, 29 Nov 2026): Haram → Jabal al-Nour 10.8 km → Jabal Thawr 17.6 km →
 *    Mina 12.9 km → Muzdalifah 6.9 km → Arafat 9.8 km → Haram 25.4 km. ≈84 km, ≈2 h driving; without Jabal Thawr
 *    ≈66 km, ≈1.5 h. Haram → Jannat al-Mu'alla 5.3 km; Haram → Masjid Aisha (Tan'im) 8.5–9.8 km.
 *  - Madinah loop (measured 26 Dec 2026): Prophet's Mosque (24.4672, 39.6112) → Quba (24.4393, 39.6173) 7.2 km →
 *    Masjid al-Qiblatain (24.4840, 39.5790) 11.9 km → Seven Mosques / Masjid al-Fath (24.4775, 39.5953) 3.3 km →
 *    Uhud, Sayyid al-Shuhada (24.5040, 39.6122) 4.7 km → Prophet's Mosque 7.4 km. ≈35 km, ≈40 min driving.
 *    Straight from the Prophet's Mosque (29 Nov 2026): Quba 4.6 km, Seven Mosques 4.9, Uhud 6.6, Qiblatain 7.4.
 * Visit lengths: the site pages in data/point-transfer-v2/madinah.ts and data/makkah-ziyarat-tour.ts.
 * Owner rules: 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu, not a guided tour.
 */

export const ZS_PATH = "/ziyarat-taxi-service";
export const ZS_REVIEWED = "2026-12-26";

export const ZS_PHOTOS = {
  nour: MP.nour2024,
  quba: MED_PHOTOS.quba as MPhoto,
  hira: MP.hiraCave,
  arafat: MP.arafat,
  uhud: MED_PHOTOS.uhud as MPhoto,
  qiblatain: MED_PHOTOS.qiblatain as MPhoto,
  gate: MP.nabawiGate,
};

export const ZS_PHOTOS_AR: typeof ZS_PHOTOS = {
  nour: { ...ZS_PHOTOS.nour, alt: "قمة جبل النور البنية الشاهقة تحت سماء زرقاء، ويظهر على سفحه الطريق إلى غار حراء", caption: "جبل النور" },
  quba: { ...ZS_PHOTOS.quba, alt: "الجدران البيضاء والقباب والمآذن العالية لمسجد قباء في المدينة المنورة تحت سماء زرقاء", caption: "مسجد قباء" },
  hira: { ...ZS_PHOTOS.hira, alt: "زوار يقفون عند المدخل الصخري الضيق لغار حراء، وعلى الحجر خط عربي", caption: "عند غار حراء" },
  arafat: { ...ZS_PHOTOS.arafat, alt: "حجاج بملابس الإحرام البيضاء على سفوح جبل الرحمة في عرفات", caption: "جبل الرحمة في عرفات" },
  uhud: { ...ZS_PHOTOS.uhud, alt: "سفوح جبل أحد الحمراء المائلة إلى البني فوق ساحة مرصوفة يسير فيها الزوار في المدينة المنورة", caption: "جبل أحد" },
  qiblatain: { ...ZS_PHOTOS.qiblatain, alt: "الواجهة البيضاء ومآذن مسجد القبلتين في المدينة المنورة، والزوار عند المدخل", caption: "مسجد القبلتين" },
  gate: { ...ZS_PHOTOS.gate, alt: "باب من أبواب المسجد النبوي في المدينة المنورة تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بملابس بيضاء", caption: "باب من أبواب المسجد النبوي" },
};

/* ── Loops ──────────────────────────────────────────────────────────────────────────────────────── */

export type ZsStop = {
  name: string;
  nameAr: string;
  /** Road distance from the previous stop. */
  leg: number;
  href: string;
  text: string;
  textAr: string;
  tag: string;
  tagAr: string;
};

export type ZsCity = {
  id: "makkah" | "madinah";
  city: string;
  cityAr: string;
  start: string;
  startAr: string;
  stops: ZsStop[];
  back: number;
  total: string;
  totalAr: string;
  drive: string;
  driveAr: string;
  extras: { name: string; nameAr: string; km: string; kmAr: string; href?: string }[];
  more: { href: string; label: string; labelAr: string };
  photos: ("hira" | "arafat" | "uhud" | "qiblatain")[];
};

export const ZS_CITIES: ZsCity[] = [
  {
    id: "makkah",
    city: "Makkah",
    cityAr: "مكة المكرمة",
    start: "Al-Masjid al-Haram",
    startAr: "المسجد الحرام",
    stops: [
      { name: "Jabal al-Nour", nameAr: "جبل النور", leg: 11, href: "/makkah/makkah-to-cave-of-hira", text: "The mountain of the Cave of Hira, where the first revelation came. The car stops at the base; the climb to the cave is steep, and a visit with the climb takes 2–4 hours.", textAr: "جبل غار حراء حيث نزل أول الوحي. تتوقف السيارة عند السفح، والصعود إلى الغار شديد الانحدار، وتستغرق الزيارة مع الصعود 2–4 ساعات.", tag: "Base by car, optional climb", tagAr: "السفح بالسيارة، والصعود اختياري" },
      { name: "Jabal Thawr", nameAr: "جبل ثور", leg: 18, href: "/makkah/makkah-to-jabal-thawr", text: "The cave where the Prophet (peace be upon him) and Abu Bakr sheltered during the Hijrah, south of the city. The climb is longer and steeper than Jabal al-Nour, so most visitors see it from the road.", textAr: "الغار الذي اختبأ فيه النبي ﷺ وأبو بكر في الهجرة، جنوب مكة. صعوده أطول وأشد انحدارًا من جبل النور، فيكتفي أكثر الزوار برؤيته من الطريق.", tag: "Seen from the road", tagAr: "يُرى من الطريق" },
      { name: "Mina", nameAr: "منى", leg: 13, href: "/makkah/makkah-to-mina", text: "The valley of tents and the Jamarat. Outside the Hajj days it is mostly empty and you see it from the car.", textAr: "وادي الخيام والجمرات. يكون خاليًا في الغالب خارج أيام الحج، وتراه من السيارة.", tag: "By car", tagAr: "بالسيارة" },
      { name: "Muzdalifah", nameAr: "مزدلفة", leg: 7, href: "/makkah/makkah-to-muzdalifah", text: "The open plain between Mina and Arafat, with Masjid al-Mash'ar al-Haram.", textAr: "السهل المفتوح بين منى وعرفات، وفيه مسجد المشعر الحرام.", tag: "By car", tagAr: "بالسيارة" },
      { name: "Arafat", nameAr: "عرفات", leg: 10, href: "/makkah/makkah-to-arafat", text: "The plain of the Day of Arafah and the small hill of Jabal al-Rahmah, a short walk from the car.", textAr: "صعيد يوم عرفة وجبل الرحمة الصغير، على بعد مشي قصير من السيارة.", tag: "Short walk if you like", tagAr: "مشي قصير إن شئت" },
    ],
    back: 25,
    total: "≈84 km",
    totalAr: "نحو 84 كم",
    drive: "About 2 hours of driving for the whole loop, 1½ hours without Jabal Thawr.",
    driveAr: "نحو ساعتين من القيادة للجولة كاملة، وساعة ونصف دون جبل ثور.",
    extras: [
      { name: "Jannat al-Mu'alla", nameAr: "مقبرة المعلاة", km: "≈5 km from the Haram", kmAr: "نحو 5 كم من الحرم" },
      { name: "Masjid Aisha (Tan'im)", nameAr: "مسجد عائشة (التنعيم)", km: "≈9–10 km from the Haram", kmAr: "نحو 9–10 كم من الحرم" },
    ],
    more: { href: "/makkah/makkah-ziyarat-tour", label: "The Makkah Ziyarat tour in detail", labelAr: "تفاصيل جولة زيارة مكة" },
    photos: ["hira", "arafat"],
  },
  {
    id: "madinah",
    city: "Madinah",
    cityAr: "المدينة المنورة",
    start: "The Prophet's Mosque",
    startAr: "المسجد النبوي",
    stops: [
      { name: "Quba Mosque", nameAr: "مسجد قباء", leg: 7, href: "/madinah/madinah-to-quba-mosque", text: "The first mosque built in Islam, founded by the Prophet (peace be upon him) when he arrived in Madinah. Flat and easy to walk around; most visits take 30–60 minutes.", textAr: "أول مسجد بُني في الإسلام، أسسه النبي ﷺ عند وصوله إلى المدينة. أرضه مستوية وسهلة المشي، وتستغرق أكثر الزيارات 30–60 دقيقة.", tag: "30–60 min", tagAr: "30–60 دقيقة" },
      { name: "Masjid al-Qiblatain", nameAr: "مسجد القبلتين", leg: 12, href: "/madinah/madinah-to-qiblatain-mosque", text: "The Mosque of the Two Qiblas, where the direction of prayer changed from Jerusalem to Makkah. Usually quieter than Quba.", textAr: "المسجد الذي تحوّلت فيه القبلة من بيت المقدس إلى مكة المكرمة. يكون عادةً أهدأ من قباء.", tag: "20–40 min", tagAr: "20–40 دقيقة" },
      { name: "The Seven Mosques", nameAr: "المساجد السبعة", leg: 3, href: "/madinah/madinah-to-seven-mosques", text: "A small cluster of mosques on the site of the Battle of the Trench (627 CE), close enough to walk between.", textAr: "مجموعة صغيرة من المساجد في موقع غزوة الخندق (627م)، متقاربة يمكن المشي بينها.", tag: "30–45 min", tagAr: "30–45 دقيقة" },
      { name: "Mount Uhud", nameAr: "جبل أحد", leg: 5, href: "/madinah/madinah-to-mount-uhud", text: "The resting place of the martyrs of Uhud, among them Hamza ibn Abd al-Muttalib. A place for reflection rather than a climb.", textAr: "مثوى شهداء أحد، ومنهم حمزة بن عبد المطلب رضي الله عنه. مكان للتأمل لا للصعود.", tag: "30–45 min", tagAr: "30–45 دقيقة" },
    ],
    back: 7,
    total: "≈35 km",
    totalAr: "نحو 35 كم",
    drive: "About 40 minutes of driving for the whole loop. With time at each site, most families need 3 to 4 hours.",
    driveAr: "نحو 40 دقيقة من القيادة للجولة كاملة. ومع الوقت في كل موقع تحتاج أكثر العائلات 3 إلى 4 ساعات.",
    extras: [],
    more: { href: "/cities/madinah", label: "Transfers in Madinah", labelAr: "التنقل في المدينة المنورة" },
    photos: ["uhud", "qiblatain"],
  },
];

/* ── English ────────────────────────────────────────────────────────────────────────────────────── */

export const ZS = {
  kicker: "Ziyarat taxi · Makkah and Madinah",
  h1: "Ziyarat Taxi in Makkah and Madinah",
  intro:
    "A private car and driver for your Ziyarat, from your hotel to the sites you choose and back. Book it by the time you need: from SAR 250 for up to 3 hours, or SAR 600 for a full day. The prices are the same in both cities.",
  formTitle: "Plan your Ziyarat",
  heroChips: [
    { k: "Up to 3 hours", v: "from SAR 250" },
    { k: "Full day", v: "from SAR 600" },
    { k: "Same price in", v: "Makkah and Madinah" },
  ],
  prices: {
    heading: "Book the car by time, not by stop",
    intro: "Each price is for the whole car and its driver for the time shown, starting and ending at your hotel. Visit as many sites as fit, in the order you like.",
    perCar: "whole car",
    fits: "Usually enough for",
    tiers: {
      short: {
        makkah: "Two or three sites close together, such as Jabal al-Nour and Mina, or Mina, Muzdalifah and Arafat seen mostly from the car.",
        madinah: "The four main sites with short stops, or Quba and one or two others at an easy pace.",
      },
      day: {
        makkah: "The whole loop including Jabal Thawr, with time for a climb, prayers and a meal, plus Masjid Aisha or Jannat al-Mu'alla.",
        madinah: "Every site at an unhurried pace, with time to pray at each mosque.",
      },
    },
    notes: [
      "Need a mid-size SUV or a van? Ask, and we will arrange one if we can.",
      "Starting from somewhere other than a Makkah or Madinah hotel? Send your plan for a quotation.",
      "Your quotation confirms the car, the time and the price before you travel.",
    ],
  },
  loops: {
    heading: "The usual loop in each city",
    intro: "Most Ziyarat trips follow one of these loops. The distances are by road from the stop before. Skip any stop, change the order, or add your own.",
    tabs: "Choose a city",
    from: "Start",
    back: "back to",
    total: "Whole loop",
    extras: "Often added",
    details: "Details",
  },
  tips: {
    heading: "Before you set off",
    items: [
      { title: "Go early", text: "Mornings are cooler and quieter, which matters most at the mountains." },
      { title: "Climbs are on foot", text: "The car stops at the base of Jabal al-Nour and Jabal Thawr. Both climbs are steep and exposed: take water and avoid the midday heat." },
      { title: "Not during the Hajj days", text: "Mina, Muzdalifah and Arafat are not visited from 8 to 13 Dhul Hijjah, when they are reserved for pilgrims and official transport." },
      { title: "Quiet at Uhud", text: "The martyrs' cemetery is a place for reflection. Close-up photos of the graves are discouraged." },
      { title: "Older parents and wheelchairs", text: "Tell us about walking limits or a wheelchair. Several sites can be seen from close to the car, and we plan the stops around you." },
      { title: "Your driver", text: "Drivers speak Arabic and Urdu. This is a transport booking, not a guided tour, so read up on the sites before you go." },
    ],
  },
  combine: {
    heading: "Add Ziyarat to the rest of your trip",
    intro: "Book your Ziyarat with your other journeys and we quote them together.",
    items: [
      { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Jeddah Airport to Makkah", text: "Your arrival for Umrah" },
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah", text: "≈440 km between the two cities" },
      { href: "/airport-transfer/madinah-airport", label: "Madinah Airport", text: "Arrivals and departures at MED" },
      { href: "/umrah-taxi-service", label: "Umrah transport", text: "Every leg of the trip in one quotation" },
    ],
  },
  steps: [
    { title: "Send your plan", text: "The city, your hotel, the date, a start time, how many of you and the places you want." },
    { title: "Get your quotation", text: "We reply with the car, the time block and the price." },
    { title: "Confirm", text: "Your Ziyarat is booked once you confirm." },
    { title: "Set off", text: "Your driver collects you from your hotel and stays with you until you are back." },
  ],
  cta: { heading: "Request your Ziyarat quotation", text: "Tell us the city, your hotel, the date and start time, how many of you there are and the places you want to see." },
};

export const ZS_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a Ziyarat by private car. City, hotel, date and places:",
  waLabel: "Prefer WhatsApp?",
  seePrices: "See the prices",
  k: { prices: "Prices", loops: "The sites", tips: "On the day", combine: "Your trip", booking: "Steps", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Ziyarat taxi questions",
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  sar: (n: number) => `SAR ${n.toLocaleString("en-US")}`,
  from: "from",
  km: (n: number) => `${n} km`,
  cars: { sedan: "Sedan", sedanDetail: "Toyota Camry or similar, up to 3 passengers", suv: "Full-size SUV", suvDetail: "GMC Yukon or similar, up to 7 passengers" },
  tiers: { short: "Up to 3 hours", day: "Full day", dayHours: "6–8 hours" },
  form: { serviceType: "Ziyarat transfer", route: "Ziyarat", pickup: "", dropoff: "Ziyarat sites", message: "City, places to visit, start time, passengers" },
  catalog: "Ziyarat by private car in Makkah and Madinah: starting prices",
  offer: (car: string, time: string) => `Starting price: ${car} with driver for Ziyarat in Makkah or Madinah, ${time}, for the whole car`,
};

export const ZS_FAQS: Faq[] = [
  { question: "How much does a Ziyarat taxi cost?", answer: "A sedan (up to 3 passengers) costs from SAR 250 for up to 3 hours and from SAR 600 for a full day of 6–8 hours. A full-size SUV such as a GMC Yukon (up to 7 passengers) costs from SAR 400 and SAR 1,000. The prices are the same in Makkah and Madinah." },
  { question: "Is the price per person?", answer: "No. It is for the whole car and its driver for the time you book, however many passengers the car holds." },
  { question: "Which places can we visit in Makkah?", answer: "Usually Jabal al-Nour (Cave of Hira), Jabal Thawr, Mina, Muzdalifah and Arafat. Jannat al-Mu'alla and Masjid Aisha are often added. You choose the stops and the order." },
  { question: "Which places can we visit in Madinah?", answer: "Usually Quba Mosque, Masjid al-Qiblatain, the Seven Mosques and Mount Uhud. The loop from the Prophet's Mosque is about 35 km by road." },
  { question: "Is 3 hours enough?", answer: "In Madinah it covers the four main sites with short stops. In Makkah it suits two or three sites close together; the whole loop, about 84 km with Jabal Thawr, is better as a full day." },
  { question: "Does the driver wait at each site?", answer: "Yes. The car and driver are yours for the time you book, so the driver waits while you visit and takes you on to the next stop." },
  { question: "Can we climb to the Cave of Hira?", answer: "Yes, on foot. The car takes you to the base of Jabal al-Nour. The climb is steep and a visit with the climb takes 2–4 hours, so book a full day if you plan to go up." },
  { question: "Can we visit Mina and Arafat during Hajj?", answer: "No. From 8 to 13 Dhul Hijjah these sites are reserved for registered pilgrims and their official transport. Outside those days you can visit them." },
  { question: "Does the driver explain the sites?", answer: "No. This is a transport booking, not a guided tour. Drivers speak Arabic and Urdu." },
  { question: "We are a larger group. Which car do we need?", answer: "A sedan takes up to 3 passengers and a full-size SUV up to 7. For a mid-size SUV or a van, ask and we will arrange one if we can." },
  { question: "How do I book a Ziyarat?", answer: "Message us on WhatsApp at +966 53 901 3457 or use the form on this page with the city, your hotel, the date, a start time, how many of you there are and the places you want. We reply with the car and the price." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
];

/* ── Arabic ─────────────────────────────────────────────────────────────────────────────────────── */

export const ZS_AR: typeof ZS = {
  kicker: "تاكسي الزيارة · مكة المكرمة والمدينة المنورة",
  h1: "تاكسي الزيارة في مكة المكرمة والمدينة المنورة",
  intro:
    "سيارة خاصة مع سائق لزيارتك، من فندقك إلى المواقع التي تختارها ثم العودة. تحجزها بالوقت الذي تحتاجه: من 250 ريالًا لمدة حتى 3 ساعات، أو من 600 ريال ليوم كامل. والأسعار نفسها في المدينتين.",
  formTitle: "خطط لزيارتك",
  heroChips: [
    { k: "حتى 3 ساعات", v: "من 250 ريالًا" },
    { k: "يوم كامل", v: "من 600 ريال" },
    { k: "السعر نفسه في", v: "مكة والمدينة" },
  ],
  prices: {
    heading: "احجز السيارة بالوقت لا بعدد المحطات",
    intro: "كل سعر للسيارة كاملة مع سائقها طوال الوقت المذكور، تبدأ من فندقك وتعود إليه. زر ما يتسع له الوقت من المواقع وبالترتيب الذي تريد.",
    perCar: "للسيارة كاملة",
    fits: "يكفي عادةً لـ",
    tiers: {
      short: {
        makkah: "موقعين أو ثلاثة متقاربة، مثل جبل النور ومنى، أو منى ومزدلفة وعرفات تُرى في الغالب من السيارة.",
        madinah: "المواقع الأربعة الرئيسية مع توقفات قصيرة، أو قباء وموقع أو موقعين آخرين على مهل.",
      },
      day: {
        makkah: "الجولة كاملة ومعها جبل ثور، مع وقت للصعود والصلاة والطعام، وإضافة مسجد عائشة أو مقبرة المعلاة.",
        madinah: "كل المواقع على مهل، مع وقت للصلاة في كل مسجد.",
      },
    },
    notes: [
      "تحتاج سيارة دفع رباعي متوسطة أو فانًا؟ اسألنا ونرتبها لك إن أمكن.",
      "تبدأ من مكان غير فندق في مكة أو المدينة؟ أرسل خطتك لنرسل لك عرض السعر.",
      "يؤكد لك عرض السعر السيارة والوقت والسعر قبل رحلتك.",
    ],
  },
  loops: {
    heading: "الجولة المعتادة في كل مدينة",
    intro: "تسير أكثر رحلات الزيارة على إحدى هاتين الجولتين. المسافات بالطريق من المحطة السابقة. احذف أي محطة أو غيّر الترتيب أو أضف ما تريد.",
    tabs: "اختر المدينة",
    from: "البداية",
    back: "العودة إلى",
    total: "الجولة كاملة",
    extras: "يُضاف كثيرًا",
    details: "التفاصيل",
  },
  tips: {
    heading: "قبل أن تنطلق",
    items: [
      { title: "ابدأ مبكرًا", text: "الصباح أبرد وأهدأ، وهذا أهم ما يكون عند الجبال." },
      { title: "الصعود على الأقدام", text: "تتوقف السيارة عند سفح جبل النور وجبل ثور. والصعود في الجبلين شديد الانحدار ومكشوف: خذ ماءً وتجنب حر الظهيرة." },
      { title: "ليس في أيام الحج", text: "لا تُزار منى ومزدلفة وعرفات من 8 إلى 13 ذي الحجة، إذ تكون مخصصة للحجاج والنقل الرسمي." },
      { title: "السكينة عند أحد", text: "مقبرة الشهداء مكان للتأمل، ولا يُستحسن تصوير القبور عن قرب." },
      { title: "كبار السن والكراسي المتحركة", text: "أخبرنا عن صعوبة المشي أو الكرسي المتحرك. يمكن رؤية عدة مواقع من قرب السيارة، ونخطط التوقفات بما يناسبك." },
      { title: "سائقك", text: "يتحدث السائقون العربية والأردية. هذه خدمة نقل لا جولة بمرشد، فاقرأ عن المواقع قبل ذهابك." },
    ],
  },
  combine: {
    heading: "أضف الزيارة إلى بقية رحلتك",
    intro: "احجز زيارتك مع مشاويرك الأخرى ونرسل لك عرض سعر واحدًا لها.",
    items: [
      { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "من مطار جدة إلى مكة", text: "وصولك للعمرة" },
      { href: "/routes/makkah-to-madinah", label: "من مكة إلى المدينة المنورة", text: "نحو 440 كم بين المدينتين" },
      { href: "/airport-transfer/madinah-airport", label: "مطار المدينة المنورة", text: "الوصول والمغادرة من مطار المدينة" },
      { href: "/umrah-taxi-service", label: "تنقلات العمرة", text: "كل مشاوير الرحلة في عرض سعر واحد" },
    ],
  },
  steps: [
    { title: "أرسل خطتك", text: "المدينة وفندقك والتاريخ ووقت البدء وعددكم والمواقع التي تريدها." },
    { title: "استلم عرض السعر", text: "نرد عليك بالسيارة ومدة الحجز والسعر." },
    { title: "أكّد", text: "تُحجز زيارتك بمجرد تأكيدك." },
    { title: "انطلق", text: "يستلمك السائق من فندقك ويبقى معك حتى تعود." },
  ],
  cta: { heading: "اطلب عرض سعر لزيارتك", text: "أخبرنا بالمدينة وفندقك والتاريخ ووقت البدء وعددكم والمواقع التي تريد زيارتها." },
};

export const ZS_UI_AR: typeof ZS_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في زيارة بسيارة خاصة. المدينة والفندق والتاريخ والمواقع:",
  waLabel: "تفضّل واتساب؟",
  seePrices: "اطّلع على الأسعار",
  k: { prices: "الأسعار", loops: "المواقع", tips: "يوم الزيارة", combine: "رحلتك", booking: "الخطوات", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن تاكسي الزيارة",
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  sar: (n: number) => `${n.toLocaleString("en-US")} ريال`,
  from: "من",
  km: (n: number) => `${n} كم`,
  cars: { sedan: "سيدان", sedanDetail: "تويوتا كامري أو ما يماثلها، حتى 3 ركاب", suv: "دفع رباعي كبير", suvDetail: "جي إم سي يوكن أو ما يماثلها، حتى 7 ركاب" },
  tiers: { short: "حتى 3 ساعات", day: "يوم كامل", dayHours: "6–8 ساعات" },
  form: { serviceType: "نقل الزيارة", route: "Ziyarat", pickup: "", dropoff: "مواقع الزيارة", message: "المدينة، المواقع، وقت البدء، عدد الركاب" },
  catalog: "الزيارة بسيارة خاصة في مكة المكرمة والمدينة المنورة: أسعار تبدأ من",
  offer: (car: string, time: string) => `سعر يبدأ من: ${car} مع سائق للزيارة في مكة المكرمة أو المدينة المنورة، ${time}، للسيارة كاملة`,
};

export const ZS_FAQS_AR: Faq[] = [
  { question: "كم سعر تاكسي الزيارة؟", answer: "السيدان (حتى 3 ركاب) من 250 ريالًا لمدة حتى 3 ساعات، ومن 600 ريال ليوم كامل من 6 إلى 8 ساعات. والدفع الرباعي الكبير مثل جي إم سي يوكن (حتى 7 ركاب) من 400 ريال و1,000 ريال. والأسعار نفسها في مكة المكرمة والمدينة المنورة." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة كاملة مع سائقها طوال الوقت الذي تحجزه، مهما كان عدد الركاب في حدود سعتها." },
  { question: "ما المواقع التي يمكن زيارتها في مكة؟", answer: "عادةً جبل النور (غار حراء) وجبل ثور ومنى ومزدلفة وعرفات، ويُضاف كثيرًا مقبرة المعلاة ومسجد عائشة. أنت تختار المحطات وترتيبها." },
  { question: "ما المواقع التي يمكن زيارتها في المدينة المنورة؟", answer: "عادةً مسجد قباء ومسجد القبلتين والمساجد السبعة وجبل أحد. والجولة من المسجد النبوي نحو 35 كم بالطريق." },
  { question: "هل تكفي 3 ساعات؟", answer: "في المدينة المنورة تكفي للمواقع الأربعة الرئيسية مع توقفات قصيرة. وفي مكة تناسب موقعين أو ثلاثة متقاربة؛ أما الجولة كاملة، نحو 84 كم مع جبل ثور، فالأنسب لها يوم كامل." },
  { question: "هل ينتظرنا السائق عند كل موقع؟", answer: "نعم. السيارة والسائق لك طوال الوقت الذي تحجزه، فينتظرك السائق أثناء زيارتك ثم ينقلك إلى المحطة التالية." },
  { question: "هل يمكننا الصعود إلى غار حراء؟", answer: "نعم، مشيًا على الأقدام. توصلك السيارة إلى سفح جبل النور، والصعود شديد الانحدار وتستغرق الزيارة مع الصعود 2–4 ساعات، فاحجز يومًا كاملًا إن كنت تنوي الصعود." },
  { question: "هل يمكن زيارة منى وعرفات في أيام الحج؟", answer: "لا. من 8 إلى 13 ذي الحجة تكون هذه المواقع مخصصة للحجاج المسجلين ونقلهم الرسمي. ويمكنك زيارتها في غير هذه الأيام." },
  { question: "هل يشرح السائق المواقع؟", answer: "لا. هذه خدمة نقل لا جولة بمرشد. ويتحدث السائقون العربية والأردية." },
  { question: "نحن مجموعة كبيرة، فما السيارة المناسبة؟", answer: "السيدان حتى 3 ركاب، والدفع الرباعي الكبير حتى 7. ولسيارة دفع رباعي متوسطة أو فان، اسألنا ونرتبها لك إن أمكن." },
  { question: "كيف أحجز الزيارة؟", answer: "راسلنا عبر واتساب على الرقم ‎+966 53 901 3457 أو استخدم النموذج في هذه الصفحة مع المدينة وفندقك والتاريخ ووقت البدء وعددكم والمواقع التي تريدها، ونرد عليك بالسيارة والسعر." },
  { question: "هل يمكنني طلب مقعد أطفال؟", answer: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
];

const W = "https://en.wikipedia.org/wiki/";
export const ZS_MENTIONS = [
  { "@type": "Mountain", name: "Jabal al-Nour", sameAs: `${W}Jabal_al-Nour` },
  { "@type": "Mountain", name: "Jabal Thawr", sameAs: `${W}Jabal_Thawr` },
  { "@type": "Place", name: "Mina", sameAs: `${W}Mina,_Saudi_Arabia` },
  { "@type": "Place", name: "Muzdalifah", sameAs: `${W}Muzdalifah` },
  { "@type": "Place", name: "Mount Arafat", sameAs: `${W}Mount_Arafat` },
  { "@type": "Mosque", name: "Quba Mosque", sameAs: `${W}Quba_Mosque` },
  { "@type": "Mosque", name: "Masjid al-Qiblatayn", sameAs: `${W}Masjid_al-Qiblatayn` },
  { "@type": "Mosque", name: "Al-Fath Mosque (the Seven Mosques)", sameAs: `${W}Al-Fath_Mosque` },
  { "@type": "Mountain", name: "Mount Uhud", sameAs: `${W}Mount_Uhud` },
];
