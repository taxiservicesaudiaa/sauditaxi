import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { R2Q_PHOTOS } from "@/data/riyadh-to-doha-route";

/**
 * /routes/doha-to-riyadh and its Arabic page — copy for components/routes/DohaRiyadhRouteView.tsx
 * (rebuilt 10 Dec 2026).
 *
 * OWNER-CONFIRMED (10 Dec 2026): two options both ways: change cars at the border, from 1,500 SAR
 * (Toyota Fortuner class), or the same car all the way, from 2,500 SAR (GMC Yukon class). Starting
 * prices for the whole car. 24/7, stops on request, no overnight stays.
 * NOT stated: where exactly the car change happens, waiting at the border, what is included,
 * crossing times, Saudi visa help, Hamad airport meeting arrangements or flight tracking.
 *
 * Routing (OSRM, 10 Dec 2026): to central Riyadh (24.7136, 46.6753) from Souq Waqif 584.1 km 390 min ·
 *   West Bay 589.0 km 395 min · Hamad International Airport 593.0 km 401 min · The Pearl 596.7 km 401 min ·
 *   Al Wakrah 597.8 km 403 min · Lusail 600.9 km 407 min.
 *   From Souq Waqif to: King Khalid International Airport 578.1 km 390 min · KAFD 580.2 km 387 min ·
 *   Olaya / Kingdom Centre 585.2 km 391 min · Riyadh Season Boulevard 584.8 km 392 min · Diriyah 586.4 km 392 min.
 *   Along the line (reverse of data/riyadh-to-doha-route.ts): Abu Samra ≈98 km, Salwa ≈103 km,
 *   Al-Ahsa (Hofuf) area ≈255 km, central Riyadh ≈584 km.
 * Official sources: ksavisa.sa (Saudi visa platform), zatca.gov.sa, portal.moi.gov.qa.
 */

export const Q2R_PATH = "/routes/doha-to-riyadh";
export const Q2R_REVIEWED = "2026-12-10";

export const Q2R_PHOTOS = {
  skyline: RIYADH_PHOTOS.skyline,
  kafd: RIYADH_PHOTOS.kafd,
  doha: R2Q_PHOTOS.hero,
  gulf: R2Q_PHOTOS.gulf,
};

