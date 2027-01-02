/**
 * "Flight cancelled? Drive to another airport" page (EN + AR, new 2 Jan 2027) and the airport-page box.
 *
 * Owner, 2 Jan 2027: we run transfers all over Bahrain, Qatar, the UAE and the Eastern Province. No transfers to
 * Iran or Iraq. Trips during the flight disruption are quoted per trip (no starting prices on this page).
 * Owner, 2 Jan 2027: a traveller who wants to stop for the night on a long drive (e.g. Dubai to Riyadh) needs two
 * cars, so it is priced differently and quoted. Drivers don't stay with the traveller for the night.
 * Other facts used here are owner-confirmed (31 Dec 2026): 24/7, instant confirmation, driver details before the
 * trip, 60 minutes' free waiting at airports, fuel / tolls / airport parking included with no hidden fees, cash or
 * bank transfer (card on request, confirmed at booking).
 * Distances and times are copied from the route pages (data/routes.ts) so both always agree.
 */

export const FC_PATH = "/flight-cancelled-transfers";

export type Alt = { slug: string; to: string; toAr: string; code: string; km: string; kmAr: string; time: string; timeAr: string };
export type AltGroup = { id: string; from: string; fromAr: string; code: string; airportPath?: string; alts: Alt[] };

const a = (slug: string, to: string, toAr: string, code: string, km: string, kmAr: string, time: string, timeAr: string): Alt => ({ slug, to, toAr, code, km, kmAr, time, timeAr });

