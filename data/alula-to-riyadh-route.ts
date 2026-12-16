import type { Faq } from "@/data/faqs";
import { RAL_PHOTOS, RAL_PHOTOS_AR } from "@/data/riyadh-to-alula-route";
import { QRY_PHOTOS, QRY_PHOTOS_AR } from "@/data/qassim-to-riyadh-route";
import { AL_PHOTOS_AR } from "@/data/madinah-alula-shared";

/**
 * /routes/alula-to-riyadh and its Arabic page: copy for components/routes/AlulaRiyadhRouteView.tsx (rebuilt
 * 16 Dec 2026). Angle: heading home after AlUla: pickup at your AlUla hotel or resort, the road back through Hail and
 * Qassim, catching an evening flight from King Khalid Airport, and where in Riyadh. Stays distinct from
 * /routes/riyadh-to-alula (odometer, example day, where in AlUla, drive or fly).
 *
 * PRICES: partner sheet "Riyadh ⇄ AlUla": from SAR 1,700 by sedan (up to 3); other cars "Ask us". Reverse = same
 *   price; airport = city (data/route-vehicle-fares.ts).
 * ROUTING (OSRM, 16 Dec 2026). AlUla town (26.6151, 37.9205) → Olaya (24.7114, 46.6744): 1,032.5 km, 10.9 h.
 *   West to east: Highway 70 to Hail (≈425 km, 5.1 h), Highway 65 through Buraidah (≈685 km, 7.7 h) and Al Majma'ah
 *   (≈840 km, 9.1 h) into Riyadh. Earlier Valhalla run (25 Nov 2026): 1,038–1,039 km, 10.3–10.4 h.
 *   Published: "about 1,030–1,040 km", "about 10½–11 hours of driving".
 *   Pickups → Olaya: Elephant Rock 1,019.7 km · Old Town 1,031.8 · AlUla town 1,032.5 · Ashar valley resorts 1,041.5 ·
 *   AlUla International Airport (ULH) 1,045.2.
 *   AlUla town → KAFD 1,027.2 · Diriyah 1,032.0 · Olaya 1,032.5 · Diplomatic Quarter 1,038.9 · King Khalid
 *   International Airport (RUH) 1,039.5 / 11.0 h · Al Masmak 1,041.7.
 * FLIGHT BOARD: at RUH 3 h before international, 2 h before domestic; 11 h of driving + about 1½ h of breaks and
 *   loading = leave AlUla 12½ h before reaching the airport. Evening flights only; morning flights: travel the day
 *   before. Shown as a guide; the airline's advice comes first.
 * EXAMPLE DAY (labelled as an example): leave 06:00 → short stop ≈08:30 (20 min) → Hail ≈11:25 (45 min lunch) →
 *   Buraidah ≈14:50 (20 min) → Olaya ≈18:25.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed: flight tracking,
 *   meet-and-greet, waiting time, fuel-station locations.
 */

export const ALR_PATH = "/routes/alula-to-riyadh";
export const ALR_REVIEWED = "2026-12-16";

export const ALR_PHOTOS = {
  oldTown: RAL_PHOTOS.oldTown,
  valley: RAL_PHOTOS.valley,
  elephant: RAL_PHOTOS.elephant,
  wadi: RAL_PHOTOS.wadi,
  hail: RAL_PHOTOS.hail,
  highway: RAL_PHOTOS.highway,
  skyline: RAL_PHOTOS.skyline,
  kingdom: RAL_PHOTOS.kingdom,
  kafd: QRY_PHOTOS.kafd,
  turaif: QRY_PHOTOS.turaif,
  dq: QRY_PHOTOS.dq,
  airport: RAL_PHOTOS.airport,
  masmak: QRY_PHOTOS.masmak,
};
export type AlrPk = keyof typeof ALR_PHOTOS;

export const ALR_PHOTOS_AR: typeof ALR_PHOTOS = {
  oldTown: AL_PHOTOS_AR.oldTown,
  valley: AL_PHOTOS_AR.valley,
  elephant: AL_PHOTOS_AR.elephant,
  wadi: AL_PHOTOS_AR.wadi,
  hail: RAL_PHOTOS_AR.hail,
  highway: QRY_PHOTOS_AR.highway,
  skyline: RAL_PHOTOS_AR.skyline,
  kingdom: RAL_PHOTOS_AR.kingdom,
  kafd: QRY_PHOTOS_AR.kafd,
  turaif: QRY_PHOTOS_AR.turaif,
  dq: QRY_PHOTOS_AR.dq,
  airport: RAL_PHOTOS_AR.airport,
  masmak: QRY_PHOTOS_AR.masmak,
};

