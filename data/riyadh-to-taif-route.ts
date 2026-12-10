import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";
import { TIF_PHOTOS } from "@/data/taif-airport-page";

/**
 * /routes/riyadh-to-taif and its Arabic page — copy for components/routes/RiyadhTaifRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: leaving the capital for the mountains (car or plane, the road west,
 * what Taif offers, where to be dropped, going on to Makkah). The reverse page
 * (data/taif-to-riyadh-route.ts) is a road log home to Riyadh; FAQs do not repeat.
 *
 * Prices (owner price list, 10 Dec 2026): sedan from 1,200 SAR, GMC Yukon from 1,500 SAR; starting
 * prices for the whole car. 24/7, stops on request, no overnight stays (owner operations).
 * Routing (OSRM, 10 Dec 2026) from the Kingdom Centre, Olaya (24.7114, 46.6744): Taif Regional Airport
 *   759.1 km · Al Hawiyah 765.7 km · Shubra Palace 786.0 km · Taif centre 786.8 km (516 min OSRM, which
 *   runs slow; Valhalla ≈15% faster) · Ar Rudaf Park 794.0 km · Al Hada 801.9 km · Al Shafa 817.1 km.
 *   The old page said ~740 km / 7½ h.
 * Road (data/riyadh-makkah/shared.ts, verified 2 Dec 2026): Route 40 "Makkah Road"; towns within 4 km of
 *   the road, km from the Kingdom Centre: Al-Muzahimiyah 57, Al-Quway'iyah 171, Halaban 291, Zalim 540,
 *   Al-Muwayh 593, Al-Hawiyah 765; no town on the road between Halaban and Zalim (≈250 km). Qarn al-Manazil
 *   miqat at As-Sayl al-Kabir, on the road between Taif and Makkah. Flights: Riyadh–Taif non-stop by
 *   Saudia, flynas and flyadeal, about 1½–1¾ hours.
 * Taif facts (Wikipedia "Taif", "Shubra Palace", "Al Hada"): elevation 1,879 m; called the unofficial
 *   summer capital; known for its roses distilled into Taif rose oil; Shubra Palace completed 1905,
 *   a museum since 1995; Jabal Hada about 2,000 m. Al Shafa ≈32 km south at ≈2,100 m
 *   (data/jeddah-to-taif-route.ts).
 */

export const RTF_PATH = "/routes/riyadh-to-taif";
export const RTF_REVIEWED = "2026-12-10";

export const RTF_PHOTOS = {
  hero: TIF_PHOTOS.city,
  tuwaiq: MP.tuwaiq,
  fuel: MP.fuelStop,
  muwayh: RMC_NEW_PHOTOS.muwayh,
  plateau: TAIF_PHOTOS.plateau,
  roses: TAIF_PHOTOS.roses,
  shubra: TAIF_PHOTOS.shubra,
  hada: TAIF_PHOTOS.mountains,
  shafa: TAIF_PHOTOS.shafa,
};

type Stop = { km: string; title: string; text: string; photo: keyof typeof RTF_PHOTOS };

