import type { Faq } from "@/data/faqs";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";

/**
 * /routes/dammam-to-kuwait-airport and its Arabic page — copy for components/routes/DammamKwiRouteView.tsx
 * (rebuilt 11 Dec 2026). Angle: catching a flight at Kuwait International Airport (KWI) from the Eastern
 * Province: planning around the flight, which terminal, the road up Highway 95 and the Al Khafji crossing.
 * The sister page /routes/dammam-to-kuwait-city (data/dammam-to-kuwait-city-route.ts) covers districts across
 * Kuwait and arriving in the city; FAQs do not repeat.
 *
 * OWNER (11 Dec 2026): Dammam → Kuwait Airport from SAR 500 (sedan, Toyota Camry or similar) and SAR 1,200
 * (GMC Yukon), the SAME CAR all the way (no change at the border). Inclusions as Riyadh–Kuwait: fuel, tolls,
 * the car's cross-border insurance, vehicle-side border help, luggage help, no-charge waiting if the border is
 * slow; pay the driver at the end in KD or SAR. Starting prices for the whole car; other cars on request.
 * 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu.
 * NOT stated: crossing times, a time to leave before a flight, flight tracking, meet-and-greet.
 * Routing (OSRM, 11 Dec 2026), road km to KWI Terminal 1: central Dammam 407.7 (266 min) · King Fahd
 *   International Airport (DMM) 393.2 · Khobar 425.7 · Jubail 344.5. Central Dammam → Jubail 84 km →
 *   Al Khafji 298 km → Saudi exit post ≈310 km → KWI ≈408 km. Saudi border → KWI ≈106 km.
 * KWI (en.wikipedia, Dec 2026): Farwaniya Governorate, 15.5 km south of central Kuwait City; Terminal 1 serves
 *   all airlines except Kuwait Airways (Terminal 4) and Jazeera Airways (Terminal 5). Both countries UTC+3.
 */

export const DKA_PATH = "/routes/dammam-to-kuwait-airport";
export const DKA_REVIEWED = "2026-12-11";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

