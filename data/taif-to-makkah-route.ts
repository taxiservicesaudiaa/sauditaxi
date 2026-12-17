import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { TIF_PHOTOS } from "@/data/taif-airport-page";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";

/**
 * /routes/taif-to-makkah and its Arabic page: copy for components/routes/TaifMakkahRouteView.tsx (rebuilt
 * 17 Dec 2026). Angle: Umrah from Taif, planned around the miqat. An arched Al Hada road photo with an example morning
 * (clock times), the two roads side by side as a comparison table, Taif pickups and Makkah drop-offs with measured
 * distances, fares, three things to know, an ihram checklist with the ride back up, and links. Replaces the
 * 29 Nov 2026 layout in components/makkah/TaifRiyadhRouteViews.tsx (TaifToMakkahView, no longer routed).
 * Distinct from /routes/taif-to-jeddah (elevation staircase) and /routes/makkah-to-taif.
 *
 * PRICES: data/route-vehicle-fares.ts "taif-to-makkah": sedan (Camry, up to 3) from SAR 500, van (up to 7) from
 *   SAR 500, Toyota Fortuner (up to 5) from SAR 600, one way for the whole car.
 * ROUTING (OSRM, 17 Dec 2026; points from OpenStreetMap Nominatim; Al-Masjid al-Haram 21.4225, 39.8262):
 *   Central Taif (21.2703, 40.4158) → Haram 88.0 km 72 min, on Route 15: King Faisal Road, the Al Hada road
 *   (Wadi Muharram miqat 21.3463, 40.3272 at 13.6 km), the Al Kar–Al Hada road down the escarpment (≈21–64 km),
 *   then Prince Sultan Road into Makkah. Via Wadi Muharram explicitly: 88.6 km, 76 min.
 *   Via As-Sail al-Kabir and Qarn al-Manazil (21.6335, 40.4270): 132.1 km, 101 min; miqat at 48.5 km (≈39 min).
 *   Makkah drop-offs from central Taif: Al Awali (21.3398, 39.9045) 78.2 km 63 min · Al Aziziyah (21.4166, 39.8551)
 *   84.9 km 66 min · Ajyad (21.4179, 39.8292) 87.2 km 69 min · Kudai (21.4016, 39.8290) 88.6 km 70 min · Jabal Omar
 *   (21.4197, 39.8217) 90.3 km 71 min · Ash Shawqiyah (21.3872, 39.7965) 94.4 km 74 min · Haramain station, Ar
 *   Rusaifah (21.4176, 39.7885) 94.5 km 76 min.
 *   Taif pickups to the Haram: Al Hada (21.3686, 40.2847) 69.6 km 58 min (≈8 km past Wadi Muharram, towards
 *   Makkah) · Al Hawiyah (21.4295, 40.4766) 104.2 km 86 min, or 116.4 km 92 min via As-Sail · Al Shafa
 *   (21.1367, 40.2985) 117.8 km 99 min.
 * From data/jeddah-to-taif-route.ts (verified 24 Nov 2026): Taif ≈1,670 m, Al Hada ≈1,970 m, Makkah ≈280 m; Al Hada
 *   road closed for maintenance 1 Jan – 20 Feb 2025 with traffic sent via As-Sail, and closed as a precaution in
 *   heavy rain; non-Muslims may not enter Makkah; in Hajj season entry can be limited to permit holders.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed: fixed prices,
 *   tolls, a fiqh ruling on which miqat applies to whom, Haram-door drop-off, waiting time, guided rituals.
 */

export const TFM_PATH = "/routes/taif-to-makkah";
export const TFM_REVIEWED = "2026-12-17";

export const TFM_PHOTOS = {
  muharram: MP.wadiMuharram,
  qarn: MP.qarnManazil,
  pilgrims: RMC_NEW_PHOTOS.pilgrims,
  hada: MP.hadaHero,
  bends: MP.hada,
  taif: TIF_PHOTOS.city,
  shubra: MP.shubra,
  plateau: MP.taifPlateau,
  plaza: MP.plaza,
  makkahAerial: RMC_NEW_PHOTOS.makkahAerial,
  haze: TAIF_PHOTOS.haze,
  roses: MP.roses,
};
export type TfmPk = keyof typeof TFM_PHOTOS;

