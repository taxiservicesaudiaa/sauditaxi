import type { Faq } from "@/data/faqs";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";
import { TIF_PHOTOS } from "@/data/taif-airport-page";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";

/**
 * /routes/taif-to-jeddah and its Arabic page: copy for components/routes/TaifJeddahRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: the descent from the mountains to the Red Sea. A falling elevation staircase from Taif to
 * Jeddah, the Makkah and Al Hada-closure notes, a last stop at Al Hada, Jeddah drop-offs with measured distances,
 * fares, a checklist and links. Jeddah to Taif (the ascent) uses a different layout.
 *
 * PRICES: data/route-vehicle-fares.ts "taif-to-jeddah": sedan (Camry, up to 3) from SAR 500, Hyundai Staria van
 * (up to 7) from SAR 500, Toyota Fortuner (up to 5) from SAR 600. OWNER: 24/7; stops on request; no overnight stays;
 * drivers speak Arabic and Urdu.
 * Routing (OSRM, 13 Dec 2026, from central Taif 21.2703, 40.4158; coordinates from OpenStreetMap Nominatim):
 *   Al Balad 168.7 km 124 min · Tahlia Street (Al Andalus) 173.9 km · Al Rawdah 174.3 km · King Fahd's Fountain,
 *   Corniche 177.4 km · King Abdulaziz International Airport 183.8 km 150 min · Red Sea Mall 187.5 km · Jeddah
 *   Waterfront 186.6 km · Obhur 197.3 km 145 min.
 * Elevations and markers: data/jeddah-to-taif-route.ts (verified 24 Nov 2026): Taif ≈1,670 m; Al Hada ≈1,970 m
 *   (≈145–150 km from Jeddah, so ≈20–25 km from Taif); escarpment foot ≈600 m (≈120 km from Jeddah, ≈50 km from
 *   Taif); Makkah ≈280 m (≈75 km from Jeddah, ≈95 km from Taif); Jeddah ≈10 m.
 *   Via As-Sayl Al-Kabir ≈205–225 km, 2½–3 h (used when Al Hada is closed: maintenance Jan–Feb 2025, heavy rain).
 *   Around Makkah ≈225–240 km (non-Muslims may not enter Makkah).
 * Not claimed: flight tracking, meet-and-greet, waiting time, fixed prices, the price of the longer routes.
 */

export const TJD_PATH = "/routes/taif-to-jeddah";
export const TJD_REVIEWED = "2026-12-13";

export const TJD_PHOTOS = {
  hero: TIF_PHOTOS.city,
  space: TIF_PHOTOS.space,
  hada: TAIF_PHOTOS.hero,
  night: TAIF_PHOTOS.night,
  switchbacks: TAIF_PHOTOS.switchbacks,
  haze: TAIF_PHOTOS.haze,
  gate: JEDDAH_PHOTOS.gate,
  fountain: JEDDAH_PHOTOS.fountain,
  waterfront: JEDDAH_PHOTOS.waterfront,
  airport: JEDDAH_PHOTOS.airport,
  tahlia: MJ_PHOTOS.tahlia,
};
type Pk = keyof typeof TJD_PHOTOS;