export const RTF = {
  h1: "Riyadh to Taif Private Transfer",
  kicker: "Riyadh → Taif · from the capital to the mountains",
  summary:
    "A private car from Riyadh to Taif, about 787 km along Route 40, the Makkah road: roughly 8 hours of driving to a city 1,879 m up in the Hijaz mountains. Sedan from 1,200 SAR, GMC Yukon from 1,500 SAR, for the whole car.",
  intro: "Swap the capital's heat for the mountain air. One car and one driver from your door in Riyadh to your hotel, home or chalet in Taif, with stops whenever you want.",
  facts: [
    { k: "Distance", v: "≈787 km" },
    { k: "Driving", v: "about 8 h" },
    { k: "Sedan", v: "from 1,200 SAR" },
    { k: "GMC Yukon", v: "from 1,500 SAR" },
  ],
  formTitle: "Get your Riyadh to Taif price",
  compare: {
    heading: "Car or plane?",
    intro: "Saudia, flynas and flyadeal fly non-stop from Riyadh to Taif in about 1½–1¾ hours. So why drive?",
    car: {
      title: "By private car",
      points: ["Door to door: no airports at either end", "One price for the whole car, not per seat", "Bags, prams and shopping go in the boot", "Stop for prayer, food or a view whenever you like"],
    },
    plane: {
      title: "By plane",
      points: ["Faster in the air", "Tickets per person", "Getting to and from both airports", "Check-in and baggage limits"],
    },
    note: "For one person with hand luggage the plane is quicker. For a family with suitcases, a car often makes more sense.",
  },
  road: {
    heading: "The road west, in pictures",
    intro: "Route 40, the Makkah road, carries you almost all the way. Distances from the Kingdom Centre in Olaya.",
    stops: [
      { km: "West of Riyadh", title: "Down the Tuwaiq escarpment", text: "Leaving Riyadh, the road cuts through the pale cliffs west of the city.", photo: "tuwaiq" },
      { km: "171–291 km", title: "Al-Quway'iyah and Halaban", text: "The last towns for a long while. Fuel up and take a break here.", photo: "fuel" },
      { km: "≈593 km", title: "Al-Muwayh", text: "After about 250 km of open desert, Zalim and then Al-Muwayh, with its old King Abdulaziz palace.", photo: "muwayh" },
      { km: "≈787 km", title: "Up onto the Taif plateau", text: "Through Al-Hawiyah, Taif's northern district, and into the city.", photo: "plateau" },
    ] as Stop[],
  },
  taif: {
    heading: "What's waiting in Taif",
    intro: "Taif sits 1,879 m up in the Hijaz mountains and has long been called Saudi Arabia's unofficial summer capital.",
    items: [
      { title: "The rose fields", text: "Taif is known for its fragrant roses, distilled into Taif rose oil.", photo: "roses" },
      { title: "Shubra Palace", text: "Completed in 1905 and a museum since 1995, in the centre of the city.", photo: "shubra" },
      { title: "Al Hada", text: "Mountain country west of the city, near Jabal Hada at about 2,000 m.", photo: "hada" },
      { title: "Al Shafa", text: "Cooler hills about 32 km south of Taif, at around 2,100 m.", photo: "shafa" },
    ] as { title: string; text: string; photo: keyof typeof RTF_PHOTOS }[],
  },
  drops: {
    heading: "Where should we drop you?",
    intro: "Road distance from the Kingdom Centre in Riyadh.",
    items: [
      { name: "Taif Regional Airport", km: "≈759 km" },
      { name: "Al Hawiyah", km: "≈766 km" },
      { name: "Shubra Palace", km: "≈786 km" },
      { name: "Taif city centre", km: "≈787 km" },
      { name: "Ar Rudaf Park", km: "≈794 km" },
      { name: "Al Hada", km: "≈802 km" },
      { name: "Al Shafa", km: "≈817 km" },
    ],
  },
  onward: {
    heading: "Going on to Makkah?",
    text: "Taif is on the way. The same road continues past the Qarn al-Manazil miqat at As-Sayl al-Kabir and down to Makkah; if Umrah is the plan, book [Riyadh to Makkah](/routes/riyadh-to-makkah) instead. Already in Taif? [Taif to Makkah](/routes/taif-to-makkah) is a short trip of its own, and [Taif Airport transfers](/airport-transfer/taif-airport) cover arrivals by air.",
  },
  waBand: {
    title: "Questions about your trip to Taif?",
    text: "Chat with us on WhatsApp: send the date, your Riyadh address and where you're staying in Taif.",
  },
  steps: [
    { title: "Send the trip", text: "Riyadh pickup, Taif address, date, passengers and bags." },
    { title: "Get the price", text: "We reply with the car and the price, from 1,200 SAR." },
    { title: "Confirm", text: "Check the details and the pickup time." },
    { title: "Head west", text: "Your driver collects you at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Riyadh to Taif Car", text: "Send your Riyadh pickup, Taif address, date and number of passengers. We reply with your price and the car." },
};

export const RTF_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Taif?", answer: "A private sedan from Riyadh to Taif starts from 1,200 SAR and a GMC Yukon from 1,500 SAR, one way for the whole car. We confirm the exact price when you book." },
  { question: "How far is Taif from Riyadh by road?", answer: "About 787 km from the Kingdom Centre in Riyadh to central Taif, roughly 8 hours of driving along Route 40, the Makkah road." },
  { question: "Is it better to fly or drive from Riyadh to Taif?", answer: "Flights take about 1½–1¾ hours in the air. A private car takes about 8 hours but goes door to door, carries all your bags and costs the same however many people are in it, which often suits families." },
  { question: "Where can we stop on the way?", answer: "Anywhere you ask. Al-Quway'iyah and Halaban are the last towns before about 250 km of open desert, so they're a good place for fuel and a break." },
  { question: "Can you take us to Al Hada or Al Shafa?", answer: "Yes. Al Hada is about 802 km from central Riyadh and Al Shafa about 817 km." },
  { question: "Can we continue to Makkah?", answer: "Yes. The road continues past the Qarn al-Manazil miqat to Makkah. For Umrah, book Riyadh to Makkah directly." },
  { question: "Is Taif cooler than Riyadh?", answer: "Taif sits at 1,879 m in the Hijaz mountains, which is why it's long been called Saudi Arabia's unofficial summer capital." },
  { question: "Do you drive at night?", answer: "Yes. We work 24/7. We don't provide overnight stays on the way." },
];

