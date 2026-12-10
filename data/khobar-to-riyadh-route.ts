import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /routes/khobar-to-riyadh and its Arabic page — copy for components/routes/KhobarRiyadhRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: getting from the Eastern Province to an appointment, a flight or an
 * event in Riyadh on time (leave-by planner, Riyadh destinations, the airport, Eastern Province pickups).
 * The reverse page (data/riyadh-to-khobar-route.ts) tells the drive to the coast; FAQs do not repeat.
 *
 * Prices (owner price list, 10 Dec 2026): sedan from 650 SAR, Toyota Fortuner and van from 800 SAR,
 * GMC Yukon from 1,200 SAR; starting prices for the whole car. 24/7, stops on request, no overnight stays.
 * Routing (OSRM, 10 Dec 2026) from the Khobar Corniche (26.2794, 50.2083): Riyadh Front 407.8 km 232 min ·
 *   King Khalid International Airport 418.3 km 242 min · KAFD 420.4 km 240 min · Al Malaz 423.2 km 244 min ·
 *   Olaya 424.4 km 243 min · Diriyah 426.6 km 245 min · Diplomatic Quarter 434.0 km 248 min.
 * Planner times = about 4 h of driving + about 30 min for one stop, rounded; stated as a planning aid,
 *   not a promise. No traffic or peak-time claims.
 */

export const KHR_PATH = "/routes/khobar-to-riyadh";
export const KHR_REVIEWED = "2026-12-10";

export const KHR_PHOTOS = {
  kingdom: RIYADH_PHOTOS.kingdom,
  airport: RIYADH_PHOTOS.airport,
  turaif: RIYADH_PHOTOS.turaif,
};