/** Kuwait International Airport photos (Wikimedia Commons), credited on /image-credits. */
export const KWI_PHOTOS = {
  t4: {
    src: "/images/kuwait/kuwait-airport-terminal-4.webp",
    alt: "Terminal 4 at Kuwait International Airport: a long glass front under a sharp black roof, with a Kuwait Airways plane printed on the glass and an empty road in front",
    caption: "Terminal 4, Kuwait International Airport",
    w: 1080,
    h: 745,
    credit: { title: "مبنى الركاب 4 مطار الكويت الدولي", author: "Faisalalserbel", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("مبنى الركاب 4 مطار الكويت الدولي.jpg") },
  },
  hall: {
    src: "/images/kuwait/kuwait-airport-terminal-1-hall.webp",
    alt: "The main hall of Terminal 1 at Kuwait International Airport, with white columns, a lattice roof and shops along the upper level",
    caption: "The main hall, Terminal 1",
    w: 757,
    h: 530,
    credit: { title: "Kuwait airport", author: "MuLaN", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Kuwait airport.jpg") },
  },
};

export const DKA_PHOTOS = {
  hero: KWI_PHOTOS.t4,
  hall: KWI_PHOTOS.hall,
  dammam: D2B_PHOTOS.hero,
  dmm: BATHA_PHOTOS.airport,
  jubail: JUBAIL_PHOTOS.aerial,
  road: KUWAIT_PHOTOS.gulfRoad,
};

export const DKA = {
  h1: "Dammam to Kuwait Airport Transfer",
  kicker: "Eastern Province → KWI · same car to the terminal",
  summary:
    "A private car from Dammam to Kuwait International Airport (KWI): about 408 km, roughly 4½ hours of driving plus the Al Khafji–Nuwaiseeb border. The same car takes you to your terminal, from SAR 500 for a sedan or SAR 1,200 for a GMC Yukon, fuel, tolls and the car's cross-border insurance included.",
  intro:
    "Flying out of Kuwait? We collect you in Dammam, Khobar, Jubail or at King Fahd International Airport and drive you to the right terminal at KWI in the same car, through the Al Khafji border.",
  board: [
    { k: "From", v: "Dammam" },
    { k: "To", v: "Kuwait Airport (KWI)" },
    { k: "Road", v: "≈408 km" },
    { k: "Driving", v: "about 4½ h + border" },
    { k: "Car", v: "same car, no change" },
  ],
  price: { label: "From", value: "SAR 500", note: "sedan · SUV from SAR 1,200" },
  formTitle: "Get your Kuwait Airport price",
  plan: {
    heading: "Plan the trip around your flight",
    intro: "Three things decide when you should leave. Tell us your flight time and we'll suggest a pickup time.",
    box: "Send your flight number and departure time on WhatsApp. We work back from it and suggest when to collect you.",
    items: [
      { title: "The drive", v: "about 4½ hours", text: "From central Dammam to the terminal, without stops. Add time for any prayer, food or rest stops you'd like." },
      { title: "The border", v: "varies", text: "Saudi exit at Al Khafji, then Kuwaiti entry at Nuwaiseeb. Nobody can promise how long it takes on a given day; weekends and holidays are usually busier." },
      { title: "Check-in", v: "your airline", text: "Your airline sets its own check-in and bag-drop closing times. Check them on your booking." },
    ],
  },
  terminals: {
    heading: "Which terminal?",
    intro: "Kuwait International Airport is in Farwaniya, about 15 km south of Kuwait City. Tell us your airline and we drop you at the right door.",
    items: [
      { t: "Terminal 1", who: "Most airlines", text: "The main terminal, used by every airline except Kuwait Airways and Jazeera Airways." },
      { t: "Terminal 4", who: "Kuwait Airways", text: "Kuwait Airways flights use their own terminal." },
      { t: "Terminal 5", who: "Jazeera Airways", text: "Jazeera Airways flights leave from Terminal 5." },
    ],
    note: "Terminal use can change. Check your booking for the terminal on your travel day.",
  },
  road: {
    heading: "Dammam to the terminal",
    stops: [
      { km: "0", title: "Dammam", text: "Pickup at your door" },
      { km: "≈84", title: "Jubail", text: "North on Highway 95" },
      { km: "≈298", title: "Al Khafji", text: "Last Saudi town" },
      { km: "≈310", title: "The border", text: "Al Khafji → Nuwaiseeb" },
      { km: "≈408", title: "KWI", text: "Your terminal" },
    ],
  },
  pickups: {
    heading: "Pickup anywhere in the Eastern Province",
    intro: "Road distance to Kuwait International Airport (Terminal 1).",
    items: [
      { name: "Jubail", km: "≈345 km" },
      { name: "King Fahd International Airport (DMM)", km: "≈393 km" },
      { name: "Central Dammam", km: "≈408 km" },
      { name: "Khobar", km: "≈426 km" },
    ],
    note: "Dhahran, Qatif, Saihat and Ras Tanura too: send us your address.",
  },
  included: {
    heading: "In the fare",
    items: [
      "The whole car for your group, one driver from door to terminal",
      "Fuel and road tolls",
      "The car's cross-border insurance",
      "Help at the border with the car's papers and checks",
      "Help with your luggage",
      "Waiting at no charge if the border is slow",
    ],
    pay: "Pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals.",
  },
  bring: {
    heading: "What you bring",
    items: [
      "A valid passport for every traveller, children included",
      "Any Kuwait visa your nationality needs",
      "Saudi residents: Iqama and an exit/re-entry visa if you're coming back",
      "Your flight details and the airline you're flying with",
    ],
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "Kuwait Visa Portal (Ministry of Interior)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
    ],
    note: "Entry decisions belong to the Saudi and Kuwaiti authorities. We don't promise a crossing time.",
  },
  related:
    "Going to an address in Kuwait instead? See [Dammam to Kuwait City](/routes/dammam-to-kuwait-city). Landing at KWI and heading home? [Kuwait Airport to Dammam](/routes/kuwait-airport-to-dammam) is the return trip. Our [Kuwait border guide](/border-transfers/kuwait-border) explains the Al Khafji crossing, and from Riyadh there's [Riyadh to Kuwait](/routes/riyadh-to-kuwait-city). For trips around the Eastern Province, see [Dammam taxi](/taxi-service/dammam).",
  steps: [
    { title: "Send your flight", text: "Pickup address, flight time, airline, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, a GMC Yukon for up to 7, or ask for another car." },
    { title: "Get the price", text: "We confirm your car, pickup time and price, from SAR 500." },
    { title: "Travel", text: "Same car to your terminal. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Car to Kuwait Airport", text: "Send your pickup address, flight time, airline, number of passengers and bags. We reply with your car, pickup time and price." },
};

export const DKA_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Kuwait Airport?", answer: "From SAR 500 for a sedan (up to 3 passengers) or SAR 1,200 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "Do I stay in the same car to the airport?", answer: "Yes. The same car and driver take you from your pickup in the Eastern Province through the border to your terminal at KWI." },
  { question: "How far is Kuwait Airport from Dammam?", answer: "About 408 km by road from central Dammam to Terminal 1, roughly 4½ hours of driving plus time at the border." },
  { question: "When should I leave Dammam for my flight?", answer: "Allow for about 4½ hours of driving, the border, any stops you want and your airline's check-in time. Send us your flight time and we'll suggest a pickup time." },
  { question: "Which terminal will you drop me at?", answer: "The one your airline uses: Terminal 4 for Kuwait Airways, Terminal 5 for Jazeera Airways and Terminal 1 for most other airlines. Check your booking on the day." },
  { question: "Can you collect me from Dammam airport (DMM)?", answer: "Yes. King Fahd International Airport is about 393 km from KWI by road. Send your arrival flight and we'll plan the pickup." },
  { question: "What's included in the fare?", answer: "Fuel, road tolls, the car's cross-border insurance, help with the car's papers at the border and with your luggage, and waiting at no charge if the border is slow." },
  { question: "Can I pay in Kuwaiti dinars?", answer: "Yes. You pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals." },
];