export const TJD = {
  h1: "Taif to Jeddah by Private Car",
  kicker: "Taif → Jeddah · about 2–2½ hours",
  intro:
    "From the cool air of the Taif plateau down the Al Hada road to the Red Sea. A private car collects you at your hotel, resort or home in Taif and drives you about 170 km to your door in Jeddah. From SAR 500 for the whole car.",
  summary:
    "Taif to Jeddah is about 170 km by road from central Taif to Al Balad, roughly 2–2½ hours of driving. The road climbs briefly to Al Hada, drops down the escarpment on hairpin bends, passes Makkah and crosses the coastal plain to Jeddah. A private sedan for up to 3 passengers or a Hyundai Staria van for up to 7 costs from SAR 500, and a Toyota Fortuner for up to 5 from SAR 600, one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 500", note: "sedan or van, whole car · Toyota Fortuner from SAR 600" },
  formTitle: "Get your price for Taif to Jeddah",
  descent: {
    heading: "From the mountain top to the sea",
    intro: "Height above sea level at each point on the Al Hada road, and the distance from central Taif.",
    unit: "m",
    steps: [
      { place: "Taif", km: "0 km", m: 1670, text: "Pickup at your door on the plateau." },
      { place: "Al Hada", km: "≈20–25 km", m: 1970, text: "The road tops out here. A good place to stop for the view." },
      { place: "Foot of the escarpment", km: "≈50 km", m: 600, text: "Most of the hairpin bends are now behind you." },
      { place: "Makkah", km: "≈95 km", m: 280, text: "The road passes the holy city. See the note below." },
      { place: "Jeddah", km: "≈170 km", m: 10, text: "Across the coastal plain to your address by the Red Sea." },
    ],
  },
  notesHeading: "Three things to know about this road",
  notes: [
    { title: "The road passes Makkah", text: "The Al Hada road runs through Makkah, which only Muslims may enter. If anyone in your group isn't Muslim, tell us when you book: the car takes a route around the city, about 225–240 km, and we confirm the route and price with you." },
    { title: "If the Al Hada road is closed", text: "The Al Hada road is sometimes closed for maintenance or in heavy rain. The driver then takes the As-Sayl Al-Kabir road, about 205–225 km, roughly 2½–3 hours." },
    { title: "Bends below Al Hada", text: "The first part of the descent is the twistiest. If anyone gets travel sick, say so when you book and the driver will take it gently, with a break if needed." },
  ],
  stop: {
    heading: "One last look from Al Hada",
    text: "The view from the top of the escarpment is one of the best in the region. Ask the driver to stop for a few minutes before the descent. Stops are always on request.",
  },
  dropoffs: {
    heading: "Where in Jeddah?",
    intro: "Road distance from central Taif, measured for this page.",
    items: [
      { photo: "gate" as Pk | null, place: "Al Balad, the old town", km: "≈169 km" },
      { photo: "tahlia" as Pk, place: "Tahlia Street and Al Rawdah", km: "≈174 km" },
      { photo: "fountain" as Pk, place: "The Corniche, King Fahd's Fountain", km: "≈177 km" },
      { photo: "airport" as Pk, place: "King Abdulaziz International Airport", km: "≈184 km", href: "/routes/taif-to-jeddah-airport", linkLabel: "Flying out? Taif to Jeddah Airport" },
      { photo: "waterfront" as Pk, place: "Red Sea Mall and the Waterfront", km: "≈187 km" },
      { photo: null as Pk | null, place: "Obhur, north Jeddah", km: "≈197 km" },
    ],
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Taif pickup: hotel, resort, home or a location pin",
      "The address in Jeddah, or your flight time if you're flying out",
      "How many passengers and bags",
      "Is everyone in the group Muslim? It decides the route past Makkah",
      "Child seats, with the children's ages",
      "Anyone who gets travel sick on bends",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/jeddah-to-taif", label: "Jeddah to Taif", photo: "switchbacks" as Pk },
      { href: "/routes/taif-to-jeddah-airport", label: "Taif to Jeddah Airport", photo: "airport" as Pk },
      { href: "/routes/taif-to-makkah", label: "Taif to Makkah", photo: "night" as Pk },
      { href: "/taxi-service/jeddah", label: "Jeddah taxi", photo: "waterfront" as Pk },
    ],
    chips: [
      { href: "/routes/taif-to-riyadh", label: "Taif to Riyadh" },
      { href: "/airport-transfer/taif-airport", label: "Taif Airport transfers" },
      { href: "/taxi-service/taif", label: "Taif taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Taif pickup, Jeddah address or flight time, date, time, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, a Staria van for up to 7 or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, the route, the pickup time and the price, from SAR 500." },
    { title: "Ride down", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Taif to Jeddah Car", text: "Send your Taif pickup, your address in Jeddah or your flight time, the date, and how many passengers and bags. We reply with your car and price." },
};

export const TJD_FAQS: Faq[] = [
  { question: "How much is a taxi from Taif to Jeddah?", answer: "From SAR 500 for a sedan (up to 3 passengers) or a Hyundai Staria van (up to 7), and from SAR 600 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Jeddah from Taif?", answer: "About 170 km by road from central Taif to Al Balad, roughly 2–2½ hours. North Jeddah and Obhur are further, up to about 197 km." },
  { question: "Which road does the car take?", answer: "Usually the Al Hada road: up to Al Hada, down the escarpment, past Makkah and across the plain to Jeddah. If Al Hada is closed, the As-Sayl Al-Kabir road, about 205–225 km." },
  { question: "We are not all Muslim. Can we still go by car?", answer: "Yes. Tell us when you book. Non-Muslims may not enter Makkah, so the car takes a route around the city, about 225–240 km, and we confirm the route and price with you." },
  { question: "Can we stop at Al Hada for the view?", answer: "Yes. Ask the driver to stop for a few minutes before the descent." },
  { question: "Can you take me to Jeddah Airport?", answer: "Yes. King Abdulaziz International Airport is about 184 km from central Taif. Send your flight time and we'll suggest when to leave. See Taif to Jeddah Airport." },
  { question: "Is the road difficult for anyone who gets travel sick?", answer: "The bends below Al Hada are the twistiest part. Tell us when you book and the driver will take it gently, with a break if needed." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const TJD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Taif to Jeddah. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { descent: "The descent", notes: "Good to know", stop: "On the way", dropoffs: "Drop-off", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Taif to Jeddah questions",
  form: { serviceType: "Intercity Transfer", route: "Taif to Jeddah", pickup: "Taif", dropoff: "Jeddah", message: "Taif pickup, Jeddah address or flight time, passengers, bags, child seats" },
};

export const TJD_UI_AR: typeof TJD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الطائف إلى جدة. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { descent: "النزول", notes: "معلومات مهمة", stop: "في الطريق", dropoffs: "التوصيل", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الطائف إلى جدة",
  form: { serviceType: "نقل بين المدن", route: "Taif to Jeddah", pickup: "Taif", dropoff: "Jeddah", message: "مكان الاستلام في الطائف، العنوان في جدة أو موعد الرحلة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const TJD_PHOTOS_AR: typeof TJD_PHOTOS = {
  hero: { ...TJD_PHOTOS.hero, alt: "بيوت الطائف وشوارعها مضاءة عند الغروب كما تبدو من جبل الهدا، وخلفها جبال داكنة", caption: "الطائف عند الغروب من جبل الهدا" },
  space: { ...TJD_PHOTOS.space, alt: "أضواء الطائف ومكة المكرمة وجدة ليلًا كما صُوّرت من محطة الفضاء الدولية", caption: "الطائف ومكة المكرمة وجدة ليلًا من محطة الفضاء الدولية" },
  hada: { ...TJD_PHOTOS.hada, alt: "طريق الهدا الجبلي ينعطف على جسر على طول جرف صخري شديد الانحدار قرب الطائف", caption: "طريق الهدا الجبلي على الجرف أسفل الطائف" },
  night: { ...TJD_PHOTOS.night, alt: "خطوط أضواء السيارات ترسم منعطفات طريق الهدا ليلًا", caption: "منعطفات طريق الهدا بعد حلول الظلام" },
  switchbacks: { ...TJD_PHOTOS.switchbacks, alt: "طريق يتعرج في وادٍ عميق بين سلاسل جبلية يلفها الضباب على جرف الهدا", caption: "الطريق يتعرج بين جبال الهدا" },
  haze: { ...TJD_PHOTOS.haze, alt: "طبقات من القمم الجبلية تتلاشى في الضباب والغيوم المنخفضة في الهدا", caption: "ضباب وغيوم فوق قمم الهدا" },
  gate: { ...TJD_PHOTOS.gate, alt: "بوابة مدينة مرممة من الحجر المرجاني بأبراج دائرية في جدة التاريخية (البلد)", caption: "بوابة مرممة في البلد" },
  fountain: { ...TJD_PHOTOS.fountain, alt: "نافورة الملك فهد تطلق الماء عاليًا في سماء الغروب البرتقالية فوق أشجار النخيل", caption: "نافورة الملك فهد عند الغروب" },
  waterfront: { ...TJD_PHOTOS.waterfront, alt: "صورة جوية لواجهة جدة البحرية مع طريق الكورنيش ومسجد على الشاطئ وأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية والكورنيش على البحر الأحمر" },
  airport: { ...TJD_PHOTOS.airport, alt: "حجاج يمشون بأمتعتهم تحت مظلات الخيام البيضاء في صالة الحج بمطار الملك عبدالعزيز الدولي", caption: "صالة الحج في مطار الملك عبدالعزيز الدولي" },
  tahlia: { ...TJD_PHOTOS.tahlia, alt: "شارع واسع تصطف على جانبيه أشجار النخيل في وسط جدة من الأعلى، مع حركة السير ومبانٍ مكتبية وأحياء منخفضة حتى الأفق", caption: "شارع التحلية في وسط جدة" },
};

export const TJD_AR: typeof TJD = {
  h1: "من الطائف إلى جدة بسيارة خاصة",
  kicker: "الطائف ← جدة · نحو ساعتين إلى ساعتين ونصف",
  intro:
    "من هواء هضبة الطائف العليل نزولًا على طريق الهدا حتى البحر الأحمر. تستلمك سيارة خاصة من فندقك أو منتجعك أو بيتك في الطائف وتقطع بك نحو 170 كم حتى بابك في جدة. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الطائف إلى جدة نحو 170 كم بالطريق من وسط الطائف إلى البلد، أي قرابة ساعتين إلى ساعتين ونصف من القيادة. يصعد الطريق قليلًا إلى الهدا، ثم ينحدر على الجرف بمنعطفات حادة، ويمر بمكة المكرمة، ثم يعبر السهل الساحلي إلى جدة. سعر السيارة الخاصة من 500 ريال للسيدان (حتى 3 ركاب) أو فان هيونداي ستاريا (حتى 7 ركاب)، ومن 600 ريال لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "500 ريال", note: "سيدان أو فان، للسيارة كاملة · تويوتا فورتشنر من 600 ريال" },
  formTitle: "اعرف سعر رحلتك من الطائف إلى جدة",
  descent: {
    heading: "من قمة الجبل إلى البحر",
    intro: "الارتفاع عن سطح البحر عند كل نقطة على طريق الهدا، والمسافة من وسط الطائف.",
    unit: "م",
    steps: [
      { place: "الطائف", km: "0 كم", m: 1670, text: "الاستلام من بابك على الهضبة." },
      { place: "الهدا", km: "نحو 20 إلى 25 كم", m: 1970, text: "أعلى نقطة في الطريق، ومكان جميل للتوقف والاستمتاع بالمنظر." },
      { place: "أسفل الجرف", km: "نحو 50 كم", m: 600, text: "أصبحت معظم المنعطفات الحادة خلفك." },
      { place: "مكة المكرمة", km: "نحو 95 كم", m: 280, text: "يمر الطريق بالمدينة المقدسة. انظر الملاحظة أدناه." },
      { place: "جدة", km: "نحو 170 كم", m: 10, text: "عبر السهل الساحلي حتى عنوانك بجانب البحر الأحمر." },
    ],
  },
  notesHeading: "ثلاثة أمور تهمّك عن هذا الطريق",
  notes: [
    { title: "الطريق يمر بمكة المكرمة", text: "يمر طريق الهدا بمكة المكرمة، ودخولها مقتصر على المسلمين. إن كان في مجموعتك من ليس مسلمًا فأخبرنا عند الحجز: تسلك السيارة طريقًا يلتف حول المدينة، نحو 225 إلى 240 كم، ونؤكد لك الطريق والسعر." },
    { title: "إذا أُغلق طريق الهدا", text: "يُغلق طريق الهدا أحيانًا للصيانة أو أثناء الأمطار الغزيرة، فيسلك السائق حينها طريق السيل الكبير، نحو 205 إلى 225 كم، أي قرابة ساعتين ونصف إلى 3 ساعات." },
    { title: "منعطفات ما بعد الهدا", text: "الجزء الأول من النزول هو الأكثر تعرجًا. إن كان أحدكم يصاب بدوار السفر فأخبرنا عند الحجز، وسيقود السائق بهدوء مع استراحة عند الحاجة." },
  ],
  stop: {
    heading: "نظرة أخيرة من الهدا",
    text: "المنظر من أعلى الجرف من أجمل مناظر المنطقة. اطلب من السائق التوقف بضع دقائق قبل النزول؛ فالتوقف متاح عند الطلب.",
  },
  dropoffs: {
    heading: "إلى أين في جدة؟",
    intro: "المسافة بالطريق من وسط الطائف، قسناها لهذه الصفحة.",
    items: [
      { photo: "gate", place: "البلد، جدة التاريخية", km: "نحو 169 كم" },
      { photo: "tahlia", place: "شارع التحلية والروضة", km: "نحو 174 كم" },
      { photo: "fountain", place: "الكورنيش، نافورة الملك فهد", km: "نحو 177 كم" },
      { photo: "airport", place: "مطار الملك عبدالعزيز الدولي", km: "نحو 184 كم", href: "/routes/taif-to-jeddah-airport", linkLabel: "مسافر؟ من الطائف إلى مطار جدة" },
      { photo: "waterfront", place: "رد سي مول والواجهة البحرية", km: "نحو 187 كم" },
      { photo: null, place: "أبحر، شمال جدة", km: "نحو 197 كم" },
    ],
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "مكان الاستلام في الطائف: فندق أو منتجع أو بيت أو موقع على الخريطة",
      "العنوان في جدة، أو موعد رحلتك إن كنت مسافرًا",
      "عدد الركاب والحقائب",
      "هل جميع أفراد المجموعة مسلمون؟ فهذا يحدد الطريق عند مكة",
      "مقاعد الأطفال مع أعمار الأطفال",
      "من يصاب بدوار السفر في المنعطفات",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/jeddah-to-taif", label: "من جدة إلى الطائف", photo: "switchbacks" },
      { href: "/routes/taif-to-jeddah-airport", label: "من الطائف إلى مطار جدة", photo: "airport" },
      { href: "/routes/taif-to-makkah", label: "من الطائف إلى مكة المكرمة", photo: "night" },
      { href: "/taxi-service/jeddah", label: "تاكسي جدة", photo: "waterfront" },
    ],
    chips: [
      { href: "/routes/taif-to-riyadh", label: "من الطائف إلى الرياض" },
      { href: "/airport-transfer/taif-airport", label: "التوصيل من وإلى مطار الطائف" },
      { href: "/taxi-service/taif", label: "تاكسي الطائف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الطائف، والعنوان في جدة أو موعد الرحلة، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان ستاريا حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والطريق ووقت الاستلام والسعر، من 500 ريال." },
    { title: "انزل إلى البحر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الطائف إلى جدة", text: "أرسل مكان الاستلام في الطائف، وعنوانك في جدة أو موعد رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const TJD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الطائف إلى جدة؟", answer: "من 500 ريال للسيدان (حتى 3 ركاب) أو فان هيونداي ستاريا (حتى 7 ركاب)، ومن 600 ريال لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد جدة عن الطائف؟", answer: "نحو 170 كم بالطريق من وسط الطائف إلى البلد، أي قرابة ساعتين إلى ساعتين ونصف. وشمال جدة وأبحر أبعد، حتى نحو 197 كم." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "عادةً طريق الهدا: صعودًا إلى الهدا، ثم النزول على الجرف، مرورًا بمكة المكرمة، ثم عبر السهل إلى جدة. وإذا أُغلق طريق الهدا فطريق السيل الكبير، نحو 205 إلى 225 كم." },
  { question: "ليس جميعنا مسلمين. هل يمكننا السفر بالسيارة؟", answer: "نعم. أخبرنا عند الحجز. لا يُسمح لغير المسلمين بدخول مكة المكرمة، فتسلك السيارة طريقًا يلتف حول المدينة، نحو 225 إلى 240 كم، ونؤكد لك الطريق والسعر." },
  { question: "هل يمكننا التوقف في الهدا للاستمتاع بالمنظر؟", answer: "نعم. اطلب من السائق التوقف بضع دقائق قبل النزول." },
  { question: "هل توصلونني إلى مطار جدة؟", answer: "نعم. يبعد مطار الملك عبدالعزيز الدولي نحو 184 كم عن وسط الطائف. أرسل موعد رحلتك ونقترح عليك وقت الانطلاق. وانظر صفحة الطائف إلى مطار جدة." },
  { question: "هل الطريق صعب على من يصاب بدوار السفر؟", answer: "منعطفات ما بعد الهدا هي الأكثر تعرجًا. أخبرنا عند الحجز وسيقود السائق بهدوء مع استراحة عند الحاجة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];
