import type { Faq } from "@/data/faqs";
import { HOFUF_PHOTOS } from "@/data/hofuf-city-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";

/**
 * /routes/riyadh-to-hofuf and its Arabic page: copy for components/routes/RiyadhHofufRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: from the capital into the Al-Ahsa Oasis. A to-scale bar of the three stretches of road, drop-offs
 * across Al-Ahsa with measured distances, a photo wall of Hofuf's heritage sites, car or train, a checklist and links.
 *
 * PRICES: partner sheet "Riyadh ⇄ Hofuf": from SAR 600 (sedan) and SAR 1,000 (GMC Yukon), both directions
 * (data/route-vehicle-fares.ts). OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu.
 * Routing (OSRM, 13 Dec 2026) from Olaya (Kingdom Centre 24.7114, 46.6744): central Hofuf (25.3797, 49.5865) 326.2 km
 *   (221 min) · Al-Mubarraz 327.7 · Al-Ahsa International Airport (HOF) 320.8 · Hofuf railway station 324.9 · Jabal
 *   Al-Qarah 336.4 (233 min). To central Hofuf from: KAFD 326.8 · Al Malqa 326.9 · Al Batha 329.1 · Diplomatic Quarter
 *   334.9 · KKIA 333.4 · east Riyadh (Al Rawdah) 315.4. Road: Highway 40 (the Dammam road) east for ≈111 km, through the
 *   Ad-Dahna sand belt (≈100–150 km), then the road past Khurais (≈169 km) for ≈174 km, then into Hofuf (≈41 km).
 * Train: Saudi Arabia Railways' Riyadh–Dammam line stops at Hofuf; no times or fares stated.
 * Not claimed: the driver waiting for a same-day return (book it as a second ride), opening hours of sites.
 */

export const RHF_PATH = "/routes/riyadh-to-hofuf";
export const RHF_REVIEWED = "2026-12-13";

export const RHF_PHOTOS = {
  hero: HOFUF_PHOTOS.palms,
  palace: HOFUF_PHOTOS.palace,
  dome: HOFUF_PHOTOS.dome,
  souqGate: HOFUF_PHOTOS.souqGate,
  souqLane: HOFUF_PHOTOS.souqLane,
  qarah: HOFUF_PHOTOS.qarah,
  skyline: RIYADH_PHOTOS.skyline,
  kingdom: RIYADH_PHOTOS.kingdom,
  highway: RB_PHOTOS.highway,
  airport: RIYADH_PHOTOS.airport,
};
type Pk = keyof typeof RHF_PHOTOS;

