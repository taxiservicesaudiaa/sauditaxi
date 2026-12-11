import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";

/**
 * /routes/madinah-to-jeddah and its Arabic page — copy for components/routes/MadinahJeddahRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: how far, how long, how much; where does my trip
 * end (Jeddah city, Jeddah Airport or a Makkah hotel); where in Madinah you collect me; can I stop at Dhul Hulaifah
 * for ihram; which road; car or Haramain train; where in Jeddah you drop me.
 * The airport variant (/routes/madinah-to-jeddah-airport, data/madinah-to-jeddah-airport-route.ts) covers flight
 * timing, terminals and the train/flight alternatives; FAQs do not repeat between the two.
 *
 * PRICES (data/route-vehicle-fares.ts; partner rate sheet Dec 2026, Jeddah ⇄ Madinah, airport = city, Makkah =
 *   Jeddah): Camry 350 · Hyundai Staria/H1 van 450 · Toyota Fortuner 600 · GMC Yukon 1,000. SAR, whole car, one
 *   way, starting prices. The +90 SAR Umrah parking applies only to pickups at Jeddah Airport, not to this route.
 * OWNER: 24/7; stops wherever the client asks; NO overnight stays; drivers speak Arabic and Urdu.
 * Routing (OSRM, 11 Dec 2026), from the Prophet's Mosque (24.4672, 39.6112):
 *   Tahlia St (central Jeddah) 406.0 km / 4.6 h free-flow · Al-Balad 410.6 · North Corniche 394.8 · Obhur 385.6 ·
 *   Al-Hamdaniyah 388.6 · KAIA Terminal 1 395.7 · Masjid al-Haram, Makkah 440.8.
 *   To Tahlia from: Quba 404.5 · Madinah Haramain station 414.8 · Madinah Airport (MED) 421.6.
 *   Dhul Hulaifah mosque (24.4136, 39.5436) is 13.7 km from the Prophet's Mosque; routing via it adds ≈2 km.
 *   Road: Hijrah road / Route 15 from ≈km 6 to ≈km 304, the Jeddah–Madinah link road west to Highway 5 near Thuwal
 *   (≈km 317), Highway 5 south ≈57 km, then Madinah Road (Route 271) for ≈27 km into Jeddah. No toll sections.
 * Haramain railway (sar.hhr.sa): stations at Madinah, KAEC, Jeddah Airport and Al-Sulimaniyah (Jeddah); Madinah
 *   station is ≈9 km east of the Prophet's Mosque (see data/jeddah-to-madinah-route.ts).
 * NOT stated: fixed or all-inclusive prices, fuel/toll inclusions, luggage help, flight tracking, arrival-time
 *   guarantees, train times or fares, English-speaking drivers.
 */

export const MDJ_PATH = "/routes/madinah-to-jeddah";
export const MDJ_REVIEWED = "2026-12-11";

export const MDJ_PHOTOS = {
  hero: MP.nabawiGate,
  coast: MP.jeddahWaterfront,
  aerial: MED_PHOTOS.aerial,
  quba: MED_PHOTOS.quba,
  medAirport: MED_AIRPORT_PHOTOS.terminal,
  dhul: MP.dhulHulaifah,
  train: MP.train,
  kaia: JPORT_PHOTOS.t1,
  abraj: MP.abraj,
  tahlia: MJ_PHOTOS.tahlia,
  balad: MP.alBalad,
  corniche: MP.jeddahCorniche,
  fountain: MP.fountain,
};
type Pk = keyof typeof MDJ_PHOTOS;

