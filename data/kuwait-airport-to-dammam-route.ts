import type { Faq } from "@/data/faqs";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { KWI_PHOTOS } from "@/data/dammam-to-kuwait-airport-route";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";

/**
 * /routes/kuwait-airport-to-dammam and its Arabic page: copy for components/routes/KwiDammamRouteView.tsx
 * (rebuilt 12 Dec 2026). Angle: you've just landed at KWI and home is in the Eastern Province. An arrivals-board
 * hero, a car that drives a rail from the plane to your door, the "you enter Kuwait first" warning for people in
 * transit, terminals, a before-you-board checklist, distance bars to each drop-off, fares, and luggage-tag links.
 * The sister page /routes/kuwait-city-to-dammam covers pickups from addresses in Kuwait.
 *
 * PRICES: partner sheet row 42 "Dammam ⇄ Kuwait": from SAR 500 (sedan) and SAR 1,200 (GMC Yukon), both directions;
 * read-me rule 2: airport = city (Kuwait included).
 * SAME CAR AND INCLUSIONS: owner-confirmed for Dammam → Kuwait Airport (11 Dec 2026) and Kuwait → Riyadh (4 Dec 2026);
 * applied here to KWI → Dammam and flagged to the owner for confirmation.
 * NOT CLAIMED at KWI: flight tracking, name board, arrivals-hall meet-and-greet, free waiting time. The meeting point is
 * agreed on WhatsApp before the flight. The old page's "meet-and-greet", "flight tracking" and "free waiting" are gone.
 * Routing (OSRM, 12 Dec 2026) from KWI Terminal 1 (29.2405, 47.9706): central Dammam 408.2 km (265 min) · DMM 393.4
 *   (253) · Qatif 397.8 (259) · Dhahran 423.0 (275) · Khobar 429.3 (280) · Jubail 342.8 (228). Kuwait Route 40 (King Fahd
 *   bin Abdulaziz Road) south to Nuwaiseeb; Highway 95 begins just after the Al Khafji post, about 106 km from T1.
 * Terminals: T1 all airlines except Kuwait Airways (T4) and Jazeera Airways (T5). Both countries UTC+3.
 */

export const KAD_PATH = "/routes/kuwait-airport-to-dammam";
export const KAD_REVIEWED = "2026-12-12";

export const KAD_PHOTOS = {
  hall: KWI_PHOTOS.hall,
  t4: KWI_PHOTOS.t4,
  gulfRoad: KUWAIT_PHOTOS.gulfRoad,
  jubail: JUBAIL_PHOTOS.aerial,
  dammam: D2B_PHOTOS.hero,
  dammamStreet: BATHA_PHOTOS.dammam,
  khobar: KHOBAR_PHOTOS.skyline,
  dmm: BATHA_PHOTOS.airport,
  ithra: KHOBAR_PHOTOS.ithra,
  jubailMarina: JUBAIL_PHOTOS.marina,
  towers: KUWAIT_PHOTOS.towers,
  skyline: KUWAIT_PHOTOS.skyline,
  causeway: KHOBAR_PHOTOS.causeway,
};
type Pk = keyof typeof KAD_PHOTOS;

