import type { Faq } from "@/data/faqs";
import { AL_PHOTOS, AL_PHOTOS_AR } from "@/data/madinah-alula-shared";
import { TABUK_ALULA_PHOTOS } from "@/data/tabuk-to-alula-route";
import { TUU_PHOTOS } from "@/data/tabuk-airport-page";
import { RT_PHOTOS } from "@/data/riyadh-to-tabuk-route";

/**
 * /routes/alula-airport-to-tabuk and its Arabic page: copy for components/routes/UlhTabukRouteView.tsx (rebuilt
 * 17 Dec 2026). Angle: a long drive north after landing at AlUla. A "two roads" diagram in the hero (the shorter
 * western road vs the longer road through Tayma), the two roads side by side, Tabuk drop-offs with both distances,
 * what is at the Tabuk end, fares, long-drive notes, a checklist with the trip back, and links. Replaces the old
 * generic record in data/routes.ts (its "meet-and-greet", "flight tracking", "free waiting", "name board" and
 * "fixed price" are gone; its "~330 km, 3 hr 30 min" did not match a measured road).
 *
 * PRICES: data/route-vehicle-fares.ts "alula-airport-to-tabuk": sedan (Camry, up to 3) from SAR 500, whole car, one
 *   way; other cars "ask us" (owner partner sheet, December 2026: "AlUla ⇄ Tabuk 330 km, 3 hr 30 min, 500").
 * ROUTING (OSRM, 17 Dec 2026; AlUla International Airport ULH 26.4833, 38.1167):
 *   Western road (Route 375, then west on Route 8776 ≈126 km, then ≈199 km north into Tabuk):
 *     central Tabuk (28.4013, 36.5670) 369.0 km · Tabuk Castle 367.1 · Tabuk Airport TUU 372.3 · Al Akhdar 374.6 ·
 *     Tabuk Park Mall 374.5 · University of Fahad Bin Sultan 381.0 km. OSRM time ≈366 min.
 *   Via Tayma (Route 375 → Route 70, onto Route 15, the Madinah–Tabuk road, from ≈153 km; Tayma ≈200 km, ≈3 h by
 *     OSRM; then ≈253 km north on Route 15): central Tabuk 461.2 km · Castle 462.6 · TUU 467.0 · Al Akhdar 475.4 ·
 *     Park Mall 459.8 · university 468.8 km. OSRM time ≈363 min.
 *   OSRM's rural speeds run slow on these roads (data/madinah-alula-shared.ts: owner 3½ h vs OSRM 4¾–5 h for
 *   Madinah ⇄ AlUla), and the owner's sheet says 3 h 30. Pages say "about 4½–6 hours of driving, plus stops", in line
 *   with /routes/tabuk-to-alula ("5½–6 hours").
 * FACTS: Hejaz Railway reached Tabuk in 1906 (photo); Tabuk Castle in central Tabuk; snow on Jabal al-Lawz in 2022;
 *   TUU is about 5–6 km north-east of central Tabuk (data/tabuk-airport-page.ts); ULH is ≈31 km from AlUla town.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed: flight tracking,
 *   meet-and-greet or name boards, free waiting, fixed prices, opening hours of sights.
 */

export const UTB_PATH = "/routes/alula-airport-to-tabuk";
export const UTB_REVIEWED = "2026-12-17";

export const UTB_PHOTOS = {
  space: RT_PHOTOS.hero,
  tayma: { ...RT_PHOTOS.tayma, caption: "A lane in the old town of Tayma" },
  castle: TUU_PHOTOS.castle,
  track: TABUK_ALULA_PHOTOS.track1906,
  lawz: TUU_PHOTOS.lawz,
  hegra: AL_PHOTOS.hegra,
  elephant: AL_PHOTOS.elephant,
  oldTown: AL_PHOTOS.oldTown,
  plaza: AL_PHOTOS.plaza,
};
export type UtbPk = keyof typeof UTB_PHOTOS;