export const TFM_PHOTOS_AR: typeof TFM_PHOTOS = {
  muharram: { ...TFM_PHOTOS.muharram, alt: "صورة جوية لمسجد ميقات وادي محرم على الطريق الجبلي قرب الطائف، تحيط به الطرق والمواقف", caption: "ميقات وادي محرم على طريق الطائف" },
  qarn: { ...TFM_PHOTOS.qarn, alt: "مئذنة مسجد الميقات وساحته في قرن المنازل والحجاج بملابس الإحرام البيضاء", caption: "مسجد الميقات في قرن المنازل (السيل الكبير)" },
  pilgrims: { ...TFM_PHOTOS.pilgrims, alt: "رجال بملابس الإحرام البيضاء يمشون على ممر بجانب مباني ميقات قرن المنازل", caption: "معتمرون بالإحرام في ميقات قرن المنازل بالسيل الكبير" },
  hada: { ...TFM_PHOTOS.hada, alt: "طريق الهدا الجبلي ينعطف على جسر على طول جرف صخري شديد الانحدار قرب الطائف", caption: "طريق الهدا الجبلي على الجرف أسفل الطائف" },
  bends: { ...TFM_PHOTOS.bends, alt: "طريق يتعرج في وادٍ عميق بين سلاسل جبلية يلفها الضباب على جرف الهدا", caption: "الطريق يتعرج بين جبال الهدا" },
  taif: { ...TFM_PHOTOS.taif, alt: "بيوت الطائف وشوارعها مضاءة عند الغروب كما تبدو من جبل الهدا، وخلفها جبال داكنة", caption: "الطائف عند الغروب من جبل الهدا" },
  shubra: { ...TFM_PHOTOS.shubra, alt: "باب خشبي منقوش تحيط به جدران بيضاء ومشربيات مزخرفة في قصر شبرا بالطائف", caption: "باب في قصر شبرا التاريخي وسط الطائف" },
  plateau: { ...TFM_PHOTOS.plateau, alt: "تلال متموجة تنتشر فيها الشجيرات على الهضبة المرتفعة حول الطائف تحت غيوم بيضاء", caption: "الهضبة المرتفعة حول الطائف" },
  plaza: { ...TFM_PHOTOS.plaza, alt: "الساحة أمام المسجد الحرام في مكة المكرمة وخلفها برج الساعة وأبراج الفنادق", caption: "الساحة بجوار الحرم وبرج الساعة" },
  haze: { ...TFM_PHOTOS.haze, alt: "طبقات من القمم الجبلية تتلاشى في الضباب والغيوم المنخفضة في الهدا", caption: "ضباب وغيوم فوق قمم الهدا" },
  roses: { ...TFM_PHOTOS.roses, alt: "ورد طائفي وردي مقطوف حديثًا مكدس في كيس ومفروش على الأرض في موسم القطاف", caption: "الورد الطائفي في موسم قطاف 2026" },
  makkahAerial: { ...TFM_PHOTOS.makkahAerial, alt: "مكة المكرمة من سفح جبل: صفوف من المباني تملأ الأودية بين الجبال الصخرية، وبرج الساعة في البعيد", caption: "مكة المكرمة من الجبال، وبرج الساعة في البعيد" },
};