export const DKA_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Kuwait Airport (KWI). My flight time:",
  waFlight: "Send your flight on WhatsApp",
  waLabel: "Prefer WhatsApp?",
  k: { plan: "Your flight", terminals: "KWI", road: "The road", pickups: "Pickup", included: "Included", bring: "Documents", booking: "Booking", faq: "Questions", related: "Related trips" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Kuwait Airport questions",
  form: { serviceType: "Cross-border Transfer", route: "Dammam to Kuwait Airport", pickup: "Dammam", dropoff: "Kuwait Airport (KWI)", message: "Flight time and airline, your pickup address, passengers, bags, child seats" },
};

export const DKA_UI_AR: typeof DKA_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى مطار الكويت الدولي. موعد رحلتي:",
  waFlight: "أرسل رحلتك عبر واتساب",
  waLabel: "تفضّل واتساب؟",
  k: { plan: "رحلتك الجوية", terminals: "مطار الكويت", road: "الطريق", pickups: "الاستلام", included: "يشمل السعر", bring: "المستندات", booking: "الحجز", faq: "أسئلة", related: "رحلات ذات صلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى مطار الكويت",
  form: { serviceType: "نقل عبر الحدود", route: "Dammam to Kuwait Airport", pickup: "Dammam", dropoff: "Kuwait Airport (KWI)", message: "موعد الرحلة وشركة الطيران، عنوان الاستلام، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DKA_PHOTOS_AR: typeof DKA_PHOTOS = {
  hero: { ...KWI_PHOTOS.t4, alt: "المبنى رقم 4 في مطار الكويت الدولي: واجهة زجاجية طويلة تحت سقف أسود حاد، وعليها صورة طائرة للخطوط الجوية الكويتية، وطريق خالٍ أمامها", caption: "المبنى رقم 4، مطار الكويت الدولي" },
  hall: { ...KWI_PHOTOS.hall, alt: "القاعة الرئيسية في المبنى رقم 1 بمطار الكويت الدولي بأعمدتها البيضاء وسقفها الشبكي والمتاجر في الطابق العلوي", caption: "القاعة الرئيسية، المبنى رقم 1" },
  dammam: { ...DKA_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه هادئة زرقاء، ببرجها الحلزوني الأبيض والنخيل", caption: "جزيرة المرجان على كورنيش الدمام" },
  dmm: { ...DKA_PHOTOS.dmm, alt: "البهو الكبير في مبنى الركاب بمطار الملك فهد الدولي في الدمام مع السلالم المتحركة", caption: "مطار الملك فهد الدولي (DMM)" },
  jubail: { ...DKA_PHOTOS.jubail, alt: "ساحل الجبيل وجزره من نافذة طائرة فوق الخليج", caption: "ساحل الجبيل من الجو، في الطريق شمالًا" },
  road: { ...DKA_PHOTOS.road, alt: "خطوط ضوء السيارات على طريق سريع في مدينة الكويت ليلًا مع برج التحرير في الأفق", caption: "طريق سريع في الكويت ليلًا" },
};

export const DKA_AR: typeof DKA = {
  h1: "توصيل من الدمام إلى مطار الكويت الدولي",
  kicker: "المنطقة الشرقية ← مطار الكويت · السيارة نفسها حتى المبنى",
  summary:
    "سيارة خاصة من الدمام إلى مطار الكويت الدولي (KWI): نحو 408 كم، وقرابة 4 ساعات ونصف من القيادة إضافة إلى منفذ الخفجي ـ النويصيب. السيارة نفسها توصلك إلى مبنى رحلتك، يبدأ السعر من 500 ريال لسيارة سيدان أو 1,200 ريال لسيارة GMC Yukon، ويشمل الوقود والرسوم وتأمين السيارة عبر الحدود.",
  intro:
    "مسافر من الكويت؟ نستلمك في الدمام أو الخبر أو الجبيل أو من مطار الملك فهد الدولي، ونوصلك إلى المبنى الصحيح في مطار الكويت بالسيارة نفسها عبر منفذ الخفجي.",
  board: [
    { k: "من", v: "الدمام" },
    { k: "إلى", v: "مطار الكويت (KWI)" },
    { k: "الطريق", v: "نحو 408 كم" },
    { k: "القيادة", v: "نحو 4 ساعات ونصف + الحدود" },
    { k: "السيارة", v: "نفسها دون تبديل" },
  ],
  price: { label: "يبدأ من", value: "500 ريال", note: "سيدان · SUV من 1,200 ريال" },
  formTitle: "اطلب سعر رحلتك إلى مطار الكويت",
  plan: {
    heading: "خطّط للرحلة حسب موعد طيرانك",
    intro: "ثلاثة أمور تحدد موعد انطلاقك. أرسل لنا موعد رحلتك ونقترح عليك وقت الاستلام.",
    box: "أرسل رقم رحلتك وموعد المغادرة عبر واتساب، ونحسب الوقت عكسيًا ونقترح عليك موعد الاستلام.",
    items: [
      { title: "القيادة", v: "نحو 4 ساعات ونصف", text: "من وسط الدمام إلى المبنى دون توقف. أضف وقتًا لأي توقف للصلاة أو الطعام أو الراحة." },
      { title: "الحدود", v: "متغيرة", text: "الخروج من السعودية في الخفجي ثم الدخول إلى الكويت في النويصيب. لا أحد يستطيع أن يعد بمدة العبور في يوم معين، وعادة ما تكون عطلات نهاية الأسبوع والأعياد أكثر ازدحامًا." },
      { title: "إنهاء إجراءات السفر", v: "حسب شركتك", text: "لكل شركة طيران مواعيدها لإغلاق إنهاء الإجراءات وتسليم الحقائب. راجعها في حجزك." },
    ],
  },
  terminals: {
    heading: "أي مبنى؟",
    intro: "يقع مطار الكويت الدولي في محافظة الفروانية، على بعد نحو 15 كم جنوب مدينة الكويت. أخبرنا بشركة الطيران ونوصلك إلى الباب الصحيح.",
    items: [
      { t: "المبنى 1", who: "معظم شركات الطيران", text: "المبنى الرئيسي، تستخدمه كل الشركات ما عدا الخطوط الجوية الكويتية وطيران الجزيرة." },
      { t: "المبنى 4", who: "الخطوط الجوية الكويتية", text: "رحلات الخطوط الكويتية من مبناها الخاص." },
      { t: "المبنى 5", who: "طيران الجزيرة", text: "رحلات طيران الجزيرة تغادر من المبنى 5." },
    ],
    note: "قد يتغير توزيع المباني. راجع حجزك لمعرفة مبنى رحلتك يوم السفر.",
  },
  road: {
    heading: "من الدمام إلى المبنى",
    stops: [
      { km: "0", title: "الدمام", text: "الاستلام من بابك" },
      { km: "≈84", title: "الجبيل", text: "شمالًا على الطريق 95" },
      { km: "≈298", title: "الخفجي", text: "آخر مدينة سعودية" },
      { km: "≈310", title: "الحدود", text: "الخفجي ← النويصيب" },
      { km: "≈408", title: "مطار الكويت", text: "مبنى رحلتك" },
    ],
  },
  pickups: {
    heading: "نستلمك من أي مكان في المنطقة الشرقية",
    intro: "المسافة بالطريق إلى مطار الكويت الدولي (المبنى 1).",
    items: [
      { name: "الجبيل", km: "نحو 345 كم" },
      { name: "مطار الملك فهد الدولي (DMM)", km: "نحو 393 كم" },
      { name: "وسط الدمام", km: "نحو 408 كم" },
      { name: "الخبر", km: "نحو 426 كم" },
    ],
    note: "والظهران والقطيف وسيهات ورأس تنورة أيضًا: أرسل لنا عنوانك.",
  },
  included: {
    heading: "ما يشمله السعر",
    items: [
      "السيارة كاملة لمجموعتك، وسائق واحد من بابك حتى المبنى",
      "الوقود ورسوم الطرق",
      "تأمين السيارة عبر الحدود",
      "المساعدة عند الحدود في أوراق السيارة وتفتيشها",
      "المساعدة في حمل الأمتعة",
      "الانتظار دون رسوم إذا تأخر العبور",
    ],
    pay: "تدفع للسائق في نهاية الرحلة بالدينار الكويتي أو الريال السعودي.",
  },
  bring: {
    heading: "ما تحضره معك",
    items: [
      "جواز سفر ساري لكل مسافر بمن فيهم الأطفال",
      "تأشيرة الكويت إذا كانت جنسيتك تحتاجها",
      "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة إن كنت ستعود",
      "تفاصيل رحلتك الجوية وشركة الطيران",
    ],
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "بوابة تأشيرات الكويت (وزارة الداخلية)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرة الخروج والعودة)" },
    ],
    note: "قرارات الدخول بيد السلطات السعودية والكويتية. لا نعد بمدة محددة للعبور.",
  },
  related:
    "متجه إلى عنوان في الكويت بدلًا من المطار؟ اطّلع على رحلة [من الدمام إلى مدينة الكويت](/routes/dammam-to-kuwait-city). تصل إلى مطار الكويت وتعود إلى الدمام؟ رحلة [من مطار الكويت إلى الدمام](/routes/kuwait-airport-to-dammam) هي رحلة العودة. ويشرح [دليل حدود الكويت](/border-transfers/kuwait-border) عبور الخفجي، ومن الرياض هناك رحلة [من الرياض إلى الكويت](/routes/riyadh-to-kuwait-city). ولتنقلاتك داخل المنطقة الشرقية، اطّلع على [تاكسي الدمام](/taxi-service/dammam).",
  steps: [
    { title: "أرسل رحلتك", text: "عنوان الاستلام وموعد الرحلة وشركة الطيران وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو GMC Yukon حتى 7، أو اطلب سيارة أخرى." },
    { title: "احصل على السعر", text: "نؤكد السيارة ووقت الاستلام والسعر، ابتداءً من 500 ريال." },
    { title: "سافر", text: "السيارة نفسها حتى مبنى رحلتك. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنتأكد من توفرها.",
  cta: { heading: "احجز سيارتك إلى مطار الكويت", text: "أرسل عنوان الاستلام وموعد رحلتك وشركة الطيران وعدد الركاب والحقائب، ونرد عليك بالسيارة ووقت الاستلام والسعر." },
};

export const DKA_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى مطار الكويت؟", answer: "يبدأ من 500 ريال لسيارة سيدان (حتى 3 ركاب) أو 1,200 ريال لسيارة GMC Yukon (حتى 7)، في اتجاه واحد للسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "هل أبقى في السيارة نفسها حتى المطار؟", answer: "نعم. السيارة والسائق أنفسهما يوصلانك من نقطة الاستلام في المنطقة الشرقية عبر الحدود حتى مبنى رحلتك في مطار الكويت." },
  { question: "كم المسافة من الدمام إلى مطار الكويت؟", answer: "نحو 408 كم بالطريق من وسط الدمام إلى المبنى 1، وقرابة 4 ساعات ونصف من القيادة إضافة إلى وقت الحدود." },
  { question: "متى أغادر الدمام للحاق برحلتي؟", answer: "احسب نحو 4 ساعات ونصف من القيادة، ووقت الحدود، وأي توقف تريده، ومواعيد إنهاء الإجراءات لدى شركة الطيران. أرسل لنا موعد رحلتك ونقترح وقت الاستلام." },
  { question: "إلى أي مبنى توصلونني؟", answer: "إلى المبنى الذي تستخدمه شركتك: المبنى 4 للخطوط الجوية الكويتية، والمبنى 5 لطيران الجزيرة، والمبنى 1 لمعظم الشركات الأخرى. راجع حجزك يوم السفر." },
  { question: "هل تستلمونني من مطار الدمام (DMM)؟", answer: "نعم. يبعد مطار الملك فهد الدولي نحو 393 كم بالطريق عن مطار الكويت. أرسل رحلة وصولك ونخطط للاستلام." },
  { question: "ماذا يشمل السعر؟", answer: "الوقود ورسوم الطرق وتأمين السيارة عبر الحدود، والمساعدة في أوراق السيارة عند الحدود وفي الأمتعة، والانتظار دون رسوم إذا تأخر العبور." },
  { question: "هل يمكنني الدفع بالدينار الكويتي؟", answer: "نعم. تدفع للسائق في نهاية الرحلة بالدينار الكويتي أو الريال السعودي." },
];