export const KAD = {
  h1: "Kuwait Airport to Dammam Private Transfer",
  kicker: "KWI arrivals → the Eastern Province",
  intro:
    "You've landed at Kuwait International Airport, and home, work or your hotel is in the Eastern Province. Instead of another flight, one car takes you about 408 km south through the Nuwaiseeb and Al Khafji border to your door. From SAR 500 for the whole car.",
  summary:
    "Kuwait International Airport (KWI) to Dammam is about 408 km by road from Terminal 1, roughly 4½ hours of driving, plus passport control at the airport and the land border. The car leaves the airport in Farwaniya, heads south on Kuwait's Route 40 to the Nuwaiseeb crossing, enters Saudi Arabia at Al Khafji about 100 km from the airport, and follows Highway 95 down the coast past Jubail to Dammam. A private sedan for up to 3 passengers costs from SAR 500 and a GMC Yukon for up to 7 from SAR 1,200, one way for the whole car, in the same car from the airport to your address.",
  board: {
    caption: "Your connection",
    cols: { from: "From", to: "To", via: "Via", km: "Distance", drive: "Driving", fare: "Fare" },
    row: { from: "KWI", to: "Dammam", via: "Al Khafji", km: "408 km", drive: "≈4½ h", fare: "from SAR 500" },
    status: "By road · same car",
  },
  formTitle: "Send your flight, get your price",
  rail: {
    heading: "From the plane to your door",
    intro: "Six stops, one car. The little car on the line does the trip for you while you read.",
    start: "KWI",
    end: "Your door",
    stops: [
      { t: "Wheels down", km: "KWI", text: "Switch your phone on and send us a WhatsApp message to say you've landed." },
      { t: "Passport control and bags", km: "KWI", text: "You enter Kuwait first, even if you're only crossing it. Then collect your bags." },
      { t: "Meet your driver", km: "KWI", text: "At the meeting point we agreed with you on WhatsApp before your flight." },
      { t: "Route 40 south", km: "0–100 km", text: "Out of Farwaniya and down past Ahmadi, Fahaheel and Mangaf." },
      { t: "Nuwaiseeb → Al Khafji", km: "≈100 km", text: "Out of Kuwait, into Saudi Arabia. You stay with the car." },
      { t: "Highway 95 to Dammam", km: "≈408 km", text: "Down the coast past Jubail, then to your door." },
    ],
  },
  transit: {
    heading: "Only passing through Kuwait? Read this first",
    text: "There's no way to reach the land border without entering Kuwait. At KWI you go through Kuwaiti passport control like any other arriving passenger, then leave Kuwait again at Nuwaiseeb a couple of hours later. So every traveller needs permission to enter Kuwait (a visa, an eVisa or a residency, depending on nationality) as well as permission to enter Saudi Arabia. Check both before you fly.",
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "Kuwait Visa Portal (Ministry of Interior)" },
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
    ],
  },
  terminals: {
    heading: "Which terminal are you landing at?",
    intro: "Kuwait International Airport is in Farwaniya, about 15 km south of Kuwait City. Send us your flight number and airline, and we agree the meeting point for your terminal.",
    items: [
      { t: "Terminal 1", who: "Most airlines", text: "The main terminal, used by every airline except Kuwait Airways and Jazeera Airways." },
      { t: "Terminal 4", who: "Kuwait Airways", text: "Kuwait Airways flights use their own terminal." },
      { t: "Terminal 5", who: "Jazeera Airways", text: "Jazeera Airways flights use Terminal 5." },
    ],
    note: "Terminal use can change. Check your booking on your travel day.",
  },
  checklist: {
    heading: "Before you board: your checklist",
    intro: "Run through it before your flight to Kuwait. Tick the boxes as you go; nothing is saved or sent.",
    groups: [
      { title: "Send us", items: ["Your flight number, airline and landing time", "Your address in the Eastern Province", "How many passengers and bags, including anything large", "Any child seats, with the children's ages"] },
      { title: "Carry", items: ["A valid passport for every traveller", "Permission to enter Kuwait for your nationality", "A Saudi visa if you need one; GCC citizens usually use their national ID", "Saudi residents: your Iqama and exit/re-entry visa"] },
      { title: "On landing", items: ["A WhatsApp message to us once you're on the ground", "Roaming or a Kuwait SIM until the border", "Medicines in their original packs, with the prescription", "Kuwaiti dinars or Saudi riyals to pay the driver at the end"] },
    ],
  },
  distances: {
    heading: "How far is your drop-off?",
    intro: "Road distance from KWI Terminal 1, measured for this page. Driving time only.",
    max: 430,
    items: [
      { name: "Jubail", km: 343, time: "about 3¾ h", photo: "jubailMarina" as Pk | null },
      { name: "King Fahd International Airport (DMM)", km: 393, time: "about 4¼ h", photo: "dmm" as Pk | null },
      { name: "Qatif", km: 398, time: "about 4¼ h", photo: null as Pk | null },
      { name: "Dammam", km: 408, time: "about 4½ h", photo: "dammam" as Pk | null },
      { name: "Dhahran", km: 423, time: "about 4½ h", photo: "ithra" as Pk | null },
      { name: "Khobar", km: 429, time: "about 4¾ h", photo: "khobar" as Pk | null },
    ],
    unit: "km",
    note: "Going on to a flight from DMM? Send both flight times and we'll suggest a plan with room for the border.",
  },
  why: {
    heading: "Why drive instead of connecting by air?",
    items: [
      { t: "No second check-in", text: "No bag drop, no security queue, no boarding gate." },
      { t: "Bags stay put", text: "Your luggage goes in the boot at KWI and comes out at your door." },
      { t: "One price for the group", text: "The fare is for the whole car, not a ticket each." },
      { t: "Stops when you want", text: "Prayer, food or a rest, wherever you like on the way." },
    ],
  },
  included: {
    heading: "What the fare covers",
    items: [
      "The whole car for your group, one driver from the airport to your door",
      "Fuel and road tolls",
      "The car's cross-border insurance",
      "Help at the border with the car's papers and checks",
      "Help with your luggage",
      "Waiting at no charge if the border is slow",
    ],
    pay: "Pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals.",
  },
  connections: {
    heading: "Your trip, before and after",
    intro: "The way back to Kuwait, a pickup from an address instead of the airport, and what comes after Dammam.",
    tags: [
      { href: "/routes/dammam-to-kuwait-airport", tag: "The flight back", title: "Dammam to Kuwait Airport", text: "Dropped at your terminal at KWI.", photo: "t4" as Pk },
      { href: "/routes/kuwait-city-to-dammam", tag: "Not flying in?", title: "Kuwait City to Dammam", text: "Collected from any address in Kuwait.", photo: "towers" as Pk },
      { href: "/routes/dammam-to-kuwait-city", tag: "Visiting Kuwait later", title: "Dammam to Kuwait City", text: "Back up the coast to an address in Kuwait.", photo: "skyline" as Pk },
      { href: "/airport-transfer/dammam-airport", tag: "After you arrive", title: "Dammam airport transfers", text: "To and from King Fahd International Airport.", photo: "dmm" as Pk },
      { href: "/taxi-service/dammam", tag: "Around town", title: "Dammam taxi", text: "Getting around the city once you're home.", photo: "dammamStreet" as Pk },
      { href: "/routes/dammam-to-bahrain", tag: "Next border", title: "Dammam to Bahrain", text: "Across the King Fahd Causeway.", photo: "causeway" as Pk },
    ],
    guides: [
      { href: "/border-transfers/kuwait-border", label: "Kuwait border guide" },
      { href: "/distance/kuwait-airport-to-dammam-distance", label: "Kuwait Airport to Dammam distance" },
      { href: "/taxi-service/khobar", label: "Khobar taxi" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, landing time, your address in the Eastern Province, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, a GMC Yukon for up to 7, or ask for another car." },
    { title: "Get the price and meeting point", text: "We confirm your car, price (from SAR 500) and where to meet at your terminal." },
    { title: "Land and go", text: "The same car to your door. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Kuwait Airport to Dammam Car", text: "Send your flight number, landing time, address in the Eastern Province, and how many passengers and bags. We reply with your car, price and meeting point." },
};

export const KAD_FAQS: Faq[] = [
  { question: "How much is a taxi from Kuwait Airport to Dammam?", answer: "From SAR 500 for a sedan (up to 3 passengers) or SAR 1,200 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Dammam from Kuwait Airport?", answer: "About 408 km by road from Terminal 1 to central Dammam, roughly 4½ hours of driving, plus passport control at the airport, the land border and any stops." },
  { question: "Where do I meet the driver at Kuwait Airport?", answer: "At a meeting point we agree with you on WhatsApp before your flight, for the terminal you land at. Send us your flight number and airline when you book." },
  { question: "Do I need a Kuwait visa if I'm only passing through?", answer: "You enter Kuwait at the airport before driving to the land border, so you need whatever permission to enter Kuwait your nationality requires, as well as permission to enter Saudi Arabia. Check the Kuwait Visa Portal before you fly." },
  { question: "Do I change cars at the border?", answer: "No. The same car and driver take you from Kuwait International Airport through Nuwaiseeb and Al Khafji to your address in the Eastern Province." },
  { question: "Which terminal will I land at?", answer: "Kuwait Airways uses Terminal 4, Jazeera Airways uses Terminal 5, and most other airlines use Terminal 1. Check your booking on the day." },
  { question: "Can you take me to Dammam airport (DMM) for a connecting flight?", answer: "Yes. King Fahd International Airport is about 393 km from KWI by road. Send both flight times and we'll suggest a plan with room for the border." },
  { question: "How do I pay?", answer: "You pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals. Fuel, tolls and the car's cross-border insurance are included." },
];

export const KAD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Kuwait Airport (KWI) to Dammam. My flight number and landing time:",
  waLabel: "Prefer WhatsApp?",
  k: { rail: "The trip", transit: "Important", terminals: "Arrivals", checklist: "Checklist", distances: "Drop-off", why: "Car or plane", included: "Included", connections: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Kuwait Airport to Dammam questions",
  form: { serviceType: "Cross-border Airport Transfer", route: "Kuwait Airport to Dammam", pickup: "Kuwait Airport (KWI)", dropoff: "Dammam", message: "Flight number and landing time, address in the Eastern Province, passengers, bags, child seats" },
};

export const KAD_UI_AR: typeof KAD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الكويت الدولي إلى الدمام. رقم رحلتي وموعد الهبوط:",
  waLabel: "تفضّل واتساب؟",
  k: { rail: "الرحلة", transit: "مهم", terminals: "الوصول", checklist: "قائمة التحقق", distances: "التوصيل", why: "السيارة أم الطائرة", included: "يشمل السعر", connections: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الكويت إلى الدمام",
  form: { serviceType: "توصيل مطار عبر الحدود", route: "Kuwait Airport to Dammam", pickup: "Kuwait Airport (KWI)", dropoff: "Dammam", message: "رقم الرحلة وموعد الهبوط، العنوان في المنطقة الشرقية، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const KAD_PHOTOS_AR: typeof KAD_PHOTOS = {
  hall: { ...KAD_PHOTOS.hall, alt: "القاعة الرئيسية في المبنى رقم 1 بمطار الكويت الدولي بأعمدتها البيضاء وسقفها الشبكي والمتاجر في الطابق العلوي", caption: "القاعة الرئيسية، المبنى رقم 1" },
  t4: { ...KAD_PHOTOS.t4, alt: "المبنى رقم 4 في مطار الكويت الدولي: واجهة زجاجية طويلة تحت سقف أسود حاد، وعليها صورة طائرة للخطوط الجوية الكويتية", caption: "المبنى رقم 4، مطار الكويت الدولي" },
  gulfRoad: { ...KAD_PHOTOS.gulfRoad, alt: "خطوط ضوء السيارات على طريق سريع واسع في مدينة الكويت ليلًا تحت أعمدة إنارة طويلة، وبرج التحرير مضاء في البعيد", caption: "طريق سريع في مدينة الكويت ليلًا" },
  jubail: { ...KAD_PHOTOS.jubail, alt: "ساحل الجبيل وجزره من نافذة طائرة فوق الخليج", caption: "ساحل الجبيل من الجو" },
  dammam: { ...KAD_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه زرقاء هادئة، ببرجها الأبيض الحلزوني وأشجار النخيل والمظلات الملونة على الشاطئ", caption: "جزيرة المرجان على كورنيش الدمام" },
  dammamStreet: { ...KAD_PHOTOS.dammamStreet, alt: "رصيف تحفه الأشجار وواجهات محلات في شارع بوسط الدمام في صباح صافٍ", caption: "شارع في وسط الدمام" },
  khobar: { ...KAD_PHOTOS.khobar, alt: "أبراج مكاتب ومبانٍ مصرفية على شارع مزدحم في الخبر تحت سماء زرقاء صافية", caption: "أبراج المكاتب في الخبر" },
  dmm: { ...KAD_PHOTOS.dmm, alt: "البهو الكبير في مبنى الركاب بمطار الملك فهد الدولي في الدمام مع السلالم المتحركة وحوض زهور", caption: "مطار الملك فهد الدولي (DMM)" },
  ithra: { ...KAD_PHOTOS.ithra, alt: "صفوف من النوافير في ساحة واسعة مرصوفة ضمن أرض مركز إثراء في الظهران، مع أشجار النخيل وأعمدة الإنارة", caption: "نوافير مركز إثراء، الظهران" },
  jubailMarina: { ...KAD_PHOTOS.jubailMarina, alt: "مرسى القوارب في مدينة الجبيل الصناعية من الأعلى، مع حواجز الأمواج والقوارب الراسية والأحياء السكنية خلفه", caption: "المرسى في مدينة الجبيل الصناعية" },
  towers: { ...KAD_PHOTOS.towers, alt: "أبراج الكويت الثلاثة تحت سماء زرقاء صافية، واثنان منها بكرات كبيرة زرقاء مخضرة مغطاة بأقراص", caption: "أبراج الكويت" },
  skyline: { ...KAD_PHOTOS.skyline, alt: "أفق مدينة الكويت بأبراجه الزجاجية فوق مبانٍ منخفضة ومواقف سيارات في منطقة شرق، ومآذن مسجد إلى اليمين", caption: "أفق مدينة الكويت من منطقة شرق" },
  causeway: { ...KAD_PHOTOS.causeway, alt: "جزء طويل من جسر الملك فهد يعبر مياه الخليج الزرقاء بين السعودية والبحرين", caption: "جزء من جسر الملك فهد" },
};

export const KAD_AR: typeof KAD = {
  h1: "توصيل خاص من مطار الكويت الدولي إلى الدمام",
  kicker: "صالة الوصول في مطار الكويت ← المنطقة الشرقية",
  intro:
    "هبطت في مطار الكويت الدولي، وبيتك أو عملك أو فندقك في المنطقة الشرقية. بدل رحلة جوية أخرى، تنقلك سيارة واحدة نحو 408 كم جنوبًا عبر منفذي النويصيب والخفجي حتى بابك. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الكويت الدولي إلى الدمام نحو 408 كم بالطريق من المبنى رقم 1، أي قرابة أربع ساعات ونصف من القيادة، يضاف إليها الجوازات في المطار والمنفذ البري. تغادر السيارة المطار في الفروانية، وتتجه جنوبًا على الطريق 40 في الكويت إلى منفذ النويصيب، ثم تدخل السعودية من منفذ الخفجي على بعد نحو 100 كم من المطار، وتسلك طريق 95 على الساحل مرورًا بالجبيل حتى الدمام. سعر السيارة السيدان حتى 3 ركاب من 500 ريال، وسيارة جي إم سي يوكن حتى 7 ركاب من 1,200 ريال، للاتجاه الواحد وللسيارة كاملة، في السيارة نفسها من المطار حتى عنوانك.",
  board: {
    caption: "رحلتك التالية",
    cols: { from: "من", to: "إلى", via: "عبر", km: "المسافة", drive: "القيادة", fare: "السعر" },
    row: { from: "مطار الكويت", to: "الدمام", via: "الخفجي", km: "408 كم", drive: "نحو 4 ساعات ونصف", fare: "من 500 ريال" },
    status: "بالطريق · السيارة نفسها",
  },
  formTitle: "أرسل رحلتك واعرف السعر",
  rail: {
    heading: "من الطائرة إلى بابك",
    intro: "ست محطات وسيارة واحدة. السيارة الصغيرة على الخط تقطع الرحلة عنك وأنت تقرأ.",
    start: "مطار الكويت",
    end: "بابك",
    stops: [
      { t: "الهبوط", km: "مطار الكويت", text: "شغّل هاتفك وأرسل لنا رسالة واتساب بأنك وصلت." },
      { t: "الجوازات والحقائب", km: "مطار الكويت", text: "تدخل الكويت أولًا، حتى لو كنت تعبرها فقط. ثم تستلم حقائبك." },
      { t: "لقاء السائق", km: "مطار الكويت", text: "في نقطة اللقاء التي اتفقنا عليها معك عبر واتساب قبل رحلتك." },
      { t: "الطريق 40 جنوبًا", km: "0 إلى 100 كم", text: "خروج من الفروانية ونزولًا مرورًا بالأحمدي والفحيحيل والمنقف." },
      { t: "النويصيب ← الخفجي", km: "نحو 100 كم", text: "خروج من الكويت ودخول إلى السعودية. تبقى مع السيارة." },
      { t: "طريق 95 إلى الدمام", km: "نحو 408 كم", text: "على الساحل مرورًا بالجبيل، ثم إلى بابك." },
    ],
  },
  transit: {
    heading: "تعبر الكويت فقط؟ اقرأ هذا أولًا",
    text: "لا يمكن الوصول إلى المنفذ البري دون دخول الكويت. في المطار تمر بالجوازات الكويتية مثل أي مسافر قادم، ثم تغادر الكويت مرة أخرى من النويصيب بعد ساعتين تقريبًا. لذلك يحتاج كل مسافر إلى إذن دخول الكويت (تأشيرة أو تأشيرة إلكترونية أو إقامة، حسب الجنسية) إضافة إلى إذن دخول السعودية. تحقق من الاثنين قبل أن تسافر.",
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "بوابة التأشيرات الكويتية (وزارة الداخلية)" },
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية الرسمية (KSA Visa)" },
    ],
  },
  terminals: {
    heading: "في أي مبنى تهبط؟",
    intro: "يقع مطار الكويت الدولي في الفروانية، على بعد نحو 15 كم جنوب مدينة الكويت. أرسل لنا رقم رحلتك وشركة الطيران، ونتفق معك على نقطة اللقاء في مبناك.",
    items: [
      { t: "المبنى رقم 1", who: "معظم شركات الطيران", text: "المبنى الرئيسي، وتستخدمه جميع شركات الطيران ما عدا الخطوط الجوية الكويتية وطيران الجزيرة." },
      { t: "المبنى رقم 4", who: "الخطوط الجوية الكويتية", text: "رحلات الخطوط الجوية الكويتية تستخدم مبناها الخاص." },
      { t: "المبنى رقم 5", who: "طيران الجزيرة", text: "رحلات طيران الجزيرة تستخدم المبنى رقم 5." },
    ],
    note: "قد يتغير استخدام المباني. تحقق من حجزك يوم السفر.",
  },
  checklist: {
    heading: "قبل أن تصعد إلى الطائرة: قائمة التحقق",
    intro: "راجعها قبل رحلتك إلى الكويت. ضع علامة على كل بند؛ لا يُحفظ شيء ولا يُرسل.",
    groups: [
      { title: "أرسل لنا", items: ["رقم رحلتك وشركة الطيران وموعد الهبوط", "عنوانك في المنطقة الشرقية", "عدد الركاب والحقائب، وأي شيء كبير الحجم", "مقاعد الأطفال إن احتجتها، مع أعمار الأطفال"] },
      { title: "احمل معك", items: ["جواز سفر ساري لكل مسافر", "إذن دخول الكويت حسب جنسيتك", "تأشيرة سعودية إن احتجتها؛ ومواطنو دول الخليج يستخدمون عادة الهوية الوطنية", "المقيمون في السعودية: الإقامة وتأشيرة الخروج والعودة"] },
      { title: "عند الهبوط", items: ["رسالة واتساب لنا بعد أن تهبط", "تجوال دولي أو شريحة كويتية حتى الحدود", "الأدوية في عبواتها الأصلية مع الوصفة الطبية", "دنانير كويتية أو ريالات سعودية لتدفع للسائق في النهاية"] },
    ],
  },
  distances: {
    heading: "كم يبعد مكان توصيلك؟",
    intro: "المسافة بالطريق من المبنى رقم 1 في مطار الكويت، قسناها لهذه الصفحة. وقت القيادة فقط.",
    max: 430,
    items: [
      { name: "الجبيل", km: 343, time: "نحو 3 ساعات و45 دقيقة", photo: "jubailMarina" },
      { name: "مطار الملك فهد الدولي (DMM)", km: 393, time: "نحو 4 ساعات وربع", photo: "dmm" },
      { name: "القطيف", km: 398, time: "نحو 4 ساعات وربع", photo: null },
      { name: "الدمام", km: 408, time: "نحو 4 ساعات ونصف", photo: "dammam" },
      { name: "الظهران", km: 423, time: "نحو 4 ساعات ونصف", photo: "ithra" },
      { name: "الخبر", km: 429, time: "نحو 4 ساعات و45 دقيقة", photo: "khobar" },
    ],
    unit: "كم",
    note: "تواصل برحلة جوية من مطار الدمام؟ أرسل موعدي الرحلتين ونقترح خطة تترك متسعًا للمنفذ.",
  },
  why: {
    heading: "لماذا السيارة بدل رحلة جوية أخرى؟",
    items: [
      { t: "لا تسجيل دخول ثانيًا", text: "لا تسليم حقائب ولا طابور تفتيش ولا بوابة صعود." },
      { t: "الحقائب في مكانها", text: "توضع أمتعتك في الصندوق في مطار الكويت وتخرج عند بابك." },
      { t: "سعر واحد للمجموعة", text: "السعر للسيارة كاملة، لا تذكرة لكل شخص." },
      { t: "توقف متى شئت", text: "للصلاة أو الطعام أو الراحة، أينما أردت على الطريق." },
    ],
  },
  included: {
    heading: "ما يشمله السعر",
    items: [
      "السيارة كاملة لمجموعتك، وسائق واحد من المطار إلى بابك",
      "الوقود ورسوم الطرق",
      "تأمين السيارة عبر الحدود",
      "المساعدة في المنفذ بأوراق السيارة وفحصها",
      "المساعدة في حمل الأمتعة",
      "الانتظار دون رسوم إضافية إذا تأخر المنفذ",
    ],
    pay: "تدفع للسائق في نهاية الرحلة، بالدينار الكويتي أو الريال السعودي.",
  },
  connections: {
    heading: "رحلتك قبل الوصول وبعده",
    intro: "طريق العودة إلى الكويت، أو الاستلام من عنوان بدل المطار، وما يأتي بعد الدمام.",
    tags: [
      { href: "/routes/dammam-to-kuwait-airport", tag: "رحلة العودة", title: "من الدمام إلى مطار الكويت", text: "التوصيل إلى مبناك في مطار الكويت.", photo: "t4" },
      { href: "/routes/kuwait-city-to-dammam", tag: "لن تصل جوًا؟", title: "من مدينة الكويت إلى الدمام", text: "الاستلام من أي عنوان في الكويت.", photo: "towers" },
      { href: "/routes/dammam-to-kuwait-city", tag: "زيارة الكويت لاحقًا", title: "من الدمام إلى مدينة الكويت", text: "عودة على الساحل إلى عنوان في الكويت.", photo: "skyline" },
      { href: "/airport-transfer/dammam-airport", tag: "بعد وصولك", title: "التوصيل من وإلى مطار الدمام", text: "من وإلى مطار الملك فهد الدولي.", photo: "dmm" },
      { href: "/taxi-service/dammam", tag: "داخل المدينة", title: "تاكسي الدمام", text: "التنقل في المدينة بعد وصولك.", photo: "dammamStreet" },
      { href: "/routes/dammam-to-bahrain", tag: "الحدود التالية", title: "من الدمام إلى البحرين", text: "عبر جسر الملك فهد.", photo: "causeway" },
    ],
    guides: [
      { href: "/border-transfers/kuwait-border", label: "دليل منفذ الكويت" },
      { href: "/distance/kuwait-airport-to-dammam-distance", label: "المسافة من مطار الكويت إلى الدمام" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة وموعد الهبوط وعنوانك في المنطقة الشرقية وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو جي إم سي يوكن حتى 7، أو اطلب سيارة أخرى." },
    { title: "استلم السعر ونقطة اللقاء", text: "نؤكد لك السيارة والسعر (من 500 ريال) ومكان اللقاء في مبناك." },
    { title: "اهبط وانطلق", text: "السيارة نفسها حتى بابك. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مطار الكويت إلى الدمام", text: "أرسل رقم رحلتك وموعد الهبوط وعنوانك في المنطقة الشرقية وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر ونقطة اللقاء." },
};

export const KAD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الكويت إلى الدمام؟", answer: "من 500 ريال لسيارة سيدان (حتى 3 ركاب) أو 1,200 ريال لسيارة جي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الدمام عن مطار الكويت؟", answer: "نحو 408 كم بالطريق من المبنى رقم 1 إلى وسط الدمام، أي قرابة أربع ساعات ونصف من القيادة، يضاف إليها الجوازات في المطار والمنفذ البري وأي وقفات." },
  { question: "أين ألتقي بالسائق في مطار الكويت؟", answer: "في نقطة لقاء نتفق عليها معك عبر واتساب قبل رحلتك، حسب المبنى الذي تهبط فيه. أرسل لنا رقم رحلتك وشركة الطيران عند الحجز." },
  { question: "هل أحتاج تأشيرة كويتية إن كنت أعبر الكويت فقط؟", answer: "تدخل الكويت في المطار قبل التوجه إلى المنفذ البري، لذلك تحتاج إذن الدخول الذي تتطلبه جنسيتك للكويت، إضافة إلى إذن دخول السعودية. تحقق من بوابة التأشيرات الكويتية قبل السفر." },
  { question: "هل أبدّل السيارة عند الحدود؟", answer: "لا. السيارة نفسها والسائق نفسه من مطار الكويت الدولي عبر النويصيب والخفجي حتى عنوانك في المنطقة الشرقية." },
  { question: "في أي مبنى سأهبط؟", answer: "الخطوط الجوية الكويتية تستخدم المبنى رقم 4، وطيران الجزيرة المبنى رقم 5، ومعظم شركات الطيران الأخرى المبنى رقم 1. تحقق من حجزك يوم السفر." },
  { question: "هل توصلونني إلى مطار الدمام (DMM) لرحلة مواصلة؟", answer: "نعم. يبعد مطار الملك فهد الدولي نحو 393 كم عن مطار الكويت بالطريق. أرسل موعدي الرحلتين ونقترح خطة تترك متسعًا للمنفذ." },
  { question: "كيف أدفع؟", answer: "تدفع للسائق في نهاية الرحلة، بالدينار الكويتي أو الريال السعودي. ويشمل السعر الوقود ورسوم الطرق وتأمين السيارة عبر الحدود." },
];
