import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";
import { TIF_PHOTOS } from "@/data/taif-airport-page";
import { MKK_PHOTOS } from "@/data/makkah-city-hub";

/**
 * /routes/makkah-to-taif and its Arabic page: copy for components/routes/MakkahTaifRouteView.tsx (rebuilt
 * 17 Dec 2026). Angle: leaving the heat of Makkah for the cool mountains, one way or as a day out. A "from / to"
 * photo hero, a height chart of the climb, Taif destinations with measured distances from the Haram, one way vs a
 * day out, fares, four things to know (ihram on the way back, cooler air, bends, Al Hada closures), a checklist with
 * the ride back down, and links. Replaces the 29 Nov 2026 layout (MakkahToTaifView in
 * components/makkah/TaifRiyadhRouteViews.tsx, no longer routed). Distinct from /routes/taif-to-makkah (miqat
 * morning, two-road table) and /routes/jeddah-to-taif (ascent gauge, altitude chapters).
 *
 * PRICES: data/route-vehicle-fares.ts "makkah-to-taif": sedan (Camry, up to 3) from SAR 500, van (up to 7) from
 *   SAR 500, Toyota Fortuner (up to 5) from SAR 600, one way for the whole car. No day-out price is stated: the
 *   day is priced on request.
 * ROUTING (OSRM, 17 Dec 2026; points from OpenStreetMap Nominatim; Al-Masjid al-Haram 21.4225, 39.8262):
 *   Haram → central Taif (21.2703, 40.4158) 88.8 km 73 min, Route 15: King Abdulaziz Road, Prince Sultan Road,
 *   then the Al Kar–Al Hada road from ≈25 km up the escarpment to Al Hada, then King Faisal Road into Taif.
 *   Haram → Al Hada (21.3686, 40.2847) 70.1 km 58 min · Wadi Muharram miqat (21.3463, 40.3272) 76.1 km 64 min ·
 *   Shubra Palace (21.2859, 40.4151) 88.2 km 72 min · Al Hawiyah (21.4295, 40.4766) 111.0 km 82 min · Taif
 *   International Airport (21.4855, 40.5394) 114.0 km 92 min · Al Shafa (21.1367, 40.2985) 116.4 km 99 min.
 *   Via As-Sail al-Kabir to central Taif: 133.1 km 104 min.
 *   Makkah pickups → central Taif: Al Awali 78.8 km 63 min · Al Aziziyah 84.9 km 66 min · Ash Shawqiyah 90.9 km
 *   71 min · Haramain station 94.6 km 77 min.
 * Heights from data/jeddah-to-taif-route.ts (verified 24 Nov 2026, Copernicus DEM / Wikipedia): Makkah ≈280 m;
 *   escarpment foot ≈600 m; Al Hada ≈1,970 m; Taif centre ≈1,670 m; Al Shafa ≈2,100 m. Al Hada road closures
 *   (maintenance Jan–Feb 2025, heavy rain) and Hajj-season permits: same source.
 * OWNER: 24/7; stops on request; NO overnight stays (a day out returns the same day); drivers speak Arabic and Urdu.
 * Not claimed: fixed prices, a day-out price, waiting-time terms, cable car hours or fares, opening hours of sights.
 */

export const MKT_PATH = "/routes/makkah-to-taif";
export const MKT_REVIEWED = "2026-12-17";

export const MKT_PHOTOS = {
  abraj: MKK_PHOTOS.abraj,
  dakka: TIF_PHOTOS.shafa,
  rockcut: TAIF_PHOTOS.rockcut,
  mountains: TAIF_PHOTOS.mountains,
  hadaNight: TAIF_PHOTOS.night,
  shubra: TAIF_PHOTOS.shubra,
  shafa: TAIF_PHOTOS.shafa,
  roses: TAIF_PHOTOS.roses,
  city: TIF_PHOTOS.city,
  space: TIF_PHOTOS.space,
  muharram: MP.wadiMuharram,
  makkahNight: MP.night,
  plaza: MP.plaza,
  nabawi: MP.nabawi,
  plateau: TAIF_PHOTOS.plateau,
};
export type MktPk = keyof typeof MKT_PHOTOS;