/** Groups shown on the page: departure airport → airports you can drive to instead. */
export const FC_GROUPS: AltGroup[] = [
  {
    id: "riyadh",
    from: "King Khalid Airport, Riyadh",
    fromAr: "مطار الملك خالد، الرياض",
    code: "RUH",
    airportPath: "/airport-transfer/riyadh-airport",
    alts: [
      a("riyadh-airport-to-dammam", "Dammam", "الدمام", "DMM", "≈418 km", "نحو 418 كم", "About 4 hours", "نحو 4 ساعات"),
      a("riyadh-to-bahrain", "Bahrain", "البحرين", "BAH", "≈468–471 km", "نحو 468–471 كم", "4½–5 hours + border", "4½–5 ساعات + الحدود"),
      a("riyadh-to-doha", "Doha", "الدوحة", "DOH", "≈583 km", "نحو 583 كم", "About 6½ hours + border", "نحو 6½ ساعات + الحدود"),
      a("riyadh-airport-to-jeddah", "Jeddah", "جدة", "JED", "980–1,000 km", "980–1,000 كم", "9½–11 hours", "9½–11 ساعة"),
      a("riyadh-to-dubai", "Dubai", "دبي", "DXB", "≈980–1,010 km", "نحو 980–1,010 كم", "About 10 hours + border", "نحو 10 ساعات + الحدود"),
    ],
  },
  {
    id: "dammam",
    from: "King Fahd Airport, Dammam",
    fromAr: "مطار الملك فهد، الدمام",
    code: "DMM",
    airportPath: "/airport-transfer/dammam-airport",
    alts: [
      a("dammam-airport-to-bahrain", "Bahrain", "البحرين", "BAH", "≈103 km", "نحو 103 كم", "About 1¼ hours + border", "نحو ساعة وربع + الحدود"),
      a("dammam-airport-to-riyadh", "Riyadh", "الرياض", "RUH", "≈397 km", "نحو 397 كم", "3¾–4 hours", "3¾–4 ساعات"),
      a("dammam-airport-to-doha", "Doha", "الدوحة", "DOH", "~420 km", "نحو 420 كم", "4½–5 hours + border", "4½–5 ساعات + الحدود"),
      a("dammam-to-kuwait-airport", "Kuwait", "الكويت", "KWI", "≈408 km", "نحو 408 كم", "About 4½ hours + border", "نحو 4½ ساعات + الحدود"),
      a("dammam-to-dubai", "Dubai", "دبي", "DXB", "≈801 km", "نحو 801 كم", "About 7¾ hours + border", "نحو 7¾ ساعات + الحدود"),
    ],
  },
  {
    id: "jeddah",
    from: "King Abdulaziz Airport, Jeddah",
    fromAr: "مطار الملك عبدالعزيز، جدة",
    code: "JED",
    airportPath: "/airport-transfer/jeddah-airport",
    alts: [
      a("jeddah-airport-to-taif", "Taif", "الطائف", "TIF", "185–190 km", "185–190 كم", "About 2½ hours", "نحو ساعتين ونصف"),
      a("jeddah-airport-to-yanbu", "Yanbu", "ينبع", "YNB", "325 km", "325 كم", "3½–4 hours", "3½–4 ساعات"),
      a("jeddah-airport-to-madinah", "Madinah", "المدينة المنورة", "MED", "≈397 km", "نحو 397 كم", "About 4½ hours + stops", "نحو 4½ ساعات + التوقفات"),
      a("jeddah-airport-to-riyadh", "Riyadh", "الرياض", "RUH", "950 km", "950 كم", "9–10½ hours", "9–10½ ساعات"),
    ],
  },
  {
    id: "madinah",
    from: "Prince Mohammad bin Abdulaziz Airport, Madinah",
    fromAr: "مطار الأمير محمد بن عبدالعزيز، المدينة المنورة",
    code: "MED",
    airportPath: "/airport-transfer/madinah-airport",
    alts: [
      a("madinah-to-yanbu", "Yanbu", "ينبع", "YNB", "230 km", "230 كم", "2 hours 15 min", "ساعتان و15 دقيقة"),
      a("madinah-to-alula", "AlUla", "العلا", "ULH", "≈340 km", "نحو 340 كم", "3½–4 hours", "3½–4 ساعات"),
      a("madinah-to-jeddah-airport", "Jeddah", "جدة", "JED", "≈396 km", "نحو 396 كم", "About 4½ hours + stops", "نحو 4½ ساعات + التوقفات"),
      a("madinah-airport-to-riyadh", "Riyadh", "الرياض", "RUH", "850 km", "850 كم", "About 8 hours", "نحو 8 ساعات"),
    ],
  },
  {
    id: "gulf",
    from: "From Bahrain, Qatar, the UAE and Kuwait",
    fromAr: "من البحرين وقطر والإمارات والكويت",
    code: "GCC",
    alts: [
      a("bahrain-airport-to-dammam", "Bahrain to Dammam", "البحرين إلى الدمام", "DMM", "≈77–81 km", "نحو 77–81 كم", "1–1¼ hours + border", "ساعة إلى ساعة وربع + الحدود"),
      a("doha-to-dammam-airport", "Doha to Dammam", "الدوحة إلى الدمام", "DMM", "~420 km", "نحو 420 كم", "4½–5 hours + border", "4½–5 ساعات + الحدود"),
      a("kuwait-airport-to-dammam", "Kuwait to Dammam", "الكويت إلى الدمام", "DMM", "≈408 km", "نحو 408 كم", "About 4½ hours + border", "نحو 4½ ساعات + الحدود"),
      a("dubai-to-dammam", "Dubai to Dammam", "دبي إلى الدمام", "DMM", "≈806 km", "نحو 806 كم", "About 8 hours + border", "نحو 8 ساعات + الحدود"),
      a("dubai-to-riyadh", "Dubai to Riyadh", "دبي إلى الرياض", "RUH", "≈1,000–1,060 km", "نحو 1,000–1,060 كم", "10–10½ hours + border", "10–10½ ساعات + الحدود"),
    ],
  },
];

