import type { Faq } from "@/data/faqs";
import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";

/**
 * /routes/hofuf-to-riyadh and its Arabic page: copy for components/routes/HofufRiyadhRouteView.tsx (rebuilt 13 Dec 2026).
 * Angle: from Al-Ahsa back to the capital: work, home or a flight from King Khalid International Airport. A map of
 * Riyadh districts with the measured distance to each, a pickup-time calculator for RUH flights, pickups across
 * Al-Ahsa, car or train, a checklist and links.
 *
 * PRICES: partner sheet "Riyadh ⇄ Hofuf": from SAR 600 (sedan) and SAR 1,000 (GMC Yukon), both directions.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. No flight tracking.
 * Routing (OSRM, 13 Dec 2026) from central Hofuf (25.3797, 49.5865) to: east Riyadh (Al Rawdah) 316.1 km (216 min) ·
 *   KKIA 320.0 (220) · KAFD 324.6 (222) · Olaya 327.2 (222) · Al Malqa 327.2 (221) · Al Batha 329.1 (226) · Diplomatic
 *   Quarter 334.4 (225). Pickups to Olaya: HOF airport 320.8 · Hofuf station 324.9 · Al-Mubarraz 327.7 · Jabal Al-Qarah
 *   336.4. Road as on /routes/riyadh-to-hofuf, in reverse.
 * Calculator: departure − 3 h (international) or 2 h (domestic) at the airport − 3 h 45 min driving − 15 min to load
 *   up. A rough guide; "check your airline".
 */

export const HFR_PATH = "/routes/hofuf-to-riyadh";
export const HFR_REVIEWED = "2026-12-13";

export const HFR_PHOTOS = {
  hero: RIYADH_PHOTOS.skyline,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  dq: RIYADH_PHOTOS.dq,
  airport: RIYADH_PHOTOS.airport,
  highway: RB_PHOTOS.highway,
  palms: HOFUF_PHOTOS.palms,
  palace: HOFUF_PHOTOS.palace,
  souqLane: HOFUF_PHOTOS.souqLane,
  qarah: HOFUF_PHOTOS.qarah,
};
type Pk = keyof typeof HFR_PHOTOS;

