import type { Faq } from "@/data/faqs";
import { JUBAIL_PHOTOS, JUBAIL_SHARED_PHOTOS } from "@/data/jubail-city-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";

/**
 * /routes/riyadh-to-jubail and its Arabic page: copy for components/routes/RiyadhJubailRouteView.tsx (rebuilt
 * 14 Dec 2026). Angle: from the capital to the Gulf coast, and which Jubail you need: the old town and port, or
 * Jubail Industrial City further north. A split panel of both with measured distances, a card for arrivals at King
 * Khalid International Airport, the Highway 40 strip, fares, a checklist with the ride back, and links. Stays
 * distinct from /routes/jubail-to-riyadh.
 *
 * PRICES: data/route-vehicle-fares.ts, both directions: sedan from SAR 700 (up to 3), Toyota Fortuner from SAR 800
 * (up to 5), GMC Yukon from SAR 1,500 (up to 7). OWNER: 24/7; stops on request; no overnight stays; drivers speak
 * Arabic and Urdu. No flight tracking, meet-and-greet or waiting claims.
 * Routing (OSRM, 14 Dec 2026; coordinates from OpenStreetMap Nominatim):
 *   Olaya, central Riyadh (24.7114, 46.6744) → central Jubail, old town (27.0007, 49.6532) 456.9 km 274 min; reverse
 *   457.6 km 274 min. Road: Highway 40 (Riyadh–Dammam expressway) for ≈355 km, then north to Jubail (≈75 km on the
 *   link road).
 *   Olaya → Jubail Commercial Port (27.0226, 49.6646) 460.8 km 278 min · → Al Huwaylat, Jubail Industrial City
 *   (27.0972, 49.5732) 471.2 km 283 min · → Al Fanateer (27.1358, 49.5667) 478.9 km 288 min · → Ad Deffi (27.1213,
 *   49.5403) 486.8 km 285 min · → Ras Al Khair (27.4728, 49.3011) 562.7 km 348 min.
 *   King Khalid International Airport (24.9576, 46.6988) → central Jubail 464.0 km 276 min, → Al Huwaylat 478.4 km
 *   285 min, → Al Fanateer 486.0 km 290 min. KAFD → central Jubail 457.7 km · Masmak, old centre 459.9 km ·
 *   At-Turaif, Diriyah 460.0 km.
 * No passenger-train claim: the Riyadh–Dammam line does not run to Jubail.
 */

export const RJB_PATH = "/routes/riyadh-to-jubail";
export const RJB_REVIEWED = "2026-12-14";

export const RJB_PHOTOS = {
  marina: JUBAIL_PHOTOS.marina,
  minaret: JUBAIL_PHOTOS.minaret,
  port: JUBAIL_PHOTOS.port,
  plants: JUBAIL_PHOTOS.plants,
  evening: JUBAIL_PHOTOS.evening,
  fanateer: JUBAIL_SHARED_PHOTOS.fanateer,
  highway: RB_PHOTOS.highway,
  airport: RIYADH_PHOTOS.airport,
  skyline: RIYADH_PHOTOS.skyline,
};
export type RjbPk = keyof typeof RJB_PHOTOS;