export const RHF = {
  h1: "Riyadh to Hofuf by Private Car",
  kicker: "Riyadh → Al-Ahsa Oasis · about 3¾ hours",
  intro:
    "From the towers of Olaya to the palm groves of Al-Ahsa: a private car collects you anywhere in Riyadh and drives you about 326 km east, across the red sands of Ad-Dahna, to your door in Hofuf or Al-Mubarraz. From SAR 600 for the whole car.",
  summary:
    "Riyadh to Hofuf is about 326 km by road from Olaya to central Hofuf, roughly 3¾ hours of driving. The road runs east on Highway 40 for about 111 km, across the Ad-Dahna sand belt, then south-east past Khurais into the Al-Ahsa Oasis, a UNESCO World Heritage Site. A private car costs from SAR 600 for a sedan (up to 3 passengers) or SAR 1,000 for a GMC Yukon (up to 7), one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 600", note: "sedan, whole car · GMC Yukon from SAR 1,000" },
  formTitle: "Get your price for Riyadh to Hofuf",
  bar: {
    heading: "The drive in three stretches",
    intro: "Drawn to scale: each block is as long as its share of the 326 km.",
    total: "326 km · about 3¾ h",
    legs: [
      { km: 111, label: "Highway 40 east", text: "Out of Riyadh on the Dammam road, through the red dunes of Ad-Dahna. Service stations line the road.", photo: "highway" as Pk | null },
      { km: 174, label: "The Khurais road", text: "South-east across open desert, past the Khurais oil field. A quiet, straight stretch.", photo: null as Pk | null },
      { km: 41, label: "Into the oasis", text: "Date palms close in as you reach Al-Ahsa, and the driver takes you to your door.", photo: "hero" as Pk | null },
    ],
    unit: "km",
  },
  dropoffs: {
    heading: "Where in Al-Ahsa?",
    intro: "Road distance from Olaya, measured for this page. Driving time in light traffic.",
    rows: [
      { place: "Al-Ahsa International Airport (HOF)", km: "≈321 km", time: "about 3¾ h" },
      { place: "Hofuf railway station", km: "≈325 km", time: "about 3¾ h" },
      { place: "Central Hofuf", km: "≈326 km", time: "about 3¾ h" },
      { place: "Al-Mubarraz", km: "≈328 km", time: "about 3¾ h" },
      { place: "Jabal Al-Qarah", km: "≈336 km", time: "about 4 h" },
    ],
    from: {
      heading: "And from your part of Riyadh",
      rows: [
        { place: "East Riyadh (Al Rawdah)", km: "≈315 km" },
        { place: "Olaya", km: "≈326 km" },
        { place: "KAFD", km: "≈327 km" },
        { place: "Al Malqa", km: "≈327 km" },
        { place: "Al Batha", km: "≈329 km" },
        { place: "King Khalid International Airport", km: "≈333 km" },
        { place: "Diplomatic Quarter", km: "≈335 km" },
      ],
    },
  },
  wall: {
    heading: "What's waiting in Hofuf",
    intro: "Many people make this trip for the oasis itself. These are the places visitors ask about first.",
    items: [
      { photo: "palace" as Pk, title: "Qasr Ibrahim", text: "The Ottoman-era fort in the centre of Hofuf, with its white domed mosque." },
      { photo: "souqGate" as Pk, title: "Qaisariah Souq", text: "Covered lanes of cloth, dates, incense and traditional crafts." },
      { photo: "qarah" as Pk, title: "Jabal Al-Qarah", text: "Narrow passages between tall limestone walls on the edge of the oasis." },
      { photo: "hero" as Pk, title: "The palm groves", text: "One of the largest date-palm oases in the world, a UNESCO World Heritage Site." },
    ],
    link: { href: "/taxi-service/hofuf", label: "Getting around Hofuf and Al-Ahsa" },
    note: "Check opening times before you go; they change with the season and Ramadan.",
  },
  train: {
    heading: "Car or train?",
    text: "Saudi Arabia Railways' Riyadh–Dammam line stops at Hofuf, which suits a traveller with light bags going station to station. A car is simpler when you're a family, carrying luggage or dates home, or going to an address rather than the station: one ride from your door in Riyadh to your door in Al-Ahsa, with stops whenever you want.",
    source: { href: "https://www.sar.com.sa", label: "Saudi Arabia Railways (official site)" },
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Riyadh pickup address or a location pin",
      "The address in Al-Ahsa: Hofuf, Al-Mubarraz or a village",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Coming back the same day? Book the return as a second ride",
      "Water for the road; the middle stretch is quiet",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/hofuf-to-riyadh", label: "Hofuf to Riyadh", photo: "skyline" as Pk },
      { href: "/routes/dammam-to-hofuf", label: "Dammam to Hofuf", photo: "dome" as Pk },
      { href: "/taxi-service/hofuf", label: "Hofuf taxi", photo: "souqLane" as Pk },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", photo: "airport" as Pk },
    ],
    chips: [
      { href: "/routes/riyadh-to-dammam", label: "Riyadh to Dammam" },
      { href: "/routes/riyadh-to-khobar", label: "Riyadh to Khobar" },
      { href: "/taxi-service/riyadh", label: "Riyadh taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Riyadh pickup, address in Al-Ahsa, date, time, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or a GMC Yukon for up to 7." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 600." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Riyadh to Hofuf Car", text: "Send your Riyadh pickup, your address in Al-Ahsa, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const RHF_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Hofuf?", answer: "From SAR 600 for a sedan (up to 3 passengers) or SAR 1,000 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Hofuf from Riyadh?", answer: "About 326 km by road from Olaya to central Hofuf, roughly 3¾ hours of driving. From east Riyadh it's about 315 km." },
  { question: "Which road does the car take?", answer: "Highway 40, the Dammam road, east for about 111 km across the Ad-Dahna sands, then the road south-east past Khurais into Al-Ahsa." },
  { question: "Can you drop me in Al-Mubarraz or at Al-Ahsa Airport?", answer: "Yes. Al-Mubarraz is about 328 km from Olaya and Al-Ahsa International Airport about 321 km. Send the exact address." },
  { question: "Can I go and come back the same day?", answer: "Yes. Book the trip back as a second ride, Hofuf to Riyadh, which also starts from SAR 600." },
  { question: "Is the train an option?", answer: "Yes, Saudi Arabia Railways' Riyadh–Dammam line stops at Hofuf. A car is simpler with family, luggage or an address away from the station." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const RHF_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Hofuf. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { bar: "The road", dropoffs: "Drop-off", wall: "Al-Ahsa", train: "Car or train", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Hofuf questions",
  th: { place: "Drop-off", km: "From Olaya", time: "Driving" },
  form: { serviceType: "Intercity Transfer", route: "Riyadh to Hofuf", pickup: "Riyadh", dropoff: "Hofuf", message: "Riyadh pickup, address in Al-Ahsa, passengers, bags, child seats" },
};

export const RHF_UI_AR: typeof RHF_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى الهفوف. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { bar: "الطريق", dropoffs: "التوصيل", wall: "الأحساء", train: "السيارة أم القطار", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى الهفوف",
  th: { place: "التوصيل", km: "من العليا", time: "القيادة" },
  form: { serviceType: "نقل بين المدن", route: "Riyadh to Hofuf", pickup: "Riyadh", dropoff: "Hofuf", message: "مكان الاستلام في الرياض، العنوان في الأحساء، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const RHF_PHOTOS_AR: typeof RHF_PHOTOS = {
  hero: { ...RHF_PHOTOS.hero, alt: "أشجار نخيل طويلة ترتفع فوق سور مزرعة بجانب طريق في واحة الأحساء", caption: "نخيل واحة الأحساء" },
  palace: { ...RHF_PHOTOS.palace, alt: "قصر إبراهيم في وسط الهفوف من الأعلى بمسجده ذي القبة البيضاء وأسواره الطينية وبرجه الدائري", caption: "قصر إبراهيم في وسط الهفوف" },
  dome: { ...RHF_PHOTOS.dome, alt: "القبة البيضاء والمئذنة النحيلة ذات الشرفة الخشبية المنقوشة في قصر إبراهيم تحت سماء زرقاء", caption: "قبة مسجد قصر إبراهيم ومئذنته" },
  souqGate: { ...RHF_PHOTOS.souqGate, alt: "الواجهة الشاحبة العالية لسوق القيصرية بنوافذها المقوسة ومشربياتها الخشبية ومدخلها المزخرف", caption: "إحدى بوابات سوق القيصرية" },
  souqLane: { ...RHF_PHOTOS.souqLane, alt: "ممر مسقوف داخل سوق القيصرية تصطف فيه محلات القماش والبضائع التقليدية", caption: "داخل ممرات السوق المسقوفة" },
  qarah: { ...RHF_PHOTOS.qarah, alt: "زوار يمشون في ممر بين جدران صخرية كلسية عالية في جبل القارة", caption: "ممر بين صخور جبل القارة" },
  skyline: { ...RHF_PHOTOS.skyline, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج المركز المالي", caption: "الرياض عند الغروب" },
  kingdom: { ...RHF_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا" },
  highway: { ...RHF_PHOTOS.highway, alt: "محطة خدمة مضاءة بجانب الطريق 40 عند الغروب، مع مضخات وقود تحت مظلة طويلة ومتجر خلفها", caption: "محطة خدمة على الطريق 40 عند الغروب" },
  airport: { ...RHF_PHOTOS.airport, alt: "واجهة مبنى الركاب في مطار الملك خالد الدولي بالرياض", caption: "مطار الملك خالد الدولي في الرياض" },
};

export const RHF_AR: typeof RHF = {
  h1: "من الرياض إلى الهفوف بسيارة خاصة",
  kicker: "الرياض ← واحة الأحساء · نحو 3 ساعات و45 دقيقة",
  intro:
    "من أبراج العليا إلى نخيل الأحساء: تستلمك سيارة خاصة من أي مكان في الرياض وتقطع بك نحو 326 كم شرقًا، عبر رمال الدهناء الحمراء، حتى بابك في الهفوف أو المبرز. من 600 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الرياض إلى الهفوف نحو 326 كم بالطريق من العليا إلى وسط الهفوف، أي قرابة 3 ساعات و45 دقيقة من القيادة. يتجه الطريق شرقًا على الطريق 40 نحو 111 كم عبر نفود الدهناء، ثم جنوبًا شرقًا مرورًا بخريص حتى واحة الأحساء، وهي من مواقع التراث العالمي لليونسكو. سعر السيارة الخاصة من 600 ريال للسيدان (حتى 3 ركاب) أو 1,000 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "600 ريال", note: "سيدان، للسيارة كاملة · جي إم سي يوكن من 1,000 ريال" },
  formTitle: "اعرف سعر رحلتك من الرياض إلى الهفوف",
  bar: {
    heading: "الرحلة في ثلاث مراحل",
    intro: "مرسومة بمقياس: طول كل جزء بقدر نصيبه من 326 كم.",
    total: "326 كم · نحو 3 ساعات و45 دقيقة",
    legs: [
      { km: 111, label: "الطريق 40 شرقًا", text: "خروج من الرياض على طريق الدمام، عبر كثبان الدهناء الحمراء، ومحطات الخدمة على جانبي الطريق.", photo: "highway" },
      { km: 174, label: "طريق خريص", text: "جنوبًا شرقًا عبر صحراء مفتوحة مرورًا بحقل خريص النفطي. مرحلة هادئة ومستقيمة.", photo: null },
      { km: 41, label: "إلى الواحة", text: "يقترب النخيل كلما وصلت إلى الأحساء، ويوصلك السائق إلى بابك.", photo: "hero" },
    ],
    unit: "كم",
  },
  dropoffs: {
    heading: "إلى أين في الأحساء؟",
    intro: "المسافة بالطريق من العليا، قسناها لهذه الصفحة. ووقت القيادة في حركة سير خفيفة.",
    rows: [
      { place: "مطار الأحساء الدولي (HOF)", km: "نحو 321 كم", time: "نحو 3 ساعات و45 دقيقة" },
      { place: "محطة قطار الهفوف", km: "نحو 325 كم", time: "نحو 3 ساعات و45 دقيقة" },
      { place: "وسط الهفوف", km: "نحو 326 كم", time: "نحو 3 ساعات و45 دقيقة" },
      { place: "المبرز", km: "نحو 328 كم", time: "نحو 3 ساعات و45 دقيقة" },
      { place: "جبل القارة", km: "نحو 336 كم", time: "نحو 4 ساعات" },
    ],
    from: {
      heading: "ومن حيّك في الرياض",
      rows: [
        { place: "شرق الرياض (الروضة)", km: "نحو 315 كم" },
        { place: "العليا", km: "نحو 326 كم" },
        { place: "مركز الملك عبدالله المالي", km: "نحو 327 كم" },
        { place: "الملقا", km: "نحو 327 كم" },
        { place: "البطحاء", km: "نحو 329 كم" },
        { place: "مطار الملك خالد الدولي", km: "نحو 333 كم" },
        { place: "الحي الدبلوماسي", km: "نحو 335 كم" },
      ],
    },
  },
  wall: {
    heading: "ما ينتظرك في الهفوف",
    intro: "كثيرون يقومون بهذه الرحلة من أجل الواحة نفسها. وهذه الأماكن التي يسأل عنها الزوار أولًا.",
    items: [
      { photo: "palace", title: "قصر إبراهيم", text: "الحصن العثماني في وسط الهفوف بمسجده ذي القبة البيضاء." },
      { photo: "souqGate", title: "سوق القيصرية", text: "ممرات مسقوفة للأقمشة والتمور والبخور والحرف التقليدية." },
      { photo: "qarah", title: "جبل القارة", text: "ممرات ضيقة بين جدران كلسية عالية على طرف الواحة." },
      { photo: "hero", title: "بساتين النخيل", text: "من أكبر واحات النخيل في العالم، ومن مواقع التراث العالمي لليونسكو." },
    ],
    link: { href: "/taxi-service/hofuf", label: "التنقل في الهفوف والأحساء" },
    note: "تحقق من مواعيد الزيارة قبل الذهاب؛ فهي تتغير حسب الموسم وفي رمضان.",
  },
  train: {
    heading: "السيارة أم القطار؟",
    text: "يتوقف خط الخطوط الحديدية السعودية بين الرياض والدمام في الهفوف، وهذا مناسب لمسافر بحقائب خفيفة من محطة إلى محطة. أما السيارة فأبسط حين تكون مع عائلتك، أو تحمل أمتعة أو تمورًا، أو تتجه إلى عنوان لا إلى المحطة: مشوار واحد من بابك في الرياض إلى بابك في الأحساء، والتوقف متى شئت.",
    source: { href: "https://www.sar.com.sa", label: "الخطوط الحديدية السعودية (الموقع الرسمي)" },
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الرياض أو موقع على الخريطة",
      "العنوان في الأحساء: الهفوف أو المبرز أو إحدى القرى",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد في اليوم نفسه؟ احجز العودة مشوارًا ثانيًا",
      "ماء للطريق؛ فالمرحلة الوسطى هادئة",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/hofuf-to-riyadh", label: "من الهفوف إلى الرياض", photo: "skyline" },
      { href: "/routes/dammam-to-hofuf", label: "من الدمام إلى الهفوف", photo: "dome" },
      { href: "/taxi-service/hofuf", label: "تاكسي الهفوف", photo: "souqLane" },
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", photo: "airport" },
    ],
    chips: [
      { href: "/routes/riyadh-to-dammam", label: "من الرياض إلى الدمام" },
      { href: "/routes/riyadh-to-khobar", label: "من الرياض إلى الخبر" },
      { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الرياض، والعنوان في الأحساء، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو جي إم سي يوكن حتى 7." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 600 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى الهفوف", text: "أرسل مكان الاستلام في الرياض، وعنوانك في الأحساء، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const RHF_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى الهفوف؟", answer: "من 600 ريال للسيدان (حتى 3 ركاب) أو 1,000 ريال لجي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الهفوف عن الرياض؟", answer: "نحو 326 كم بالطريق من العليا إلى وسط الهفوف، أي قرابة 3 ساعات و45 دقيقة من القيادة. ومن شرق الرياض نحو 315 كم." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "الطريق 40 (طريق الدمام) شرقًا نحو 111 كم عبر رمال الدهناء، ثم الطريق جنوبًا شرقًا مرورًا بخريص حتى الأحساء." },
  { question: "هل توصلونني إلى المبرز أو مطار الأحساء؟", answer: "نعم. المبرز على بعد نحو 328 كم من العليا، ومطار الأحساء الدولي نحو 321 كم. أرسل العنوان الدقيق." },
  { question: "هل يمكنني الذهاب والعودة في اليوم نفسه؟", answer: "نعم. احجز العودة مشوارًا ثانيًا من الهفوف إلى الرياض، ويبدأ كذلك من 600 ريال." },
  { question: "هل القطار خيار مناسب؟", answer: "نعم، يتوقف خط الخطوط الحديدية السعودية بين الرياض والدمام في الهفوف. والسيارة أبسط مع العائلة أو الأمتعة أو عنوان بعيد عن المحطة." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];