export const MKT_PHOTOS_AR: typeof MKT_PHOTOS = {
  abraj: { ...MKT_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة ترتفع بجوار مآذن المسجد الحرام في مكة المكرمة", caption: "أبراج البيت وبرج الساعة بجوار الحرم" },
  dakka: { ...MKT_PHOTOS.dakka, alt: "سلاسل جبلية خضراء تكسوها الأشجار كما تبدو من قمة جبل دكا في الشفا قرب الطائف", caption: "جبال الشفا من جبل دكا" },
  rockcut: { ...MKT_PHOTOS.rockcut, alt: "طريق مزدوج يمر عبر شق في جبال وعرة على طريق الهدا", caption: "شق صخري على طريق الهدا بين جبال الجرانيت" },
  mountains: { ...MKT_PHOTOS.mountains, alt: "منحدرات صخرية وطريق جبلي في الهدا تحت سماء غائمة", caption: "الجبال في الهدا قرب الطائف" },
  hadaNight: { ...MKT_PHOTOS.hadaNight, alt: "خطوط أضواء السيارات ترسم منعطفات طريق الهدا ليلًا", caption: "منعطفات طريق الهدا بعد حلول الظلام" },
  shubra: { ...MKT_PHOTOS.shubra, alt: "باب خشبي منقوش تحيط به جدران بيضاء ومشربيات مزخرفة في قصر شبرا بالطائف", caption: "باب في قصر شبرا التاريخي وسط الطائف" },
  shafa: { ...MKT_PHOTOS.shafa, alt: "أشجار العرعر وبيوت متناثرة على التلال في الشفا قرب الطائف", caption: "الشفا في التلال جنوب الطائف" },
  roses: { ...MKT_PHOTOS.roses, alt: "ورد طائفي وردي مقطوف حديثًا مكدس في كيس ومفروش على الأرض في موسم القطاف", caption: "الورد الطائفي في موسم قطاف 2026" },
  city: { ...MKT_PHOTOS.city, alt: "بيوت الطائف وشوارعها مضاءة عند الغروب كما تبدو من جبل الهدا، وخلفها جبال داكنة", caption: "الطائف عند الغروب من جبل الهدا" },
  space: { ...MKT_PHOTOS.space, alt: "أضواء الطائف ومكة المكرمة وجدة ليلًا كما صُوّرت من محطة الفضاء الدولية", caption: "الطائف ومكة المكرمة وجدة ليلًا من محطة الفضاء الدولية" },
  muharram: { ...MKT_PHOTOS.muharram, alt: "صورة جوية لمسجد ميقات وادي محرم على الطريق الجبلي قرب الطائف، تحيط به الطرق والمواقف", caption: "ميقات وادي محرم على طريق الطائف" },
  makkahNight: { ...MKT_PHOTOS.makkahNight, alt: "مكة المكرمة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  plaza: { ...MKT_PHOTOS.plaza, alt: "الساحة أمام المسجد الحرام في مكة المكرمة وخلفها برج الساعة وأبراج الفنادق", caption: "الساحة بجوار الحرم وبرج الساعة" },
  nabawi: { ...MKT_PHOTOS.nabawi, alt: "صحن المسجد النبوي في المدينة المنورة عند الغروب، بمآذنه والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  plateau: { ...MKT_PHOTOS.plateau, alt: "تلال متموجة تنتشر فيها الشجيرات على الهضبة المرتفعة حول الطائف تحت غيوم بيضاء", caption: "الهضبة المرتفعة حول الطائف" },
};

export const MKT = {
  h1: "Makkah to Taif by Private Car",
  kicker: "Makkah → Al Hada → Taif",
  intro:
    "After the heat of Makkah, Taif's mountain air is a relief. A private car collects you at your hotel and climbs the Al Hada road to Taif, about 88 km. Go one way, or make it a day out and come back down the same evening. From SAR 500 for the whole car.",
  summary:
    "Makkah to Taif is about 88 km by road from Al-Masjid al-Haram to central Taif, roughly 1 hour 15 minutes of driving up the Al Hada road. The road climbs from about 280 m in Makkah to nearly 2,000 m at Al Hada before dropping slightly to Taif. A private sedan for up to 3 passengers or a van for up to 7 costs from SAR 500, and a Toyota Fortuner for up to 5 from SAR 600, one way for the whole car. For a day out with the ride back, send us your plan and we price the day. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  diptych: {
    from: { label: "From", place: "Makkah", note: "≈280 m above sea level", photo: "abraj" as MktPk },
    to: { label: "To", place: "Taif", note: "≈1,670 m · Al Shafa ≈2,100 m", photo: "dakka" as MktPk },
    stats: [
      { k: "Distance", v: "≈88 km" },
      { k: "Driving", v: "≈1 h 15" },
      { k: "From", v: "SAR 500" },
    ],
  },
  formTitle: "Get your price for Makkah to Taif",
  climb: {
    heading: "How high the road goes",
    intro: "Height above sea level along the way, with the distance from the Haram.",
    unit: "m",
    max: 2100,
    points: [
      { place: "Makkah", km: "0 km", m: 280 },
      { place: "Foot of the escarpment", km: "≈45 km", m: 600 },
      { place: "Al Hada", km: "≈70 km", m: 1970 },
      { place: "Taif", km: "≈88 km", m: 1670 },
      { place: "Al Shafa", km: "≈116 km", m: 2100 },
    ],
    note: "Most of the climb is on the Al Kar–Al Hada road, a long run of tight bends up the escarpment below Al Hada.",
    photos: ["rockcut", "hadaNight"] as MktPk[],
  },
  places: {
    heading: "Where in Taif?",
    intro: "Road distance and driving time from the Haram, measured for this page.",
    items: [
      { place: "Al Hada", text: "Viewpoints, cafés and resorts at the top of the climb", km: "70 km", time: "1 h", photo: "mountains" as MktPk },
      { place: "Central Taif and Shubra Palace", text: "The city centre and its old palace", km: "88 km", time: "1 h 15", photo: "shubra" as MktPk },
      { place: "Al Hawiyah", text: "North Taif, near the university", km: "111 km", time: "1 h 25", photo: "city" as MktPk },
      { place: "Taif International Airport", text: "Flying out from Taif", km: "114 km", time: "1 h 30", photo: "space" as MktPk },
      { place: "Al Shafa", text: "The highest, coolest hills, south of the city", km: "116 km", time: "1 h 40", photo: "shafa" as MktPk },
    ],
    hotels: "Starting outside the central area? From Al Awali it's about 79 km to central Taif, from Al Aziziyah about 85 km, and from the Haramain station about 95 km.",
  },
  plans: {
    heading: "One way, or a day out",
    items: [
      {
        title: "One way",
        price: "From SAR 500",
        text: "From your Makkah hotel to your address in Taif: a hotel, a resort at Al Hada or Al Shafa, or a relative's home.",
        points: ["Door to door", "Stops when you ask", "Book the ride back separately when you're ready"],
        photo: "plateau" as MktPk,
      },
      {
        title: "A day out",
        price: "Priced for your day",
        text: "Up in the morning, a few places of your choice, and back down to your Makkah hotel the same evening. Send us the places and the time you want to be back, and we price the day.",
        points: ["Al Hada viewpoints on the way up", "Shubra Palace, the markets or Al Shafa", "Back in Makkah the same day"],
        photo: "roses" as MktPk,
        season: "Taif's roses are harvested in spring. Ask about the rose farms if you're travelling then.",
      },
    ],
  },
  notesHeading: "Four things to know",
  notes: [
    { title: "No ihram needed going up", text: "Leaving Makkah for Taif needs no ihram. Coming back for another Umrah? The Wadi Muharram miqat is on the Al Hada road on the way down. Tell the driver and the car stops there." },
    { title: "It's cooler up there", text: "Taif is about 1,400 m higher than Makkah, and noticeably cooler, especially in the evening. Bring a light jacket in winter." },
    { title: "Bends on the climb", text: "The road up to Al Hada winds tightly. If anyone gets travel sick, tell us when you book: the driver takes it gently, with a stop at the top if needed." },
    { title: "When Al Hada is closed", text: "The Al Hada road is sometimes closed for maintenance or in heavy rain. The car then goes via As-Sail al-Kabir, about 133 km, around 1 hour 45 minutes." },
  ],
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Makkah hotel and the address or area in Taif",
      "One way, or a day out with the time you want to be back",
      "How many passengers and bags",
      "A light jacket for the evening",
      "Anyone who gets travel sick on bends",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Coming back down to Makkah?",
    text: "Book Taif to Makkah for the ride back, at the same starting prices. It includes the stop at the miqat if you're returning for Umrah.",
    link: { href: "/routes/taif-to-makkah", label: "Taif to Makkah" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/taxi-service/taif", label: "Taxi in Taif", text: "Rides around Taif, Al Hada and Al Shafa", photo: "dakka" as MktPk },
      { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to the Haram", text: "Short rides between your hotel and the mosque", photo: "plaza" as MktPk },
      { href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah", text: "Flying into Taif for Umrah", photo: "muharram" as MktPk },
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah", text: "On to Madinah after Taif", photo: "nabawi" as MktPk },
    ],
    chips: [
      { href: "/routes/jeddah-to-taif", label: "Jeddah to Taif" },
      { href: "/routes/taif-to-jeddah", label: "Taif to Jeddah" },
      { href: "/airport-transfer/taif-airport", label: "Taif Airport transfers" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Makkah hotel, the place in Taif, date, time, passengers, bags, and one way or a day out." },
    { title: "Pick the car", text: "A sedan for up to 3, a van for up to 7 or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, the pickup time and the price, from SAR 500 one way." },
    { title: "Ride up", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Makkah to Taif Car", text: "Send your Makkah hotel, the place in Taif, the date and time, how many passengers and bags, and whether you're coming back the same day. We reply with your car and price." },
};

export const MKT_FAQS: Faq[] = [
  { question: "How much is a taxi from Makkah to Taif?", answer: "From SAR 500 for a sedan (up to 3 passengers) or a van (up to 7), and from SAR 600 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Taif from Makkah?", answer: "About 88 km by road from the Haram to central Taif on the Al Hada road. Al Hada itself is about 70 km, and Al Shafa about 116 km." },
  { question: "How long does the drive take?", answer: "About 1 hour 15 minutes to central Taif in light traffic. Leaving central Makkah can add time around prayer times." },
  { question: "Can we go for the day and come back to Makkah the same evening?", answer: "Yes. Send us the places you want to see and the time you want to be back, and we price the day. The car brings you back down the same day." },
  { question: "Do we need ihram to go to Taif?", answer: "No. Leaving Makkah needs no ihram. If you return to Makkah for another Umrah, the Wadi Muharram miqat is on the Al Hada road on the way back, and the car stops there." },
  { question: "Is the road difficult for people who get car-sick?", answer: "It's a good road, but the climb to Al Hada has many tight bends. Tell us when you book and the driver will take it gently, with a stop at the top if needed." },
  { question: "Can you take us to a resort at Al Hada or Al Shafa?", answer: "Yes. Al Hada is about 70 km from the Haram, about an hour, and Al Shafa about 116 km, about 1 hour 40 minutes." },
  { question: "Can you take me to Taif Airport?", answer: "Yes. Taif International Airport is about 114 km from the Haram, about 1 hour 30 minutes. Send your flight time and we'll suggest when to leave." },
  { question: "What if the Al Hada road is closed?", answer: "The car takes the As-Sail road instead, about 133 km to central Taif, around 1 hour 45 minutes." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const MKT_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Makkah to Taif. My hotel, the place in Taif and the date:",
  waLabel: "Prefer WhatsApp?",
  k: { climb: "The climb", places: "Drop-off", plans: "Your trip", notes: "Good to know", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Makkah to Taif questions",
  form: { serviceType: "Intercity Transfer", route: "Makkah to Taif", pickup: "Makkah", dropoff: "Taif", message: "Makkah hotel, place in Taif, one way or a day out (and the time to be back), passengers, bags, child seats" },
};

export const MKT_UI_AR: typeof MKT_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مكة المكرمة إلى الطائف. فندقي والوجهة في الطائف والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { climb: "الصعود", places: "التوصيل", plans: "رحلتك", notes: "معلومات مهمة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مكة المكرمة إلى الطائف",
  form: { serviceType: "نقل بين المدن", route: "Makkah to Taif", pickup: "Makkah", dropoff: "Taif", message: "الفندق في مكة، الوجهة في الطائف، ذهاب فقط أو رحلة يوم (ووقت العودة)، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const MKT_AR: typeof MKT = {
  h1: "من مكة المكرمة إلى الطائف بسيارة خاصة",
  kicker: "مكة المكرمة ← الهدا ← الطائف",
  intro:
    "بعد حرّ مكة المكرمة، يأتي هواء جبال الطائف كالراحة. سيارة خاصة تستلمك من فندقك وتصعد بك طريق الهدا إلى الطائف، نحو 88 كم. اذهب في اتجاه واحد، أو اجعلها رحلة يوم وعُد في المساء نفسه. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مكة المكرمة إلى الطائف نحو 88 كم بالطريق من المسجد الحرام إلى وسط الطائف، أي قرابة ساعة و15 دقيقة من القيادة صعودًا على طريق الهدا. يرتفع الطريق من نحو 280 م في مكة إلى قرابة 2,000 م في الهدا ثم ينخفض قليلًا إلى الطائف. سعر السيدان الخاصة (حتى 3 ركاب) أو الفان (حتى 7 ركاب) من 500 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 600 ريال، للاتجاه الواحد وللسيارة كاملة. ولرحلة يوم مع العودة، أرسل لنا خطتك ونحدد لك سعر اليوم. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  diptych: {
    from: { label: "من", place: "مكة المكرمة", note: "نحو 280 م فوق سطح البحر", photo: "abraj" },
    to: { label: "إلى", place: "الطائف", note: "نحو 1,670 م · الشفا نحو 2,100 م", photo: "dakka" },
    stats: [
      { k: "المسافة", v: "نحو 88 كم" },
      { k: "القيادة", v: "نحو ساعة وربع" },
      { k: "من", v: "500 ريال" },
    ],
  },
  formTitle: "اعرف سعر رحلتك من مكة المكرمة إلى الطائف",
  climb: {
    heading: "إلى أي ارتفاع يصعد الطريق",
    intro: "الارتفاع فوق سطح البحر على طول الطريق، مع المسافة من الحرم.",
    unit: "م",
    max: 2100,
    points: [
      { place: "مكة المكرمة", km: "0 كم", m: 280 },
      { place: "سفح الجرف", km: "نحو 45 كم", m: 600 },
      { place: "الهدا", km: "نحو 70 كم", m: 1970 },
      { place: "الطائف", km: "نحو 88 كم", m: 1670 },
      { place: "الشفا", km: "نحو 116 كم", m: 2100 },
    ],
    note: "معظم الصعود على طريق الكر الهدا، وهو سلسلة طويلة من المنعطفات الحادة على الجرف أسفل الهدا.",
    photos: ["rockcut", "hadaNight"],
  },
  places: {
    heading: "أين في الطائف؟",
    intro: "المسافة بالطريق ووقت القيادة من الحرم، قسناها لهذه الصفحة.",
    items: [
      { place: "الهدا", text: "إطلالات ومقاهٍ ومنتجعات أعلى الصعود", km: "70 كم", time: "ساعة", photo: "mountains" },
      { place: "وسط الطائف وقصر شبرا", text: "وسط المدينة وقصرها التاريخي", km: "88 كم", time: "ساعة وربع", photo: "shubra" },
      { place: "الحوية", text: "شمال الطائف قرب الجامعة", km: "111 كم", time: "ساعة و25 دقيقة", photo: "city" },
      { place: "مطار الطائف الدولي", text: "للسفر من الطائف", km: "114 كم", time: "ساعة ونصف", photo: "space" },
      { place: "الشفا", text: "أعلى التلال وأبردها، جنوب المدينة", km: "116 كم", time: "ساعة و40 دقيقة", photo: "shafa" },
    ],
    hotels: "تنطلق من خارج المنطقة المركزية؟ من العوالي نحو 79 كم إلى وسط الطائف، ومن العزيزية نحو 85 كم، ومن محطة قطار الحرمين نحو 95 كم.",
  },
  plans: {
    heading: "ذهاب فقط، أو رحلة يوم",
    items: [
      {
        title: "ذهاب فقط",
        price: "من 500 ريال",
        text: "من فندقك في مكة إلى عنوانك في الطائف: فندق، أو منتجع في الهدا أو الشفا، أو منزل أقارب.",
        points: ["من الباب إلى الباب", "التوقف متى طلبت", "احجز العودة منفصلة متى كنت جاهزًا"],
        photo: "plateau",
      },
      {
        title: "رحلة يوم",
        price: "سعر حسب يومك",
        text: "صعود في الصباح، وأماكن تختارها، ثم نزول إلى فندقك في مكة في المساء نفسه. أرسل لنا الأماكن والوقت الذي تريد العودة فيه، ونحدد لك سعر اليوم.",
        points: ["إطلالات الهدا في طريق الصعود", "قصر شبرا أو الأسواق أو الشفا", "العودة إلى مكة في اليوم نفسه"],
        photo: "roses",
        season: "يُقطف الورد الطائفي في الربيع. اسأل عن مزارع الورد إن كنت مسافرًا في ذلك الموسم.",
      },
    ],
  },
  notesHeading: "أربعة أمور يجب معرفتها",
  notes: [
    { title: "لا حاجة للإحرام في الصعود", text: "الخروج من مكة إلى الطائف لا يحتاج إلى إحرام. وإن عدت إلى مكة لعمرة أخرى، فميقات وادي محرم على طريق الهدا في طريق النزول. أخبر السائق ويتوقف هناك." },
    { title: "الجو أبرد هناك", text: "ترتفع الطائف نحو 1,400 م عن مكة، وجوها أبرد بوضوح، خصوصًا في المساء. احمل سترة خفيفة في الشتاء." },
    { title: "منعطفات الصعود", text: "يتعرج الطريق إلى الهدا بمنعطفات حادة. إن كان أحدكم يصيبه دوار الطريق فأخبرنا عند الحجز: يقود السائق بهدوء، مع توقف في الأعلى عند الحاجة." },
    { title: "عند إغلاق طريق الهدا", text: "يُغلق طريق الهدا أحيانًا للصيانة أو في الأمطار الغزيرة. عندها تسلك السيارة طريق السيل الكبير، نحو 133 كم، قرابة ساعة و45 دقيقة." },
  ],
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "فندقك في مكة والعنوان أو المنطقة في الطائف",
      "ذهاب فقط، أو رحلة يوم مع وقت العودة",
      "عدد الركاب والحقائب",
      "سترة خفيفة للمساء",
      "من يصيبه دوار الطريق في المنعطفات",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "نازل إلى مكة المكرمة؟",
    text: "احجز من الطائف إلى مكة المكرمة لرحلة العودة بالأسعار الابتدائية نفسها. وتشمل التوقف في الميقات إن كنت عائدًا للعمرة.",
    link: { href: "/routes/taif-to-makkah", label: "من الطائف إلى مكة المكرمة" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/taxi-service/taif", label: "تاكسي الطائف", text: "مشاوير داخل الطائف والهدا والشفا", photo: "dakka" },
      { href: "/makkah/makkah-hotel-to-haram-transfer", label: "من الفندق إلى الحرم", text: "مشاوير قصيرة بين فندقك والمسجد", photo: "plaza" },
      { href: "/routes/taif-airport-to-makkah", label: "من مطار الطائف إلى مكة المكرمة", text: "للقادمين جوًا إلى الطائف لأداء العمرة", photo: "muharram" },
      { href: "/routes/makkah-to-madinah", label: "من مكة المكرمة إلى المدينة المنورة", text: "إلى المدينة بعد الطائف", photo: "nabawi" },
    ],
    chips: [
      { href: "/routes/jeddah-to-taif", label: "من جدة إلى الطائف" },
      { href: "/routes/taif-to-jeddah", label: "من الطائف إلى جدة" },
      { href: "/airport-transfer/taif-airport", label: "التوصيل من وإلى مطار الطائف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "الفندق في مكة والوجهة في الطائف والتاريخ والوقت وعدد الركاب والحقائب، وذهاب فقط أو رحلة يوم." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 500 ريال للاتجاه الواحد." },
    { title: "اصعد", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مكة المكرمة إلى الطائف", text: "أرسل فندقك في مكة والوجهة في الطائف والتاريخ والوقت وعدد الركاب والحقائب، وهل ستعود في اليوم نفسه، ونرد عليك بالسيارة والسعر." },
};

export const MKT_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مكة المكرمة إلى الطائف؟", answer: "من 500 ريال للسيدان (حتى 3 ركاب) أو الفان (حتى 7)، ومن 600 ريال لتويوتا فورتشنر (حتى 5)، للاتجاه الواحد وللسيارة كاملة. ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم تبعد الطائف عن مكة المكرمة؟", answer: "نحو 88 كم بالطريق من الحرم إلى وسط الطائف عبر طريق الهدا. وتبعد الهدا نفسها نحو 70 كم، والشفا نحو 116 كم." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة ساعة و15 دقيقة إلى وسط الطائف في حركة سير خفيفة. وقد يزيد الخروج من وسط مكة الوقت قرب أوقات الصلاة." },
  { question: "هل يمكننا الذهاب ليوم والعودة إلى مكة في المساء نفسه؟", answer: "نعم. أرسل لنا الأماكن التي تريد زيارتها والوقت الذي تريد العودة فيه، ونحدد لك سعر اليوم. وتعيدك السيارة إلى مكة في اليوم نفسه." },
  { question: "هل نحتاج إلى الإحرام للذهاب إلى الطائف؟", answer: "لا. الخروج من مكة لا يحتاج إلى إحرام. وإن عدت إلى مكة لعمرة أخرى، فميقات وادي محرم على طريق الهدا في طريق العودة، وتتوقف السيارة هناك." },
  { question: "هل الطريق صعب على من يصيبه دوار السيارة؟", answer: "الطريق جيد، لكن الصعود إلى الهدا فيه منعطفات حادة كثيرة. أخبرنا عند الحجز ويقود السائق بهدوء، مع توقف في الأعلى عند الحاجة." },
  { question: "هل توصلوننا إلى منتجع في الهدا أو الشفا؟", answer: "نعم. تبعد الهدا نحو 70 كم عن الحرم، قرابة ساعة، والشفا نحو 116 كم، قرابة ساعة و40 دقيقة." },
  { question: "هل توصلونني إلى مطار الطائف؟", answer: "نعم. يبعد مطار الطائف الدولي نحو 114 كم عن الحرم، قرابة ساعة ونصف. أرسل لنا موعد رحلتك ونقترح عليك وقت الانطلاق." },
  { question: "ماذا لو كان طريق الهدا مغلقًا؟", answer: "تسلك السيارة طريق السيل بدلًا منه، نحو 133 كم إلى وسط الطائف، قرابة ساعة و45 دقيقة." },
  { question: "هل تعملون في الليل؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];

const W = "https://en.wikipedia.org/wiki/";
export const MKT_MENTIONS = [
  { "@type": "City", name: "Mecca", sameAs: `${W}Mecca` },
  { "@type": "City", name: "Taif", sameAs: `${W}Taif` },
  { "@type": "Place", name: "Al Hada" },
  { "@type": "Place", name: "Al Shafa" },
  { "@type": "Place", name: "Shubra Palace" },
  { "@type": "Airport", name: "Taif International Airport", iataCode: "TIF", sameAs: `${W}Taif_International_Airport` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