export const RTF_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Taif.",
  waLabel: "Prefer WhatsApp?",
  k: { compare: "Car or plane", road: "The road", taif: "Taif", drops: "Drop-off", onward: "Beyond Taif", booking: "Booking", faq: "Questions" },
  car: "Car",
  plane: "Plane",
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Taif questions",
  chips: [
    { href: "/taxi-service/taif", label: "Taif taxi service" },
    { href: "/routes/jeddah-to-taif", label: "Jeddah to Taif" },
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/routes/taif-to-riyadh", label: "Taif to Riyadh" },
  ],
  form: { serviceType: "Intercity Transfer", route: "Riyadh to Taif", pickup: "Riyadh", dropoff: "Taif", message: "Your Riyadh address, where you're staying in Taif, bags, child seats" },
};

export const RTF_UI_AR: typeof RTF_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى الطائف.",
  waLabel: "تفضّل واتساب؟",
  k: { compare: "سيارة أم طائرة", road: "الطريق", taif: "الطائف", drops: "الوصول", onward: "بعد الطائف", booking: "الحجز", faq: "أسئلة" },
  car: "السيارة",
  plane: "الطائرة",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى الطائف",
  chips: [
    { href: "/taxi-service/taif", label: "تاكسي الطائف" },
    { href: "/routes/jeddah-to-taif", label: "من جدة إلى الطائف" },
    { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    { href: "/routes/taif-to-riyadh", label: "من الطائف إلى الرياض" },
  ],
  form: { serviceType: "نقل بين المدن", route: "Riyadh to Taif", pickup: "Riyadh", dropoff: "Taif", message: "عنوانك في الرياض، مكان إقامتك في الطائف، الحقائب، مقاعد الأطفال" },
};

export const RTF_PHOTOS_AR: typeof RTF_PHOTOS = {
  hero: { ...RTF_PHOTOS.hero, alt: "مدينة الطائف عند الغسق من مرتفعات الهدا", caption: "الطائف عند الغسق" },
  tuwaiq: { ...RTF_PHOTOS.tuwaiq, alt: "طريق الرياض ـ مكة يشق منحدرات جبال طويق الفاتحة غرب الرياض", caption: "طريق مكة عبر جبال طويق" },
  fuel: { ...RTF_PHOTOS.fuel, alt: "محطة وقود مضاءة بجانب الطريق عند الغروب", caption: "محطة استراحة على الطريق عند الغروب" },
  muwayh: { ...RTF_PHOTOS.muwayh, alt: "الأسوار الطينية وبرج البوابة المربع لقصر الملك عبدالعزيز في المويه", caption: "قصر الملك عبدالعزيز في المويه، نحو 593 كم من الرياض" },
  plateau: { ...RTF_PHOTOS.plateau, alt: "تلال متموجة تتناثر فيها الشجيرات على الهضبة المرتفعة حول الطائف", caption: "الهضبة المرتفعة حول الطائف" },
  roses: { ...RTF_PHOTOS.roses, alt: "ورد طائفي وردي مقطوف حديثًا في كيس ومنثور على الأرض أثناء الحصاد", caption: "الورد الطائفي في موسم الحصاد" },
  shubra: { ...RTF_PHOTOS.shubra, alt: "باب خشبي منقوش تحيط به جدران بيضاء ورواشين مزخرفة في قصر شبرا بالطائف", caption: "باب في قصر شبرا التاريخي وسط الطائف" },
  hada: { ...RTF_PHOTOS.hada, alt: "منحدرات صخرية وطريق جبلي في الهدا تحت سماء غائمة", caption: "جبال الهدا قرب الطائف" },
  shafa: { ...RTF_PHOTOS.shafa, alt: "أشجار العرعر ومنازل متناثرة على تلال الشفا قرب الطائف", caption: "الشفا، في التلال جنوب الطائف" },
};