export const MDJ = {
  h1: "Madinah to Jeddah by Private Car",
  kicker: "From the Prophet's city to the Red Sea",
  summary:
    "Madinah to Jeddah is about 405 km by road from the Prophet's Mosque to central Jeddah, around 4½ hours of driving before stops. A private car costs from SAR 350 one way for a Toyota Camry (whole car), SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. Available 24/7, with a stop at Dhul Hulaifah for ihram if you ask and drop-off anywhere in Jeddah or at your Makkah hotel.",
  intro:
    "Your visit to Madinah is over and the coast is next. We collect you at your hotel, you leave when it suits you, and the car is yours all the way to the door in Jeddah.",
  bridge: { km: "≈405 km", time: "about 4½ hours of driving", from: "Madinah", to: "Jeddah" },
  price: { label: "From", value: "SAR 350", note: "Toyota Camry · whole car · one way" },
  formTitle: "Get your Madinah to Jeddah price",
  ends: {
    heading: "Where does your trip end?",
    intro: "Most people leaving Madinah are going to one of three places. The starting price is the same for all three.",
    items: [
      { name: "Jeddah: hotel, home or address", km: "≈405 km", photo: "tahlia" as Pk, text: "Anywhere in the city, from Al-Balad in the south to Obhur in the north. This page.", link: null as null | { href: string; label: string } },
      { name: "Jeddah Airport, for your flight", km: "≈396 km", photo: "kaia" as Pk, text: "Flying home from King Abdulaziz International Airport? Timing, terminals and other ways to get there are on their own page.", link: { href: "/routes/madinah-to-jeddah-airport", label: "Madinah to Jeddah Airport" } },
      { name: "Your hotel in Makkah, for Umrah", km: "≈441 km", photo: "abraj" as Pk, text: "Straight to Makkah by the Hijrah road, with the miqat stop on the way out of Madinah.", link: { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah" } },
    ],
  },
  leave: {
    heading: "Pickup anywhere in Madinah",
    intro: "Most trips start at a hotel near the Prophet's Mosque. Road distance to central Jeddah from each starting point:",
    rows: [
      { place: "Central Area hotels, around the Prophet's Mosque", km: "≈406 km", note: "Give us the hotel name. If a car can't reach the entrance, we agree the nearest pickup point with you." },
      { place: "Quba and the south of the city", km: "≈405 km", note: "Quba is on your side of town for the road south." },
      { place: "Madinah Haramain railway station", km: "≈415 km", note: "The station is about 9 km east of the Prophet's Mosque." },
      { place: "Madinah Airport (MED)", km: "≈422 km", note: "Landed in Madinah and going straight to Jeddah? Same starting price." },
    ],
    photos: ["aerial", "quba", "medAirport"] as Pk[],
  },
  miqat: {
    heading: "Continuing to Makkah for Umrah? Your miqat is on the way out of town",
    text: "Pilgrims leaving Madinah with the intention of Umrah put on ihram at Dhul Hulaifah, also called Abyar Ali. The miqat mosque is about 14 km from the Prophet's Mosque, right by the road south, and stopping there adds only about 2 km. Just tell the driver; take as long as you need to change and pray.",
    permit: "Umrah needs a permit booked through Nusuk before you enter Makkah.",
    source: { href: "https://www.nusuk.sa", label: "Nusuk (official)" },
    waLabel: "Ask about stopping at the miqat",
  },
  road: {
    heading: "The road south",
    intro: "One road for most of the way, then the coast. Distances from the Prophet's Mosque:",
    legs: [
      { km: "0", title: "The Prophet's Mosque", text: "Out through the city to the south-west." },
      { km: "≈14", title: "Dhul Hulaifah (Abyar Ali)", text: "The miqat mosque beside the road. A stop if you ask." },
      { km: "≈37", title: "The Hijrah road (Route 15)", text: "Open desert and black lava hills for about 270 km." },
      { km: "≈307", title: "West to the coast near Thuwal", text: "A short link road joins Highway 5 by the Red Sea." },
      { km: "≈374", title: "Madinah Road into Jeddah", text: "You enter Jeddah from the north, past Obhur and the airport." },
      { km: "≈406", title: "Central Jeddah", text: "Tahlia Street. Al-Balad is about 5 km further south." },
    ],
    tolls: "The routing data we checked shows no toll sections. Stop wherever you like on the way: for prayer, food or rest. We don't plan overnight stays.",
  },
  train: {
    heading: "Private car or the Haramain train?",
    intro: "The Haramain High Speed Railway runs from Madinah to Jeddah, with stops at Jeddah Airport and Al-Sulimaniyah in the city. Both can work; it depends on your group and your bags.",
    car: [
      "Door to door: your Madinah hotel to your Jeddah address.",
      "Everyone and every bag stays in one vehicle.",
      "You choose when to leave, and stop where you like, including the miqat.",
    ],
    train: [
      "Madinah station is about 9 km from the Prophet's Mosque, so you need a ride to the station first.",
      "In Jeddah you need onward transport from the station to your hotel.",
      "Suits light travellers whose timetable and tickets fit their plans.",
    ],
    note: "Check current timetables, fares and luggage rules with the railway.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official)" },
  },
  drops: {
    heading: "Where in Jeddah",
    intro: "The road comes into Jeddah from the north, so the northern districts are the closest. Distances from the Prophet's Mosque:",
    items: [
      { name: "Obhur and the north", km: "≈386 km", photo: "corniche" as Pk },
      { name: "North Corniche", km: "≈395 km", photo: "fountain" as Pk },
      { name: "Tahlia Street, central Jeddah", km: "≈406 km", photo: "tahlia" as Pk },
      { name: "Al-Balad, the old town", km: "≈411 km", photo: "balad" as Pk },
    ],
    more: "Any other address in Jeddah works too: send it with your booking.",
  },
  plan: {
    heading: "Before you leave Madinah",
    items: [
      { title: "Count your bags", text: "Suitcases, cabin bags and anything bought in Madinah, such as boxes of dates. It decides the car." },
      { title: "Choose a car by people and luggage", text: "On this route the van (up to 7 people) starts lower than the Fortuner: SAR 450 against SAR 600." },
      { title: "Pick a leaving time", text: "We drive 24/7. Many people leave after a prayer at the Prophet's Mosque; tell us which one." },
      { title: "Say if you need the miqat", text: "If you're going on to Umrah, mention it so the stop at Dhul Hulaifah is planned in." },
    ],
  },
  related:
    "Flying out? Use [Madinah to Jeddah Airport](/routes/madinah-to-jeddah-airport). Going to Makkah first? See [Madinah to Makkah](/routes/madinah-to-makkah). Coming back the other way is [Jeddah to Madinah](/routes/jeddah-to-madinah). Still in Madinah? There's [Ziyarat tours](/ziyarat-taxi-service) and [Madinah Airport transfers](/airport-transfer/madinah-airport). Once you're in Jeddah, there's [Jeddah taxi](/taxi-service/jeddah) and [Jeddah to Makkah](/routes/jeddah-to-makkah).",
  steps: [
    { title: "Send the trip", text: "Your Madinah hotel, Jeddah address, date, passengers and bags." },
    { title: "Choose the car", text: "From SAR 350 for a sedan to SAR 1,000 for a GMC Yukon." },
    { title: "Get the price", text: "We confirm the car, the pickup time and your price." },
    { title: "Travel", text: "The driver collects you at the agreed time and place." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Madinah to Jeddah Car", text: "Send your Madinah hotel, Jeddah address, date, passengers and bags. We reply with your car and price." },
};

export const MDJ_FAQS: Faq[] = [
  { question: "How much is a private car from Madinah to Jeddah?", answer: "From SAR 350 one way for a Toyota Camry, SAR 450 for a Hyundai Staria or H1 van, SAR 600 for a Toyota Fortuner and SAR 1,000 for a GMC Yukon. Each price is for the whole car, not per seat. We confirm your exact price when you book." },
  { question: "How far is Jeddah from Madinah by road?", answer: "About 405 km from the Prophet's Mosque to Tahlia Street in central Jeddah. North Jeddah is closer, about 386–395 km, because the road enters the city from the north." },
  { question: "How long is the drive?", answer: "Around 4½ hours of driving before stops. Add time for prayer and rest stops and for traffic in Jeddah." },
  { question: "Can we stop at Dhul Hulaifah to put on ihram?", answer: "Yes. The miqat mosque is about 14 km from the Prophet's Mosque, beside the road south. Ask the driver to stop there, for as long as you need." },
  { question: "Can you take us to our hotel in Makkah instead of Jeddah?", answer: "Yes, at the same starting price. It's about 441 km from the Prophet's Mosque to Masjid al-Haram; see our Madinah to Makkah page." },
  { question: "Why is the van cheaper than the Fortuner?", answer: "On this route the Hyundai Staria or H1 van starts at SAR 450 and the Toyota Fortuner at SAR 600. If you are 4–7 people with bags, the van is usually the better value." },
  { question: "Can you collect us from Madinah Airport?", answer: "Yes. Madinah Airport to central Jeddah is about 422 km, at the same starting price as a hotel pickup." },
  { question: "Should we take the Haramain train or a car?", answer: "The train needs a ride to Madinah station (about 9 km from the Prophet's Mosque) and another from the Jeddah station. A car takes you door to door with your bags in one vehicle. Light travellers often find the train easy; families with luggage often prefer the car." },
  { question: "Do you drive at night?", answer: "Yes. We work 24/7, so you can leave Madinah at any hour. We don't plan overnight stays on the way." },
];

export const MDJ_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Madinah to Jeddah. Madinah hotel, Jeddah address, date and passengers:",
  waMiqat: "Hello! I'm travelling from Madinah and want to stop at Dhul Hulaifah for ihram. Date, hotel and passengers:",
  waLabel: "Prefer WhatsApp?",
  k: { ends: "Destination", leave: "Pickup", miqat: "Ihram", road: "The road", train: "Car or train", drops: "Drop-off", plan: "Before you go", related: "Related trips", booking: "Booking", faq: "Questions" },
  th: { place: "Pickup", km: "To central Jeddah" },
  stepsTitle: "Book in four steps",
  faqTitle: "Madinah to Jeddah questions",
  relatedTitle: "Other trips you might need",
  carTitle: "Private car",
  trainTitle: "Haramain train",
  thisPage: "You're on this page",
  form: { serviceType: "Intercity Transfer", route: "Madinah to Jeddah", pickup: "Madinah", dropoff: "Jeddah", message: "Your Madinah hotel, Jeddah address, passengers, bags, child seats, miqat stop" },
};

export const MDJ_UI_AR: typeof MDJ_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من المدينة المنورة إلى جدة. الفندق في المدينة والعنوان في جدة والتاريخ وعدد الركاب:",
  waMiqat: "مرحبًا، سأسافر من المدينة المنورة وأرغب في التوقف عند ذي الحليفة للإحرام. التاريخ والفندق وعدد الركاب:",
  waLabel: "تفضّل واتساب؟",
  k: { ends: "الوجهة", leave: "الاستلام", miqat: "الإحرام", road: "الطريق", train: "سيارة أم قطار", drops: "الوصول", plan: "قبل الانطلاق", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  th: { place: "مكان الاستلام", km: "إلى وسط جدة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من المدينة المنورة إلى جدة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  carTitle: "سيارة خاصة",
  trainTitle: "قطار الحرمين",
  thisPage: "أنت في هذه الصفحة",
  form: { serviceType: "نقل بين المدن", route: "Madinah to Jeddah", pickup: "Madinah", dropoff: "Jeddah", message: "فندقك في المدينة، العنوان في جدة، عدد الركاب، الحقائب، مقاعد الأطفال، التوقف عند الميقات" },
};

export const MDJ_PHOTOS_AR: typeof MDJ_PHOTOS = {
  hero: { ...MDJ_PHOTOS.hero, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  coast: { ...MDJ_PHOTOS.coast, alt: "منظر جوي لواجهة جدة البحرية والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  aerial: { ...MDJ_PHOTOS.aerial, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
  quba: { ...MDJ_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  medAirport: { ...MDJ_PHOTOS.medAirport, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلتها البيضاء على شكل سعف النخيل", caption: "مطار الأمير محمد بن عبدالعزيز الدولي (المدينة المنورة)" },
  dhul: { ...MDJ_PHOTOS.dhul, alt: "المدخل المقوّس الأبيض والمئذنتان لمسجد ذي الحليفة (أبيار علي) مع النخيل والسيارات أمامه", caption: "مسجد الميقات في ذي الحليفة (أبيار علي)" },
  train: { ...MDJ_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
  kaia: { ...MDJ_PHOTOS.kaia, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  abraj: { ...MDJ_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  tahlia: { ...MDJ_PHOTOS.tahlia, alt: "شارع واسع تحفه النخيل في وسط جدة من الأعلى، مع السيارات والمباني الإدارية", caption: "شارع التحلية في وسط جدة" },
  balad: { ...MDJ_PHOTOS.balad, alt: "بوابة تاريخية من الحجر المرجاني في جدة البلد", caption: "جدة البلد" },
  corniche: { ...MDJ_PHOTOS.corniche, alt: "ممشى كورنيش جدة على البحر الأحمر", caption: "كورنيش جدة" },
  fountain: { ...MDJ_PHOTOS.fountain, alt: "نافورة الملك فهد ترتفع فوق البحر الأحمر قبالة كورنيش جدة", caption: "نافورة الملك فهد، جدة" },
};

export const MDJ_AR: typeof MDJ = {
  h1: "من المدينة المنورة إلى جدة بسيارة خاصة",
  kicker: "من مدينة النبي ﷺ إلى البحر الأحمر",
  summary:
    "المسافة من المدينة المنورة إلى جدة نحو 405 كم بالطريق من المسجد النبوي إلى وسط جدة، أي قرابة 4 ساعات ونصف من القيادة قبل التوقفات. تبدأ أسعار السيارة الخاصة من 350 ريالًا للاتجاه الواحد لسيارة تويوتا كامري (السيارة كاملة)، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. متاحون على مدار الساعة، ونتوقف عند ذي الحليفة للإحرام إن طلبت، والتوصيل إلى أي مكان في جدة أو إلى فندقك في مكة.",
  intro:
    "انتهت زيارتك للمدينة المنورة وحان وقت التوجه إلى الساحل. نستقبلك من فندقك، وتنطلق في الوقت الذي يناسبك، والسيارة لك وحدك حتى باب وجهتك في جدة.",
  bridge: { km: "نحو 405 كم", time: "قرابة 4 ساعات ونصف من القيادة", from: "المدينة المنورة", to: "جدة" },
  price: { label: "يبدأ من", value: "350 ريالًا", note: "تويوتا كامري · السيارة كاملة · اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك من المدينة إلى جدة",
  ends: {
    heading: "إلى أين تنتهي رحلتك؟",
    intro: "معظم المغادرين من المدينة المنورة يتجهون إلى واحد من ثلاثة أماكن، والسعر المبدئي واحد للثلاثة.",
    items: [
      { name: "جدة: فندق أو منزل أو أي عنوان", km: "نحو 405 كم", photo: "tahlia", text: "أي مكان في المدينة، من جدة البلد جنوبًا إلى أبحر شمالًا. وهي موضوع هذه الصفحة.", link: null },
      { name: "مطار جدة، للحاق برحلتك", km: "نحو 396 كم", photo: "kaia", text: "ستغادر من مطار الملك عبدالعزيز الدولي؟ التوقيت والصالات والطرق الأخرى للوصول في صفحة خاصة.", link: { href: "/routes/madinah-to-jeddah-airport", label: "من المدينة إلى مطار جدة" } },
      { name: "فندقك في مكة، لأداء العمرة", km: "نحو 441 كم", photo: "abraj", text: "مباشرة إلى مكة عبر طريق الهجرة، مع التوقف عند الميقات عند الخروج من المدينة.", link: { href: "/routes/madinah-to-makkah", label: "من المدينة إلى مكة" } },
    ],
  },
  leave: {
    heading: "نستقبلك من أي مكان في المدينة المنورة",
    intro: "تبدأ معظم الرحلات من فندق قرب المسجد النبوي. المسافة بالطريق إلى وسط جدة من كل نقطة انطلاق:",
    rows: [
      { place: "فنادق المنطقة المركزية حول المسجد النبوي", km: "نحو 406 كم", note: "أرسل لنا اسم الفندق. إن تعذر وصول السيارة إلى المدخل نتفق معك على أقرب نقطة استلام." },
      { place: "قباء وجنوب المدينة", km: "نحو 405 كم", note: "قباء في الجهة التي يبدأ منها الطريق جنوبًا." },
      { place: "محطة قطار الحرمين في المدينة", km: "نحو 415 كم", note: "تقع المحطة على بعد نحو 9 كم شرق المسجد النبوي." },
      { place: "مطار المدينة المنورة (MED)", km: "نحو 422 كم", note: "وصلت إلى المدينة وتريد التوجه مباشرة إلى جدة؟ بالسعر المبدئي نفسه." },
    ],
    photos: ["aerial", "quba", "medAirport"],
  },
  miqat: {
    heading: "متجه إلى مكة لأداء العمرة؟ الميقات في طريق خروجك من المدينة",
    text: "يُحرم القادمون من المدينة المنورة بنية العمرة من ذي الحليفة، المعروفة بأبيار علي. يقع مسجد الميقات على بعد نحو 14 كم من المسجد النبوي بجوار الطريق جنوبًا، والتوقف عنده لا يضيف إلا نحو 2 كم. أخبر السائق ويتوقف لك المدة التي تحتاجها للإحرام والصلاة.",
    permit: "تحتاج العمرة إلى تصريح يُحجز عبر نسك قبل دخول مكة.",
    source: { href: "https://www.nusuk.sa", label: "نسك (الموقع الرسمي)" },
    waLabel: "اسأل عن التوقف عند الميقات",
  },
  road: {
    heading: "الطريق جنوبًا",
    intro: "طريق واحد في معظم الرحلة ثم الساحل. المسافات من المسجد النبوي:",
    legs: [
      { km: "0", title: "المسجد النبوي", text: "الخروج عبر المدينة باتجاه الجنوب الغربي." },
      { km: "نحو 14", title: "ذو الحليفة (أبيار علي)", text: "مسجد الميقات بجوار الطريق، والتوقف عند طلبك." },
      { km: "نحو 37", title: "طريق الهجرة (الطريق 15)", text: "صحراء مفتوحة وحرّات سوداء لمسافة تقارب 270 كم." },
      { km: "نحو 307", title: "غربًا إلى الساحل قرب ثول", text: "طريق قصير يصل إلى الطريق 5 بمحاذاة البحر الأحمر." },
      { km: "نحو 374", title: "طريق المدينة إلى داخل جدة", text: "تدخل جدة من الشمال مرورًا بأبحر والمطار." },
      { km: "نحو 406", title: "وسط جدة", text: "شارع التحلية، وجدة البلد أبعد بنحو 5 كم جنوبًا." },
    ],
    tolls: "لم تُظهر بيانات المسار التي راجعناها أي رسوم طرق. توقف حيث تشاء في الطريق للصلاة أو الطعام أو الراحة، ولا نخطط للمبيت.",
  },
  train: {
    heading: "سيارة خاصة أم قطار الحرمين؟",
    intro: "يربط قطار الحرمين السريع المدينة المنورة بجدة، مع محطة في مطار جدة ومحطة السليمانية داخل المدينة. كلاهما خيار جيد، والأمر يعتمد على مجموعتك وحقائبك.",
    car: [
      "من الباب إلى الباب: من فندقك في المدينة إلى عنوانك في جدة.",
      "جميع الركاب والحقائب في مركبة واحدة.",
      "تختار وقت الانطلاق وتتوقف حيث تشاء، بما في ذلك الميقات.",
    ],
    train: [
      "تبعد محطة المدينة نحو 9 كم عن المسجد النبوي، فتحتاج إلى وسيلة توصلك إليها أولًا.",
      "وفي جدة تحتاج إلى وسيلة من المحطة إلى فندقك.",
      "يناسب المسافرين بأمتعة خفيفة إذا ناسبتهم المواعيد والتذاكر.",
    ],
    note: "تحقق من المواعيد والأسعار وقواعد الأمتعة الحالية لدى قطار الحرمين.",
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  drops: {
    heading: "إلى أين في جدة",
    intro: "يدخل الطريق جدة من الشمال، لذا فالأحياء الشمالية هي الأقرب. المسافات من المسجد النبوي:",
    items: [
      { name: "أبحر وشمال جدة", km: "نحو 386 كم", photo: "corniche" },
      { name: "الكورنيش الشمالي", km: "نحو 395 كم", photo: "fountain" },
      { name: "شارع التحلية، وسط جدة", km: "نحو 406 كم", photo: "tahlia" },
      { name: "جدة البلد، المدينة القديمة", km: "نحو 411 كم", photo: "balad" },
    ],
    more: "ونوصلك إلى أي عنوان آخر في جدة: أرسله مع طلب الحجز.",
  },
  plan: {
    heading: "قبل مغادرة المدينة المنورة",
    items: [
      { title: "احسب حقائبك", text: "الحقائب الكبيرة وحقائب اليد وما اشتريته من المدينة كعلب التمر. على أساسها نختار السيارة." },
      { title: "اختر السيارة حسب الركاب والأمتعة", text: "في هذا المسار يبدأ سعر الفان (حتى 7 ركاب) أقل من الفورتشنر: 450 ريالًا مقابل 600 ريال." },
      { title: "حدد وقت الانطلاق", text: "نعمل على مدار الساعة. كثيرون يغادرون بعد صلاة في المسجد النبوي؛ أخبرنا بأي صلاة." },
      { title: "أخبرنا إن احتجت إلى الميقات", text: "إن كنت متجهًا إلى العمرة فاذكر ذلك ليُحسب التوقف عند ذي الحليفة." },
    ],
  },
  related:
    "ستسافر جوًا؟ احجز [من المدينة إلى مطار جدة](/routes/madinah-to-jeddah-airport). متجه إلى مكة أولًا؟ راجع [من المدينة إلى مكة](/routes/madinah-to-makkah). وفي الاتجاه المعاكس [من جدة إلى المدينة المنورة](/routes/jeddah-to-madinah). ما زلت في المدينة؟ لدينا [جولات الزيارات](/ziyarat-taxi-service) و[التوصيل من مطار المدينة وإليه](/airport-transfer/madinah-airport). وبعد وصولك إلى جدة تجد [تاكسي جدة](/taxi-service/jeddah) و[من جدة إلى مكة](/routes/jeddah-to-makkah).",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "فندقك في المدينة، العنوان في جدة، التاريخ، عدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "من 350 ريالًا للسيدان حتى 1,000 ريال لجي إم سي يوكن." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر." },
    { title: "انطلق", text: "يستقبلك السائق في الوقت والمكان المتفق عليهما." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من المدينة المنورة إلى جدة", text: "أرسل اسم فندقك في المدينة، والعنوان في جدة، والتاريخ، وعدد الركاب والحقائب. نرد عليك بالسيارة والسعر." },
};

export const MDJ_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من المدينة المنورة إلى جدة؟", answer: "يبدأ من 350 ريالًا للاتجاه الواحد لتويوتا كامري، و450 ريالًا لفان هيونداي ستاريا أو H1، و600 ريال لتويوتا فورتشنر، و1,000 ريال لجي إم سي يوكن. السعر للسيارة كاملة لا للمقعد، ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم المسافة بين المدينة المنورة وجدة بالطريق؟", answer: "نحو 405 كم من المسجد النبوي إلى شارع التحلية في وسط جدة. وشمال جدة أقرب، بين 386 و395 كم تقريبًا، لأن الطريق يدخل المدينة من الشمال." },
  { question: "كم تستغرق الرحلة بالسيارة؟", answer: "قرابة 4 ساعات ونصف من القيادة قبل التوقفات. أضف وقتًا للصلاة والاستراحة ولزحام جدة." },
  { question: "هل يمكن التوقف عند ذي الحليفة للإحرام؟", answer: "نعم. يقع مسجد الميقات على بعد نحو 14 كم من المسجد النبوي بجوار الطريق جنوبًا. اطلب من السائق ويتوقف لك المدة التي تحتاجها." },
  { question: "هل يمكن إيصالنا إلى فندقنا في مكة بدلًا من جدة؟", answer: "نعم، بالسعر المبدئي نفسه. المسافة نحو 441 كم من المسجد النبوي إلى المسجد الحرام؛ راجع صفحة من المدينة إلى مكة." },
  { question: "لماذا سعر الفان أقل من الفورتشنر؟", answer: "في هذا المسار يبدأ سعر فان هيونداي ستاريا أو H1 من 450 ريالًا، والفورتشنر من 600 ريال. إن كنتم من 4 إلى 7 أشخاص مع حقائب فالفان غالبًا هو الخيار الأوفر." },
  { question: "هل تستقبلوننا من مطار المدينة المنورة؟", answer: "نعم. المسافة من مطار المدينة إلى وسط جدة نحو 422 كم، بالسعر المبدئي نفسه للاستلام من الفندق." },
  { question: "هل نأخذ قطار الحرمين أم السيارة؟", answer: "يحتاج القطار إلى وسيلة توصلك إلى محطة المدينة (على بعد نحو 9 كم من المسجد النبوي) وأخرى من محطة جدة. أما السيارة فتأخذك من الباب إلى الباب مع حقائبك في مركبة واحدة. المسافرون بأمتعة خفيفة يجدون القطار سهلًا غالبًا، والعائلات مع الأمتعة تفضل السيارة عادة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، نعمل على مدار الساعة، فيمكنك مغادرة المدينة في أي وقت. ولا نخطط للمبيت في الطريق." },
];
