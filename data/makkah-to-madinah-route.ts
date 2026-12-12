import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { MED_PHOTOS } from "@/data/madinah-city-hub";
import { MED_AIRPORT_PHOTOS } from "@/data/madinah-airport-page";

/**
 * /routes/makkah-to-madinah and its Arabic page: copy for components/routes/MakkahToMadinahRouteView.tsx (rebuilt
 * 12 Dec 2026, replacing the 29 Nov quote-only version). Angle: checkout day after Umrah, Haram to Haram. A boarding-pass
 * hero, the road as a film strip you scroll, Makkah pickups with distances, Madinah drop-offs, car or train, a
 * before-checkout checklist and the Umrah circuit as a loop of links.
 *
 * PRICES: owner list (10 Dec 2026) in data/route-vehicle-fares.ts: sedan 350, van 450, Fortuner 600, HiAce 800,
 * GMC Yukon XL 1,000. Partner sheet: Makkah ⇄ Madinah 350 / 450 / 600 / 1,000.
 * Owner operations: 24/7, stops anywhere on request, no overnight stays, drivers speak Arabic and Urdu.
 * Routing (OSRM, 12 Dec 2026) to the Prophet's Mosque (24.4672, 39.6112): Haram 436.1 km (290 min) · Jabal Omar 434.6 ·
 *   Haramain station (Al-Rusaifah) 437.9 · Shoqiyah 438.9 · Aziziyah 439.9 · Awali 446.8. Haram → Quba 431.8 ·
 *   Haram → MED airport 453.0 (305 min). Road: Highway 15, the Hijrah Road. Along it: Al Jumum ≈30 km, Usfan ≈86 km,
 *   Khulais ≈113 km (5 km off the road), then a long open stretch; the road passes Dhul Hulaifah ≈425 km.
 * Train: "a little over 2 hours on direct services" kept from the 29 Nov page; stations ≈9–13 km (Makkah) and ≈16 km
 *   (Madinah) from the mosques.
 */

export const MKM_PATH = "/routes/makkah-to-madinah";
export const MKM_REVIEWED = "2026-12-12";

export const MKM_PHOTOS = {
  hero: MP.courtyard,
  marwa: MP.marwa,
  abraj: MP.abraj,
  night: MP.night,
  dhul: MP.dhulHulaifah,
  plaza: MED_PHOTOS.plaza,
  aerial: MED_PHOTOS.aerial,
  quba: MED_PHOTOS.quba,
  uhud: MED_PHOTOS.uhud,
  medAirport: MED_AIRPORT_PHOTOS.terminal,
  train: MP.train,
  gate: MP.nabawiGate,
  t1: MP.t1,
};
type Pk = keyof typeof MKM_PHOTOS;