export const TFM = {
  h1: "Taif to Makkah by Private Car",
  kicker: "Taif → miqat → Makkah",
  intro:
    "Going down from Taif for Umrah? A private car collects you at your door in Taif, stops at the miqat so you can enter ihram, and takes you to your hotel in Makkah. About 88 km, from SAR 500 for the whole car.",
  summary:
    "Taif to Makkah is about 88 km by road from central Taif to Al-Masjid al-Haram, roughly 1 hour 15 minutes of driving on the Al Hada road. The Wadi Muharram miqat is on that road, about 14 km from central Taif. The other road, through As-Sail al-Kabir and past the Qarn al-Manazil miqat, is about 132 km. A private sedan for up to 3 passengers or a van for up to 7 costs from SAR 500, and a Toyota Fortuner for up to 5 from SAR 600, one way for the whole car. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  glance: [
    { k: "Distance", v: "≈88 km" },
    { k: "Driving", v: "≈1 h 15" },
    { k: "To the miqat", v: "≈14 km" },
    { k: "From", v: "SAR 500" },
  ],
  formTitle: "Get your price for Taif to Makkah",
  morning: {
    heading: "An example Umrah morning",
    intro: "Central Taif to the Haram on the Al Hada road, with time at the Wadi Muharram miqat. Light traffic.",
    items: [
      { time: "07:00", title: "Pickup in Taif", text: "At your hotel or home. Ihram clothes in a bag inside the car." },
      { time: "07:15", title: "Wadi Muharram miqat", text: "About 14 km out. The driver waits while you wash, change and pray.", miqat: true },
      { time: "07:45", title: "Back on the road", text: "Past Al Hada, then down the escarpment on the hairpin bends." },
      { time: "08:45", title: "Your hotel in Makkah", text: "Or the nearest point open to cars that day, if your hotel is in the central area." },
    ],
    note: "Allow more time around prayer times, on Fridays and in Ramadan, when traffic into central Makkah is heavier. Thirty minutes at the miqat is an example: take the time you need.",
  },
  roads: {
    heading: "Two roads down from Taif",
    intro: "Tell us which miqat mosque you want to stop at, and the driver takes that road.",
    cols: [
      { name: "Al Hada road", photo: "muharram" as TfmPk, tag: "Usual road" },
      { name: "As-Sail road", photo: "qarn" as TfmPk, tag: "Longer, no hairpins" },
    ],
    rows: [
      { k: "Central Taif to the Haram", v: ["≈88 km", "≈132 km"] },
      { k: "Driving time", v: ["≈1 h 15", "≈1 h 40"] },
      { k: "Miqat mosque on the road", v: ["Wadi Muharram", "Qarn al-Manazil, As-Sail al-Kabir"] },
      { k: "Miqat from central Taif", v: ["≈14 km, about 15 min", "≈48 km, about 40 min"] },
      { k: "The road", v: ["Up to Al Hada, then down the escarpment on tight bends", "North through As-Sail al-Kabir, then west on the open highway"] },
      { k: "Good for", v: ["Most trips, and pickups in the west and centre of Taif", "Anyone who gets travel sick, and days when Al Hada is closed"] },
    ],
  },
  pickups: {
    heading: "Where are you in Taif?",
    intro: "Road distance and driving time to the Haram, measured for this page.",
    items: [
      { place: "Al Hada", text: "Resorts and chalets at the top of the escarpment", km: "70 km", time: "1 h", photo: "haze" as TfmPk },
      { place: "Central Taif", text: "Shubra, King Faisal Road and the city centre", km: "88 km", time: "1 h 15", photo: "shubra" as TfmPk },
      { place: "Al Hawiyah", text: "North Taif, near the university", km: "104 km", time: "1 h 25", photo: "taif" as TfmPk },
      { place: "Al Shafa", text: "The high farms and resorts south of the city", km: "118 km", time: "1 h 40", photo: "plateau" as TfmPk },
    ],
    hadaNote: "Staying at Al Hada? The Wadi Muharram miqat is about 8 km back towards Taif. If you want to stop there, tell us and the driver goes there first.",
    airport: { text: "Landing at Taif International Airport?", link: { href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah" } },
  },
  dropoffs: {
    heading: "Where in Makkah?",
    intro: "From central Taif, measured for this page.",
    items: [
      { place: "Al Awali", km: "78 km", time: "63 min" },
      { place: "Al Aziziyah", km: "85 km", time: "66 min" },
      { place: "Ajyad, by the Haram", km: "87 km", time: "69 min" },
      { place: "Kudai", km: "89 km", time: "70 min" },
      { place: "Jabal Omar", km: "90 km", time: "71 min" },
      { place: "Ash Shawqiyah", km: "94 km", time: "74 min" },
      { place: "Haramain train station, Ar Rusaifah", km: "95 km", time: "76 min" },
    ],
    note: "Cars can't always reach hotel doors in the central area around the Haram. The driver takes you to the nearest point open to vehicles that day.",
  },
  notesHeading: "Three things to know",
  notes: [
    { title: "Entry to Makkah", text: "Only Muslims may enter Makkah. In the weeks around Hajj, entry can also be limited to people with permits, so check before you book in that season." },
    { title: "When Al Hada is closed", text: "The Al Hada road is sometimes closed for maintenance or in heavy rain. The driver then takes the As-Sail road, about 132 km, and the miqat stop is at Qarn al-Manazil." },
    { title: "Bends on the way down", text: "The descent below Al Hada is tight and steep. If anyone gets travel sick, tell us when you book: the driver takes it gently, or uses the As-Sail road." },
  ],
  checklist: {
    heading: "For the miqat stop",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Ihram clothes in a bag inside the car, not in the boot",
      "Slippers that come off easily at the mosque",
      "Which miqat mosque you want: Wadi Muharram or Qarn al-Manazil",
      "Your Umrah booking on your phone, if you have one",
      "Your hotel name in Makkah, and how many passengers and bags",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Going back up to Taif?",
    text: "Book Makkah to Taif for the return, at the same starting prices. Send us the time you'd like to leave Makkah.",
    link: { href: "/routes/makkah-to-taif", label: "Makkah to Taif" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah", text: "Straight from the airport, past Qarn al-Manazil", photo: "pilgrims" as TfmPk },
      { href: "/routes/taif-to-jeddah", label: "Taif to Jeddah", text: "Down to the Red Sea, about 170 km", photo: "bends" as TfmPk },
      { href: "/umrah-taxi-service", label: "Umrah taxi service", text: "Cars for every part of your Umrah trip", photo: "plaza" as TfmPk },
      { href: "/taxi-service/taif", label: "Taxi in Taif", text: "Rides around Taif, Al Hada and Al Shafa", photo: "roses" as TfmPk },
    ],
    chips: [
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" },
      { href: "/routes/taif-to-riyadh", label: "Taif to Riyadh" },
      { href: "/airport-transfer/taif-airport", label: "Taif Airport transfers" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Taif pickup, Makkah hotel, date, time, passengers, bags and the miqat you want." },
    { title: "Pick the car", text: "A sedan for up to 3, a van for up to 7 or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, the road, the pickup time and the price, from SAR 500." },
    { title: "Ride down", text: "Door to door, with the miqat stop and any other stop you ask for. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Taif to Makkah Car", text: "Send your Taif pickup, your hotel in Makkah, the date and time, how many passengers and bags, and the miqat you want. We reply with your car and price." },
};

export const TFM_FAQS: Faq[] = [
  { question: "How much is a taxi from Taif to Makkah?", answer: "From SAR 500 for a sedan (up to 3 passengers) or a van (up to 7), and from SAR 600 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Makkah from Taif?", answer: "About 88 km by road from central Taif to Al-Masjid al-Haram on the Al Hada road, or about 132 km on the As-Sail road." },
  { question: "How long does the drive take?", answer: "About 1 hour 15 minutes of driving on the Al Hada road in light traffic, plus your time at the miqat. The As-Sail road takes about 1 hour 40 minutes." },
  { question: "Which miqat is on the way from Taif?", answer: "Wadi Muharram on the Al Hada road, about 14 km from central Taif, and Qarn al-Manazil at As-Sail al-Kabir on the As-Sail road, about 48 km from central Taif. Tell us which you want and the driver takes that road." },
  { question: "Will the driver wait while we enter ihram?", answer: "Yes. The miqat stop is part of the trip. Take the time you need to wash, change and pray." },
  { question: "Can you take us to our hotel next to the Haram?", answer: "We take you to your hotel, or to the nearest point open to vehicles that day if your hotel is in the central area." },
  { question: "We're staying at Al Hada. Can we still stop at the miqat?", answer: "Yes. Wadi Muharram is about 8 km back towards Taif from Al Hada. Tell us when you book and the driver goes there first." },
  { question: "What if the Al Hada road is closed?", answer: "The driver takes the As-Sail road instead, about 132 km, with the miqat stop at Qarn al-Manazil." },
  { question: "Can you bring us back to Taif?", answer: "Yes. Book Makkah to Taif for the return, at the same starting prices." },
  { question: "Do you run early in the morning or at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const TFM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Taif to Makkah with a miqat stop. My pickup area, hotel and date:",
  waLabel: "Prefer WhatsApp?",
  k: { morning: "The morning", roads: "The roads", pickups: "Pickup", dropoffs: "Drop-off", notes: "Good to know", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Taif to Makkah questions",
  miqatTag: "Miqat",
  form: { serviceType: "Intercity Transfer", route: "Taif to Makkah", pickup: "Taif", dropoff: "Makkah", message: "Taif pickup, hotel in Makkah, miqat (Wadi Muharram or Qarn al-Manazil), passengers, bags, child seats" },
};

export const TFM_UI_AR: typeof TFM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الطائف إلى مكة المكرمة مع التوقف عند الميقات. منطقة الاستلام والفندق والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { morning: "الصباح", roads: "الطريقان", pickups: "الاستلام", dropoffs: "التوصيل", notes: "معلومات مهمة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الطائف إلى مكة المكرمة",
  miqatTag: "الميقات",
  form: { serviceType: "نقل بين المدن", route: "Taif to Makkah", pickup: "Taif", dropoff: "Makkah", message: "مكان الاستلام في الطائف، الفندق في مكة، الميقات (وادي محرم أو قرن المنازل)، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const TFM_AR: typeof TFM = {
  h1: "من الطائف إلى مكة المكرمة بسيارة خاصة",
  kicker: "الطائف ← الميقات ← مكة المكرمة",
  intro:
    "نازل من الطائف لأداء العمرة؟ سيارة خاصة تستلمك من بابك في الطائف، وتتوقف عند الميقات لتُحرم، ثم توصلك إلى فندقك في مكة المكرمة. نحو 88 كم، من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الطائف إلى مكة المكرمة نحو 88 كم بالطريق من وسط الطائف إلى المسجد الحرام، أي قرابة ساعة و15 دقيقة من القيادة على طريق الهدا. ويقع ميقات وادي محرم على هذا الطريق على بعد نحو 14 كم من وسط الطائف. أما الطريق الآخر عبر السيل الكبير مرورًا بميقات قرن المنازل فطوله نحو 132 كم. سعر السيدان الخاصة (حتى 3 ركاب) أو الفان (حتى 7 ركاب) من 500 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 600 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  glance: [
    { k: "المسافة", v: "نحو 88 كم" },
    { k: "القيادة", v: "نحو ساعة وربع" },
    { k: "إلى الميقات", v: "نحو 14 كم" },
    { k: "من", v: "500 ريال" },
  ],
  formTitle: "اعرف سعر رحلتك من الطائف إلى مكة المكرمة",
  morning: {
    heading: "مثال على صباح العمرة",
    intro: "من وسط الطائف إلى الحرم على طريق الهدا، مع التوقف في ميقات وادي محرم. في حركة سير خفيفة.",
    items: [
      { time: "07:00", title: "الاستلام في الطائف", text: "من فندقك أو منزلك. ملابس الإحرام في حقيبة داخل السيارة." },
      { time: "07:15", title: "ميقات وادي محرم", text: "على بعد نحو 14 كم. ينتظرك السائق حتى تغتسل وتُحرم وتصلي.", miqat: true },
      { time: "07:45", title: "العودة إلى الطريق", text: "مرورًا بالهدا، ثم النزول على منعطفات العقبة." },
      { time: "08:45", title: "فندقك في مكة المكرمة", text: "أو أقرب نقطة مفتوحة للسيارات في ذلك اليوم إن كان فندقك في المنطقة المركزية." },
    ],
    note: "خصّص وقتًا أطول قرب أوقات الصلاة وأيام الجمعة وفي رمضان، حين تزدحم الطرق إلى وسط مكة. ونصف الساعة في الميقات مجرد مثال: خذ الوقت الذي تحتاجه.",
  },
  roads: {
    heading: "طريقان للنزول من الطائف",
    intro: "أخبرنا بمسجد الميقات الذي تريد التوقف فيه، ويسلك السائق ذلك الطريق.",
    cols: [
      { name: "طريق الهدا", photo: "muharram", tag: "الطريق المعتاد" },
      { name: "طريق السيل", photo: "qarn", tag: "أطول، بلا منعطفات حادة" },
    ],
    rows: [
      { k: "من وسط الطائف إلى الحرم", v: ["نحو 88 كم", "نحو 132 كم"] },
      { k: "وقت القيادة", v: ["نحو ساعة وربع", "نحو ساعة و40 دقيقة"] },
      { k: "مسجد الميقات على الطريق", v: ["وادي محرم", "قرن المنازل، السيل الكبير"] },
      { k: "الميقات من وسط الطائف", v: ["نحو 14 كم، قرابة 15 دقيقة", "نحو 48 كم، قرابة 40 دقيقة"] },
      { k: "الطريق", v: ["صعودًا إلى الهدا ثم النزول على منعطفات حادة", "شمالًا عبر السيل الكبير ثم غربًا على الطريق السريع المفتوح"] },
      { k: "يناسب", v: ["معظم الرحلات، والاستلام من غرب الطائف ووسطها", "من يصيبه دوار الطريق، والأيام التي يُغلق فيها طريق الهدا"] },
    ],
  },
  pickups: {
    heading: "أين أنت في الطائف؟",
    intro: "المسافة بالطريق ووقت القيادة إلى الحرم، قسناها لهذه الصفحة.",
    items: [
      { place: "الهدا", text: "المنتجعات والشاليهات أعلى الجبل", km: "70 كم", time: "ساعة", photo: "haze" },
      { place: "وسط الطائف", text: "شبرا وطريق الملك فيصل ووسط المدينة", km: "88 كم", time: "ساعة وربع", photo: "shubra" },
      { place: "الحوية", text: "شمال الطائف قرب الجامعة", km: "104 كم", time: "ساعة و25 دقيقة", photo: "taif" },
      { place: "الشفا", text: "المزارع والمنتجعات المرتفعة جنوب المدينة", km: "118 كم", time: "ساعة و40 دقيقة", photo: "plateau" },
    ],
    hadaNote: "تقيم في الهدا؟ يقع ميقات وادي محرم على بعد نحو 8 كم باتجاه الطائف. إن أردت التوقف فيه فأخبرنا، ويتجه السائق إليه أولًا.",
    airport: { text: "تصل إلى مطار الطائف الدولي؟", link: { href: "/routes/taif-airport-to-makkah", label: "من مطار الطائف إلى مكة المكرمة" } },
  },
  dropoffs: {
    heading: "أين في مكة المكرمة؟",
    intro: "من وسط الطائف، قسناها لهذه الصفحة.",
    items: [
      { place: "العوالي", km: "78 كم", time: "63 دقيقة" },
      { place: "العزيزية", km: "85 كم", time: "66 دقيقة" },
      { place: "أجياد، بجوار الحرم", km: "87 كم", time: "69 دقيقة" },
      { place: "كدي", km: "89 كم", time: "70 دقيقة" },
      { place: "جبل عمر", km: "90 كم", time: "71 دقيقة" },
      { place: "الشوقية", km: "94 كم", time: "74 دقيقة" },
      { place: "محطة قطار الحرمين، الرصيفة", km: "95 كم", time: "76 دقيقة" },
    ],
    note: "لا تصل السيارات دائمًا إلى أبواب الفنادق في المنطقة المركزية حول الحرم. يوصلك السائق إلى أقرب نقطة مفتوحة للسيارات في ذلك اليوم.",
  },
  notesHeading: "ثلاثة أمور يجب معرفتها",
  notes: [
    { title: "دخول مكة المكرمة", text: "لا يدخل مكة المكرمة إلا المسلمون. وفي الأسابيع المحيطة بالحج قد يقتصر الدخول على حاملي التصاريح، فتحقق من ذلك قبل الحجز في ذلك الموسم." },
    { title: "عند إغلاق طريق الهدا", text: "يُغلق طريق الهدا أحيانًا للصيانة أو في الأمطار الغزيرة. عندها يسلك السائق طريق السيل، نحو 132 كم، ويكون التوقف في ميقات قرن المنازل." },
    { title: "منعطفات النزول", text: "النزول أسفل الهدا ضيق وشديد الانحدار. إن كان أحدكم يصيبه دوار الطريق فأخبرنا عند الحجز: يقود السائق بهدوء، أو يسلك طريق السيل." },
  ],
  checklist: {
    heading: "للتوقف في الميقات",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "ملابس الإحرام في حقيبة داخل السيارة لا في صندوقها",
      "نعال يسهل خلعها عند المسجد",
      "مسجد الميقات الذي تريده: وادي محرم أو قرن المنازل",
      "حجز العمرة على هاتفك إن وُجد",
      "اسم فندقك في مكة، وعدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "عائد إلى الطائف؟",
    text: "احجز من مكة المكرمة إلى الطائف لرحلة العودة بالأسعار الابتدائية نفسها. أرسل لنا الوقت الذي تريد مغادرة مكة فيه.",
    link: { href: "/routes/makkah-to-taif", label: "من مكة المكرمة إلى الطائف" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/taif-airport-to-makkah", label: "من مطار الطائف إلى مكة المكرمة", text: "مباشرة من المطار مرورًا بقرن المنازل", photo: "pilgrims" },
      { href: "/routes/taif-to-jeddah", label: "من الطائف إلى جدة", text: "نزولًا إلى البحر الأحمر، نحو 170 كم", photo: "bends" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة", text: "سيارات لكل مراحل رحلة العمرة", photo: "plaza" },
      { href: "/taxi-service/taif", label: "تاكسي الطائف", text: "مشاوير داخل الطائف والهدا والشفا", photo: "roses" },
    ],
    chips: [
      { href: "/routes/makkah-to-madinah", label: "من مكة المكرمة إلى المدينة المنورة" },
      { href: "/routes/taif-to-riyadh", label: "من الطائف إلى الرياض" },
      { href: "/airport-transfer/taif-airport", label: "التوصيل من وإلى مطار الطائف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الطائف والفندق في مكة والتاريخ والوقت وعدد الركاب والحقائب والميقات الذي تريده." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والطريق ووقت الاستلام والسعر، من 500 ريال." },
    { title: "انطلق", text: "من الباب إلى الباب، مع التوقف في الميقات وأي توقف آخر تطلبه. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الطائف إلى مكة المكرمة", text: "أرسل مكان الاستلام في الطائف وفندقك في مكة والتاريخ والوقت وعدد الركاب والحقائب والميقات الذي تريده، ونرد عليك بالسيارة والسعر." },
};

export const TFM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الطائف إلى مكة المكرمة؟", answer: "من 500 ريال للسيدان (حتى 3 ركاب) أو الفان (حتى 7)، ومن 600 ريال لتويوتا فورتشنر (حتى 5)، للاتجاه الواحد وللسيارة كاملة. ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم تبعد مكة المكرمة عن الطائف؟", answer: "نحو 88 كم بالطريق من وسط الطائف إلى المسجد الحرام عبر طريق الهدا، أو نحو 132 كم عبر طريق السيل." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة ساعة و15 دقيقة من القيادة على طريق الهدا في حركة سير خفيفة، إضافة إلى وقتك في الميقات. ويستغرق طريق السيل نحو ساعة و40 دقيقة." },
  { question: "ما الميقات الذي في الطريق من الطائف؟", answer: "وادي محرم على طريق الهدا، على بعد نحو 14 كم من وسط الطائف، وقرن المنازل في السيل الكبير على طريق السيل، على بعد نحو 48 كم من وسط الطائف. أخبرنا بما تريد ويسلك السائق ذلك الطريق." },
  { question: "هل ينتظرنا السائق حتى نُحرم؟", answer: "نعم. التوقف في الميقات جزء من الرحلة. خذ الوقت الذي تحتاجه للاغتسال ولبس الإحرام والصلاة." },
  { question: "هل توصلوننا إلى فندقنا بجوار الحرم؟", answer: "نوصلك إلى فندقك، أو إلى أقرب نقطة مفتوحة للسيارات في ذلك اليوم إن كان فندقك في المنطقة المركزية." },
  { question: "نقيم في الهدا. هل يمكننا التوقف في الميقات؟", answer: "نعم. يقع وادي محرم على بعد نحو 8 كم من الهدا باتجاه الطائف. أخبرنا عند الحجز ويتجه السائق إليه أولًا." },
  { question: "ماذا لو كان طريق الهدا مغلقًا؟", answer: "يسلك السائق طريق السيل بدلًا منه، نحو 132 كم، ويكون التوقف في ميقات قرن المنازل." },
  { question: "هل تعيدوننا إلى الطائف؟", answer: "نعم. احجز من مكة المكرمة إلى الطائف لرحلة العودة بالأسعار الابتدائية نفسها." },
  { question: "هل تعملون في الصباح الباكر أو في الليل؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];

const W = "https://en.wikipedia.org/wiki/";
export const TFM_MENTIONS = [
  { "@type": "City", name: "Taif", sameAs: `${W}Taif` },
  { "@type": "City", name: "Mecca", sameAs: `${W}Mecca` },
  { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: `${W}Great_Mosque_of_Mecca` },
  { "@type": "Place", name: "Qarn al-Manazil (As-Sail al-Kabir)" },
  { "@type": "Place", name: "Wadi Muharram" },
  { "@type": "Thing", name: "Umrah", sameAs: `${W}Umrah` },
  { "@type": "Thing", name: "Miqat", sameAs: `${W}Miqat` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
