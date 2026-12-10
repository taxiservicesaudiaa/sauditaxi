import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-to-doha and its Arabic page — copy for components/routes/RiyadhDohaRouteView.tsx
 * (rebuilt 10 Dec 2026).
 *
 * OWNER-CONFIRMED (10 Dec 2026): two options, priced differently: change cars at the border, from
 * 1,500 SAR (sheet column: mid-size SUV, Toyota Fortuner class), or the same car all the way to Doha,
 * from 2,500 SAR (sheet column: full-size SUV, GMC Yukon class). Starting prices for the whole car.
 * 24/7, stops wherever the client asks, no overnight stays (owner operations).
 * NOT stated: where exactly at the border the car change happens, waiting at the border, what is
 * included (toll, Qatar insurance or permits), crossing times, Qatar entry help.
 *
 * Routing (OSRM, 10 Dec 2026) from central Riyadh (24.7136, 46.6753):
 *   Souq Waqif / Corniche 582.7 km 388 min · Education City 582.7 km 392 min · West Bay 587.6 km 392 min ·
 *   Hamad International Airport 591.6 km 399 min · The Pearl 595.3 km 398 min · Al Wakrah 595.4 km 400 min ·
 *   Lusail 599.0 km 403 min. Along the line: Al-Ahsa (Hofuf) area ≈330 km, Saudi border at Salwa ≈480 km,
 *   Abu Samra (Qatar side) ≈485 km, central Doha ≈583 km. Roads: east out of Riyadh, across the desert
 *   towards Al-Ahsa, then the Hofuf–Salwa road (Highway 615); Salwa Road into Doha.
 * Facts: Salwa (Saudi side) / Abu Samra (Qatar side) — data/qatar-border-page.ts, Wikipedia "Abu Samra",
 *   "Qatar–Saudi Arabia border". Official sources: portal.moi.gov.qa, hayya.qa, visitqatar.com, zatca.gov.sa.
 */