export const RTF_AR: typeof RTF = {
  h1: "نقل خاص من الرياض إلى الطائف",
  kicker: "الرياض ← الطائف · من العاصمة إلى الجبال",
  summary:
    "سيارة خاصة من الرياض إلى الطائف، نحو 787 كم على الطريق 40 (طريق مكة): قرابة 8 ساعات من القيادة إلى مدينة ترتفع 1,879 مترًا في جبال الحجاز. السيدان من 1,200 ريال، وجي إم سي يوكن من 1,500 ريال، للسيارة كاملة.",
  intro: "بدّل حرّ العاصمة بهواء الجبال. سيارة واحدة وسائق واحد من بابك في الرياض إلى فندقك أو منزلك أو شاليهك في الطائف، مع التوقف متى شئت.",
  facts: [
    { k: "المسافة", v: "نحو 787 كم" },
    { k: "القيادة", v: "نحو 8 ساعات" },
    { k: "سيدان", v: "من 1,200 ريال" },
    { k: "جي إم سي يوكن", v: "من 1,500 ريال" },
  ],
  formTitle: "اطلب سعر رحلتك من الرياض إلى الطائف",
  compare: {
    heading: "سيارة أم طائرة؟",
    intro: "تسيّر السعودية وطيران ناس وطيران أديل رحلات مباشرة من الرياض إلى الطائف في نحو ساعة ونصف إلى ساعة وثلاثة أرباع. فلماذا السيارة؟",
    car: {
      title: "بسيارة خاصة",
      points: ["من الباب إلى الباب: لا مطارات في البداية ولا في النهاية", "سعر واحد للسيارة كاملة لا للمقعد", "الحقائب وعربات الأطفال والمشتريات في صندوق السيارة", "توقف للصلاة أو الطعام أو منظر جميل متى شئت"],
    },
    plane: {
      title: "بالطائرة",
      points: ["أسرع في الجو", "تذكرة لكل شخص", "التنقل من المطارين وإليهما", "تسجيل الوصول وحدود الأمتعة"],
    },
    note: "لشخص واحد بحقيبة يد الطائرة أسرع. أما لعائلة معها حقائب فالسيارة غالبًا أنسب.",
  },
  road: {
    heading: "الطريق غربًا بالصور",
    intro: "الطريق 40، طريق مكة، يحملك معظم الرحلة. المسافات من برج المملكة في العليا.",
    stops: [
      { km: "غرب الرياض", title: "النزول عبر جبال طويق", text: "عند مغادرة الرياض يشق الطريق المنحدرات الفاتحة غرب المدينة.", photo: "tuwaiq" },
      { km: "171 ـ 291 كم", title: "القويعية وحلبان", text: "آخر المدن لمسافة طويلة. تزوّد بالوقود وخذ استراحة هنا.", photo: "fuel" },
      { km: "نحو 593 كم", title: "المويه", text: "بعد نحو 250 كم من الصحراء المفتوحة، ظلم ثم المويه بقصر الملك عبدالعزيز القديم.", photo: "muwayh" },
      { km: "نحو 787 كم", title: "الصعود إلى هضبة الطائف", text: "عبر الحوية، الحي الشمالي للطائف، ثم إلى داخل المدينة.", photo: "plateau" },
    ] as Stop[],
  },
  taif: {
    heading: "ما ينتظرك في الطائف",
    intro: "ترتفع الطائف 1,879 مترًا في جبال الحجاز، ولطالما سُمّيت العاصمة الصيفية غير الرسمية للمملكة.",
    items: [
      { title: "مزارع الورد", text: "تشتهر الطائف بوردها العطري الذي يُقطَّر منه دهن الورد الطائفي.", photo: "roses" },
      { title: "قصر شبرا", text: "اكتمل بناؤه عام 1905 وصار متحفًا منذ 1995، في وسط المدينة.", photo: "shubra" },
      { title: "الهدا", text: "منطقة جبلية غرب المدينة قرب جبل الهدا على ارتفاع نحو 2,000 متر.", photo: "hada" },
      { title: "الشفا", text: "تلال أبرد على بعد نحو 32 كم جنوب الطائف، على ارتفاع نحو 2,100 متر.", photo: "shafa" },
    ] as { title: string; text: string; photo: keyof typeof RTF_PHOTOS }[],
  },
  drops: {
    heading: "أين نوصلك؟",
    intro: "المسافة بالطريق من برج المملكة في الرياض.",
    items: [
      { name: "مطار الطائف الإقليمي", km: "نحو 759 كم" },
      { name: "الحوية", km: "نحو 766 كم" },
      { name: "قصر شبرا", km: "نحو 786 كم" },
      { name: "وسط مدينة الطائف", km: "نحو 787 كم" },
      { name: "منتزه الردف", km: "نحو 794 كم" },
      { name: "الهدا", km: "نحو 802 كم" },
      { name: "الشفا", km: "نحو 817 كم" },
    ],
  },
  onward: {
    heading: "ستكمل إلى مكة؟",
    text: "الطائف في الطريق. يكمل الطريق نفسه مرورًا بميقات قرن المنازل في السيل الكبير ثم ينزل إلى مكة؛ فإن كانت العمرة هي الخطة فاحجز [من الرياض إلى مكة](/routes/riyadh-to-makkah) بدلًا من ذلك. وإن كنت في الطائف أصلًا، فرحلة [من الطائف إلى مكة](/routes/taif-to-makkah) قصيرة ولها صفحتها، وتغطي [خدمة النقل من مطار الطائف](/airport-transfer/taif-airport) القادمين جوًا.",
  },
  waBand: {
    title: "لديك سؤال عن رحلتك إلى الطائف؟",
    text: "تحدث معنا عبر واتساب: أرسل التاريخ وعنوانك في الرياض ومكان إقامتك في الطائف.",
  },
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الرياض، والعنوان في الطائف، والتاريخ، وعدد الركاب والحقائب." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر، ويبدأ من 1,200 ريال." },
    { title: "أكّد الحجز", text: "راجع التفاصيل وموعد الاستلام." },
    { title: "انطلق غربًا", text: "يستلمك سائقك في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى الطائف", text: "أرسل مكان الاستلام في الرياض والعنوان في الطائف والتاريخ وعدد الركاب، ونرد عليك بالسعر والسيارة." },
};