export const RJB_PHOTOS_AR: typeof RJB_PHOTOS = {
  marina: { ...RJB_PHOTOS.marina, alt: "مرسى القوارب في مدينة الجبيل الصناعية من الأعلى، مع حواجز الأمواج والقوارب الراسية والأحياء السكنية خلفها", caption: "المرسى في مدينة الجبيل الصناعية" },
  minaret: { ...RJB_PHOTOS.minaret, alt: "مئذنة بيضاء لمسجد في وسط الجبيل القديمة تحت سماء شاحبة", caption: "مئذنة مسجد في الجبيل القديمة" },
  port: { ...RJB_PHOTOS.port, alt: "مبنى إدارة ميناء الجبيل التجاري واسمه بالعربية والإنجليزية، مع نخيل وسيارات متوقفة أمامه", caption: "ميناء الجبيل التجاري" },
  plants: { ...RJB_PHOTOS.plants, alt: "مداخن وأبراج مصانع البتروكيماويات في الجبيل من طريق مجاور", caption: "مصانع البتروكيماويات في مدينة الجبيل الصناعية" },
  evening: { ...RJB_PHOTOS.evening, alt: "نخلتان تظهران كظلال أمام شمس المساء وغيوم متفرقة في الجبيل", caption: "مساء في الجبيل" },
  fanateer: { ...RJB_PHOTOS.fanateer, alt: "مياه الخليج عند الغسق من بين الأشجار على كورنيش الفناتير في مدينة الجبيل الصناعية", caption: "كورنيش الفناتير في مدينة الجبيل الصناعية" },
  highway: { ...RJB_PHOTOS.highway, alt: "محطة خدمة مضاءة بجانب الطريق 40 عند الغروب، مع مضخات وقود تحت مظلة طويلة ومتجر خلفها", caption: "محطة خدمة على الطريق 40 عند الغروب" },
  airport: { ...RJB_PHOTOS.airport, alt: "سيارات على طريق المغادرة أمام مباني الركاب المقوسة في مطار الملك خالد الدولي", caption: "مطار الملك خالد الدولي في الرياض" },
  skyline: { ...RJB_PHOTOS.skyline, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج المركز المالي", caption: "الرياض عند الغروب" },
};

export const RJB = {
  h1: "Riyadh to Jubail by Private Car",
  kicker: "Riyadh → the Gulf coast · about 4½ hours",
  intro:
    "From the capital to the Gulf: a private car collects you anywhere in Riyadh, or at King Khalid International Airport, and drives you about 460 km to your door in old Jubail or Jubail Industrial City. From SAR 700 for the whole car.",
  summary:
    "Riyadh to Jubail is about 457 km by road from Olaya in central Riyadh to the old town of Jubail, roughly 4½ hours of driving, most of it on Highway 40 towards Dammam before turning north. Jubail Industrial City is a little further, about 471 to 487 km depending on the district. A private sedan for up to 3 passengers costs from SAR 700, a Toyota Fortuner for up to 5 from SAR 800 and a GMC Yukon for up to 7 from SAR 1,500, one way for the whole car, door to door. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 700", note: "Sedan · Fortuner from 800 · Yukon from 1,500" },
  formTitle: "Get your price for Riyadh to Jubail",
  split: {
    heading: "Old Jubail or the Industrial City?",
    intro: "Jubail is two places about 15 km apart. Road distance from Olaya in central Riyadh, measured for this page.",
    sides: [
      {
        photo: "minaret" as RjbPk,
        title: "Jubail town",
        text: "The old town, the souq, the corniche and the commercial port.",
        rows: [
          { place: "Central Jubail", km: "≈457 km", time: "4 h 35" },
          { place: "Jubail Commercial Port", km: "≈461 km", time: "4 h 40" },
        ],
      },
      {
        photo: "marina" as RjbPk,
        title: "Jubail Industrial City",
        text: "Residential districts, compounds, plants and the Al Fanateer corniche, run by the Royal Commission.",
        rows: [
          { place: "Al Huwaylat", km: "≈471 km", time: "4 h 45" },
          { place: "Al Fanateer", km: "≈479 km", time: "4 h 50" },
          { place: "Ad Deffi", km: "≈487 km", time: "4 h 45" },
        ],
      },
    ],
    further: { place: "Ras Al Khair", text: "The industrial port further up the coast", km: "≈563 km", time: "5 h 50" },
    note: "Going to a plant, compound or gate? Send the gate name or a location pin so the driver goes straight there.",
  },
  airport: {
    heading: "Landing in Riyadh, staying in Jubail?",
    text: "King Khalid International Airport is about 464 km from central Jubail and 478 km from Al Huwaylat, roughly 4¾ hours. Send your flight number and landing time when you book, and we arrange the pickup time with you.",
    link: { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers" },
  },
  road: {
    heading: "Highway 40, then north",
    text: "Out of Riyadh east on Highway 40, the Riyadh–Dammam expressway, for about 355 km, then north on the link road to Jubail. There are fuel stations and places to pray and eat along Highway 40: tell the driver whenever you'd like a break.",
    stats: [
      { value: "≈457 km", label: "Olaya to central Jubail" },
      { value: "≈355 km", label: "on Highway 40" },
      { value: "4½ h", label: "driving, before any stops" },
    ],
  },
  askCars: "Bigger group or a lot of luggage? Send us the number of passengers and bags on WhatsApp and we'll suggest a car.",
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Riyadh, or your flight number and landing time",
      "The address in Jubail: town, Industrial City district, compound or gate",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Coming back later? The time for the second ride",
    ],
  },
  back: {
    heading: "Coming back to Riyadh?",
    text: "Book Jubail to Riyadh as a second ride, at the same starting prices. Send both dates in one message and we confirm both rides together.",
    link: { href: "/routes/jubail-to-riyadh", label: "Jubail to Riyadh" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/jubail-to-riyadh", label: "Jubail to Riyadh", text: "The same road, westbound", photo: "evening" as RjbPk },
      { href: "/taxi-service/jubail", label: "Jubail taxi", text: "Rides around Jubail and the Industrial City", photo: "fanateer" as RjbPk },
      { href: "/routes/riyadh-to-dammam", label: "Riyadh to Dammam", text: "Highway 40 all the way", photo: "highway" as RjbPk },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", text: "To and from King Khalid International", photo: "airport" as RjbPk },
    ],
    chips: [
      { href: "/routes/riyadh-to-khobar", label: "Riyadh to Khobar" },
      { href: "/routes/jubail-to-dammam", label: "Jubail to Dammam" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup in Riyadh or flight details, address in Jubail, date, time, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, Fortuner for up to 5, Yukon for up to 7." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 700." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Riyadh to Jubail Car", text: "Send your pickup in Riyadh or your flight details, the address in Jubail, the date, and how many passengers and bags. We reply with your car and price." },
};

export const RJB_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Jubail?", answer: "From SAR 700 for a sedan (up to 3 passengers), SAR 800 for a Toyota Fortuner (up to 5) and SAR 1,500 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Jubail from Riyadh?", answer: "About 457 km by road from Olaya in central Riyadh to the old town of Jubail, roughly 4½ hours of driving without stops. Jubail Industrial City is about 471 to 487 km, depending on the district." },
  { question: "Can you take me to Jubail Industrial City?", answer: "Yes, to any district, compound or plant gate, such as Al Huwaylat, Al Fanateer or Ad Deffi. Send the gate name or a location pin." },
  { question: "Can you collect me at King Khalid International Airport?", answer: "Yes. The airport is about 464 km from central Jubail, roughly 4¾ hours. Send your flight number and landing time when you book." },
  { question: "Which road does the car take?", answer: "Highway 40, the Riyadh–Dammam expressway, for about 355 km, then north on the link road to Jubail." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food, fuel or a rest." },
  { question: "Can you go on to Ras Al Khair?", answer: "Yes. Ras Al Khair is about 563 km from central Riyadh, roughly 5¾ hours. Ask us for the price." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const RJB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Jubail. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { split: "Drop-off", airport: "Arrivals", road: "The road", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions", further: "Further north" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Jubail questions",
  form: { serviceType: "Intercity Transfer", route: "Riyadh to Jubail", pickup: "Riyadh", dropoff: "Jubail", message: "Pickup in Riyadh or flight details, address in Jubail, passengers, bags, child seats" },
};

export const RJB_UI_AR: typeof RJB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى الجبيل. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { split: "التوصيل", airport: "القادمون جوًا", road: "الطريق", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة", further: "أبعد شمالًا" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى الجبيل",
  form: { serviceType: "نقل بين المدن", route: "Riyadh to Jubail", pickup: "Riyadh", dropoff: "Jubail", message: "مكان الاستلام في الرياض أو بيانات الرحلة، العنوان في الجبيل، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const RJB_AR: typeof RJB = {
  h1: "من الرياض إلى الجبيل بسيارة خاصة",
  kicker: "الرياض ← ساحل الخليج · نحو 4 ساعات ونصف",
  intro:
    "من العاصمة إلى الخليج: تستلمك سيارة خاصة من أي مكان في الرياض أو من مطار الملك خالد الدولي وتقطع بك نحو 460 كم حتى بابك في الجبيل البلد أو مدينة الجبيل الصناعية. من 700 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الرياض إلى الجبيل نحو 457 كم بالطريق من العليا في وسط الرياض إلى الجبيل البلد، أي قرابة 4 ساعات ونصف من القيادة، معظمها على الطريق 40 باتجاه الدمام ثم شمالًا. ومدينة الجبيل الصناعية أبعد قليلًا، نحو 471 إلى 487 كم حسب الحي. سعر السيدان الخاصة (حتى 3 ركاب) من 700 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 800 ريال، وجي إم سي يوكن (حتى 7 ركاب) من 1,500 ريال، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "700 ريال", note: "سيدان · فورتشنر من 800 · يوكن من 1,500" },
  formTitle: "اعرف سعر رحلتك من الرياض إلى الجبيل",
  split: {
    heading: "الجبيل البلد أم المدينة الصناعية؟",
    intro: "الجبيل مكانان يفصل بينهما نحو 15 كم. المسافة بالطريق من العليا في وسط الرياض، قسناها لهذه الصفحة.",
    sides: [
      {
        photo: "minaret",
        title: "الجبيل البلد",
        text: "البلدة القديمة والسوق والكورنيش والميناء التجاري.",
        rows: [
          { place: "وسط الجبيل", km: "نحو 457 كم", time: "4 س و35 د" },
          { place: "ميناء الجبيل التجاري", km: "نحو 461 كم", time: "4 س و40 د" },
        ],
      },
      {
        photo: "marina",
        title: "مدينة الجبيل الصناعية",
        text: "الأحياء السكنية والمجمعات والمصانع وكورنيش الفناتير، وتديرها الهيئة الملكية.",
        rows: [
          { place: "الحويلات", km: "نحو 471 كم", time: "4 س و45 د" },
          { place: "الفناتير", km: "نحو 479 كم", time: "4 س و50 د" },
          { place: "الدفي", km: "نحو 487 كم", time: "4 س و45 د" },
        ],
      },
    ],
    further: { place: "رأس الخير", text: "الميناء الصناعي شمالًا على الساحل", km: "نحو 563 كم", time: "5 س و50 د" },
    note: "متجه إلى مصنع أو مجمع أو بوابة؟ أرسل اسم البوابة أو موقعًا على الخريطة ليتجه السائق إليها مباشرة.",
  },
  airport: {
    heading: "واصل إلى الرياض جوًا ووجهتك الجبيل؟",
    text: "يبعد مطار الملك خالد الدولي نحو 464 كم عن وسط الجبيل و478 كم عن الحويلات، أي قرابة 4 ساعات و45 دقيقة. أرسل رقم رحلتك وموعد الهبوط عند الحجز، ونتفق معك على وقت الاستلام.",
    link: { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض" },
  },
  road: {
    heading: "الطريق 40، ثم شمالًا",
    text: "تخرج من الرياض شرقًا على الطريق 40، طريق الرياض ـ الدمام السريع، لمسافة نحو 355 كم، ثم شمالًا على الطريق الموصل إلى الجبيل. على الطريق 40 محطات وقود وأماكن للصلاة والطعام، فأخبر السائق متى أردت الاستراحة.",
    stats: [
      { value: "نحو 457 كم", label: "من العليا إلى وسط الجبيل" },
      { value: "نحو 355 كم", label: "على الطريق 40" },
      { value: "نحو 4½ ساعة", label: "قيادة قبل أي توقف" },
    ],
  },
  askCars: "مجموعة أكبر أو حقائب كثيرة؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونقترح عليك السيارة المناسبة.",
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الرياض، أو رقم رحلتك وموعد الهبوط",
      "العنوان في الجبيل: البلد أو حي في المدينة الصناعية أو مجمع أو بوابة",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ وقت المشوار الثاني",
    ],
  },
  back: {
    heading: "عائد إلى الرياض؟",
    text: "احجز من الجبيل إلى الرياض مشوارًا ثانيًا بالأسعار الابتدائية نفسها. أرسل التاريخين في رسالة واحدة ونؤكد لك المشوارين معًا.",
    link: { href: "/routes/jubail-to-riyadh", label: "من الجبيل إلى الرياض" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/jubail-to-riyadh", label: "من الجبيل إلى الرياض", text: "الطريق نفسه غربًا", photo: "evening" },
      { href: "/taxi-service/jubail", label: "تاكسي الجبيل", text: "مشاوير داخل الجبيل والمدينة الصناعية", photo: "fanateer" },
      { href: "/routes/riyadh-to-dammam", label: "من الرياض إلى الدمام", text: "على الطريق 40 طوال الرحلة", photo: "highway" },
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", text: "من وإلى مطار الملك خالد الدولي", photo: "airport" },
    ],
    chips: [
      { href: "/routes/riyadh-to-khobar", label: "من الرياض إلى الخبر" },
      { href: "/routes/jubail-to-dammam", label: "من الجبيل إلى الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الرياض أو بيانات الرحلة، والعنوان في الجبيل، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فورتشنر حتى 5، أو يوكن حتى 7." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 700 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى الجبيل", text: "أرسل مكان الاستلام في الرياض أو بيانات رحلتك، والعنوان في الجبيل، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const RJB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى الجبيل؟", answer: "من 700 ريال للسيدان (حتى 3 ركاب)، و800 ريال لتويوتا فورتشنر (حتى 5 ركاب)، و1,500 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الجبيل عن الرياض؟", answer: "نحو 457 كم بالطريق من العليا في وسط الرياض إلى الجبيل البلد، أي قرابة 4 ساعات ونصف من القيادة دون توقف. ومدينة الجبيل الصناعية على بعد نحو 471 إلى 487 كم حسب الحي." },
  { question: "هل توصلونني إلى مدينة الجبيل الصناعية؟", answer: "نعم، إلى أي حي أو مجمع أو بوابة مصنع، مثل الحويلات أو الفناتير أو الدفي. أرسل اسم البوابة أو موقعًا على الخريطة." },
  { question: "هل تستلمونني من مطار الملك خالد الدولي؟", answer: "نعم. يبعد المطار نحو 464 كم عن وسط الجبيل، أي قرابة 4 ساعات و45 دقيقة. أرسل رقم رحلتك وموعد الهبوط عند الحجز." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "الطريق 40، طريق الرياض ـ الدمام السريع، لمسافة نحو 355 كم، ثم شمالًا على الطريق الموصل إلى الجبيل." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الوقود أو الراحة." },
  { question: "هل توصلونني إلى رأس الخير؟", answer: "نعم. تبعد رأس الخير نحو 563 كم عن وسط الرياض، أي قرابة 5 ساعات و45 دقيقة. اسألنا عن السعر." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];

export const RJB_MENTIONS = [
  { "@type": "City", name: "Riyadh", sameAs: "https://en.wikipedia.org/wiki/Riyadh" },
  { "@type": "City", name: "Jubail", sameAs: "https://en.wikipedia.org/wiki/Jubail" },
  { "@type": "Airport", name: "King Khalid International Airport", sameAs: "https://en.wikipedia.org/wiki/King_Khalid_International_Airport" },
  { "@type": "Country", name: "Saudi Arabia", sameAs: "https://en.wikipedia.org/wiki/Saudi_Arabia" },
];