/** Airport page box (English airport pages): route slugs to the nearest other airports, by airport slug. */
export const FC_BOX: Record<string, { name: string; alts: { slug: string; to: string }[] }> = {
  "riyadh-airport": { name: "Riyadh Airport", alts: [{ slug: "riyadh-airport-to-dammam", to: "Dammam (DMM)" }, { slug: "riyadh-to-bahrain", to: "Bahrain (BAH)" }, { slug: "riyadh-to-doha", to: "Doha (DOH)" }, { slug: "riyadh-airport-to-jeddah", to: "Jeddah (JED)" }] },
  "dammam-airport": { name: "Dammam Airport", alts: [{ slug: "dammam-airport-to-bahrain", to: "Bahrain (BAH)" }, { slug: "dammam-airport-to-riyadh", to: "Riyadh (RUH)" }, { slug: "dammam-airport-to-doha", to: "Doha (DOH)" }, { slug: "dammam-to-kuwait-airport", to: "Kuwait (KWI)" }] },
  "jeddah-airport": { name: "Jeddah Airport", alts: [{ slug: "jeddah-airport-to-taif", to: "Taif (TIF)" }, { slug: "jeddah-airport-to-yanbu", to: "Yanbu (YNB)" }, { slug: "jeddah-airport-to-madinah", to: "Madinah (MED)" }, { slug: "jeddah-airport-to-riyadh", to: "Riyadh (RUH)" }] },
  "madinah-airport": { name: "Madinah Airport", alts: [{ slug: "madinah-to-yanbu", to: "Yanbu (YNB)" }, { slug: "madinah-to-alula", to: "AlUla (ULH)" }, { slug: "madinah-to-jeddah-airport", to: "Jeddah (JED)" }, { slug: "madinah-airport-to-riyadh", to: "Riyadh (RUH)" }] },
  "taif-airport": { name: "Taif Airport", alts: [{ slug: "taif-to-jeddah-airport", to: "Jeddah (JED)" }, { slug: "taif-airport-to-madinah", to: "Madinah (MED)" }, { slug: "taif-to-riyadh", to: "Riyadh (RUH)" }] },
  "tabuk-airport": { name: "Tabuk Airport", alts: [{ slug: "tabuk-to-neom", to: "NEOM" }, { slug: "tabuk-to-alula", to: "AlUla (ULH)" }, { slug: "tabuk-to-madinah", to: "Madinah (MED)" }] },
  "abha-airport": { name: "Abha Airport", alts: [{ slug: "abha-airport-to-jeddah", to: "Jeddah (JED)" }, { slug: "abha-airport-to-riyadh", to: "Riyadh (RUH)" }] },
  "yanbu-airport": { name: "Yanbu Airport", alts: [{ slug: "yanbu-to-madinah", to: "Madinah (MED)" }, { slug: "yanbu-to-jeddah-airport", to: "Jeddah (JED)" }] },
  "alula-airport": { name: "AlUla Airport", alts: [{ slug: "alula-airport-to-madinah", to: "Madinah (MED)" }, { slug: "alula-airport-to-tabuk", to: "Tabuk (TUU)" }, { slug: "alula-airport-to-jeddah", to: "Jeddah (JED)" }] },
  "hail-airport": { name: "Hail Airport", alts: [{ slug: "hail-to-madinah", to: "Madinah (MED)" }, { slug: "hail-to-riyadh", to: "Riyadh (RUH)" }] },
  "neom-bay-airport": { name: "NEOM Bay Airport", alts: [{ slug: "neom-to-tabuk", to: "Tabuk (TUU)" }, { slug: "neom-to-alula", to: "AlUla (ULH)" }] },
  "jazan-airport": { name: "Jazan Airport", alts: [] },
  "red-sea-airport": { name: "Red Sea Airport", alts: [] },
};

export const FC_BOX_UI = {
  kicker: "Flight cancelled?",
  title: (name: string) => `Flight cancelled at ${name}? We'll drive you to another airport`,
  text: "If your airline rebooks you from a different airport, we can take you there by car, any time of day or night. Message us with your flight and where you are, and you get instant confirmation with the driver's details before pickup.",
  textNoAlts: "If your airline rebooks you from a different airport, we can take you there by car, any time of day or night. Message us with your flight and where you are, and we'll quote the drive straight away.",
  altsLabel: "Nearest airports by road",
  more: "All airport alternatives",
  wa: (name: string) => `Hello, my flight from ${name} has been cancelled. I need a car to another airport.`,
  waLabel: "Message us on WhatsApp",
};