export const ALR = {
  h1: "AlUla to Riyadh by Private Car",
  kicker: "AlUla → Riyadh · about 1,033 km · the long road home",
  intro:
    "Finished in AlUla? A private car with driver collects you from your hotel or resort and drives you about 1,033 km back to your door in Riyadh, or to King Khalid Airport. 10½–11 hours of driving, breaks when you ask. From SAR 1,700 for the whole car.",
  summary:
    "AlUla to Riyadh is about 1,030–1,040 km by road, roughly 10½–11 hours of driving before breaks. The road goes east on Highway 70 to Hail, then south-east on Highway 65 through Buraidah and Al Majma'ah into Riyadh. A private sedan for up to 3 passengers costs from SAR 1,700, one way for the whole car, from any AlUla hotel, resort or the Old Town to any address in Riyadh or King Khalid International Airport. Larger cars are priced on request. We run 24 hours a day, the trip is done in one day with stops when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 1,700", note: "Sedan, whole car · larger cars on request" },
  formTitle: "Get your price for AlUla to Riyadh",
  short: {
    heading: "In short",
    rows: [
      { k: "Distance", v: "About 1,033 km, AlUla town to Olaya" },
      { k: "Driving", v: "10½–11 hours, about 12½ with breaks" },
      { k: "Road", v: "Highway 70 to Hail, Highway 65 to Riyadh" },
      { k: "Price", v: "From SAR 1,700, sedan for up to 3, whole car" },
      { k: "Hours", v: "24/7, one day, stops on request" },
    ],
  },
  pickups: {
    heading: "Pickup in AlUla",
    intro: "From your hotel, resort or villa. Road distance to Olaya in Riyadh:",
    rows: [
      { name: "Near Elephant Rock", km: "≈1,020 km", photo: "elephant" as AlrPk },
      { name: "AlUla Old Town", km: "≈1,032 km", photo: "oldTown" as AlrPk },
      { name: "AlUla town centre", km: "≈1,033 km", photo: "valley" as AlrPk },
      { name: "Ashar valley resorts", km: "≈1,042 km", photo: "wadi" as AlrPk },
    ],
    airport: { text: "Landing at AlUla International Airport (ULH) and going straight on to Riyadh? It's about 1,045 km.", link: { href: "/routes/alula-airport-to-riyadh", label: "AlUla Airport to Riyadh" } },
  },
  road: {
    heading: "The road home",
    intro: "Distance and driving time from AlUla town, measured for this page. Light traffic, no breaks.",
    stops: [
      { km: "0 km", t: "0 h", place: "AlUla", text: "Pickup at your hotel or resort. East out of the valley onto Highway 70." },
      { km: "≈425 km", t: "≈5 h", place: "Hail", text: "The long desert stretch is behind you. The usual place for lunch." },
      { km: "≈685 km", t: "≈7¾ h", place: "Buraidah, Qassim", text: "Onto Highway 65 south-east. A good place for a second break." },
      { km: "≈840 km", t: "≈9 h", place: "Al Majma'ah", text: "About 190 km to go on the expressway." },
      { km: "≈1,033 km", t: "10½–11 h", place: "Riyadh", text: "In on King Fahd Road to your address, or on to King Khalid Airport." },
    ],
  },
  flights: {
    heading: "Flying out of Riyadh the same day?",
    intro: "A guide from AlUla town to King Khalid Airport: at the airport 3 hours before an international flight, 2 hours before a domestic one, with about 11 hours of driving and 1½ hours for breaks and loading.",
    cols: { flight: "Your flight", intl: "International", dom: "Domestic" },
    leave: "Leave AlUla by",
    rows: [
      { flight: "19:00", intl: "03:30", dom: "04:30" },
      { flight: "21:00", intl: "05:30", dom: "06:30" },
      { flight: "23:30", intl: "08:00", dom: "09:00" },
    ],
    note: "Flying before evening? Travel to Riyadh the day before. Your airline's advice comes first.",
  },
  dropoffs: {
    heading: "Where in Riyadh?",
    intro: "Road distance from AlUla town. The price starts from SAR 1,700 for all of them.",
    rows: [
      { place: "KAFD", km: 1027, photo: "kafd" as AlrPk },
      { place: "Diriyah", km: 1032, photo: "turaif" as AlrPk },
      { place: "Olaya", km: 1033, photo: "kingdom" as AlrPk },
      { place: "Diplomatic Quarter", km: 1039, photo: "dq" as AlrPk },
      { place: "King Khalid Airport (RUH)", km: 1040, photo: "airport" as AlrPk },
      { place: "Al Masmak, old Riyadh", km: 1042, photo: "masmak" as AlrPk },
    ],
    unit: "km",
  },
  day: {
    heading: "An example day",
    intro: "Not a timetable. You choose the start time and the stops.",
    rows: [
      { time: "06:00", text: "Leave AlUla" },
      { time: "08:30", text: "Short stop, 20 min" },
      { time: "11:25", text: "Lunch in Hail, 45 min" },
      { time: "14:50", text: "Break in Buraidah, 20 min" },
      { time: "18:25", text: "Arrive in Olaya" },
    ],
    note: "The trip is done in one day; we don't make overnight stops on the way.",
  },
  askCars: "More than 3 people, or a lot of luggage after your trip? Send us the number of passengers and bags on WhatsApp and we'll price a larger car.",
  checklist: {
    heading: "On your last morning",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your hotel or resort name, and the time you want to leave",
      "The drop-off address in Riyadh, or your flight time from RUH",
      "How many passengers and bags, including anything you bought in AlUla",
      "Water, snacks and a phone charger for the day",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Coming back to AlUla?",
    text: "Book Riyadh to AlUla for your next trip, at the same starting price.",
    link: { href: "/routes/riyadh-to-alula", label: "Riyadh to AlUla" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", text: "To and from King Khalid International", photo: "airport" as AlrPk },
      { href: "/taxi-service/riyadh", label: "Taxi in Riyadh", text: "Rides around the city once you're back", photo: "skyline" as AlrPk },
      { href: "/routes/hail-to-riyadh", label: "Hail to Riyadh", text: "The second half of this road", photo: "hail" as AlrPk },
      { href: "/routes/alula-to-madinah", label: "AlUla to Madinah", text: "The shorter road south, about 340 km", photo: "valley" as AlrPk },
    ],
    chips: [
      { href: "/routes/qassim-to-riyadh", label: "Qassim to Riyadh" },
      { href: "/routes/alula-to-jeddah", label: "AlUla to Jeddah" },
      { href: "/taxi-service/alula", label: "Taxi in AlUla" },
      { href: "/distance/riyadh-to-alula-distance", label: "Riyadh to AlUla distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "AlUla pickup, Riyadh address or flight, date, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, or ask us for a larger car." },
    { title: "Get the price", text: "We confirm the car, start time and price, from SAR 1,700." },
    { title: "Travel", text: "One long day, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your AlUla to Riyadh Car", text: "Send your hotel or resort in AlUla, your address in Riyadh or your flight time, the date, and how many passengers and bags. We reply with your car and price." },
};

export const ALR_FAQS: Faq[] = [
  { question: "How much is a taxi from AlUla to Riyadh?", answer: "From SAR 1,700 for a private sedan for up to 3 passengers, one way for the whole car. Larger cars are priced on request." },
  { question: "How far is Riyadh from AlUla by road?", answer: "About 1,033 km from AlUla town to Olaya, and about 1,040 km to King Khalid International Airport. From the Ashar valley resorts add about 9 km." },
  { question: "How long is the drive from AlUla to Riyadh?", answer: "About 10½–11 hours of driving. With lunch and a couple of breaks, plan on about 12½ hours door to door." },
  { question: "Which road does the car take?", answer: "Highway 70 east to Hail, then Highway 65 through Buraidah and Al Majma'ah into Riyadh." },
  { question: "Can I catch a flight from Riyadh the same day?", answer: "For an evening flight, yes: leave AlUla about 15½ hours before an international flight or 14½ hours before a domestic one. For an earlier flight, travel the day before." },
  { question: "Can you drop us at King Khalid Airport?", answer: "Yes, at the same starting price. Send your flight number and departure time when you book." },
  { question: "Can we stop on the way?", answer: "Yes, whenever you ask. Most people have lunch in Hail and take another break in Buraidah." },
  { question: "Is it done in one day?", answer: "Yes. We drive it in one day and don't make overnight stops on the way." },
  { question: "Can you collect us from AlUla Airport instead?", answer: "Yes. Book AlUla Airport to Riyadh, at the same starting price." },
  { question: "Do you also go from Riyadh to AlUla?", answer: "Yes. Book Riyadh to AlUla, at the same starting price." },
];

export const ALR_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from AlUla to Riyadh. My date, hotel in AlUla and drop-off in Riyadh:",
  waLabel: "Prefer WhatsApp?",
  k: { pickups: "Pickup", road: "The road", flights: "Flights", dropoffs: "Drop-off", day: "The day", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "AlUla to Riyadh questions",
  form: { serviceType: "Intercity Transfer", route: "AlUla to Riyadh", pickup: "AlUla", dropoff: "Riyadh", message: "Hotel or resort in AlUla, address in Riyadh or flight time, passengers, bags, stops you'd like, child seats" },
};

export const ALR_UI_AR: typeof ALR_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من العلا إلى الرياض. التاريخ والفندق في العلا ومكان النزول في الرياض:",
  waLabel: "تفضّل واتساب؟",
  k: { pickups: "الاستلام", road: "الطريق", flights: "الرحلات الجوية", dropoffs: "مكان النزول", day: "يوم الرحلة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من العلا إلى الرياض",
  form: { serviceType: "نقل بين المدن", route: "AlUla to Riyadh", pickup: "AlUla", dropoff: "Riyadh", message: "الفندق أو المنتجع في العلا، العنوان في الرياض أو موعد الرحلة، عدد الركاب، الحقائب، التوقفات التي تريدها، مقاعد الأطفال" },
};

export const ALR_AR: typeof ALR = {
  h1: "من العلا إلى الرياض بسيارة خاصة",
  kicker: "العلا ← الرياض · نحو 1,033 كم · طريق العودة الطويل",
  intro:
    "انتهت رحلتك في العلا؟ تستلمك سيارة خاصة مع سائق من فندقك أو منتجعك وتقطع بك نحو 1,033 كم حتى بابك في الرياض أو مطار الملك خالد. من 10 ساعات ونصف إلى 11 ساعة من القيادة، والتوقف متى طلبت. من 1,700 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من العلا إلى الرياض نحو 1,030 إلى 1,040 كم بالطريق، أي قرابة 10 ساعات ونصف إلى 11 ساعة من القيادة قبل الاستراحات. يتجه الطريق شرقًا على الطريق 70 إلى حائل، ثم جنوبًا شرقًا على الطريق 65 عبر بريدة والمجمعة إلى الرياض. سعر السيدان الخاصة (حتى 3 ركاب) من 1,700 ريال للاتجاه الواحد وللسيارة كاملة، من أي فندق أو منتجع في العلا أو البلدة القديمة إلى أي عنوان في الرياض أو مطار الملك خالد الدولي، والسيارات الأكبر بالسعر عند الطلب. نعمل على مدار الساعة، والرحلة تتم في يوم واحد مع التوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "1,700 ريال", note: "سيدان، السيارة كاملة · السيارات الأكبر عند الطلب" },
  formTitle: "اعرف سعر رحلتك من العلا إلى الرياض",
  short: {
    heading: "باختصار",
    rows: [
      { k: "المسافة", v: "نحو 1,033 كم من وسط العلا إلى العليا" },
      { k: "القيادة", v: "من 10 ساعات ونصف إلى 11 ساعة، ونحو 12 ساعة ونصف مع الاستراحات" },
      { k: "الطريق", v: "الطريق 70 إلى حائل، ثم الطريق 65 إلى الرياض" },
      { k: "السعر", v: "من 1,700 ريال، سيدان حتى 3 ركاب، السيارة كاملة" },
      { k: "الأوقات", v: "على مدار الساعة، في يوم واحد، والتوقف عند الطلب" },
    ],
  },
  pickups: {
    heading: "الاستلام في العلا",
    intro: "من فندقك أو منتجعك أو الفيلا. المسافة بالطريق إلى حي العليا في الرياض:",
    rows: [
      { name: "قرب جبل الفيل", km: "نحو 1,020 كم", photo: "elephant" },
      { name: "البلدة القديمة في العلا", km: "نحو 1,032 كم", photo: "oldTown" },
      { name: "وسط العلا", km: "نحو 1,033 كم", photo: "valley" },
      { name: "منتجعات وادي عشار", km: "نحو 1,042 كم", photo: "wadi" },
    ],
    airport: { text: "تهبط في مطار العلا الدولي (ULH) وتتجه مباشرة إلى الرياض؟ المسافة نحو 1,045 كم.", link: { href: "/routes/alula-airport-to-riyadh", label: "من مطار العلا إلى الرياض" } },
  },
  road: {
    heading: "طريق العودة",
    intro: "المسافة ووقت القيادة من وسط العلا، قسناها لهذه الصفحة. في حركة سير خفيفة ومن دون استراحات.",
    stops: [
      { km: "0 كم", t: "0 ساعة", place: "العلا", text: "الاستلام من فندقك أو منتجعك، ثم شرقًا خارج الوادي إلى الطريق 70." },
      { km: "نحو 425 كم", t: "نحو 5 ساعات", place: "حائل", text: "تجاوزتم المقطع الصحراوي الطويل. المكان المعتاد للغداء." },
      { km: "نحو 685 كم", t: "نحو 7 ساعات و45 دقيقة", place: "بريدة، القصيم", text: "إلى الطريق 65 جنوبًا شرقًا. مكان مناسب لاستراحة ثانية." },
      { km: "نحو 840 كم", t: "نحو 9 ساعات", place: "المجمعة", text: "بقي نحو 190 كم على الطريق السريع." },
      { km: "نحو 1,033 كم", t: "10.5 إلى 11 ساعة", place: "الرياض", text: "الدخول عبر طريق الملك فهد إلى عنوانك، أو إلى مطار الملك خالد." },
    ],
  },
  flights: {
    heading: "مسافر من الرياض في اليوم نفسه؟",
    intro: "دليل من وسط العلا إلى مطار الملك خالد: في المطار قبل 3 ساعات من الرحلة الدولية وساعتين من الداخلية، مع نحو 11 ساعة من القيادة وساعة ونصف للاستراحات وتحميل الحقائب.",
    cols: { flight: "موعد رحلتك", intl: "دولية", dom: "داخلية" },
    leave: "غادر العلا قبل",
    rows: [
      { flight: "19:00", intl: "03:30", dom: "04:30" },
      { flight: "21:00", intl: "05:30", dom: "06:30" },
      { flight: "23:30", intl: "08:00", dom: "09:00" },
    ],
    note: "رحلتك قبل المساء؟ سافر إلى الرياض في اليوم السابق. تعليمات شركة الطيران تأتي أولًا.",
  },
  dropoffs: {
    heading: "أين في الرياض؟",
    intro: "المسافة بالطريق من وسط العلا. السعر يبدأ من 1,700 ريال لجميعها.",
    rows: [
      { place: "المركز المالي (كافد)", km: 1027, photo: "kafd" },
      { place: "الدرعية", km: 1032, photo: "turaif" },
      { place: "العليا", km: 1033, photo: "kingdom" },
      { place: "الحي الدبلوماسي", km: 1039, photo: "dq" },
      { place: "مطار الملك خالد (RUH)", km: 1040, photo: "airport" },
      { place: "قصر المصمك، الرياض القديمة", km: 1042, photo: "masmak" },
    ],
    unit: "كم",
  },
  day: {
    heading: "مثال على يوم الرحلة",
    intro: "ليس جدولًا ملزمًا. أنت تختار وقت الانطلاق والتوقفات.",
    rows: [
      { time: "06:00", text: "الانطلاق من العلا" },
      { time: "08:30", text: "توقف قصير، 20 دقيقة" },
      { time: "11:25", text: "الغداء في حائل، 45 دقيقة" },
      { time: "14:50", text: "استراحة في بريدة، 20 دقيقة" },
      { time: "18:25", text: "الوصول إلى العليا" },
    ],
    note: "تتم الرحلة في يوم واحد، ولا نبيت في الطريق.",
  },
  askCars: "أكثر من 3 أشخاص أو حقائب كثيرة بعد رحلتك؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونعطيك سعر سيارة أكبر.",
  checklist: {
    heading: "في صباحك الأخير",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "اسم فندقك أو منتجعك، والوقت الذي تريد المغادرة فيه",
      "عنوان النزول في الرياض، أو موعد رحلتك من مطار الملك خالد",
      "عدد الركاب والحقائب، بما فيها ما اشتريته في العلا",
      "ماء ووجبات خفيفة وشاحن للهاتف",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "عائد إلى العلا؟",
    text: "احجز من الرياض إلى العلا لرحلتك القادمة بالسعر الابتدائي نفسه.",
    link: { href: "/routes/riyadh-to-alula", label: "من الرياض إلى العلا" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", text: "من وإلى مطار الملك خالد الدولي", photo: "airport" },
      { href: "/taxi-service/riyadh", label: "تاكسي الرياض", text: "مشاوير داخل المدينة بعد عودتك", photo: "skyline" },
      { href: "/routes/hail-to-riyadh", label: "من حائل إلى الرياض", text: "النصف الثاني من هذا الطريق", photo: "hail" },
      { href: "/routes/alula-to-madinah", label: "من العلا إلى المدينة", text: "الطريق الأقصر جنوبًا، نحو 340 كم", photo: "valley" },
    ],
    chips: [
      { href: "/routes/qassim-to-riyadh", label: "من القصيم إلى الرياض" },
      { href: "/routes/alula-to-jeddah", label: "من العلا إلى جدة" },
      { href: "/taxi-service/alula", label: "تاكسي العلا" },
      { href: "/distance/riyadh-to-alula-distance", label: "المسافة من الرياض إلى العلا" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في العلا والعنوان في الرياض أو موعد الرحلة والتاريخ وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو اسألنا عن سيارة أكبر." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الانطلاق والسعر، من 1,700 ريال." },
    { title: "سافر", text: "يوم طويل واحد، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من العلا إلى الرياض", text: "أرسل اسم فندقك أو منتجعك في العلا، وعنوانك في الرياض أو موعد رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const ALR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من العلا إلى الرياض؟", answer: "من 1,700 ريال لسيدان خاصة حتى 3 ركاب، للاتجاه الواحد وللسيارة كاملة. السيارات الأكبر بالسعر عند الطلب." },
  { question: "كم تبعد الرياض عن العلا بالطريق؟", answer: "نحو 1,033 كم من وسط العلا إلى العليا، ونحو 1,040 كم إلى مطار الملك خالد الدولي. ومن منتجعات وادي عشار أضف نحو 9 كم." },
  { question: "كم تستغرق الرحلة بالسيارة من العلا إلى الرياض؟", answer: "ما بين 10 ساعات ونصف و11 ساعة من القيادة. ومع الغداء واستراحتين، احسب نحو 12 ساعة ونصف من الباب إلى الباب." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "الطريق 70 شرقًا إلى حائل، ثم الطريق 65 عبر بريدة والمجمعة إلى الرياض." },
  { question: "هل يمكنني اللحاق برحلة طيران من الرياض في اليوم نفسه؟", answer: "لرحلة مسائية نعم: غادر العلا قبل نحو 15 ساعة ونصف من الرحلة الدولية أو 14 ساعة ونصف من الداخلية. ولرحلة أبكر، سافر في اليوم السابق." },
  { question: "هل توصلوننا إلى مطار الملك خالد؟", answer: "نعم، بالسعر الابتدائي نفسه. أرسل رقم رحلتك وموعد الإقلاع عند الحجز." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم، متى طلبت. يتناول معظم المسافرين الغداء في حائل ويستريحون مرة أخرى في بريدة." },
  { question: "هل تتم الرحلة في يوم واحد؟", answer: "نعم. نقطع الطريق في يوم واحد ولا نبيت في الطريق." },
  { question: "هل تستلموننا من مطار العلا بدلًا من ذلك؟", answer: "نعم. احجز من مطار العلا إلى الرياض بالسعر الابتدائي نفسه." },
  { question: "هل توصلون أيضًا من الرياض إلى العلا؟", answer: "نعم. احجز من الرياض إلى العلا بالسعر الابتدائي نفسه." },
];

const W = "https://en.wikipedia.org/wiki/";
export const ALR_MENTIONS = [
  { "@type": "City", name: "AlUla", sameAs: `${W}Al-Ula` },
  { "@type": "City", name: "Riyadh", sameAs: `${W}Riyadh` },
  { "@type": "City", name: "Hail", sameAs: `${W}Ha%27il` },
  { "@type": "City", name: "Buraidah", sameAs: `${W}Buraidah` },
  { "@type": "Place", name: "Highway 65 (Saudi Arabia)", sameAs: `${W}Highway_65_(Saudi_Arabia)` },
  { "@type": "Place", name: "Elephant Rock", sameAs: `${W}Elephant_Rock_(Saudi_Arabia)` },
  { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: `${W}King_Khalid_International_Airport` },
  { "@type": "Airport", name: "AlUla International Airport", iataCode: "ULH", sameAs: `${W}Al-Ula_International_Airport` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