export const KHR = {
  h1: "Khobar to Riyadh Private Transfer",
  kicker: "Al Khobar → Riyadh · door to door to the capital",
  summary:
    "A private car from anywhere in Al Khobar or Dhahran to your address in Riyadh: about 418–434 km and 4 hours of driving, depending on where in Riyadh you're going. Sedan from 650 SAR, Toyota Fortuner or van from 800 SAR, GMC Yukon from 1,200 SAR, for the whole car.",
  intro:
    "A meeting in KAFD, a flight from King Khalid Airport, a weekend at Riyadh Season: tell us when you need to be there and we'll tell you when to leave Khobar.",
  planner: {
    title: "When to leave Khobar",
    note: "About 4 hours of driving plus 30 minutes for one stop. Add more if you plan a longer break.",
    rows: [
      { need: "A 10:00 meeting in KAFD", leave: "about 05:30" },
      { need: "Lunch in Olaya at 13:00", leave: "about 08:30" },
      { need: "Check-in at King Khalid Airport at 16:00", leave: "about 11:30" },
      { need: "An evening event at 19:00", leave: "about 14:30" },
    ],
  },
  open: {
    heading: "An early start from the coast",
    paras: [
      "Most Khobar to Riyadh trips are about being somewhere on time. The driver collects you from your home on the Corniche, a hotel in Al Rakah, a compound in Thuqbah or an office in Dhahran, and joins Highway 40 heading west.",
      "From there it's about four hours to the capital. If you need breakfast, prayer or fuel on the way, the driver stops; the price is for the car, not the time.",
    ],
  },
  riyadh: {
    heading: "Where are you going in Riyadh?",
    intro: "Road distance from the Khobar Corniche and normal driving time.",
    items: [
      { name: "Riyadh Front", km: "≈408 km", time: "about 3 h 50", note: "Exhibitions and conferences" },
      { name: "King Khalid International Airport", km: "≈418 km", time: "about 4 h", note: "Flights from Riyadh" },
      { name: "KAFD", km: "≈420 km", time: "about 4 h", note: "Financial district" },
      { name: "Al Malaz", km: "≈423 km", time: "about 4 h 05", note: "East-central Riyadh" },
      { name: "Olaya", km: "≈424 km", time: "about 4 h 05", note: "Hotels, the Kingdom Centre" },
      { name: "Diriyah", km: "≈427 km", time: "about 4 h 05", note: "At-Turaif, Bujairi Terrace" },
      { name: "Diplomatic Quarter", km: "≈434 km", time: "about 4 h 10", note: "Embassies and residences" },
    ],
  },
  flight: {
    heading: "Flying out of Riyadh",
    paras: [
      "King Khalid International Airport is about 418 km from the Khobar Corniche, roughly four hours. Add the check-in time your airline asks for, and a margin for a stop. Our [Riyadh Airport transfers](/airport-transfer/riyadh-airport) page explains the terminals.",
      "Landing in Riyadh later and heading back to the coast? [Riyadh to Khobar](/routes/riyadh-to-khobar) works the same way in reverse.",
    ],
  },
  pickups: {
    heading: "Starting somewhere else in the east?",
    text: "Khobar and Dhahran are covered on this page. From other places there's a page of its own: [Dammam to Riyadh](/routes/dammam-to-riyadh), [Jubail to Riyadh](/routes/jubail-to-riyadh), [Hofuf to Riyadh](/routes/hofuf-to-riyadh), or across the causeway, [Bahrain to Riyadh](/routes/bahrain-to-riyadh).",
  },
  events: {
    heading: "Going for Riyadh Season or a conference?",
    text: "Events at Riyadh Front, the Boulevard or Diriyah can finish late, so plan where you'll stay the night: we drive you there, and we don't provide overnight stays. Our [Riyadh Season transport guide](/blog/riyadh-season-transport-guide) covers getting around once you arrive, and [Riyadh taxi service](/taxi-service/riyadh) handles trips inside the city.",
  },
  steps: [
    { title: "Tell us the time", text: "When you need to be in Riyadh, and where." },
    { title: "Get the price", text: "We reply with the car, the pickup time and the price, from 650 SAR." },
    { title: "Confirm", text: "Check the details and you're booked." },
    { title: "Leave Khobar", text: "Your driver collects you at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Khobar to Riyadh Car",
    text: "Send your Khobar pickup, Riyadh address, the time you need to arrive and the number of passengers. We reply with your price and pickup time.",
  },
};

export const KHR_FAQS: Faq[] = [
  { question: "How much is a taxi from Khobar to Riyadh?", answer: "A private sedan from Khobar to Riyadh starts from 650 SAR, a Toyota Fortuner or a van from 800 SAR and a GMC Yukon from 1,200 SAR, one way for the whole car. We confirm the exact price when you book." },
  { question: "How early should I leave Khobar for a morning meeting in Riyadh?", answer: "Allow about 4 hours of driving plus a stop. For a 10:00 meeting in KAFD, leaving Khobar around 05:30 is a sensible plan." },
  { question: "Can you take me straight to King Khalid International Airport?", answer: "Yes. It's about 418 km from the Khobar Corniche, roughly 4 hours. Add your airline's check-in time and a margin." },
  { question: "Can you collect me in Dhahran?", answer: "Yes. Pickups anywhere in Al Khobar and Dhahran, including Saudi Aramco and KFUPM, are covered by this route." },
  { question: "How far is the Diplomatic Quarter from Khobar?", answer: "About 434 km from the Khobar Corniche, roughly 4 hours 10 minutes of driving." },
  { question: "Can we stop for breakfast on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
  { question: "Which car suits a business trip?", answer: "A sedan is fine for one to three people; a GMC Yukon gives more room for a team or a family." },
  { question: "Can you pick me up at night?", answer: "Yes. We work 24/7, so very early departures are fine." },
];

export const KHR_UI = {
  seePrices: "See cars and prices",
  whatsapp: "WhatsApp",
  wa: "Hello! I'd like a price for a private car from Khobar to Riyadh. I need to arrive by:",
  waLabel: "Prefer WhatsApp?",
  k: { planner: "Planner", open: "The drive", drop: "Drop-off", flight: "Airport", pickups: "Other pickups", events: "Events", booking: "Booking", faq: "Questions" },
  need: "You need to be…",
  leave: "Leave Khobar",
  stepsTitle: "Book in four steps",
  faqTitle: "Khobar to Riyadh questions",
  chips: [
    { href: "/taxi-service/khobar", label: "Khobar taxi service" },
    { href: "/cities/riyadh", label: "Riyadh airport transfers hub" },
    { href: "/routes/khobar-to-dammam-airport", label: "Khobar to Dammam Airport" },
    { href: "/routes/khobar-to-bahrain", label: "Khobar to Bahrain" },
  ],
  form: { serviceType: "Intercity Transfer", route: "Khobar to Riyadh", pickup: "Khobar", dropoff: "Riyadh", message: "Arrival time needed, your Khobar address, Riyadh address, bags, child seats" },
};

export const KHR_UI_AR: typeof KHR_UI = {
  seePrices: "السيارات والأسعار",
  whatsapp: "واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الخبر إلى الرياض. أحتاج الوصول قبل:",
  waLabel: "تفضّل واتساب؟",
  k: { planner: "التخطيط", open: "الطريق", drop: "الوصول", flight: "المطار", pickups: "نقاط استلام أخرى", events: "الفعاليات", booking: "الحجز", faq: "أسئلة" },
  need: "موعدك…",
  leave: "غادر الخبر",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الخبر إلى الرياض",
  chips: [
    { href: "/taxi-service/khobar", label: "تاكسي الخبر" },
    { href: "/cities/riyadh", label: "مركز النقل من مطار الرياض" },
    { href: "/routes/khobar-to-dammam-airport", label: "من الخبر إلى مطار الدمام" },
    { href: "/routes/khobar-to-bahrain", label: "من الخبر إلى البحرين" },
  ],
  form: { serviceType: "نقل بين المدن", route: "Khobar to Riyadh", pickup: "Khobar", dropoff: "Riyadh", message: "موعد الوصول المطلوب، عنوانك في الخبر، العنوان في الرياض، الحقائب، مقاعد الأطفال" },
};

export const KHR_PHOTOS_AR: typeof KHR_PHOTOS = {
  kingdom: { ...KHR_PHOTOS.kingdom, alt: "برج المملكة في حي العليا بالرياض بجانب طريق الملك فهد", caption: "برج المملكة في العليا، بجانب طريق الملك فهد" },
  airport: { ...KHR_PHOTOS.airport, alt: "واجهة مبنى الركاب في مطار الملك خالد الدولي بالرياض", caption: "مطار الملك خالد الدولي في الرياض" },
  turaif: { ...KHR_PHOTOS.turaif, alt: "مباني حي الطريف الطينية في الدرعية، أحد مواقع التراث العالمي لليونسكو", caption: "حي الطريف في الدرعية" },
};

export const KHR_AR: typeof KHR = {
  h1: "نقل خاص من الخبر إلى الرياض",
  kicker: "الخبر ← الرياض · من الباب إلى الباب حتى العاصمة",
  summary:
    "سيارة خاصة من أي مكان في الخبر أو الظهران إلى عنوانك في الرياض: نحو 418 ـ 434 كم وقرابة 4 ساعات من القيادة حسب وجهتك في الرياض. السيدان من 650 ريالًا، وتويوتا فورتشنر أو الفان من 800 ريال، وجي إم سي يوكن من 1,200 ريال، للسيارة كاملة.",
  intro: "اجتماع في كافد، أو رحلة طيران من مطار الملك خالد، أو عطلة في موسم الرياض: أخبرنا متى تحتاج الوصول ونخبرك متى تغادر الخبر.",
  planner: {
    title: "متى تغادر الخبر",
    note: "نحو 4 ساعات من القيادة مع 30 دقيقة لتوقف واحد. أضف وقتًا إذا خططت لاستراحة أطول.",
    rows: [
      { need: "اجتماع الساعة 10:00 في كافد", leave: "نحو 05:30" },
      { need: "غداء في العليا الساعة 13:00", leave: "نحو 08:30" },
      { need: "تسجيل الوصول في مطار الملك خالد الساعة 16:00", leave: "نحو 11:30" },
      { need: "فعالية مسائية الساعة 19:00", leave: "نحو 14:30" },
    ],
  },
  open: {
    heading: "انطلاق مبكر من الساحل",
    paras: [
      "معظم رحلات الخبر إلى الرياض هدفها الوصول في الموعد. يستلمك السائق من منزلك على الكورنيش، أو فندق في الراكة، أو مجمع في الثقبة، أو مكتب في الظهران، ثم يأخذ الطريق 40 غربًا.",
      "ومن هناك نحو أربع ساعات إلى العاصمة. إن احتجت إفطارًا أو صلاة أو وقودًا في الطريق يتوقف السائق؛ فالسعر للسيارة لا للوقت.",
    ],
  },
  riyadh: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق من كورنيش الخبر ومدة القيادة المعتادة.",
    items: [
      { name: "واجهة الرياض", km: "نحو 408 كم", time: "نحو 3 س 50 د", note: "المعارض والمؤتمرات" },
      { name: "مطار الملك خالد الدولي", km: "نحو 418 كم", time: "نحو 4 ساعات", note: "رحلات من الرياض" },
      { name: "كافد", km: "نحو 420 كم", time: "نحو 4 ساعات", note: "المركز المالي" },
      { name: "الملز", km: "نحو 423 كم", time: "نحو 4 س 5 د", note: "وسط الرياض الشرقي" },
      { name: "العليا", km: "نحو 424 كم", time: "نحو 4 س 5 د", note: "فنادق وبرج المملكة" },
      { name: "الدرعية", km: "نحو 427 كم", time: "نحو 4 س 5 د", note: "الطريف وجادة البجيري" },
      { name: "الحي الدبلوماسي", km: "نحو 434 كم", time: "نحو 4 س 10 د", note: "السفارات والمساكن" },
    ],
  },
  flight: {
    heading: "مسافر من مطار الرياض",
    paras: [
      "يبعد مطار الملك خالد الدولي نحو 418 كم عن كورنيش الخبر، أي قرابة أربع ساعات. أضف وقت تسجيل الوصول الذي تطلبه شركة الطيران وهامشًا للتوقف. صفحة [النقل من مطار الرياض](/airport-transfer/riyadh-airport) تشرح الصالات.",
      "ستصل إلى الرياض لاحقًا وتعود إلى الساحل؟ رحلة [من الرياض إلى الخبر](/routes/riyadh-to-khobar) بالطريقة نفسها في الاتجاه المعاكس.",
    ],
  },
  pickups: {
    heading: "تنطلق من مكان آخر في الشرقية؟",
    text: "هذه الصفحة للخبر والظهران. ولكل مكان آخر صفحته: [من الدمام إلى الرياض](/routes/dammam-to-riyadh)، و[من الجبيل إلى الرياض](/routes/jubail-to-riyadh)، و[من الهفوف إلى الرياض](/routes/hofuf-to-riyadh)، أو عبر الجسر [من البحرين إلى الرياض](/routes/bahrain-to-riyadh).",
  },
  events: {
    heading: "ذاهب إلى موسم الرياض أو مؤتمر؟",
    text: "قد تنتهي الفعاليات في واجهة الرياض والبوليفارد والدرعية في وقت متأخر، فخطط لمكان مبيتك: نوصلك إليها، ولا نوفر رحلات تتضمن المبيت. يشرح [دليل التنقل في موسم الرياض](/blog/riyadh-season-transport-guide) كيف تتنقل بعد وصولك، وتغطي [خدمة التاكسي في الرياض](/taxi-service/riyadh) التنقلات داخل المدينة.",
  },
  steps: [
    { title: "أخبرنا بالموعد", text: "متى تحتاج الوصول إلى الرياض، وإلى أين." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة وموعد الاستلام والسعر، ويبدأ من 650 ريالًا." },
    { title: "أكّد الحجز", text: "راجع التفاصيل ويتم الحجز." },
    { title: "غادر الخبر", text: "يستلمك سائقك في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: {
    heading: "احجز سيارتك من الخبر إلى الرياض",
    text: "أرسل مكان الاستلام في الخبر والعنوان في الرياض وموعد الوصول المطلوب وعدد الركاب، ونرد عليك بالسعر وموعد الاستلام.",
  },
};

export const KHR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الخبر إلى الرياض؟", answer: "يبدأ سعر السيدان الخاصة من الخبر إلى الرياض من 650 ريالًا، وتويوتا فورتشنر أو الفان من 800 ريال، وجي إم سي يوكن من 1,200 ريال، للاتجاه الواحد وللسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "متى أغادر الخبر لاجتماع صباحي في الرياض؟", answer: "احسب نحو 4 ساعات من القيادة مع توقف. لاجتماع الساعة 10:00 في كافد، المغادرة من الخبر نحو 05:30 خطة مناسبة." },
  { question: "هل توصلونني مباشرة إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 418 كم عن كورنيش الخبر، أي قرابة 4 ساعات. أضف وقت تسجيل الوصول لدى شركة الطيران وهامشًا إضافيًا." },
  { question: "هل تستلمونني من الظهران؟", answer: "نعم. الاستلام من أي مكان في الخبر والظهران، بما في ذلك أرامكو السعودية وجامعة الملك فهد للبترول والمعادن، ضمن هذه الرحلة." },
  { question: "كم يبعد الحي الدبلوماسي عن الخبر؟", answer: "نحو 434 كم من كورنيش الخبر، أي قرابة 4 ساعات و10 دقائق من القيادة." },
  { question: "هل يمكن التوقف للإفطار في الطريق؟", answer: "نعم. يتوقف السائق حيث تحتاج. لا نوفر رحلات تتضمن المبيت." },
  { question: "أي سيارة تناسب رحلة عمل؟", answer: "السيدان مناسبة لشخص إلى ثلاثة أشخاص، وجي إم سي يوكن تمنح مساحة أكبر لفريق أو عائلة." },
  { question: "هل تستلمونني ليلًا؟", answer: "نعم. نعمل على مدار الساعة، فالمغادرة المبكرة جدًا لا مشكلة فيها." },
];