export const HFR = {
  h1: "Hofuf to Riyadh by Private Car",
  kicker: "Al-Ahsa → Riyadh · about 3¾ hours",
  intro:
    "Back to the capital for work, home or a flight from King Khalid International Airport. A private car collects you anywhere in Al-Ahsa and drives you about 327 km west to your door in Riyadh. From SAR 600 for the whole car.",
  summary:
    "Hofuf to Riyadh is about 327 km by road from central Hofuf to Olaya, roughly 3¾ hours of driving. The road leaves the Al-Ahsa Oasis north-west past Khurais, joins Highway 40 and crosses the Ad-Dahna sands into Riyadh. King Khalid International Airport is about 320 km away. A private car costs from SAR 600 for a sedan (up to 3 passengers) or SAR 1,000 for a GMC Yukon (up to 7), one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 600", note: "sedan, whole car · GMC Yukon from SAR 1,000" },
  formTitle: "Get your price for Hofuf to Riyadh",
  map: {
    heading: "Where in Riyadh are you going?",
    intro: "Each dot is a part of Riyadh, placed roughly where it is. The number is the road distance from central Hofuf.",
    north: "N",
    points: [
      { name: "King Khalid International Airport", km: "≈320 km", time: "about 3¾ h", lat: 24.9576, lon: 46.6988, star: true },
      { name: "Al Malqa", km: "≈327 km", time: "about 3¾ h", lat: 24.81, lon: 46.62, star: false },
      { name: "KAFD", km: "≈325 km", time: "about 3¾ h", lat: 24.765, lon: 46.642, star: false },
      { name: "Olaya", km: "≈327 km", time: "about 3¾ h", lat: 24.7114, lon: 46.6744, star: false },
      { name: "East Riyadh (Al Rawdah)", km: "≈316 km", time: "about 3½ h", lat: 24.73, lon: 46.77, star: false },
      { name: "Diplomatic Quarter", km: "≈334 km", time: "about 3¾ h", lat: 24.687, lon: 46.625, star: false },
      { name: "Al Batha", km: "≈329 km", time: "about 3¾ h", lat: 24.632, lon: 46.716, star: false },
    ],
    note: "East Riyadh is closest, because the road comes in from the east.",
  },
  calc: {
    heading: "Flying from Riyadh? When to leave Al-Ahsa",
    intro: "Enter your flight's departure time from King Khalid International Airport.",
    flightLabel: "Flight departs at",
    typeLabel: "Flight type",
    intl: "International",
    dom: "Domestic",
    result: "Leave Al-Ahsa around",
    breakdown: { airport: "At the airport before departure", drive: "Driving to King Khalid Airport", leave: "Loading bags and setting off" },
    intlH: "3 h",
    domH: "2 h",
    driveH: "3 h 45 min",
    leaveH: "15 min",
    note: "A rough guide. Your airline's check-in rules come first; send us your flight and we confirm the pickup time.",
    prev: "the day before",
  },
  pickups: {
    heading: "Collected anywhere in Al-Ahsa",
    intro: "Road distance to Olaya, measured for this page.",
    rows: [
      { place: "Al-Ahsa International Airport (HOF)", km: "≈321 km" },
      { place: "Hofuf railway station", km: "≈325 km" },
      { place: "Central Hofuf", km: "≈327 km" },
      { place: "Al-Mubarraz", km: "≈328 km" },
      { place: "Jabal Al-Qarah", km: "≈336 km" },
    ],
    photos: ["palace", "souqLane", "qarah"] as Pk[],
  },
  road: {
    heading: "The road west",
    text: "Out through the palm groves, north-west past the Khurais oil field on a long, straight desert road, then onto Highway 40 for the last 111 km. The red dunes of Ad-Dahna mark the final hour before Riyadh. Service stations along Highway 40 make an easy stop for prayer or coffee.",
    photo: "highway" as Pk,
  },
  train: {
    heading: "Car or train?",
    text: "Saudi Arabia Railways' Dammam–Riyadh line stops at Hofuf. It suits light bags and a destination near the Riyadh station. A car is simpler for families, for luggage and dates, and for going straight to an address or to King Khalid Airport.",
    source: { href: "https://www.sar.com.sa", label: "Saudi Arabia Railways (official site)" },
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Al-Ahsa or a location pin",
      "Your Riyadh address, or your flight time if you're going to the airport",
      "How many passengers and bags, including dates and gifts",
      "Child seats, with the children's ages",
      "Passports or IDs handy if you're flying",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/riyadh-to-hofuf", label: "Riyadh to Hofuf", photo: "palms" as Pk },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", photo: "airport" as Pk },
      { href: "/taxi-service/riyadh", label: "Riyadh taxi", photo: "kingdom" as Pk },
      { href: "/routes/hofuf-to-dammam", label: "Hofuf to Dammam", photo: "dq" as Pk },
    ],
    chips: [
      { href: "/taxi-service/hofuf", label: "Hofuf taxi" },
      { href: "/routes/dammam-to-riyadh", label: "Dammam to Riyadh" },
      { href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup in Al-Ahsa, Riyadh address or flight, date, time, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or a GMC Yukon for up to 7." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 600." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Hofuf to Riyadh Car", text: "Send your pickup in Al-Ahsa, your Riyadh address or flight, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const HFR_FAQS: Faq[] = [
  { question: "How much is a taxi from Hofuf to Riyadh?", answer: "From SAR 600 for a sedan (up to 3 passengers) or SAR 1,000 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Riyadh from Hofuf?", answer: "About 327 km by road from central Hofuf to Olaya, roughly 3¾ hours of driving. East Riyadh is a little closer, at about 316 km." },
  { question: "Can you take me to King Khalid International Airport?", answer: "Yes. It's about 320 km from central Hofuf. Send your flight time and we'll suggest a pickup time; as a rough guide, leave about 7 hours before an international flight." },
  { question: "Can you collect me in Al-Mubarraz or at Al-Ahsa Airport?", answer: "Yes. We collect anywhere in Al-Ahsa, including Al-Mubarraz, Al-Ahsa International Airport and the villages around the oasis." },
  { question: "Which road does the car take?", answer: "North-west past Khurais, then Highway 40 across the Ad-Dahna sands into Riyadh." },
  { question: "Is the train an option?", answer: "Yes, Saudi Arabia Railways' line stops at Hofuf. A car is simpler with family, luggage or a destination away from the Riyadh station." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run early in the morning?", answer: "Yes, 24 hours a day, including early starts for morning flights." },
];

export const HFR_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Hofuf to Riyadh. My pickup and date:",
  waLabel: "Prefer WhatsApp?",
  k: { map: "Drop-off", calc: "Flights", pickups: "Pickup", road: "The road", train: "Car or train", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Hofuf to Riyadh questions",
  form: { serviceType: "Intercity Transfer", route: "Hofuf to Riyadh", pickup: "Hofuf", dropoff: "Riyadh", message: "Pickup in Al-Ahsa, Riyadh address or flight time, passengers, bags, child seats" },
};

export const HFR_UI_AR: typeof HFR_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الهفوف إلى الرياض. مكان الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { map: "التوصيل", calc: "الرحلات الجوية", pickups: "الاستلام", road: "الطريق", train: "السيارة أم القطار", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الهفوف إلى الرياض",
  form: { serviceType: "نقل بين المدن", route: "Hofuf to Riyadh", pickup: "Hofuf", dropoff: "Riyadh", message: "مكان الاستلام في الأحساء، العنوان في الرياض أو موعد الرحلة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const HFR_PHOTOS_AR: typeof HFR_PHOTOS = {
  hero: { ...HFR_PHOTOS.hero, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج المركز المالي", caption: "الرياض عند الغروب" },
  kingdom: { ...HFR_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا" },
  kafd: { ...HFR_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي" },
  dq: { ...HFR_PHOTOS.dq, alt: "أفق الرياض عند الغسق من بين الأشجار في الحي الدبلوماسي", caption: "أفق المدينة من الحي الدبلوماسي" },
  airport: { ...HFR_PHOTOS.airport, alt: "واجهة مبنى الركاب في مطار الملك خالد الدولي بالرياض", caption: "مطار الملك خالد الدولي في الرياض" },
  highway: { ...HFR_PHOTOS.highway, alt: "محطة خدمة مضاءة بجانب الطريق 40 عند الغروب، مع مضخات وقود تحت مظلة طويلة ومتجر خلفها", caption: "محطة خدمة على الطريق 40 عند الغروب" },
  palms: { ...HFR_PHOTOS.palms, alt: "أشجار نخيل طويلة ترتفع فوق سور مزرعة بجانب طريق في واحة الأحساء", caption: "نخيل واحة الأحساء" },
  palace: { ...HFR_PHOTOS.palace, alt: "قصر إبراهيم في وسط الهفوف من الأعلى بمسجده ذي القبة البيضاء وأسواره الطينية وبرجه الدائري", caption: "قصر إبراهيم في وسط الهفوف" },
  souqLane: { ...HFR_PHOTOS.souqLane, alt: "ممر مسقوف داخل سوق القيصرية تصطف فيه محلات القماش والبضائع التقليدية", caption: "داخل ممرات سوق القيصرية" },
  qarah: { ...HFR_PHOTOS.qarah, alt: "زوار يمشون في ممر بين جدران صخرية كلسية عالية في جبل القارة", caption: "ممر بين صخور جبل القارة" },
};

export const HFR_AR: typeof HFR = {
  h1: "من الهفوف إلى الرياض بسيارة خاصة",
  kicker: "الأحساء ← الرياض · نحو 3 ساعات و45 دقيقة",
  intro:
    "عودة إلى العاصمة للعمل أو البيت أو رحلة جوية من مطار الملك خالد الدولي. تستلمك سيارة خاصة من أي مكان في الأحساء وتقطع بك نحو 327 كم غربًا حتى بابك في الرياض. من 600 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الهفوف إلى الرياض نحو 327 كم بالطريق من وسط الهفوف إلى العليا، أي قرابة 3 ساعات و45 دقيقة من القيادة. يخرج الطريق من واحة الأحساء شمالًا غربًا مرورًا بخريص، ثم ينضم إلى الطريق 40 ويعبر رمال الدهناء حتى الرياض. ومطار الملك خالد الدولي على بعد نحو 320 كم. سعر السيارة الخاصة من 600 ريال للسيدان (حتى 3 ركاب) أو 1,000 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "600 ريال", note: "سيدان، للسيارة كاملة · جي إم سي يوكن من 1,000 ريال" },
  formTitle: "اعرف سعر رحلتك من الهفوف إلى الرياض",
  map: {
    heading: "إلى أين في الرياض؟",
    intro: "كل نقطة حيّ من أحياء الرياض في موضعه التقريبي. والرقم هو المسافة بالطريق من وسط الهفوف.",
    north: "ش",
    points: [
      { name: "مطار الملك خالد الدولي", km: "نحو 320 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.9576, lon: 46.6988, star: true },
      { name: "الملقا", km: "نحو 327 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.81, lon: 46.62, star: false },
      { name: "مركز الملك عبدالله المالي", km: "نحو 325 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.765, lon: 46.642, star: false },
      { name: "العليا", km: "نحو 327 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.7114, lon: 46.6744, star: false },
      { name: "شرق الرياض (الروضة)", km: "نحو 316 كم", time: "نحو 3 ساعات ونصف", lat: 24.73, lon: 46.77, star: false },
      { name: "الحي الدبلوماسي", km: "نحو 334 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.687, lon: 46.625, star: false },
      { name: "البطحاء", km: "نحو 329 كم", time: "نحو 3 ساعات و45 دقيقة", lat: 24.632, lon: 46.716, star: false },
    ],
    note: "شرق الرياض هو الأقرب، لأن الطريق يدخل المدينة من الشرق.",
  },
  calc: {
    heading: "مسافر جوًا من الرياض؟ متى تغادر الأحساء",
    intro: "أدخل موعد إقلاع رحلتك من مطار الملك خالد الدولي.",
    flightLabel: "موعد الإقلاع",
    typeLabel: "نوع الرحلة",
    intl: "دولية",
    dom: "داخلية",
    result: "غادر الأحساء نحو الساعة",
    breakdown: { airport: "في المطار قبل الإقلاع", drive: "القيادة إلى مطار الملك خالد", leave: "تحميل الحقائب والانطلاق" },
    intlH: "3 ساعات",
    domH: "ساعتان",
    driveH: "3 ساعات و45 دقيقة",
    leaveH: "15 دقيقة",
    note: "قاعدة تقريبية، وتعليمات شركة الطيران تأتي أولًا. أرسل لنا رحلتك ونؤكد لك وقت الاستلام.",
    prev: "في اليوم السابق",
  },
  pickups: {
    heading: "نستلمك من أي مكان في الأحساء",
    intro: "المسافة بالطريق إلى العليا، قسناها لهذه الصفحة.",
    rows: [
      { place: "مطار الأحساء الدولي (HOF)", km: "نحو 321 كم" },
      { place: "محطة قطار الهفوف", km: "نحو 325 كم" },
      { place: "وسط الهفوف", km: "نحو 327 كم" },
      { place: "المبرز", km: "نحو 328 كم" },
      { place: "جبل القارة", km: "نحو 336 كم" },
    ],
    photos: ["palace", "souqLane", "qarah"],
  },
  road: {
    heading: "الطريق غربًا",
    text: "تخرج عبر بساتين النخيل، ثم شمالًا غربًا مرورًا بحقل خريص النفطي على طريق صحراوي طويل مستقيم، ثم إلى الطريق 40 لآخر 111 كم. وكثبان الدهناء الحمراء علامة الساعة الأخيرة قبل الرياض. ومحطات الخدمة على الطريق 40 توقف مريح للصلاة أو القهوة.",
    photo: "highway",
  },
  train: {
    heading: "السيارة أم القطار؟",
    text: "يتوقف خط الخطوط الحديدية السعودية بين الدمام والرياض في الهفوف، ويناسب الحقائب الخفيفة ووجهة قريبة من محطة الرياض. أما السيارة فأبسط للعائلات والأمتعة والتمور، وللذهاب مباشرة إلى عنوان أو إلى مطار الملك خالد.",
    source: { href: "https://www.sar.com.sa", label: "الخطوط الحديدية السعودية (الموقع الرسمي)" },
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الأحساء أو موقع على الخريطة",
      "عنوانك في الرياض، أو موعد رحلتك إن كنت متجهًا إلى المطار",
      "عدد الركاب والحقائب، ومعها التمور والهدايا",
      "مقاعد الأطفال مع أعمار الأطفال",
      "جوازات السفر أو الهويات في متناول اليد إن كنت مسافرًا جوًا",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/riyadh-to-hofuf", label: "من الرياض إلى الهفوف", photo: "palms" },
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", photo: "airport" },
      { href: "/taxi-service/riyadh", label: "تاكسي الرياض", photo: "kingdom" },
      { href: "/routes/hofuf-to-dammam", label: "من الهفوف إلى الدمام", photo: "dq" },
    ],
    chips: [
      { href: "/taxi-service/hofuf", label: "تاكسي الهفوف" },
      { href: "/routes/dammam-to-riyadh", label: "من الدمام إلى الرياض" },
      { href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الأحساء، والعنوان في الرياض أو رحلتك، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو جي إم سي يوكن حتى 7." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 600 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الهفوف إلى الرياض", text: "أرسل مكان الاستلام في الأحساء، وعنوانك في الرياض أو رحلتك، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const HFR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الهفوف إلى الرياض؟", answer: "من 600 ريال للسيدان (حتى 3 ركاب) أو 1,000 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الرياض عن الهفوف؟", answer: "نحو 327 كم بالطريق من وسط الهفوف إلى العليا، أي قرابة 3 ساعات و45 دقيقة من القيادة. وشرق الرياض أقرب قليلًا، نحو 316 كم." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 320 كم عن وسط الهفوف. أرسل موعد رحلتك ونقترح وقت الاستلام؛ وكقاعدة تقريبية غادر قبل الرحلة الدولية بنحو 7 ساعات." },
  { question: "هل تستلمونني من المبرز أو مطار الأحساء؟", answer: "نعم. نستلمك من أي مكان في الأحساء، ومنه المبرز ومطار الأحساء الدولي والقرى المحيطة بالواحة." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "شمالًا غربًا مرورًا بخريص، ثم الطريق 40 عبر رمال الدهناء حتى الرياض." },
  { question: "هل القطار خيار مناسب؟", answer: "نعم، يتوقف خط الخطوط الحديدية السعودية في الهفوف. والسيارة أبسط مع العائلة أو الأمتعة أو وجهة بعيدة عن محطة الرياض." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون في الصباح الباكر؟", answer: "نعم، على مدار الساعة، ومنه الانطلاق المبكر للحاق برحلات الصباح." },
];