export const RTF_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى الطائف؟", answer: "يبدأ سعر السيدان الخاصة من الرياض إلى الطائف من 1,200 ريال، وجي إم سي يوكن من 1,500 ريال، للاتجاه الواحد وللسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "كم تبعد الطائف عن الرياض بالسيارة؟", answer: "نحو 787 كم من برج المملكة في الرياض إلى وسط الطائف، وقرابة 8 ساعات من القيادة على الطريق 40، طريق مكة." },
  { question: "هل الأفضل السفر من الرياض إلى الطائف بالطائرة أم بالسيارة؟", answer: "تستغرق الرحلات الجوية نحو ساعة ونصف إلى ساعة وثلاثة أرباع في الجو. أما السيارة الخاصة فتستغرق نحو 8 ساعات لكنها من الباب إلى الباب، وتحمل كل حقائبك، وسعرها واحد مهما كان عدد الركاب، وهذا يناسب العائلات غالبًا." },
  { question: "أين يمكن التوقف في الطريق؟", answer: "حيث تطلب. القويعية وحلبان آخر مدينتين قبل نحو 250 كم من الصحراء المفتوحة، فهما مكان مناسب للوقود والاستراحة." },
  { question: "هل توصلوننا إلى الهدا أو الشفا؟", answer: "نعم. الهدا على بعد نحو 802 كم من وسط الرياض، والشفا نحو 817 كم." },
  { question: "هل يمكننا الإكمال إلى مكة؟", answer: "نعم. يكمل الطريق مرورًا بميقات قرن المنازل إلى مكة. وللعمرة احجز من الرياض إلى مكة مباشرة." },
  { question: "هل الطائف أبرد من الرياض؟", answer: "ترتفع الطائف 1,879 مترًا في جبال الحجاز، ولهذا سُمّيت منذ زمن العاصمة الصيفية غير الرسمية للمملكة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم. نعمل على مدار الساعة. ولا نوفر رحلات تتضمن المبيت في الطريق." },
];