export const Q2R = {
  h1: "Doha to Riyadh Private Transfer",
  kicker: "Cross-border private transfer · Doha → Riyadh",
  summary:
    "A private car from Doha to Riyadh by road: about 584 km and 6½ hours of driving plus the Abu Samra–Salwa border. Change cars at the border from 1,500 SAR, or keep the same car from Doha to your door in Riyadh from 2,500 SAR. Prices are for the whole car.",
  intro:
    "Leaving Doha for Riyadh by road? Pick the cheaper car-change option or the same car all the way, and send us your Doha pickup. We run 24/7.",
  short: [
    { k: "Distance", v: "≈584 km" },
    { k: "Driving", v: "about 6½ h + border" },
    { k: "Border", v: "Abu Samra → Salwa" },
  ],
  compare: {
    heading: "Car change or same car?",
    intro: "Two private options. Same road, same border; the difference is what happens there.",
    cols: [
      { tag: "Option 1", title: "Change cars at the border", price: "1,500" },
      { tag: "Option 2", title: "Same car all the way", price: "2,500" },
    ],
    rows: [
      { k: "Car", a: "Toyota Fortuner or similar", b: "GMC Yukon or similar" },
      { k: "Passengers", a: "Up to 5", b: "Up to 7" },
      { k: "At the border", a: "You continue to Riyadh in a second car", b: "Your driver and car cross with you" },
      { k: "Luggage", a: "Moved to the second car at the border", b: "Stays in the boot all the way" },
      { k: "Best for", a: "Lighter luggage and the lower fare", b: "Families, lots of bags, no changes" },
    ],
    note: "Want a different car for either option? Ask us and we'll arrange it if we can.",
  },
  milestones: {
    heading: "From Doha to Riyadh, kilometre by kilometre",
    intro: "Distances from Souq Waqif in central Doha along the usual road.",
    items: [
      { km: "0", title: "Your pickup in Doha", text: "Home, hotel or office anywhere in Doha." },
      { km: "≈98", title: "Abu Samra", text: "Qatari exit at the land border." },
      { km: "≈103", title: "Salwa", text: "Saudi entry and customs." },
      { km: "≈255", title: "Al-Ahsa", text: "The Salwa road reaches the Al-Ahsa oasis area around Hofuf." },
      { km: "≈584", title: "Riyadh", text: "Across the desert into the capital and on to your address." },
    ],
  },
  riyadh: {
    heading: "Where are you going in Riyadh?",
    intro: "Road distance from central Doha and normal driving time. Add your time at the border.",
    items: [
      { name: "King Khalid International Airport", km: "≈578 km", time: "about 6 h 30", note: "For an onward flight" },
      { name: "KAFD", km: "≈580 km", time: "about 6 h 25", note: "Financial district" },
      { name: "Olaya & Kingdom Centre", km: "≈585 km", time: "about 6 h 30", note: "Hotels and offices" },
      { name: "Riyadh Season Boulevard", km: "≈585 km", time: "about 6 h 30", note: "Hittin" },
      { name: "Diriyah", km: "≈586 km", time: "about 6 h 30", note: "At-Turaif, Bujairi Terrace" },
    ],
  },
  pickup: {
    heading: "Pickup anywhere in Doha",
    text: "West Bay, the Corniche, Souq Waqif, The Pearl, Lusail, Al Wakrah or a home address: from most parts of Doha it's 584–601 km to central Riyadh. Send the exact address or a map pin.",
  },
  border: {
    heading: "Crossing at Abu Samra and Salwa",
    paragraphs: [
      "About 100 km from Doha you leave Qatar at Abu Samra and enter Saudi Arabia at Salwa: Qatari exit first, then Saudi passport control and customs.",
      "With the same-car option your driver goes through with you. With the car-change option you continue to Riyadh in a second car after the border. Time at the border depends on traffic and the officers on duty, so we don't promise a crossing time.",
    ],
  },
  documents: {
    heading: "Documents for Saudi Arabia",
    items: [
      "A valid passport for every passenger, children included",
      "Saudi entry permission if your nationality needs it: check the KSA Visa platform",
      "Saudi residents returning home: your Iqama and valid re-entry permission",
      "Anything you need to declare at Saudi customs",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visa platform)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
    ],
    note: "Entry decisions belong to the Qatari and Saudi authorities. Check the rules for your nationality before you travel.",
  },
  tips: [
    { title: "Stops on request", text: "Prayer, food, fuel or a rest whenever you need." },
    { title: "One day, no overnight", text: "We drive straight through to Riyadh." },
    { title: "Any hour", text: "We work 24/7." },
    { title: "Flying out of Riyadh?", text: "King Khalid International Airport is about 578 km from central Doha; leave a big margin for the border." },
  ],
  ret: {
    heading: "Going back to Doha?",
    text: "Riyadh to Doha has the same two options.",
    href: "/routes/riyadh-to-doha",
    label: "Riyadh to Doha",
  },
  steps: [
    { title: "Send the trip", text: "Doha pickup, Riyadh address, date, passengers and bags." },
    { title: "Pick your option", text: "Car change at the border, or the same car all the way." },
    { title: "Get the price", text: "We confirm the car and your price, from 1,500 SAR." },
    { title: "Travel", text: "Your driver collects you in Doha at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Doha to Riyadh Car",
    text: "Send your Doha pickup, Riyadh address, date, number of passengers and the option you'd like. We reply with your price.",
  },
};

export const Q2R_FAQS: Faq[] = [
  { question: "How much is a taxi from Doha to Riyadh?", answer: "From 1,500 SAR if you change cars at the border, or from 2,500 SAR for the same car all the way from Doha to Riyadh. Prices are one way for the whole car, not per person; we confirm the exact price when you book." },
  { question: "How far is Doha from Riyadh by road?", answer: "About 584 km from central Doha to central Riyadh, roughly 6½ hours of driving plus time at the border. The Abu Samra–Salwa border is about 100 km from Doha." },
  { question: "Do I have to change cars at the border?", answer: "Only if you pick that option. Changing cars costs less; staying in the same car from Doha to Riyadh costs more." },
  { question: "Which border do you use?", answer: "Abu Samra on the Qatari side and Salwa on the Saudi side, the land border between Qatar and Saudi Arabia." },
  { question: "How long does the border take?", answer: "It depends on traffic and the officers on duty, so we can't promise a time." },
  { question: "What documents do I need to enter Saudi Arabia?", answer: "A valid passport for every passenger and any Saudi entry permission your nationality needs; check the KSA Visa platform. Saudi residents need their Iqama and valid re-entry permission." },
  { question: "Can you take me to King Khalid International Airport?", answer: "Yes. It's about 578 km from central Doha, around 6½ hours of driving plus the border. Leave a generous margin before your flight." },
  { question: "Which option suits a family?", answer: "The same-car option: a GMC Yukon-size car for up to 7 passengers, and your bags stay in the boot the whole way." },
  { question: "Can we stop on the way?", answer: "Yes, wherever you need. We don't provide overnight stays." },
  { question: "Do you drive from Riyadh to Doha too?", answer: "Yes, with the same two options." },
];