export const MKM = {
  h1: "Makkah to Madinah by Private Car",
  kicker: "After Umrah · from the Haram to the Prophet's Mosque",
  intro:
    "Your Umrah is done, the bags are heavier than when you arrived, and Madinah is next. A private car collects you at your Makkah hotel and drives you about 436 km north to your hotel in Madinah, with stops whenever you ask. From SAR 350 for the whole car.",
  summary:
    "Makkah to Madinah is about 436 km by road from Al-Masjid al-Haram to the Prophet's Mosque, roughly 4¾ hours of driving plus any stops. The road is Highway 15, the Hijrah Road, which runs north past Al Jumum and Usfan and enters Madinah from the south. A private car costs from SAR 350 for a sedan (up to 3 passengers), SAR 450 for a van, SAR 600 for a Toyota Fortuner, SAR 800 for a Toyota HiAce and SAR 1,000 for a GMC Yukon XL, one way for the whole car, hotel to hotel. No miqat stop is needed going north.",
  pass: {
    label: "Hotel to hotel",
    from: { city: "Makkah", place: "Al-Masjid al-Haram" },
    to: { city: "Madinah", place: "The Prophet's Mosque" },
    rows: [
      { k: "Distance", v: "≈436 km" },
      { k: "Driving", v: "about 4¾ h" },
      { k: "Road", v: "Highway 15" },
      { k: "Fare", v: "from SAR 350" },
    ],
    stub: "Whole car · stops on request · 24/7",
  },
  formTitle: "Get your price for Makkah to Madinah",
  story: {
    heading: "The morning you leave Makkah",
    paragraphs: [
      "Most people leave Makkah the same way: one last prayer at the Haram, breakfast, a slow checkout, and a lobby full of suitcases and Zamzam. The car is booked for after that, so nobody is rushing a farewell.",
      "The first half hour is the slow part, getting out of the central area and onto the Hijrah Road. After Al Jumum and Usfan the towns thin out, and most of the drive is open road with fuel stations, prayer rooms and food along the way. Stop as often as your group needs.",
      "Near the end you pass Dhul Hulaifah, the miqat mosque on Madinah's southern edge. Fifteen minutes later you're at your hotel, close enough to make the next prayer at the Prophet's Mosque.",
    ],
    quote: "No miqat on the way north, no stations to walk through, and the bags only move twice: into the boot in Makkah and out of it in Madinah.",
  },
  strip: {
    heading: "The road north, frame by frame",
    intro: "Scroll sideways along the drive. Kilometres are counted from the Haram.",
    frames: [
      { km: "0 km", title: "The Haram", text: "Collected at your hotel, or the nearest point open to cars that day.", photo: "hero" as Pk | null },
      { km: "≈30 km", title: "Al Jumum", text: "Out of Makkah through Wadi Fatimah and onto the Hijrah Road, Highway 15.", photo: null as Pk | null },
      { km: "≈86 km", title: "Usfan", text: "The last sizeable town for a while. A good first stop if anyone needs one.", photo: null as Pk | null },
      { km: "≈110–400 km", title: "The long middle", text: "Open road with fuel stations, prayer rooms and food. Stop whenever you like.", photo: null as Pk | null },
      { km: "≈425 km", title: "Dhul Hulaifah", text: "You pass the miqat mosque on Madinah's edge. No stop needed going north.", photo: "dhul" as Pk | null },
      { km: "≈436 km", title: "The Prophet's Mosque", text: "Your hotel in the Central Area, or wherever you're staying in Madinah.", photo: "plaza" as Pk | null },
    ],
  },
  pickups: {
    heading: "Where in Makkah are you staying?",
    intro: "Road distance from each area to the Prophet's Mosque, measured for this page. Driving time only.",
    rows: [
      { area: "Jabal Omar", km: "≈435 km", time: "about 4¾ h" },
      { area: "Al-Masjid al-Haram area", km: "≈436 km", time: "about 4¾ h" },
      { area: "Haramain station, Al-Rusaifah", km: "≈438 km", time: "about 4¾ h" },
      { area: "Shoqiyah", km: "≈439 km", time: "about 4¾ h" },
      { area: "Aziziyah", km: "≈440 km", time: "about 4¾ h" },
      { area: "Awali", km: "≈447 km", time: "about 5 h" },
    ],
    note: "Hotels by the Haram: if cars can't reach your door that day, we agree the nearest pickup point with you.",
  },
  dropoffs: {
    heading: "Where in Madinah?",
    intro: "Distances from the Haram in Makkah.",
    cards: [
      { name: "The Central Area", km: "≈436 km", text: "Hotels around the Prophet's Mosque. If the street is closed to cars, we drop you at the nearest open point.", photo: "aerial" as Pk, link: { href: "/taxi-service/madinah", label: "Madinah taxi" } },
      { name: "Quba", km: "≈432 km", text: "Staying near Quba Mosque, on the south side of the city.", photo: "quba" as Pk, link: null as { href: string; label: string } | null },
      { name: "Madinah Airport (MED)", km: "≈453 km", text: "Flying home from Madinah the same day? Send the flight time and we plan back from it.", photo: "medAirport" as Pk, link: { href: "/airport-transfer/madinah-airport", label: "Madinah airport transfers" } as { href: string; label: string } | null },
      { name: "Ziyarat after you arrive", km: "from SAR 250", text: "Quba, Uhud and Qiblatain with a driver, for 3 hours or a full day.", photo: "uhud" as Pk, link: { href: "/ziyarat-taxi-service", label: "Ziyarat tours" } as { href: string; label: string } | null },
    ],
  },
  compare: {
    heading: "Car or Haramain train?",
    intro: "The train is quicker on the track. The car is simpler from door to door, especially with luggage, Zamzam and older parents.",
    carLabel: "Private car",
    trainLabel: "Haramain train",
    rows: [
      { item: "Leaving your hotel", car: "Collected at the hotel", train: "Taxi to Al-Rusaifah station, 9–13 km" },
      { item: "The main journey", car: "About 4¾ h, stops when you want", train: "A little over 2 hours on direct services" },
      { item: "Arriving in Madinah", car: "Dropped at your hotel", train: "Taxi from the station, about 16 km" },
      { item: "Bags and Zamzam", car: "Loaded once, unloaded once", train: "Carried through two stations" },
      { item: "Timing", car: "You choose when to leave", train: "Set timetable; busy trains sell out" },
    ],
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official site)" },
  },
  checklist: {
    heading: "Before you check out",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Send us your Madinah hotel name, or your flight time if you're going to the airport",
      "Count the bags, including Zamzam containers, so the right car comes",
      "Mention a wheelchair or walker",
      "Child seats can be requested: tell us how many and the children's ages",
      "Agree the pickup point if your hotel is right by the Haram",
      "Keep water and medicines in the car, not in the boot",
    ],
  },
  loop: {
    heading: "Your Umrah circuit",
    intro: "Most trips are a loop. This page is one step of it; the rest are a tap away.",
    here: "You are here",
    nodes: [
      { href: "/routes/jeddah-to-makkah", step: "Arrive", title: "Jeddah to Makkah", photo: "t1" as Pk },
      { href: "/routes/makkah-to-madinah", step: "Now", title: "Makkah to Madinah", photo: "marwa" as Pk },
      { href: "/ziyarat-taxi-service", step: "Visit", title: "Ziyarat in Madinah", photo: "quba" as Pk },
      { href: "/routes/madinah-to-jeddah-airport", step: "Fly home", title: "Madinah to Jeddah Airport", photo: "gate" as Pk },
      { href: "/routes/madinah-to-makkah", step: "Or back for Umrah", title: "Madinah to Makkah", photo: "dhul" as Pk },
    ],
    chips: [
      { href: "/airport-transfer/madinah-airport", label: "Madinah airport transfers" },
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/taxi-service/makkah", label: "Makkah taxi" },
      { href: "/distance/makkah-to-madinah-distance", label: "Makkah to Madinah distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Makkah hotel, Madinah hotel or airport, date, passengers and bags." },
    { title: "Pick the car", text: "Sedan, van, Fortuner, HiAce for bigger groups, or a GMC Yukon XL." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 350." },
    { title: "Travel", text: "Hotel to hotel, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Makkah to Madinah Car", text: "Send your Makkah hotel, your Madinah hotel or flight, the date, and how many passengers and bags. We reply with your car and price." },
};

export const MKM_FAQS: Faq[] = [
  { question: "How much is a taxi from Makkah to Madinah?", answer: "From SAR 350 for a sedan (up to 3 passengers), SAR 450 for a van, SAR 600 for a Toyota Fortuner, SAR 800 for a Toyota HiAce and SAR 1,000 for a GMC Yukon XL, one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Madinah from Makkah by road?", answer: "About 436 km from Al-Masjid al-Haram to the Prophet's Mosque on Highway 15, the Hijrah Road. Your hotel's location changes it by a few kilometres." },
  { question: "How long does the drive take?", answer: "About 4¾ hours of driving, plus any stops for prayer, food or rest. Leaving the central area at busy times, and the Ramadan and Hajj seasons, can add time." },
  { question: "Do I need to stop at a miqat on the way to Madinah?", answer: "No. The miqat applies when you travel towards Makkah for Umrah or Hajj. Going north to Madinah there is no ihram stop, although the road passes Dhul Hulaifah just before the city." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you want to stop for prayer, food or a rest." },
  { question: "Is the Haramain train faster?", answer: "On the track, yes: a little over 2 hours on direct services. But both stations are outside the central areas, so you need a taxi at each end and carry your bags through two stations." },
  { question: "Can you take us straight to Madinah Airport for a flight?", answer: "Yes. Madinah Airport is about 453 km from the Haram. Send your flight time and we'll suggest a pickup time that leaves a sensible margin." },
  { question: "Which car fits a big family?", answer: "A van or a GMC Yukon XL seats up to 7, and a Toyota HiAce suits bigger groups. Tell us how many bags and Zamzam containers you have so the right car comes." },
];

export const MKM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Makkah to Madinah. My hotel and date:",
  waLabel: "Prefer WhatsApp?",
  k: { story: "Checkout day", strip: "The road", pickups: "Pickup", dropoffs: "Drop-off", compare: "Car or train", checklist: "Checklist", loop: "Connections", booking: "Booking", faq: "Questions" },
  scroll: "Scroll",
  stepsTitle: "Book in four steps",
  faqTitle: "Makkah to Madinah questions",
  th: { area: "Pickup area", km: "To the Prophet's Mosque", time: "Driving" },
  form: { serviceType: "Intercity Transfer", route: "Makkah to Madinah", pickup: "Makkah", dropoff: "Madinah", message: "Makkah hotel, Madinah hotel or flight time, passengers, bags and Zamzam, child seats" },
};

export const MKM_UI_AR: typeof MKM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مكة المكرمة إلى المدينة المنورة. الفندق والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { story: "يوم المغادرة", strip: "الطريق", pickups: "الاستلام", dropoffs: "التوصيل", compare: "السيارة أم القطار", checklist: "قائمة التحقق", loop: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  scroll: "اسحب",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مكة إلى المدينة",
  th: { area: "منطقة الاستلام", km: "إلى المسجد النبوي", time: "القيادة" },
  form: { serviceType: "نقل بين المدن", route: "Makkah to Madinah", pickup: "Makkah", dropoff: "Madinah", message: "فندقك في مكة، فندقك في المدينة أو موعد رحلتك، عدد الركاب، الحقائب وماء زمزم، مقاعد الأطفال" },
};

export const MKM_PHOTOS_AR: typeof MKM_PHOTOS = {
  hero: { ...MKM_PHOTOS.hero, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  marwa: { ...MKM_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  abraj: { ...MKM_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  night: { ...MKM_PHOTOS.night, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  dhul: { ...MKM_PHOTOS.dhul, alt: "المدخل المقوّس الأبيض والمئذنتان لمسجد ذي الحليفة (أبيار علي) مع النخيل والسيارات أمامه", caption: "مسجد الميقات في ذي الحليفة (أبيار علي)" },
  plaza: { ...MKM_PHOTOS.plaza, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  aerial: { ...MKM_PHOTOS.aerial, alt: "منظر مرتفع للمسجد النبوي والمنطقة المركزية في المدينة المنورة مع الفنادق والجبال في الخلفية", caption: "المسجد النبوي والمنطقة المركزية" },
  quba: { ...MKM_PHOTOS.quba, alt: "جدران مسجد قباء البيضاء وقبابه ومآذنه العالية تحت سماء زرقاء", caption: "مسجد قباء" },
  uhud: { ...MKM_PHOTOS.uhud, alt: "منحدرات جبل أحد الحمراء البنية فوق ساحة مرصوفة يسير فيها الزوار", caption: "جبل أحد" },
  medAirport: { ...MKM_PHOTOS.medAirport, alt: "واجهة مطار الأمير محمد بن عبدالعزيز الدولي في المدينة المنورة بمظلتها البيضاء على شكل سعف النخيل فوق واجهة زجاجية", caption: "مطار الأمير محمد بن عبدالعزيز الدولي (MED)" },
  train: { ...MKM_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
  gate: { ...MKM_PHOTOS.gate, alt: "أحد أبواب المسجد النبوي تحت المظلات البيضاء الكبيرة، ويمر أمامه حاج بلباس أبيض", caption: "أحد أبواب المسجد النبوي، المدينة المنورة" },
  t1: { ...MKM_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
};

export const MKM_AR: typeof MKM = {
  h1: "من مكة المكرمة إلى المدينة المنورة بسيارة خاصة",
  kicker: "بعد العمرة · من المسجد الحرام إلى المسجد النبوي",
  intro:
    "أتممت عمرتك، والحقائب أثقل مما كانت عند وصولك، والمدينة المنورة وجهتك التالية. تستلمك سيارة خاصة من فندقك في مكة وتقطع بك نحو 436 كم شمالًا حتى فندقك في المدينة، مع التوقف متى طلبت. من 350 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مكة المكرمة إلى المدينة المنورة نحو 436 كم بالطريق من المسجد الحرام إلى المسجد النبوي، أي قرابة 4 ساعات و45 دقيقة من القيادة إضافة إلى أي توقف. الطريق هو طريق الهجرة (الطريق 15)، ويتجه شمالًا مرورًا بالجموم وعسفان ويدخل المدينة من جنوبها. سعر السيارة الخاصة من 350 ريالًا للسيدان (حتى 3 ركاب)، و450 ريالًا للفان، و600 ريال لتويوتا فورتشنر، و800 ريال لتويوتا هايس، و1,000 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة، من الفندق إلى الفندق. ولا حاجة للتوقف عند ميقات في الطريق شمالًا.",
  pass: {
    label: "من الفندق إلى الفندق",
    from: { city: "مكة المكرمة", place: "المسجد الحرام" },
    to: { city: "المدينة المنورة", place: "المسجد النبوي" },
    rows: [
      { k: "المسافة", v: "نحو 436 كم" },
      { k: "القيادة", v: "نحو 4 ساعات و45 دقيقة" },
      { k: "الطريق", v: "طريق الهجرة" },
      { k: "السعر", v: "من 350 ريالًا" },
    ],
    stub: "السيارة كاملة · التوقف عند الطلب · على مدار الساعة",
  },
  formTitle: "اعرف سعر رحلتك من مكة إلى المدينة",
  story: {
    heading: "صباح مغادرتك مكة",
    paragraphs: [
      "يغادر أكثر الناس مكة بالطريقة نفسها: صلاة أخيرة في الحرم، ثم الإفطار، ثم تسجيل خروج هادئ، وبهو مليء بالحقائب وماء زمزم. تُحجز السيارة لما بعد ذلك، فلا يستعجل أحد الوداع.",
      "النصف ساعة الأولى هي الأبطأ، حتى تخرج من المنطقة المركزية إلى طريق الهجرة. بعد الجموم وعسفان تقل البلدات، ويصبح معظم الطريق مفتوحًا تنتشر عليه محطات الوقود والمصليات والمطاعم. توقف كلما احتاجت مجموعتك.",
      "قرب النهاية تمر بذي الحليفة، مسجد الميقات على الطرف الجنوبي للمدينة. وبعد ربع ساعة تقريبًا تصل إلى فندقك، قريبًا بما يكفي لتدرك الصلاة التالية في المسجد النبوي.",
    ],
    quote: "لا ميقات في الطريق شمالًا، ولا محطات تمشي فيها، والحقائب تتحرك مرتين فقط: إلى صندوق السيارة في مكة ومنه في المدينة.",
  },
  strip: {
    heading: "الطريق شمالًا لقطة بعد لقطة",
    intro: "اسحب أفقيًا على طول الرحلة. الكيلومترات محسوبة من المسجد الحرام.",
    frames: [
      { km: "0 كم", title: "المسجد الحرام", text: "الاستلام من فندقك، أو من أقرب نقطة مفتوحة للسيارات في ذلك اليوم.", photo: "hero" },
      { km: "نحو 30 كم", title: "الجموم", text: "الخروج من مكة عبر وادي فاطمة إلى طريق الهجرة.", photo: null },
      { km: "نحو 86 كم", title: "عسفان", text: "آخر بلدة كبيرة لمسافة طويلة، ومكان مناسب لأول توقف إن احتاجه أحد.", photo: null },
      { km: "نحو 110 إلى 400 كم", title: "منتصف الطريق الطويل", text: "طريق مفتوح فيه محطات وقود ومصليات ومطاعم. توقف متى شئت.", photo: null },
      { km: "نحو 425 كم", title: "ذو الحليفة", text: "تمر بمسجد الميقات على طرف المدينة. لا حاجة للتوقف في الطريق شمالًا.", photo: "dhul" },
      { km: "نحو 436 كم", title: "المسجد النبوي", text: "فندقك في المنطقة المركزية، أو حيث تقيم في المدينة.", photo: "plaza" },
    ],
  },
  pickups: {
    heading: "أين تقيم في مكة؟",
    intro: "المسافة بالطريق من كل منطقة إلى المسجد النبوي، قسناها لهذه الصفحة. وقت القيادة فقط.",
    rows: [
      { area: "جبل عمر", km: "نحو 435 كم", time: "نحو 4 ساعات و45 دقيقة" },
      { area: "منطقة المسجد الحرام", km: "نحو 436 كم", time: "نحو 4 ساعات و45 دقيقة" },
      { area: "محطة قطار الحرمين، الرصيفة", km: "نحو 438 كم", time: "نحو 4 ساعات و45 دقيقة" },
      { area: "الششة", km: "نحو 439 كم", time: "نحو 4 ساعات و45 دقيقة" },
      { area: "العزيزية", km: "نحو 440 كم", time: "نحو 4 ساعات و45 دقيقة" },
      { area: "العوالي", km: "نحو 447 كم", time: "نحو 5 ساعات" },
    ],
    note: "الفنادق المجاورة للحرم: إن لم تصل السيارات إلى باب الفندق في ذلك اليوم، نتفق معك على أقرب نقطة استلام.",
  },
  dropoffs: {
    heading: "إلى أين في المدينة؟",
    intro: "المسافات من المسجد الحرام في مكة.",
    cards: [
      { name: "المنطقة المركزية", km: "نحو 436 كم", text: "الفنادق المحيطة بالمسجد النبوي. وإن كان الشارع مغلقًا أمام السيارات، ننزلك عند أقرب نقطة مفتوحة.", photo: "aerial", link: { href: "/taxi-service/madinah", label: "تاكسي المدينة المنورة" } },
      { name: "قباء", km: "نحو 432 كم", text: "إن كانت إقامتك قرب مسجد قباء في جنوب المدينة.", photo: "quba", link: null },
      { name: "مطار المدينة المنورة (MED)", km: "نحو 453 كم", text: "عائد إلى بلدك من المدينة في اليوم نفسه؟ أرسل موعد رحلتك ونخطط بالرجوع منه.", photo: "medAirport", link: { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة" } },
      { name: "الزيارات بعد وصولك", km: "من 250 ريالًا", text: "قباء وأحد والقبلتين مع سائق، لثلاث ساعات أو يوم كامل.", photo: "uhud", link: { href: "/ziyarat-taxi-service", label: "جولات الزيارات" } },
    ],
  },
  compare: {
    heading: "السيارة أم قطار الحرمين؟",
    intro: "القطار أسرع على السكة، والسيارة أبسط من الباب إلى الباب، خصوصًا مع الحقائب وماء زمزم وكبار السن.",
    carLabel: "سيارة خاصة",
    trainLabel: "قطار الحرمين",
    rows: [
      { item: "مغادرة الفندق", car: "الاستلام من الفندق", train: "تاكسي إلى محطة الرصيفة، من 9 إلى 13 كم" },
      { item: "الرحلة الرئيسية", car: "نحو 4 ساعات و45 دقيقة، والتوقف متى شئت", train: "ما يزيد قليلًا على ساعتين في الرحلات المباشرة" },
      { item: "الوصول إلى المدينة", car: "التوصيل إلى فندقك", train: "تاكسي من المحطة، نحو 16 كم" },
      { item: "الحقائب وماء زمزم", car: "تُحمَّل مرة وتُنزَل مرة", train: "تُحمل عبر محطتين" },
      { item: "التوقيت", car: "تختار وقت المغادرة", train: "جدول مواعيد محدد، والقطارات المزدحمة تنفد تذاكرها" },
    ],
    source: { href: "https://sar.hhr.sa", label: "قطار الحرمين السريع (الموقع الرسمي)" },
  },
  checklist: {
    heading: "قبل تسجيل الخروج",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "أرسل لنا اسم فندقك في المدينة، أو موعد رحلتك إن كنت متجهًا إلى المطار",
      "عُدّ الحقائب، ومعها عبوات ماء زمزم، لتصل السيارة المناسبة",
      "أخبرنا إن كان معكم كرسي متحرك أو مشاية",
      "يمكن طلب مقاعد الأطفال: أخبرنا بعددها وبأعمار الأطفال",
      "اتفق معنا على نقطة الاستلام إن كان فندقك ملاصقًا للحرم",
      "أبقِ الماء والأدوية معك في السيارة، لا في الصندوق",
    ],
  },
  loop: {
    heading: "رحلة عمرتك كاملة",
    intro: "أغلب الرحلات دائرة، وهذه الصفحة خطوة منها، وبقية الخطوات على بعد لمسة.",
    here: "أنت هنا",
    nodes: [
      { href: "/routes/jeddah-to-makkah", step: "الوصول", title: "من جدة إلى مكة", photo: "t1" },
      { href: "/routes/makkah-to-madinah", step: "الآن", title: "من مكة إلى المدينة", photo: "marwa" },
      { href: "/ziyarat-taxi-service", step: "الزيارة", title: "الزيارات في المدينة", photo: "quba" },
      { href: "/routes/madinah-to-jeddah-airport", step: "العودة جوًا", title: "من المدينة إلى مطار جدة", photo: "gate" },
      { href: "/routes/madinah-to-makkah", step: "أو عمرة أخرى", title: "من المدينة إلى مكة", photo: "dhul" },
    ],
    chips: [
      { href: "/airport-transfer/madinah-airport", label: "التوصيل من وإلى مطار المدينة" },
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/taxi-service/makkah", label: "تاكسي مكة" },
      { href: "/distance/makkah-to-madinah-distance", label: "المسافة من مكة إلى المدينة" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "فندقك في مكة، وفندقك في المدينة أو المطار، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان أو فان أو فورتشنر، أو هايس للمجموعات الأكبر، أو جي إم سي يوكن إكس إل." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 350 ريالًا." },
    { title: "سافر", text: "من الفندق إلى الفندق، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مكة إلى المدينة", text: "أرسل فندقك في مكة، وفندقك في المدينة أو رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const MKM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مكة إلى المدينة المنورة؟", answer: "من 350 ريالًا للسيدان (حتى 3 ركاب)، و450 ريالًا للفان، و600 ريال لتويوتا فورتشنر، و800 ريال لتويوتا هايس، و1,000 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد المدينة المنورة عن مكة بالطريق؟", answer: "نحو 436 كم من المسجد الحرام إلى المسجد النبوي عبر طريق الهجرة. ويغيّر موقع فندقك المسافة ببضعة كيلومترات." },
  { question: "كم تستغرق الرحلة؟", answer: "نحو 4 ساعات و45 دقيقة من القيادة، إضافة إلى أي توقف للصلاة أو الطعام أو الراحة. وقد يزيد الوقت عند الخروج من المنطقة المركزية في أوقات الزحام وفي موسمي رمضان والحج." },
  { question: "هل أحتاج إلى التوقف عند ميقات في الطريق إلى المدينة؟", answer: "لا. الميقات لمن يتجه إلى مكة للعمرة أو الحج. وفي الطريق شمالًا إلى المدينة لا توقف للإحرام، وإن كان الطريق يمر بذي الحليفة قبيل المدينة." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل قطار الحرمين أسرع؟", answer: "على السكة نعم، ما يزيد قليلًا على ساعتين في الرحلات المباشرة. لكن المحطتين خارج المنطقتين المركزيتين، فتحتاج تاكسي في كل طرف وتحمل حقائبك عبر محطتين." },
  { question: "هل توصلوننا مباشرة إلى مطار المدينة لرحلة جوية؟", answer: "نعم. يبعد مطار المدينة نحو 453 كم عن المسجد الحرام. أرسل موعد رحلتك ونقترح وقت استلام يترك هامشًا مناسبًا." },
  { question: "أي سيارة تناسب عائلة كبيرة؟", answer: "الفان أو جي إم سي يوكن إكس إل يتسعان حتى 7 ركاب، وتويوتا هايس تناسب المجموعات الأكبر. أخبرنا بعدد الحقائب وعبوات زمزم لتصل السيارة المناسبة." },
];