export const UTB_PHOTOS_AR: typeof UTB_PHOTOS = {
  space: { ...UTB_PHOTOS.space, alt: "كثبان رملية حمراء تمتد في كل اتجاه حول بلدة صغيرة ومزارع دائرية خضراء يعبرها طريق واحد، كما تبدو من محطة الفضاء الدولية", caption: "كثبان ومزارع وطريق وحيد في شمال المملكة من محطة الفضاء الدولية" },
  tayma: { ...UTB_PHOTOS.tayma, alt: "زقاق ضيق مرصوف بالحجر بين جدران طينية في البلدة القديمة بتيماء، وخلفه نخيل عالٍ", caption: "زقاق في البلدة القديمة بتيماء" },
  castle: { ...UTB_PHOTOS.castle, alt: "الأسوار الحجرية والبوابة الخشبية المقوسة لقلعة تبوك في وسط المدينة تحت سماء صافية", caption: "قلعة تبوك في وسط المدينة" },
  track: { ...UTB_PHOTOS.track, alt: "صورة بالأبيض والأسود لعمال يمدون قضبان سكة حديد الحجاز عبر صحراء منبسطة قرب تبوك عام 1906", caption: "مدّ قضبان سكة حديد الحجاز قرب تبوك، 1906" },
  lawz: { ...UTB_PHOTOS.lawz, alt: "قمم جبل اللوز المغطاة بالثلوج فوق بحر من السحب في جبال منطقة تبوك", caption: "الثلوج على جبل اللوز في منطقة تبوك، 2022" },
  hegra: AL_PHOTOS_AR.hegra,
  elephant: AL_PHOTOS_AR.elephant,
  oldTown: AL_PHOTOS_AR.oldTown,
  plaza: AL_PHOTOS_AR.plaza,
};