export type FcCopy = {
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  kicker: string;
  h1: string;
  intro: string;
  waMessage: string;
  whatsapp: string;
  altBtn: string;
  board: { title: string; cancelled: string; byRoad: string; note: string };
  formTitle: string;
  formNote: string;
  form: { serviceType: string; message: string };
  facts: { k: string; v: string }[];
  steps: { heading: string; intro: string; items: { t: string; d: string }[] };
  alts: { heading: string; intro: string; to: string; distance: string; time: string; details: string; airportPage: string };
  borders: { heading: string; intro: string; yes: { t: string; d: string; href: string }[]; no: { t: string; d: string } };
  split: { heading: string; intro: string; points: string[]; example: { title: string; legs: { t: string; d: string }[]; note: string }; cta: string };
  cars: { heading: string; intro: string; seats: (n: string) => string; quoted: string; fleet: string };
  price: { heading: string; points: string[] };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  cta: { heading: string; text: string; waLabel: string };
};

export const FC_EN: FcCopy = {
  metaTitle: "Flight Cancelled in the Gulf? Drive to Another Airport | Message Us 24/7",
  metaDescription:
    "Flight cancelled in Saudi Arabia, Bahrain, Qatar or the UAE? We drive you to another airport that's still flying, 24/7: Riyadh, Dammam, Jeddah, Madinah, Bahrain, Doha and Dubai. Instant confirmation on WhatsApp.",
  crumb: "Flight cancelled",
  kicker: "Flight cancelled or airport closed",
  h1: "Flight cancelled? We'll drive you to another airport",
  intro:
    "When flights are cancelled, the fastest way out is often a different airport. Tell us where you are and which airport your airline has moved you to, and we'll send a car, day or night, across Saudi Arabia and over the borders to Bahrain, Qatar and the UAE.",
  waMessage: "Hello, my flight has been cancelled. I need a car to another airport.",
  whatsapp: "Message us on WhatsApp",
  altBtn: "See airport alternatives",
  board: { title: "Rebooked from another airport?", cancelled: "Cancelled", byRoad: "By road", note: "Drive times from the route pages, before border and rest stops." },
  formTitle: "Tell us about your trip",
  formNote: "Put your cancelled flight and your new flight in the message, if you have one.",
  form: { serviceType: "Flight cancelled: drive to another airport", message: "Your cancelled flight, your new flight and airport, and where we collect you" },
  facts: [
    { k: "Available", v: "24/7" },
    { k: "Confirmation", v: "Instant" },
    { k: "Airport waiting", v: "60 min free" },
    { k: "Borders", v: "Bahrain, Qatar, UAE" },
  ],
  steps: {
    heading: "What to do when your flight is cancelled",
    intro: "Four steps, and you can start the last three from the arrivals hall.",
    items: [
      { t: "Ask your airline first", d: "Find out whether they can rebook you from another airport, and on which flight. Airlines often move passengers to the nearest airport that's still flying." },
      { t: "Send us the new plan", d: "Message us on WhatsApp or use the form: where you are now, the airport and time of your new flight, how many people and how many bags." },
      { t: "Get your confirmation", d: "You get confirmation straight away, and before pickup we send the driver's name, phone number and the car that's coming." },
      { t: "Drive to your new flight", d: "The driver takes you door to door and stops on the way when you need to, for prayer, food or a rest." },
    ],
  },
  alts: {
    heading: "Airports you can drive to instead",
    intro: "Distances and drive times are from our route pages. Border crossings and rest stops add time, so leave plenty before your new flight.",
    to: "To",
    distance: "Distance",
    time: "Drive time",
    details: "Route details",
    airportPage: "Airport page",
  },
  borders: {
    heading: "Across the borders, and where we don't go",
    intro: "We run transfers all over Bahrain, Qatar, the UAE and the Eastern Province. Bring your passport and any visa you need for the country you're entering.",
    yes: [
      { t: "Bahrain", d: "Over the King Fahd Causeway to Manama and Bahrain International Airport.", href: "/border-transfers/bahrain-causeway" },
      { t: "Qatar", d: "Through the Salwa border to Doha and Hamad International Airport.", href: "/border-transfers/qatar-border" },
      { t: "UAE", d: "Through the Batha border to Abu Dhabi, Dubai and Dubai International Airport.", href: "/border-transfers/uae-border" },
      { t: "Eastern Province", d: "Dammam, Al Khobar, Dhahran, Jubail, Al Ahsa and King Fahd Airport.", href: "/airport-transfer/dammam-airport" },
    ],
    no: { t: "Iran and Iraq", d: "We don't run transfers to Iran or Iraq." },
  },
  split: {
    heading: "Long drive? Stop for the night on the way",
    intro:
      "Some drives are long. Dubai to Riyadh is about 1,000 km and 10 hours before the border. If you'd rather stop for the night and carry on the next day, we book it as two trips.",
    points: [
      "One car takes you to your stop, a city or hotel of your choice.",
      "A second car collects you the next day, or whenever you're ready, and takes you the rest of the way.",
      "Because it's two cars, the price is different from a one-car trip, so we quote both parts together.",
      "Tick “Stop for the night on the way” in the form and tell us where you'd like to stop.",
    ],
    example: {
      title: "Example: Dubai to Riyadh in two days",
      legs: [
        { t: "Day 1 · Car 1", d: "Dubai to your stop, for example Al Ahsa, through the Batha border" },
        { t: "Night", d: "Your stay, at a hotel you choose" },
        { t: "Day 2 · Car 2", d: "Your stop to Riyadh, or straight to King Khalid Airport" },
      ],
      note: "Both parts are quoted together before you travel.",
    },
    cta: "Ask for a two-day quote",
  },
  cars: {
    heading: "Cars for the drive",
    intro: "Choose by the number of people and bags. During the disruption every trip is quoted, so send us your group size and we'll suggest the right car.",
    seats: (n) => `Up to ${n} passengers`,
    quoted: "Priced in your quotation",
    fleet: "See the full fleet",
  },
  price: {
    heading: "How pricing works",
    points: [
      "Each trip is quoted when you message us, for the whole car, not per seat.",
      "Fuel, tolls and airport parking are included, with no hidden fees.",
      "Pay by cash or bank transfer. Card payment is possible on some bookings, so ask when you book.",
    ],
  },
  faqTitle: "Flight cancellation transfer questions",
  faqs: [
    { question: "My flight was cancelled. Can you collect me from the airport now?", answer: "Yes. We run 24 hours a day. Message us on WhatsApp with where you are, where you need to go and how many of you there are. You get instant confirmation, and we send the driver's details before pickup." },
    { question: "Which airports can you drive me to?", answer: "Any airport in Saudi Arabia, plus Bahrain International, Hamad International in Doha, Dubai International and Kuwait International. The most common switches are Riyadh to Dammam or Bahrain, Dammam to Bahrain or Doha, and Jeddah to Taif or Madinah." },
    { question: "Do you drive to Bahrain, Qatar and the UAE?", answer: "Yes. We run transfers all over Bahrain, Qatar, the UAE and the Eastern Province. Bring your passport and any visa you need for the country you're entering." },
    { question: "Do you go to Iran or Iraq?", answer: "No. We don't run transfers to Iran or Iraq." },
    { question: "How much does it cost?", answer: "During the flight disruption each trip is quoted when you message us. The quotation is for the whole car, and fuel, tolls and airport parking are included, with no hidden fees." },
    { question: "Can we stop for the night on a long drive?", answer: "Yes. We book it as two trips with two cars: one to your stop, and a second car for the rest of the way when you're ready. Because it's two cars the price is different, so we quote both parts together. Tick “Stop for the night on the way” in the form." },
    { question: "What if my new flight changes too?", answer: "Message us on WhatsApp as soon as you know, and we'll rearrange the pickup with you." },
    { question: "Will the driver wait at the airport?", answer: "Yes. Airport pickups include 60 minutes of free waiting time." },
    { question: "How do I pay?", answer: "By cash or bank transfer. Card payment is possible on some bookings, so if you'd like to pay by card, ask when you book and we'll confirm it." },
  ],
  cta: { heading: "Stuck at the airport? Message us now", text: "Tell us where you are and where your new flight leaves from. We reply 24/7 with your quotation and driver details.", waLabel: "Message us on WhatsApp" },
};