export const Q2R_UI = {
  options: "See both options",
  whatsapp: "WhatsApp",
  wa: "Hello! I'd like a price for a private car from Doha to Riyadh. Option (car change at the border / same car all the way):",
  waLabel: "Prefer WhatsApp?",
  from: "from",
  sar: "SAR",
  inShort: "In short",
  book: "Book this option",
  k: { compare: "Your options", road: "The road", drop: "Drop-off", pickup: "Pickup", border: "The border", tips: "On the day", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Doha to Riyadh questions",
  chips: [
    { href: "/border-transfers/qatar-border", label: "Qatar border guide" },
    { href: "/distance/doha-to-riyadh-distance", label: "Doha to Riyadh distance" },
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/border-transfers", label: "All border transfers" },
  ],
  form: { serviceType: "Cross-border Transfer", route: "Doha to Riyadh", pickup: "Doha", dropoff: "Riyadh", message: "Option (car change or same car), your Doha address, Riyadh address, bags, child seats" },
};

export const Q2R_UI_AR: typeof Q2R_UI = {
  options: "شاهد الخيارين",
  whatsapp: "واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدوحة إلى الرياض. الخيار (تبديل السيارة عند الحدود / السيارة نفسها طوال الطريق):",
  waLabel: "تفضّل واتساب؟",
  from: "يبدأ من",
  sar: "ريال",
  inShort: "باختصار",
  book: "احجز هذا الخيار",
  k: { compare: "خياراتك", road: "الطريق", drop: "الوصول", pickup: "الاستلام", border: "الحدود", tips: "يوم الرحلة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدوحة إلى الرياض",
  chips: [
    { href: "/border-transfers/qatar-border", label: "دليل الحدود القطرية" },
    { href: "/distance/doha-to-riyadh-distance", label: "المسافة من الدوحة إلى الرياض" },
    { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    { href: "/border-transfers", label: "كل رحلات النقل عبر الحدود" },
  ],
  form: { serviceType: "نقل عبر الحدود", route: "Doha to Riyadh", pickup: "Doha", dropoff: "Riyadh", message: "الخيار (تبديل السيارة أو السيارة نفسها)، عنوانك في الدوحة، العنوان في الرياض، الحقائب، مقاعد الأطفال" },
};

export const Q2R_PHOTOS_AR: typeof Q2R_PHOTOS = {
  skyline: { ...Q2R_PHOTOS.skyline, alt: "أفق الرياض عند الغروب ويظهر فيه برج المملكة ومركز الملك عبدالله المالي", caption: "الرياض عند الغروب، ويظهر برج المملكة ومركز الملك عبدالله المالي" },
  kafd: { ...Q2R_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي في الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  doha: { ...Q2R_PHOTOS.doha, alt: "أبراج الخليج الغربي في الدوحة عبر المياه من الكورنيش، وقوارب صغيرة راسية على الممشى", caption: "الدوحة، نقطة الانطلاق" },
  gulf: { ...Q2R_PHOTOS.gulf, alt: "مياه هادئة ضبابية مع صخور منخفضة وساحل صحراوي مستوٍ في الخلفية حيث تلتقي قطر والسعودية", caption: "حيث تلتقي قطر والسعودية، قرب الحدود البرية" },
};

export const Q2R_AR: typeof Q2R = {
  h1: "نقل خاص من الدوحة إلى الرياض",
  kicker: "نقل خاص عبر الحدود · الدوحة ← الرياض",
  summary:
    "سيارة خاصة من الدوحة إلى الرياض برًا: نحو 584 كم وقرابة 6 ساعات ونصف من القيادة إضافة إلى منفذ أبو سمرة ـ سلوى. تبديل السيارة عند الحدود بسعر يبدأ من 1,500 ريال، أو السيارة نفسها من الدوحة حتى بابك في الرياض بسعر يبدأ من 2,500 ريال. الأسعار للسيارة كاملة.",
  intro:
    "مسافر من الدوحة إلى الرياض برًا؟ اختر خيار تبديل السيارة الأقل سعرًا أو السيارة نفسها طوال الطريق، وأرسل لنا مكان الاستلام في الدوحة. نعمل على مدار الساعة.",
  short: [
    { k: "المسافة", v: "نحو 584 كم" },
    { k: "القيادة", v: "نحو 6 ساعات ونصف + الحدود" },
    { k: "المنفذ", v: "أبو سمرة ← سلوى" },
  ],
  compare: {
    heading: "تبديل السيارة أم السيارة نفسها؟",
    intro: "خياران خاصان. الطريق والمنفذ نفساهما؛ الفرق فيما يحدث عند الحدود.",
    cols: [
      { tag: "الخيار 1", title: "تبديل السيارة عند الحدود", price: "1,500" },
      { tag: "الخيار 2", title: "السيارة نفسها طوال الطريق", price: "2,500" },
    ],
    rows: [
      { k: "السيارة", a: "تويوتا فورتشنر أو ما يماثلها", b: "جي إم سي يوكن أو ما يماثلها" },
      { k: "الركاب", a: "حتى 5", b: "حتى 7" },
      { k: "عند الحدود", a: "تكمل إلى الرياض في سيارة ثانية", b: "يعبر معك سائقك وسيارتك" },
      { k: "الأمتعة", a: "تُنقل إلى السيارة الثانية عند الحدود", b: "تبقى في السيارة طوال الطريق" },
      { k: "الأنسب لـ", a: "الأمتعة الخفيفة والسعر الأقل", b: "العائلات والحقائب الكثيرة ومن لا يريد التبديل" },
    ],
    note: "تريد سيارة مختلفة لأي من الخيارين؟ اسألنا ونرتبها إن أمكن.",
  },
  milestones: {
    heading: "من الدوحة إلى الرياض، كيلومترًا بكيلومتر",
    intro: "المسافات من سوق واقف في وسط الدوحة على الطريق المعتاد.",
    items: [
      { km: "0", title: "الاستلام في الدوحة", text: "منزل أو فندق أو مكتب في أي مكان بالدوحة." },
      { km: "≈98", title: "أبو سمرة", text: "الخروج من قطر عند المنفذ البري." },
      { km: "≈103", title: "سلوى", text: "الدخول إلى السعودية والجمارك." },
      { km: "≈255", title: "الأحساء", text: "يصل طريق سلوى إلى واحة الأحساء قرب الهفوف." },
      { km: "≈584", title: "الرياض", text: "عبر الصحراء إلى العاصمة ثم إلى عنوانك." },
    ],
  },
  riyadh: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق من وسط الدوحة ومدة القيادة المعتادة. أضف وقت الحدود.",
    items: [
      { name: "مطار الملك خالد الدولي", km: "نحو 578 كم", time: "نحو 6 س 30 د", note: "لرحلة طيران لاحقة" },
      { name: "كافد", km: "نحو 580 كم", time: "نحو 6 س 25 د", note: "المركز المالي" },
      { name: "العليا وبرج المملكة", km: "نحو 585 كم", time: "نحو 6 س 30 د", note: "فنادق ومكاتب" },
      { name: "بوليفارد رياض سيتي", km: "نحو 585 كم", time: "نحو 6 س 30 د", note: "حطين" },
      { name: "الدرعية", km: "نحو 586 كم", time: "نحو 6 س 30 د", note: "الطريف وجادة البجيري" },
    ],
  },
  pickup: {
    heading: "الاستلام من أي مكان في الدوحة",
    text: "الخليج الغربي والكورنيش وسوق واقف واللؤلؤة ولوسيل والوكرة أو عنوان منزلك: من معظم أنحاء الدوحة تبلغ المسافة إلى وسط الرياض بين 584 و601 كم. أرسل العنوان بدقة أو موقعًا على الخريطة.",
  },
  border: {
    heading: "العبور في أبو سمرة وسلوى",
    paragraphs: [
      "على بعد نحو 100 كم من الدوحة تغادر قطر من أبو سمرة وتدخل السعودية من سلوى: الخروج القطري أولًا، ثم الجوازات والجمارك السعودية.",
      "في خيار السيارة نفسها يعبر سائقك معك. وفي خيار تبديل السيارة تكمل إلى الرياض في سيارة ثانية بعد الحدود. تعتمد مدة العبور على الازدحام والموظفين المناوبين، لذلك لا نَعِد بوقت محدد.",
    ],
  },
  documents: {
    heading: "مستندات دخول السعودية",
    items: [
      "جواز سفر ساري لكل راكب بمن فيهم الأطفال",
      "إذن دخول السعودية إذا كانت جنسيتك تحتاجه: تحقق عبر منصة التأشيرات السعودية",
      "المقيمون في السعودية العائدون إليها: الإقامة وتأشيرة عودة سارية",
      "أي شيء يلزم الإفصاح عنه في الجمارك السعودية",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية" },
      { href: "https://zatca.gov.sa/en/", label: "هيئة الزكاة والضريبة والجمارك" },
      { href: "https://portal.moi.gov.qa", label: "وزارة الداخلية القطرية" },
    ],
    note: "قرارات الدخول تعود إلى السلطات القطرية والسعودية. تحقق من القواعد الخاصة بجنسيتك قبل السفر.",
  },
  tips: [
    { title: "توقف عند الطلب", text: "للصلاة أو الطعام أو الوقود أو الراحة متى احتجت." },
    { title: "يوم واحد دون مبيت", text: "نقود مباشرة حتى الرياض." },
    { title: "في أي ساعة", text: "نعمل على مدار الساعة." },
    { title: "مسافر من مطار الرياض؟", text: "يبعد مطار الملك خالد الدولي نحو 578 كم عن وسط الدوحة؛ اترك هامشًا كبيرًا للحدود." },
  ],
  ret: {
    heading: "عائد إلى الدوحة؟",
    text: "الرحلة من الرياض إلى الدوحة بالخيارين نفسيهما.",
    href: "/routes/riyadh-to-doha",
    label: "من الرياض إلى الدوحة",
  },
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الدوحة، والعنوان في الرياض، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر الخيار", text: "تبديل السيارة عند الحدود، أو السيارة نفسها طوال الطريق." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، ويبدأ من 1,500 ريال." },
    { title: "انطلق", text: "يستلمك سائقك في الدوحة في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: {
    heading: "احجز سيارتك من الدوحة إلى الرياض",
    text: "أرسل مكان الاستلام في الدوحة والعنوان في الرياض والتاريخ وعدد الركاب والخيار الذي تفضله، ونرد عليك بالسعر.",
  },
};

export const Q2R_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدوحة إلى الرياض؟", answer: "يبدأ من 1,500 ريال إذا اخترت تبديل السيارة عند الحدود، ومن 2,500 ريال للسيارة نفسها من الدوحة حتى الرياض. الأسعار للاتجاه الواحد وللسيارة كاملة لا للشخص، ونؤكد السعر النهائي عند الحجز." },
  { question: "كم المسافة بين الدوحة والرياض بالسيارة؟", answer: "نحو 584 كم من وسط الدوحة إلى وسط الرياض، وقرابة 6 ساعات ونصف من القيادة إضافة إلى وقت الحدود. يبعد منفذ أبو سمرة ـ سلوى نحو 100 كم عن الدوحة." },
  { question: "هل يجب أن أغيّر السيارة عند الحدود؟", answer: "فقط إذا اخترت ذلك. تبديل السيارة أقل سعرًا، والبقاء في السيارة نفسها من الدوحة إلى الرياض أعلى سعرًا." },
  { question: "من أي منفذ تعبرون؟", answer: "أبو سمرة على الجانب القطري وسلوى على الجانب السعودي، وهما المنفذ البري بين قطر والسعودية." },
  { question: "كم يستغرق عبور الحدود؟", answer: "يعتمد على الازدحام والموظفين المناوبين، لذلك لا نستطيع الوعد بوقت محدد." },
  { question: "ما المستندات المطلوبة لدخول السعودية؟", answer: "جواز سفر ساري لكل راكب وأي إذن دخول إلى السعودية تحتاجه جنسيتك؛ تحقق عبر منصة التأشيرات السعودية. ويحتاج المقيمون في السعودية إلى الإقامة وتأشيرة عودة سارية." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 578 كم عن وسط الدوحة، أي قرابة 6 ساعات ونصف من القيادة إضافة إلى الحدود. اترك هامشًا واسعًا قبل رحلتك." },
  { question: "أي الخيارين يناسب العائلة؟", answer: "خيار السيارة نفسها: سيارة بحجم جي إم سي يوكن تتسع لسبعة ركاب، وتبقى حقائبك في السيارة طوال الطريق." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم، حيث تحتاج. لا نوفر رحلات تتضمن المبيت." },
  { question: "هل توفرون الرحلة من الرياض إلى الدوحة أيضًا؟", answer: "نعم، بالخيارين نفسيهما." },
];