export const UTB = {
  h1: "AlUla Airport to Tabuk by Private Car",
  kicker: "ULH arrivals → north to Tabuk",
  intro:
    "Landed at AlUla and heading for Tabuk? A private car takes you from AlUla International Airport north through the desert to your address in Tabuk, about 370 km on the shorter road. From SAR 500 for the whole car.",
  summary:
    "AlUla Airport to Tabuk is about 370 km by the shorter western road from AlUla International Airport (ULH) to central Tabuk, or about 460 km on the longer road through Tayma and the Madinah–Tabuk highway. Plan on roughly 4½–6 hours of driving depending on the road, plus stops. A private sedan for up to 3 passengers costs from SAR 500, one way for the whole car; ask us for larger cars. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  roads: {
    from: { code: "ULH", name: "AlUla Airport" },
    to: { code: "TABUK", name: "Tabuk" },
    west: { label: "Western road", km: "≈370 km" },
    east: { label: "Via Tayma", km: "≈460 km", stop: "Tayma", stopKm: "≈200 km" },
    priceLabel: "From",
    price: "SAR 500",
    priceNote: "Sedan, whole car · larger cars: ask us",
    time: "About 4½–6 hours of driving, plus stops",
  },
  formTitle: "Get your price from AlUla Airport to Tabuk",
  two: {
    heading: "Two roads north",
    intro: "Both end in Tabuk. Tell us when you book if you'd like one over the other.",
    items: [
      { title: "The western road", km: "About 370 km", rows: ["The shorter way in kilometres", "Long open desert with few towns", "Comes into Tabuk from the south"], photo: "space" as UtbPk },
      { title: "Through Tayma", km: "About 460 km", rows: ["Tayma, an old oasis town, about 200 km in", "Then about 250 km on the Madinah–Tabuk highway", "A good place to stop for fuel, food and prayer"], photo: "tayma" as UtbPk },
    ],
  },
  drop: {
    heading: "Where in Tabuk?",
    intro: "Road distance from AlUla International Airport, measured for this page.",
    head: { place: "Drop-off", west: "Western road", east: "Via Tayma" },
    rows: [
      { place: "Tabuk Castle, old centre", west: "367 km", east: "463 km" },
      { place: "Central Tabuk", west: "369 km", east: "461 km" },
      { place: "Tabuk Airport (TUU)", west: "372 km", east: "467 km" },
      { place: "Al Akhdar district", west: "375 km", east: "475 km" },
      { place: "Tabuk Park Mall", west: "375 km", east: "460 km" },
      { place: "University of Fahad Bin Sultan", west: "381 km", east: "469 km" },
    ],
    note: "Hotel, home, office or a flight out of Tabuk Airport: send the address and we price the trip to the door.",
  },
  tabuk: {
    heading: "What's at the Tabuk end",
    intro: "The capital of Tabuk Province, and the gateway to the far north-west.",
    items: [
      { title: "Tabuk Castle", text: "A stone fort in the old centre, close to most central hotels.", photo: "castle" as UtbPk },
      { title: "The Hejaz Railway", text: "The line from Damascus reached Tabuk in 1906, a year before AlUla. Its old station is in the city.", photo: "track" as UtbPk },
      { title: "The mountains to the west", text: "Jabal al-Lawz, which sometimes gets snow, and the NEOM area towards the Red Sea.", photo: "lawz" as UtbPk, link: { href: "/routes/alula-airport-to-neom", label: "AlUla Airport to NEOM" } },
    ],
  },
  notesHeading: "Before a long drive",
  notes: [
    { title: "Stops when you ask", text: "Tell the driver whenever you want to pray, eat or stretch your legs. On the Tayma road, Tayma is the natural halfway stop." },
    { title: "Water and snacks", text: "There are long stretches with very little on them, whichever road you take. Keep water and something to eat in the car." },
    { title: "Landing late?", text: "Leaving ULH in the evening means reaching Tabuk late at night. If you'd rather sleep in AlUla first, we can collect you from your AlUla hotel the next day instead." },
    { title: "Flight changes", text: "Send us the new landing time on WhatsApp as soon as you know it, and we'll arrange the pickup again." },
  ],
  checklist: {
    heading: "Before you fly to AlUla",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Send your flight number and landing time",
      "Your address in Tabuk, or the hotel name",
      "How many passengers and bags",
      "Water and snacks for the road",
      "A phone that works on WhatsApp when you land",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Coming back to AlUla?",
    text: "Book Tabuk to AlUla for the drive south, the same roads the other way. Send your pickup address in Tabuk and your AlUla hotel.",
    link: { href: "/routes/tabuk-to-alula", label: "Tabuk to AlUla" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/airport-transfer/alula-airport", label: "AlUla Airport transfers", text: "Every ride from AlUla International Airport", photo: "elephant" as UtbPk },
      { href: "/routes/alula-airport-to-madinah", label: "AlUla Airport to Madinah", text: "South-east to the Prophet's city instead", photo: "plaza" as UtbPk },
      { href: "/taxi-service/alula", label: "Taxi in AlUla", text: "Rides around AlUla town and its sites", photo: "oldTown" as UtbPk },
    ],
    chips: [
      { href: "/routes/alula-to-tabuk", label: "AlUla to Tabuk" },
      { href: "/airport-transfer/tabuk-airport", label: "Tabuk Airport transfers" },
      { href: "/taxi-service/tabuk", label: "Taxi in Tabuk" },
      { href: "/routes/riyadh-to-tabuk", label: "Riyadh to Tabuk" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Flight number, landing time, your Tabuk address, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3. For more people or bags, ask us about a larger car." },
    { title: "Get the price", text: "We confirm the car, the pickup point and the price, from SAR 500." },
    { title: "Travel", text: "From the airport to your door in Tabuk, with stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your AlUla Airport to Tabuk Car", text: "Send your flight number, landing time, your address in Tabuk, and how many passengers and bags. We reply with your car and price." },
};

export const UTB_FAQS: Faq[] = [
  { question: "How much is a taxi from AlUla Airport to Tabuk?", answer: "From SAR 500 for a private sedan for up to 3 passengers, one way for the whole car. For a larger car, ask us. We confirm your exact price when you book." },
  { question: "How far is Tabuk from AlUla Airport?", answer: "About 370 km by the shorter western road to central Tabuk, or about 460 km on the road through Tayma." },
  { question: "How long does the drive take?", answer: "Roughly 4½–6 hours of driving, depending on the road, plus any stops you make." },
  { question: "Which road will the driver take?", answer: "Either the western road or the road through Tayma. If you have a preference, or want to stop in Tayma, tell us when you book." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops whenever you ask, for prayer, food or a rest." },
  { question: "Where will we meet the driver?", answer: "We agree the pickup point with you on WhatsApp before you fly. Send your flight number and landing time when you book." },
  { question: "What if my flight is delayed?", answer: "Message us on WhatsApp with the new landing time as soon as you know it, and we'll arrange the pickup again." },
  { question: "Can you take us to Tabuk Airport for a flight?", answer: "Yes. Tabuk Airport (TUU) is about 372 km from AlUla Airport by the western road. Leave enough time for the drive and check-in." },
  { question: "Can we go from AlUla town instead of the airport?", answer: "Yes. The price is the same from AlUla town. See AlUla to Tabuk, or tell us your hotel when you book." },
  { question: "My flight lands in the evening. Is that a problem?", answer: "No. We run 24 hours a day. Bear in mind you'll reach Tabuk late at night, so some travellers prefer to leave AlUla the next morning." },
];

export const UTB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from AlUla Airport (ULH) to Tabuk. My flight, landing time and Tabuk address:",
  waLabel: "Prefer WhatsApp?",
  k: { two: "The roads", drop: "Drop-off", tabuk: "Tabuk", notes: "Good to know", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "AlUla Airport to Tabuk questions",
  form: { serviceType: "Airport Transfer", route: "AlUla Airport to Tabuk", pickup: "AlUla International Airport (ULH)", dropoff: "Tabuk", message: "Flight number and landing time, address in Tabuk, passengers, bags, child seats" },
};

export const UTB_UI_AR: typeof UTB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار العلا إلى تبوك. رقم رحلتي وموعد الهبوط وعنواني في تبوك:",
  waLabel: "تفضّل واتساب؟",
  k: { two: "الطريقان", drop: "التوصيل", tabuk: "تبوك", notes: "معلومات مهمة", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار العلا إلى تبوك",
  form: { serviceType: "نقل من المطار", route: "AlUla Airport to Tabuk", pickup: "AlUla International Airport (ULH)", dropoff: "Tabuk", message: "رقم الرحلة وموعد الهبوط، العنوان في تبوك، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const UTB_AR: typeof UTB = {
  h1: "من مطار العلا إلى تبوك بسيارة خاصة",
  kicker: "الوصول إلى مطار العلا ← شمالًا إلى تبوك",
  intro:
    "هبطت في العلا ووجهتك تبوك؟ سيارة خاصة تنقلك من مطار العلا الدولي شمالًا عبر الصحراء إلى عنوانك في تبوك، نحو 370 كم على الطريق الأقصر. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار العلا إلى تبوك نحو 370 كم على الطريق الغربي الأقصر من مطار العلا الدولي إلى وسط تبوك، أو نحو 460 كم على الطريق الأطول مرورًا بتيماء وطريق المدينة المنورة ـ تبوك. احسب قرابة 4 ساعات ونصف إلى 6 ساعات من القيادة بحسب الطريق، إضافة إلى التوقفات. سعر السيدان الخاصة (حتى 3 ركاب) من 500 ريال، للاتجاه الواحد وللسيارة كاملة، واسألنا عن السيارات الأكبر. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  roads: {
    from: { code: "ULH", name: "مطار العلا" },
    to: { code: "TABUK", name: "تبوك" },
    west: { label: "الطريق الغربي", km: "نحو 370 كم" },
    east: { label: "عبر تيماء", km: "نحو 460 كم", stop: "تيماء", stopKm: "نحو 200 كم" },
    priceLabel: "من",
    price: "500 ريال",
    priceNote: "سيدان، السيارة كاملة · السيارات الأكبر: اسألنا",
    time: "قرابة 4 ساعات ونصف إلى 6 ساعات من القيادة، إضافة إلى التوقفات",
  },
  formTitle: "اعرف سعر رحلتك من مطار العلا إلى تبوك",
  two: {
    heading: "طريقان إلى الشمال",
    intro: "كلاهما ينتهي في تبوك. أخبرنا عند الحجز إن كنت تفضّل أحدهما.",
    items: [
      { title: "الطريق الغربي", km: "نحو 370 كم", rows: ["الأقصر بالكيلومترات", "صحراء مفتوحة طويلة وبلدات قليلة", "يدخل تبوك من الجنوب"], photo: "space" },
      { title: "عبر تيماء", km: "نحو 460 كم", rows: ["تيماء، بلدة واحة قديمة، على بعد نحو 200 كم", "ثم نحو 250 كم على طريق المدينة المنورة ـ تبوك", "مكان مناسب للتوقف للوقود والطعام والصلاة"], photo: "tayma" },
    ],
  },
  drop: {
    heading: "أين في تبوك؟",
    intro: "المسافة بالطريق من مطار العلا الدولي، قسناها لهذه الصفحة.",
    head: { place: "نقطة التوصيل", west: "الطريق الغربي", east: "عبر تيماء" },
    rows: [
      { place: "قلعة تبوك، وسط البلد القديم", west: "367 كم", east: "463 كم" },
      { place: "وسط تبوك", west: "369 كم", east: "461 كم" },
      { place: "مطار تبوك", west: "372 كم", east: "467 كم" },
      { place: "حي الأخضر", west: "375 كم", east: "475 كم" },
      { place: "تبوك بارك مول", west: "375 كم", east: "460 كم" },
      { place: "جامعة فهد بن سلطان", west: "381 كم", east: "469 كم" },
    ],
    note: "فندق أو منزل أو مكتب أو رحلة من مطار تبوك: أرسل العنوان ونسعّر لك الرحلة حتى الباب.",
  },
  tabuk: {
    heading: "ماذا ينتظرك في تبوك",
    intro: "عاصمة منطقة تبوك، وبوابة أقصى الشمال الغربي.",
    items: [
      { title: "قلعة تبوك", text: "حصن حجري في وسط البلد القديم، قريب من معظم فنادق الوسط.", photo: "castle" },
      { title: "سكة حديد الحجاز", text: "وصل الخط القادم من دمشق إلى تبوك عام 1906، قبل العلا بعام. ومحطته القديمة داخل المدينة.", photo: "track" },
      { title: "الجبال غربًا", text: "جبل اللوز الذي تكسوه الثلوج أحيانًا، ومنطقة نيوم نحو البحر الأحمر.", photo: "lawz", link: { href: "/routes/alula-airport-to-neom", label: "من مطار العلا إلى نيوم" } },
    ],
  },
  notesHeading: "قبل رحلة طويلة",
  notes: [
    { title: "نتوقف متى طلبت", text: "أخبر السائق متى أردت الصلاة أو الأكل أو الاستراحة. وعلى طريق تيماء تكون تيماء محطة منتصف الطريق الطبيعية." },
    { title: "الماء والوجبات الخفيفة", text: "في الطريقين مسافات طويلة تكاد تخلو من الخدمات. احتفظ بالماء وشيء تأكله في السيارة." },
    { title: "تهبط متأخرًا؟", text: "الانطلاق من مطار العلا مساءً يعني الوصول إلى تبوك في وقت متأخر من الليل. وإن فضّلت المبيت في العلا أولًا، نستلمك من فندقك في العلا في اليوم التالي." },
    { title: "تغيّر موعد الرحلة", text: "أرسل لنا موعد الهبوط الجديد عبر واتساب فور معرفته، ونرتب الاستلام من جديد." },
  ],
  checklist: {
    heading: "قبل سفرك إلى العلا",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "أرسل رقم رحلتك وموعد الهبوط",
      "عنوانك في تبوك أو اسم الفندق",
      "عدد الركاب والحقائب",
      "ماء ووجبات خفيفة للطريق",
      "هاتف يعمل عليه واتساب عند وصولك",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "عائد إلى العلا؟",
    text: "احجز من تبوك إلى العلا لرحلة الجنوب، على الطريقين نفسيهما في الاتجاه المعاكس. أرسل عنوان الاستلام في تبوك وفندقك في العلا.",
    link: { href: "/routes/tabuk-to-alula", label: "من تبوك إلى العلا" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/airport-transfer/alula-airport", label: "التوصيل من وإلى مطار العلا", text: "كل الرحلات من مطار العلا الدولي", photo: "elephant" },
      { href: "/routes/alula-airport-to-madinah", label: "من مطار العلا إلى المدينة المنورة", text: "جنوبًا شرقًا إلى المدينة بدلًا من ذلك", photo: "plaza" },
      { href: "/taxi-service/alula", label: "تاكسي العلا", text: "مشاوير داخل العلا وإلى مواقعها", photo: "oldTown" },
    ],
    chips: [
      { href: "/routes/alula-to-tabuk", label: "من العلا إلى تبوك" },
      { href: "/airport-transfer/tabuk-airport", label: "التوصيل من وإلى مطار تبوك" },
      { href: "/taxi-service/tabuk", label: "تاكسي تبوك" },
      { href: "/routes/riyadh-to-tabuk", label: "من الرياض إلى تبوك" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "رقم الرحلة وموعد الهبوط وعنوانك في تبوك وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب. ولعدد أكبر من الركاب أو الحقائب اسألنا عن سيارة أكبر." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ومكان الاستلام والسعر، من 500 ريال." },
    { title: "سافر", text: "من المطار إلى بابك في تبوك، مع التوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار العلا إلى تبوك", text: "أرسل رقم رحلتك وموعد الهبوط وعنوانك في تبوك وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const UTB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار العلا إلى تبوك؟", answer: "من 500 ريال لسيارة سيدان خاصة حتى 3 ركاب، للاتجاه الواحد وللسيارة كاملة. وللسيارات الأكبر اسألنا. ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم تبعد تبوك عن مطار العلا؟", answer: "نحو 370 كم على الطريق الغربي الأقصر إلى وسط تبوك، أو نحو 460 كم على الطريق المار بتيماء." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة 4 ساعات ونصف إلى 6 ساعات من القيادة بحسب الطريق، إضافة إلى أي توقفات." },
  { question: "أي طريق سيسلكه السائق؟", answer: "إما الطريق الغربي وإما الطريق المار بتيماء. إن كان لديك تفضيل أو أردت التوقف في تيماء فأخبرنا عند الحجز." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. يتوقف السائق متى طلبت، للصلاة أو الطعام أو الاستراحة." },
  { question: "أين نلتقي بالسائق؟", answer: "نتفق معك على مكان الاستلام عبر واتساب قبل سفرك. أرسل رقم رحلتك وموعد الهبوط عند الحجز." },
  { question: "ماذا لو تأخرت رحلتي؟", answer: "راسلنا عبر واتساب بموعد الهبوط الجديد فور معرفته، ونرتب الاستلام من جديد." },
  { question: "هل توصلوننا إلى مطار تبوك للحاق برحلة؟", answer: "نعم. يبعد مطار تبوك نحو 372 كم عن مطار العلا على الطريق الغربي. اترك وقتًا كافيًا للطريق وإجراءات السفر." },
  { question: "هل يمكن الانطلاق من مدينة العلا بدلًا من المطار؟", answer: "نعم، والسعر نفسه من مدينة العلا. اطلع على صفحة من العلا إلى تبوك، أو أخبرنا بفندقك عند الحجز." },
  { question: "رحلتي تهبط مساءً. هل هذه مشكلة؟", answer: "لا. نعمل على مدار الساعة. لكنك ستصل إلى تبوك في وقت متأخر من الليل، لذا يفضّل بعض المسافرين مغادرة العلا صباح اليوم التالي." },
];

const W = "https://en.wikipedia.org/wiki/";
export const UTB_MENTIONS = [
  { "@type": "Airport", name: "AlUla International Airport", iataCode: "ULH", sameAs: `${W}Al-Ula_International_Airport` },
  { "@type": "City", name: "Tabuk", sameAs: `${W}Tabuk,_Saudi_Arabia` },
  { "@type": "City", name: "AlUla", sameAs: `${W}Al-Ula` },
  { "@type": "City", name: "Tayma", sameAs: `${W}Tayma` },
  { "@type": "Place", name: "Tabuk Castle", sameAs: `${W}Tabuk_Castle` },
  { "@type": "Place", name: "Hejaz railway", sameAs: `${W}Hejaz_railway` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