export const R2Q_PATH = "/routes/riyadh-to-doha";
export const R2Q_REVIEWED = "2026-12-10";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const R2Q_PHOTOS = {
  hero: {
    src: "/images/qatar/doha-west-bay-from-corniche.webp",
    alt: "The West Bay towers of Doha seen across the water from the Corniche, with small boats moored along the promenade in the foreground",
    caption: "Doha's West Bay skyline from the Corniche",
    w: 1600,
    h: 1040,
    credit: { title: "Doha Corniche Skyline View 2", author: "Zairon", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", source: commons("Doha Corniche Skyline View 2.jpg") },
  },
  road: {
    src: "/images/qatar-border/desert-highway-route-10.webp",
    alt: "An empty dual-carriageway highway running straight through flat sandy desert under a clear blue sky, with a green Route 10 marker post beside the road",
    caption: "Desert highway in eastern Saudi Arabia, on the way to the border",
    w: 1600,
    h: 1000,
    credit: { title: "2 - Road 10 to Riyadh", author: "Slayym", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("2 - Road 10 to Riyadh.jpg") },
  },
  gulf: {
    src: "/images/qatar-border/gulf-of-salwa.webp",
    alt: "Calm, hazy water with low rocky outcrops and a flat desert shore beyond, where Qatar and Saudi Arabia meet",
    caption: "Where Saudi Arabia and Qatar meet, near the land border",
    w: 1600,
    h: 1067,
    credit: { title: "Water separating Qatar and Saudi Arabia", author: "Christine und Hagen Graf", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Water separating Qatar and Saudi Arabia.jpg") },
  },
};

export const R2Q = {
  h1: "Riyadh to Doha Private Transfer",
  kicker: "Cross-border private transfer · Riyadh → Doha",
  summary:
    "A private car from Riyadh to Doha by road: about 583 km and 6½ hours of driving plus the Salwa border. Two ways to travel: change cars at the border from 1,500 SAR, or stay in the same car all the way to Doha from 2,500 SAR. Prices are for the whole car.",
  intro:
    "Choose how you cross: switch to a second car at the Salwa border, or keep one car and one driver from your door in Riyadh to your address in Doha. Either way it's private, and we run 24/7.",
  answer: {
    title: "The short answer",
    points: [
      { k: "Distance", v: "≈583 km to central Doha" },
      { k: "Driving", v: "about 6½ hours + the border" },
      { k: "Change cars at the border", v: "from 1,500 SAR" },
      { k: "Same car to Doha", v: "from 2,500 SAR" },
    ],
  },
  options: {
    heading: "Two ways to cross",
    intro: "Both are private cars booked for you alone. The difference is what happens at the border.",
    items: [
      {
        tag: "Option 1",
        title: "Change cars at the border",
        price: "1,500",
        car: "Toyota Fortuner or similar · up to 5 passengers",
        points: ["Our car drives you from Riyadh to the Salwa border", "After the border you carry on to Doha in a second car", "The lower of the two prices"],
        who: "Suits travellers with light luggage who want the lower fare.",
      },
      {
        tag: "Option 2",
        title: "Same car all the way",
        price: "2,500",
        car: "GMC Yukon or similar · up to 7 passengers",
        points: ["One driver and one car from your door in Riyadh to your address in Doha", "No moving bags between cars at the border", "More room for families and luggage"],
        who: "Suits families, people with lots of luggage, or anyone who'd rather not change cars.",
      },
    ],
    note: "Need a bigger or different car for either option? Ask us and we'll arrange it if we can.",
  },
  road: {
    heading: "The 583 km in three parts",
    parts: [
      { km: "≈330 km", title: "Riyadh to Al-Ahsa", text: "East out of the capital and across the desert towards Al-Ahsa (Hofuf)." },
      { km: "≈150 km", title: "Al-Ahsa to the Salwa border", text: "The Hofuf–Salwa road to the Saudi border post at Salwa, about 480 km from Riyadh." },
      { km: "≈100 km", title: "Abu Samra to Doha", text: "From Abu Samra on the Qatari side, Salwa Road runs into Doha." },
    ],
  },
  destinations: {
    heading: "Where are you going in Doha?",
    intro: "Road distance from central Riyadh and normal driving time. Add your time at the border.",
    items: [
      { name: "Souq Waqif & the Corniche", km: "≈583 km", time: "about 6 h 30" },
      { name: "Education City", km: "≈583 km", time: "about 6 h 30" },
      { name: "West Bay", km: "≈588 km", time: "about 6 h 30" },
      { name: "Hamad International Airport", km: "≈592 km", time: "about 6 h 40" },
      { name: "The Pearl", km: "≈595 km", time: "about 6 h 40" },
      { name: "Al Wakrah", km: "≈595 km", time: "about 6 h 40" },
      { name: "Lusail", km: "≈599 km", time: "about 6 h 45" },
    ],
  },
  border: {
    heading: "At Salwa and Abu Samra",
    paragraphs: [
      "Salwa is the Saudi side of the land border with Qatar and Abu Samra the Qatari side. You go through Saudi exit first, then Qatari entry and customs.",
      "With the same-car option your driver crosses with you. With the car-change option you continue to Doha in a second car after the border. Time at the border depends on traffic and the officers on duty, so we don't promise a crossing time.",
    ],
  },
  documents: {
    heading: "Documents to carry",
    items: [
      "A valid passport for every passenger, children included",
      "Qatar entry permission if your nationality needs it: check Hayya or Visit Qatar before you travel",
      "Saudi residents: your Iqama and valid exit and re-entry permission",
      "Anything you need to declare at customs",
    ],
    sources: [
      { href: "https://www.hayya.qa", label: "Hayya (Qatar visas and entry)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "Visit Qatar visa check" },
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Qatari authorities. Check the rules for your nationality before you travel.",
  },
  day: {
    heading: "A long day on the road",
    points: [
      { title: "Stops when you ask", text: "Prayer, food, fuel or a rest: tell the driver." },
      { title: "A one-day trip", text: "We drive straight through; we don't provide overnight stays." },
      { title: "Early starts", text: "We work 24/7, so you can leave before dawn." },
      { title: "Tell us who's coming", text: "Passengers, suitcases and any child seats, so we send the right car." },
    ],
  },
  ret: {
    heading: "Coming back from Doha",
    text: "Doha to Riyadh works the same way, with the same two options: change cars at the border or keep one car all the way.",
    href: "/routes/doha-to-riyadh",
    label: "Doha to Riyadh",
  },
  border2: {
    heading: "Only going as far as the border?",
    text: "We also drive from Riyadh to the Saudi side of the Salwa crossing.",
    href: "/routes/riyadh-to-qatar-border",
    label: "Riyadh to the Qatar border",
  },
  steps: [
    { title: "Send the trip", text: "Riyadh pickup, Doha address, date, passengers and bags." },
    { title: "Pick your option", text: "Change cars at the border, or the same car all the way." },
    { title: "Get the price", text: "We confirm the car and your price, from 1,500 SAR." },
    { title: "Travel", text: "Your driver collects you at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Riyadh to Doha Car",
    text: "Send your Riyadh pickup, Doha address, date, number of passengers and which option you'd like. We reply with your price.",
  },
};

export const R2Q_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Doha?", answer: "From 1,500 SAR if you change cars at the Salwa border, or from 2,500 SAR to stay in the same car all the way to Doha. Prices are one way for the whole car, not per person, and we confirm the exact price when you book." },
  { question: "Do I have to change cars at the border?", answer: "Only if you choose that option. Changing cars at the border costs less; keeping the same car and driver from Riyadh to Doha costs more." },
  { question: "How far is Riyadh from Doha by road?", answer: "About 583 km from central Riyadh to central Doha, around 6½ hours of driving plus time at the border. The Salwa border is about 480 km from Riyadh." },
  { question: "Which border do you cross?", answer: "Salwa on the Saudi side and Abu Samra on the Qatari side, the land border between Saudi Arabia and Qatar." },
  { question: "How long does the border take?", answer: "It depends on traffic and the officers on duty, so we can't promise a time." },
  { question: "What documents do I need for Qatar?", answer: "A valid passport for every passenger and any Qatar entry permission your nationality needs; check Hayya or Visit Qatar before you travel. Saudi residents should also carry their Iqama and valid exit and re-entry permission." },
  { question: "Which option suits a family?", answer: "The same-car option: a GMC Yukon-size car for up to 7 passengers, and no moving bags between cars at the border." },
  { question: "Can we stop on the way?", answer: "Yes, wherever you need. We don't provide overnight stays." },
  { question: "Can I leave very early in the morning?", answer: "Yes. We work 24/7." },
  { question: "Can you take me to Hamad International Airport?", answer: "Yes. It's about 592 km from central Riyadh, roughly 6 hours 40 minutes of driving plus the border. Leave a generous margin before your flight." },
  { question: "Do you also drive from Doha to Riyadh?", answer: "Yes, with the same two options: change cars at the border, or the same car all the way." },
];

/** Interface labels for RiyadhDohaRouteView, per locale. */
export const R2Q_UI = {
  seePrices: "See both options",
  whatsapp: "WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Doha. Option (car change at the border / same car all the way):",
  waLabel: "Prefer WhatsApp?",
  from: "from",
  sar: "SAR",
  k: { options: "Your options", fares: "Cars", route: "The route", drop: "Drop-off", border: "The border", day: "On the day", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Doha questions",
  chips: [
    { href: "/border-transfers/qatar-border", label: "Qatar border guide" },
    { href: "/distance/riyadh-to-doha-distance", label: "Riyadh to Doha distance" },
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/border-transfers", label: "All border transfers" },
  ],
  form: { serviceType: "Cross-border Transfer", route: "Riyadh to Doha", pickup: "Riyadh", dropoff: "Doha", message: "Option (car change or same car), your Riyadh address, Doha address, bags, child seats" },
};

export const R2Q_UI_AR: typeof R2Q_UI = {
  seePrices: "شاهد الخيارين",
  whatsapp: "واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى الدوحة. الخيار (تبديل السيارة عند الحدود / السيارة نفسها طوال الطريق):",
  waLabel: "تفضّل واتساب؟",
  from: "يبدأ من",
  sar: "ريال",
  k: { options: "خياراتك", fares: "السيارات", route: "الطريق", drop: "الوصول", border: "الحدود", day: "يوم الرحلة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى الدوحة",
  chips: [
    { href: "/border-transfers/qatar-border", label: "دليل الحدود القطرية" },
    { href: "/distance/riyadh-to-doha-distance", label: "المسافة من الرياض إلى الدوحة" },
    { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    { href: "/border-transfers", label: "كل رحلات النقل عبر الحدود" },
  ],
  form: { serviceType: "نقل عبر الحدود", route: "Riyadh to Doha", pickup: "Riyadh", dropoff: "Doha", message: "الخيار (تبديل السيارة أو السيارة نفسها)، عنوانك في الرياض، العنوان في الدوحة، الحقائب، مقاعد الأطفال" },
};

export const R2Q_PHOTOS_AR: typeof R2Q_PHOTOS = {
  hero: { ...R2Q_PHOTOS.hero, alt: "أبراج الخليج الغربي في الدوحة عبر المياه من الكورنيش، وقوارب صغيرة راسية على الممشى في المقدمة", caption: "أفق الخليج الغربي في الدوحة من الكورنيش" },
  road: { ...R2Q_PHOTOS.road, alt: "طريق سريع مزدوج خالٍ يمتد مستقيمًا عبر صحراء رملية مستوية تحت سماء زرقاء صافية، وبجانبه علامة الطريق رقم 10", caption: "طريق صحراوي في شرق السعودية في الطريق إلى الحدود" },
  gulf: { ...R2Q_PHOTOS.gulf, alt: "مياه هادئة ضبابية مع صخور منخفضة وساحل صحراوي مستوٍ في الخلفية حيث تلتقي قطر والسعودية", caption: "حيث تلتقي السعودية وقطر، قرب الحدود البرية" },
};

export const R2Q_AR: typeof R2Q = {
  h1: "نقل خاص من الرياض إلى الدوحة",
  kicker: "نقل خاص عبر الحدود · الرياض ← الدوحة",
  summary:
    "سيارة خاصة من الرياض إلى الدوحة برًا: نحو 583 كم وقرابة 6 ساعات ونصف من القيادة إضافة إلى منفذ سلوى. طريقتان للسفر: تبديل السيارة عند الحدود بسعر يبدأ من 1,500 ريال، أو البقاء في السيارة نفسها حتى الدوحة بسعر يبدأ من 2,500 ريال. الأسعار للسيارة كاملة.",
  intro:
    "اختر طريقة العبور: الانتقال إلى سيارة ثانية عند منفذ سلوى، أو البقاء مع سيارة واحدة وسائق واحد من بابك في الرياض حتى عنوانك في الدوحة. في الحالتين الرحلة خاصة، ونعمل على مدار الساعة.",
  answer: {
    title: "الجواب باختصار",
    points: [
      { k: "المسافة", v: "نحو 583 كم إلى وسط الدوحة" },
      { k: "القيادة", v: "نحو 6 ساعات ونصف + الحدود" },
      { k: "تبديل السيارة عند الحدود", v: "من 1,500 ريال" },
      { k: "السيارة نفسها حتى الدوحة", v: "من 2,500 ريال" },
    ],
  },
  options: {
    heading: "طريقتان للعبور",
    intro: "كلاهما سيارة خاصة محجوزة لك وحدك. الفرق فيما يحدث عند الحدود.",
    items: [
      {
        tag: "الخيار 1",
        title: "تبديل السيارة عند الحدود",
        price: "1,500",
        car: "تويوتا فورتشنر أو ما يماثلها · حتى 5 ركاب",
        points: ["توصلك سيارتنا من الرياض إلى منفذ سلوى", "بعد الحدود تكمل الطريق إلى الدوحة في سيارة ثانية", "الأقل سعرًا بين الخيارين"],
        who: "يناسب المسافرين بأمتعة خفيفة الراغبين في السعر الأقل.",
      },
      {
        tag: "الخيار 2",
        title: "السيارة نفسها طوال الطريق",
        price: "2,500",
        car: "جي إم سي يوكن أو ما يماثلها · حتى 7 ركاب",
        points: ["سائق واحد وسيارة واحدة من بابك في الرياض إلى عنوانك في الدوحة", "لا نقل للحقائب بين السيارات عند الحدود", "مساحة أكبر للعائلات والأمتعة"],
        who: "يناسب العائلات وأصحاب الأمتعة الكثيرة ومن لا يرغب في تبديل السيارة.",
      },
    ],
    note: "تحتاج سيارة أكبر أو مختلفة لأي من الخيارين؟ اسألنا ونرتبها إن أمكن.",
  },
  road: {
    heading: "الـ583 كم على ثلاث مراحل",
    parts: [
      { km: "نحو 330 كم", title: "من الرياض إلى الأحساء", text: "شرقًا من العاصمة عبر الصحراء نحو الأحساء (الهفوف)." },
      { km: "نحو 150 كم", title: "من الأحساء إلى منفذ سلوى", text: "طريق الهفوف ـ سلوى حتى المنفذ السعودي في سلوى، على بعد نحو 480 كم من الرياض." },
      { km: "نحو 100 كم", title: "من أبو سمرة إلى الدوحة", text: "من أبو سمرة على الجانب القطري يمتد طريق سلوى إلى الدوحة." },
    ],
  },
  destinations: {
    heading: "إلى أين في الدوحة؟",
    intro: "المسافة بالطريق من وسط الرياض ومدة القيادة المعتادة. أضف وقت الحدود.",
    items: [
      { name: "سوق واقف والكورنيش", km: "نحو 583 كم", time: "نحو 6 س 30 د" },
      { name: "المدينة التعليمية", km: "نحو 583 كم", time: "نحو 6 س 30 د" },
      { name: "الخليج الغربي", km: "نحو 588 كم", time: "نحو 6 س 30 د" },
      { name: "مطار حمد الدولي", km: "نحو 592 كم", time: "نحو 6 س 40 د" },
      { name: "اللؤلؤة", km: "نحو 595 كم", time: "نحو 6 س 40 د" },
      { name: "الوكرة", km: "نحو 595 كم", time: "نحو 6 س 40 د" },
      { name: "لوسيل", km: "نحو 599 كم", time: "نحو 6 س 45 د" },
    ],
  },
  border: {
    heading: "في سلوى وأبو سمرة",
    paragraphs: [
      "سلوى هي الجانب السعودي من الحدود البرية مع قطر، وأبو سمرة هي الجانب القطري. تمر أولًا بإجراءات الخروج السعودية، ثم الدخول والجمارك القطرية.",
      "في خيار السيارة نفسها يعبر سائقك معك. وفي خيار تبديل السيارة تكمل إلى الدوحة في سيارة ثانية بعد الحدود. تعتمد مدة العبور على الازدحام والموظفين المناوبين، لذلك لا نَعِد بوقت محدد.",
    ],
  },
  documents: {
    heading: "المستندات المطلوبة",
    items: [
      "جواز سفر ساري لكل راكب بمن فيهم الأطفال",
      "إذن دخول قطر إذا كانت جنسيتك تحتاجه: تحقق عبر منصة هيّا أو موقع زوروا قطر قبل السفر",
      "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة سارية",
      "أي شيء يلزم الإفصاح عنه في الجمارك",
    ],
    sources: [
      { href: "https://www.hayya.qa", label: "منصة هيّا (تأشيرات قطر والدخول)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "متطلبات التأشيرة من زوروا قطر" },
      { href: "https://portal.moi.gov.qa", label: "وزارة الداخلية القطرية" },
      { href: "https://zatca.gov.sa/en/", label: "هيئة الزكاة والضريبة والجمارك" },
    ],
    note: "قرارات الدخول تعود إلى السلطات السعودية والقطرية. تحقق من القواعد الخاصة بجنسيتك قبل السفر.",
  },
  day: {
    heading: "يوم طويل على الطريق",
    points: [
      { title: "توقف عند الطلب", text: "للصلاة أو الطعام أو الوقود أو الراحة: أخبر السائق." },
      { title: "رحلة في يوم واحد", text: "نقود مباشرة دون مبيت؛ لا نوفر رحلات تتضمن المبيت." },
      { title: "انطلاق مبكر", text: "نعمل على مدار الساعة، فيمكنك الانطلاق قبل الفجر." },
      { title: "أخبرنا بالمسافرين", text: "عدد الركاب والحقائب وأي مقاعد أطفال، لنرسل السيارة المناسبة." },
    ],
  },
  ret: {
    heading: "العودة من الدوحة",
    text: "الرحلة من الدوحة إلى الرياض بالطريقة نفسها وبالخيارين نفسيهما: تبديل السيارة عند الحدود أو سيارة واحدة طوال الطريق.",
    href: "/routes/doha-to-riyadh",
    label: "من الدوحة إلى الرياض",
  },
  border2: {
    heading: "تريد الوصول إلى الحدود فقط؟",
    text: "نوصلك أيضًا من الرياض إلى الجانب السعودي من منفذ سلوى.",
    href: "/routes/riyadh-to-qatar-border",
    label: "من الرياض إلى الحدود القطرية",
  },
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الرياض، والعنوان في الدوحة، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر الخيار", text: "تبديل السيارة عند الحدود، أو السيارة نفسها طوال الطريق." },
    { title: "استلم السعر", text: "نؤكد لك السيارة والسعر، ويبدأ من 1,500 ريال." },
    { title: "انطلق", text: "يستلمك سائقك في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: {
    heading: "احجز سيارتك من الرياض إلى الدوحة",
    text: "أرسل مكان الاستلام في الرياض والعنوان في الدوحة والتاريخ وعدد الركاب والخيار الذي تفضله، ونرد عليك بالسعر.",
  },
};

export const R2Q_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى الدوحة؟", answer: "يبدأ من 1,500 ريال إذا اخترت تبديل السيارة عند منفذ سلوى، ومن 2,500 ريال للبقاء في السيارة نفسها حتى الدوحة. الأسعار للاتجاه الواحد وللسيارة كاملة لا للشخص، ونؤكد لك السعر النهائي عند الحجز." },
  { question: "هل يجب أن أغيّر السيارة عند الحدود؟", answer: "فقط إذا اخترت ذلك. تبديل السيارة عند الحدود أقل سعرًا، والبقاء مع السيارة والسائق نفسهما من الرياض إلى الدوحة أعلى سعرًا." },
  { question: "كم المسافة بين الرياض والدوحة بالسيارة؟", answer: "نحو 583 كم من وسط الرياض إلى وسط الدوحة، وقرابة 6 ساعات ونصف من القيادة إضافة إلى وقت الحدود. يبعد منفذ سلوى نحو 480 كم عن الرياض." },
  { question: "من أي منفذ تعبرون؟", answer: "سلوى على الجانب السعودي وأبو سمرة على الجانب القطري، وهما المنفذ البري بين السعودية وقطر." },
  { question: "كم يستغرق عبور الحدود؟", answer: "يعتمد على الازدحام والموظفين المناوبين، لذلك لا نستطيع الوعد بوقت محدد." },
  { question: "ما المستندات المطلوبة لدخول قطر؟", answer: "جواز سفر ساري لكل راكب وأي إذن دخول إلى قطر تحتاجه جنسيتك؛ تحقق عبر منصة هيّا أو موقع زوروا قطر قبل السفر. وعلى المقيمين في السعودية حمل الإقامة وتأشيرة خروج وعودة سارية." },
  { question: "أي الخيارين يناسب العائلة؟", answer: "خيار السيارة نفسها: سيارة بحجم جي إم سي يوكن تتسع لسبعة ركاب، ولا نقل للحقائب بين السيارات عند الحدود." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم، حيث تحتاج. لا نوفر رحلات تتضمن المبيت." },
  { question: "هل يمكن الانطلاق في الصباح الباكر جدًا؟", answer: "نعم. نعمل على مدار الساعة." },
  { question: "هل توصلونني إلى مطار حمد الدولي؟", answer: "نعم. يبعد نحو 592 كم عن وسط الرياض، أي قرابة 6 ساعات و40 دقيقة من القيادة إضافة إلى الحدود. اترك هامشًا واسعًا قبل رحلتك." },
  { question: "هل توفرون الرحلة من الدوحة إلى الرياض أيضًا؟", answer: "نعم، بالخيارين نفسيهما: تبديل السيارة عند الحدود، أو السيارة نفسها طوال الطريق." },
];