export const FC_AR: FcCopy = {
  metaTitle: "أُلغيت رحلتك في الخليج؟ نوصلك إلى مطار آخر | راسلنا على مدار الساعة",
  metaDescription:
    "أُلغيت رحلتك في السعودية أو البحرين أو قطر أو الإمارات؟ نوصلك بالسيارة إلى مطار آخر ما زال يعمل، على مدار الساعة: الرياض والدمام وجدة والمدينة المنورة والبحرين والدوحة ودبي. تأكيد فوري عبر واتساب.",
  crumb: "رحلة ملغاة",
  kicker: "رحلة ملغاة أو مطار مغلق",
  h1: "أُلغيت رحلتك؟ نوصلك إلى مطار آخر",
  intro:
    "عند إلغاء الرحلات يكون أسرع حل غالبًا هو السفر من مطار آخر. أخبرنا أين أنت وإلى أي مطار نقلتك شركة الطيران، ونرسل لك سيارة ليلًا أو نهارًا، داخل السعودية وعبر الحدود إلى البحرين وقطر والإمارات.",
  waMessage: "مرحبًا، أُلغيت رحلتي وأحتاج سيارة إلى مطار آخر.",
  whatsapp: "راسلنا عبر واتساب",
  altBtn: "المطارات البديلة",
  board: { title: "نُقلت رحلتك إلى مطار آخر؟", cancelled: "ملغاة", byRoad: "بالسيارة", note: "مدة القيادة من صفحات المسارات، دون الحدود ووقفات الراحة." },
  formTitle: "أخبرنا عن رحلتك",
  formNote: "اكتب في الرسالة رحلتك الملغاة ورحلتك الجديدة إن وُجدت.",
  form: { serviceType: "رحلة ملغاة: نقل إلى مطار آخر", message: "رحلتك الملغاة، ورحلتك الجديدة ومطارها، ومكان استلامك" },
  facts: [
    { k: "متاحون", v: "24/7" },
    { k: "التأكيد", v: "فوري" },
    { k: "الانتظار في المطار", v: "60 دقيقة مجانًا" },
    { k: "الحدود", v: "البحرين وقطر والإمارات" },
  ],
  steps: {
    heading: "ماذا تفعل عند إلغاء رحلتك",
    intro: "أربع خطوات، ويمكنك بدء الثلاث الأخيرة من صالة الوصول.",
    items: [
      { t: "اسأل شركة الطيران أولًا", d: "اعرف هل يمكن نقل حجزك إلى مطار آخر، وعلى أي رحلة. كثيرًا ما تنقل شركات الطيران المسافرين إلى أقرب مطار ما زال يعمل." },
      { t: "أرسل لنا الخطة الجديدة", d: "راسلنا عبر واتساب أو استخدم النموذج: مكانك الآن، ومطار رحلتك الجديدة وموعدها، وعدد الأشخاص والحقائب." },
      { t: "استلم التأكيد", d: "يصلك التأكيد فورًا، وقبل الاستلام نرسل لك اسم السائق ورقم هاتفه والسيارة التي ستأتي." },
      { t: "انطلق إلى رحلتك الجديدة", d: "يوصلك السائق من الباب إلى الباب، ويتوقف في الطريق متى احتجت للصلاة أو الطعام أو الراحة." },
    ],
  },
  alts: {
    heading: "مطارات يمكنك السفر منها بدلًا من ذلك",
    intro: "المسافات ومدد القيادة من صفحات المسارات لدينا. عبور الحدود ووقفات الراحة تضيف وقتًا، فاترك وقتًا كافيًا قبل رحلتك الجديدة.",
    to: "إلى",
    distance: "المسافة",
    time: "مدة القيادة",
    details: "تفاصيل المسار",
    airportPage: "صفحة المطار",
  },
  borders: {
    heading: "عبر الحدود، وأين لا نذهب",
    intro: "ننفذ رحلات في كل أنحاء البحرين وقطر والإمارات والمنطقة الشرقية. احمل جواز سفرك وأي تأشيرة تحتاجها للبلد الذي تدخله.",
    yes: [
      { t: "البحرين", d: "عبر جسر الملك فهد إلى المنامة ومطار البحرين الدولي.", href: "/border-transfers/bahrain-causeway" },
      { t: "قطر", d: "عبر منفذ سلوى إلى الدوحة ومطار حمد الدولي.", href: "/border-transfers/qatar-border" },
      { t: "الإمارات", d: "عبر منفذ البطحاء إلى أبوظبي ودبي ومطار دبي الدولي.", href: "/border-transfers/uae-border" },
      { t: "المنطقة الشرقية", d: "الدمام والخبر والظهران والجبيل والأحساء ومطار الملك فهد.", href: "/airport-transfer/dammam-airport" },
    ],
    no: { t: "إيران والعراق", d: "لا ننفذ رحلات إلى إيران أو العراق." },
  },
  split: {
    heading: "رحلة طويلة؟ توقّف للمبيت في الطريق",
    intro:
      "بعض الرحلات طويلة. من دبي إلى الرياض نحو 1,000 كم و10 ساعات قبل الحدود. إن أردت التوقف للمبيت ثم إكمال الطريق في اليوم التالي، نحجزها لك رحلتين.",
    points: [
      "سيارة توصلك إلى محطة توقفك، في المدينة أو الفندق الذي تختاره.",
      "وسيارة ثانية تستلمك في اليوم التالي، أو متى كنت جاهزًا، وتكمل بك الطريق.",
      "ولأنها سيارتان فالسعر يختلف عن رحلة بسيارة واحدة، لذلك نرسل لك سعر الجزأين معًا.",
      "اختر «التوقف للمبيت في الطريق» في النموذج وأخبرنا أين تريد التوقف.",
    ],
    example: {
      title: "مثال: من دبي إلى الرياض في يومين",
      legs: [
        { t: "اليوم الأول · السيارة 1", d: "من دبي إلى محطة توقفك، مثل الأحساء، عبر منفذ البطحاء" },
        { t: "الليل", d: "إقامتك في الفندق الذي تختاره" },
        { t: "اليوم الثاني · السيارة 2", d: "من محطة توقفك إلى الرياض، أو مباشرة إلى مطار الملك خالد" },
      ],
      note: "نرسل لك سعر الجزأين معًا قبل السفر.",
    },
    cta: "اطلب عرض سعر ليومين",
  },
  cars: {
    heading: "سيارات الرحلة",
    intro: "اختر حسب عدد الأشخاص والحقائب. خلال فترة اضطراب الرحلات نرسل عرض سعر لكل رحلة، فأخبرنا بعدد المسافرين ونقترح السيارة المناسبة.",
    seats: (n) => `حتى ${n} ركاب`,
    quoted: "السعر في عرض السعر",
    fleet: "شاهد كل السيارات",
  },
  price: {
    heading: "كيف نحدد السعر",
    points: [
      "نرسل عرض سعر لكل رحلة عندما تراسلنا، للسيارة كاملة وليس للمقعد.",
      "يشمل السعر الوقود ورسوم الطرق ومواقف المطار، بلا رسوم مخفية.",
      "الدفع نقدًا أو بتحويل بنكي. ويمكن الدفع بالبطاقة في بعض الحجوزات، فاطلب ذلك عند الحجز.",
    ],
  },
  faqTitle: "أسئلة عن النقل عند إلغاء الرحلات",
  faqs: [
    { question: "أُلغيت رحلتي. هل يمكنكم استلامي من المطار الآن؟", answer: "نعم. نعمل على مدار 24 ساعة. راسلنا عبر واتساب بمكانك ووجهتك وعدد المسافرين. يصلك التأكيد فورًا، ونرسل بيانات السائق قبل الاستلام." },
    { question: "إلى أي مطارات يمكنكم إيصالي؟", answer: "أي مطار في السعودية، إضافة إلى مطار البحرين الدولي ومطار حمد الدولي في الدوحة ومطار دبي الدولي ومطار الكويت الدولي. أكثر التحويلات شيوعًا من الرياض إلى الدمام أو البحرين، ومن الدمام إلى البحرين أو الدوحة، ومن جدة إلى الطائف أو المدينة المنورة." },
    { question: "هل توصلون إلى البحرين وقطر والإمارات؟", answer: "نعم. ننفذ رحلات في كل أنحاء البحرين وقطر والإمارات والمنطقة الشرقية. احمل جواز سفرك وأي تأشيرة تحتاجها للبلد الذي تدخله." },
    { question: "هل توصلون إلى إيران أو العراق؟", answer: "لا. لا ننفذ رحلات إلى إيران أو العراق." },
    { question: "كم التكلفة؟", answer: "خلال فترة اضطراب الرحلات نرسل عرض سعر لكل رحلة عندما تراسلنا. العرض للسيارة كاملة، ويشمل الوقود ورسوم الطرق ومواقف المطار، بلا رسوم مخفية." },
    { question: "هل يمكننا التوقف للمبيت في رحلة طويلة؟", answer: "نعم. نحجزها رحلتين بسيارتين: سيارة إلى محطة توقفك، وسيارة ثانية تكمل بك الطريق متى كنت جاهزًا. ولأنها سيارتان فالسعر يختلف، لذلك نرسل سعر الجزأين معًا. اختر «التوقف للمبيت في الطريق» في النموذج." },
    { question: "ماذا لو تغيّرت رحلتي الجديدة أيضًا؟", answer: "راسلنا عبر واتساب فور معرفتك، ونعيد ترتيب الاستلام معك." },
    { question: "هل ينتظر السائق في المطار؟", answer: "نعم. الاستقبال من المطار يشمل 60 دقيقة انتظار مجانية." },
    { question: "كيف أدفع؟", answer: "نقدًا أو بتحويل بنكي. ويمكن الدفع بالبطاقة في بعض الحجوزات، فإن أردت الدفع بالبطاقة فاطلب ذلك عند الحجز ونؤكده لك." },
  ],
  cta: { heading: "عالق في المطار؟ راسلنا الآن", text: "أخبرنا أين أنت ومن أي مطار تغادر رحلتك الجديدة. نرد على مدار الساعة بعرض السعر وبيانات السائق.", waLabel: "راسلنا عبر واتساب" },
};

/** Homepage notice band (EN + AR). */
export const FC_NOTICE = {
  en: { title: "Flights cancelled in the Gulf?", text: "We're running 24/7. We'll drive you to another airport in Saudi Arabia, Bahrain, Qatar or the UAE.", link: "See your options" },
  ar: { title: "أُلغيت رحلات في الخليج؟", text: "نعمل على مدار الساعة، ونوصلك إلى مطار آخر في السعودية أو البحرين أو قطر أو الإمارات.", link: "اطّلع على الخيارات" },
};
