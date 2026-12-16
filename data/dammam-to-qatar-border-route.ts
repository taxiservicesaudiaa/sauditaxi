import type { Faq } from "@/data/faqs";
import { R2Q_PHOTOS, R2Q_PHOTOS_AR } from "@/data/riyadh-to-doha-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";
import { DH_PHOTOS, DH_PHOTOS_AR } from "@/data/dammam-hofuf-shared";
import { RAL_PHOTOS, RAL_PHOTOS_AR } from "@/data/riyadh-to-alula-route";

/**
 * /routes/dammam-to-qatar-border and its Arabic page: copy for components/routes/DammamQatarBorderRouteView.tsx
 * (rebuilt 16 Dec 2026). Angle: a border-only ride, so the page is built around where the car stops. A
 * three-panel "where your ride ends" handover, measured distances from nine Eastern Province pickups as bars, the
 * road south through four governorates, a leave-by board, a documents checklist with official links, and the
 * ways on to Doha or back. Stays distinct from the /border-transfers/qatar-border hub (four-city cards) and from
 * /routes/riyadh-to-doha (two options, through to Doha).
 *
 * PRICES: data/route-vehicle-fares.ts (owner price list, 10 Dec 2026; partner sheet "Dammam ⇄ Qatar border (Salwa)"):
 *   sedan (Camry, up to 3) from SAR 500, Toyota Fortuner (up to 5) from SAR 1,000, GMC Yukon (up to 7) from SAR 2,000,
 *   whole car, one way. Van: "Ask us". The sheet's "300 km, 3 hours" is replaced by the measured figures below.
 * ROUTING (OSRM, 16 Dec 2026) to the fixed point on the Saudi side used by data/qatar-border-page.ts (Highway 615
 *   approach, 24.7197, 50.8039, about 2 km before the frontier):
 *   Dhahran (26.2886, 50.1140) 217.8 km 162 min · Al Faisaliyah (26.3931, 50.0635) 224.9 km 164 min ·
 *   Al Khobar (26.2794, 50.2083) 231.2 km 167 min · Dammam Railway Station (26.4097, 50.1263) 231.3 km 168 min ·
 *   central Dammam (26.4367, 50.1039) 233.1 km 167 min (Valhalla 232.4 km 151 min, 30 Nov) · Ash Shati
 *   (26.4742, 50.1211) 236.9 km 171 min · King Abdulaziz Port (26.5112, 50.2032) 241.7 km 175 min · Qatif
 *   (26.5652, 49.9964) 247.2 km 177 min · King Fahd International Airport (26.4712, 49.7979) 249.7 km 178 min.
 *   Road (OSRM steps from central Dammam): Prince Mohammed bin Fahd Road (619), King Abdulaziz Road (615) and King
 *   Fahd Road (617) out of the city, then at ≈48 km Highway 95, "طريق الخبر سلوى الساحلي" (Khobar–Salwa coastal road),
 *   for ≈164 km, then the Salwa–Hofuf road (615) for the last ≈20 km. Does not pass through Hofuf or Abqaiq town.
 *   Governorates along the line (Nominatim reverse, every few km): Dammam to ≈50 km, Abqaiq ≈50–77 km, Al-Ahsa
 *   ≈77–130 km, Al-Udeid from ≈130 km. Salwa village (24.7408, 50.7583) ≈225 km.
 *   The old page said "300 km via Hofuf, 3 hours": replaced.
 * FACTS from data/qatar-border-page.ts (report 88): Salwa is the Saudi side (Al-Udeid Governorate); Abu Samra is the
 *   Qatar side, about 90 km from Doha. Return pickups from the Saudi side of Salwa are owner-confirmed (30 Nov 2026),
 *   by quotation. Official sources: Qatar MOI, Hayya, Visit Qatar, KSA Visa, ZATCA.
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu.
 * NOT claimed (the old page did): crossing hours, biometric steps, "fixed price", advice on Qatar-side transport.
 *   Also not claimed: border status or wait times, Qatar entry, our car crossing into Qatar, visa help.
 */

export const DQB_PATH = "/routes/dammam-to-qatar-border";
export const DQB_REVIEWED = "2026-12-16";

export const DQB_PHOTOS = {
  road: R2Q_PHOTOS.road,
  gulf: R2Q_PHOTOS.gulf,
  doha: R2Q_PHOTOS.hero,
  marjan: DK_PHOTOS.marjan,
  dammam: DK_PHOTOS.dammam,
  waterTower: DK_PHOTOS.waterTower,
  khobar: DK_PHOTOS.skyline,
  palms: DH_PHOTOS.palms,
  riyadh: RAL_PHOTOS.skyline,
};
export type DqbPk = keyof typeof DQB_PHOTOS;

export const DQB_PHOTOS_AR: typeof DQB_PHOTOS = {
  road: R2Q_PHOTOS_AR.road,
  gulf: R2Q_PHOTOS_AR.gulf,
  doha: R2Q_PHOTOS_AR.hero,
  marjan: DK_PHOTOS_AR.marjan,
  dammam: DK_PHOTOS_AR.dammam,
  waterTower: DK_PHOTOS_AR.waterTower,
  khobar: DK_PHOTOS_AR.skyline,
  palms: DH_PHOTOS_AR.palms,
  riyadh: RAL_PHOTOS_AR.skyline,
};

export const DQB = {
  h1: "Dammam to the Qatar Border by Private Car",
  kicker: "Dammam → Salwa, Saudi side · about 233 km · 2½–3 hours",
  intro:
    "A private car with driver from your door in Dammam, Khobar or Dhahran to the Saudi side of Salwa Border Crossing, the land border with Qatar. From SAR 500 for the whole car.",
  summary:
    "Dammam to the Qatar border is about 233 km by road from central Dammam to the Saudi side of Salwa Border Crossing, roughly 2½ to 3 hours of driving. The road runs south down the Khobar–Salwa coastal road (Highway 95) for most of the way, then the last stretch of the Salwa road. Your ride ends on the Saudi side. Border formalities, and transport on the Qatar side from Abu Samra, are separate. A private sedan for up to 3 passengers costs from SAR 500, a Toyota Fortuner for up to 5 from SAR 1,000 and a GMC Yukon for up to 7 from SAR 2,000, one way for the whole car. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 500", note: "Sedan · Fortuner from 1,000 · Yukon from 2,000" },
  formTitle: "Get your price to the Qatar border",
  glance: [
    { k: "Distance", v: "≈233 km from central Dammam" },
    { k: "Driving time", v: "2½–3 hours, plus time at the border" },
    { k: "Road", v: "Highway 95, the Khobar–Salwa coastal road" },
    { k: "Drop-off", v: "Saudi side of Salwa Border Crossing" },
    { k: "Qatar side", v: "Abu Samra, ≈90 km from Doha" },
    { k: "Hours", v: "24/7, stops when you ask" },
  ],
  ends: {
    heading: "Where your ride ends",
    intro: "This is a ride to the border, not through it. Here's who handles each part.",
    panels: [
      { step: "1", title: "Your door", text: "We collect you anywhere in Dammam, Khobar, Dhahran or Qatif, or at King Fahd International Airport.", tag: "Our car", photo: "dammam" as DqbPk },
      { step: "2", title: "Saudi side of Salwa", text: "About 233 km south of central Dammam, in Al-Udeid Governorate. The driver drops you at the agreed point and the ride ends here.", tag: "Drop-off", photo: "gulf" as DqbPk },
      { step: "3", title: "Abu Samra and Qatar", text: "The Qatar side of the crossing, about 90 km from Doha. The formalities and your onward transport are your own arrangements.", tag: "Not part of this ride", photo: "doha" as DqbPk },
    ],
  },
  bars: {
    heading: "How far is the border from your pickup?",
    intro: "Road distance and driving time to the Saudi side of Salwa, measured for this page. Light traffic, no stops.",
    max: 250,
    rows: [
      { from: "Dhahran", km: 218, time: "2 h 42 min" },
      { from: "Al Faisaliyah, Dammam", km: 225, time: "2 h 44 min" },
      { from: "Al Khobar", km: 231, time: "2 h 47 min" },
      { from: "Dammam Railway Station", km: 231, time: "2 h 48 min" },
      { from: "Central Dammam", km: 233, time: "2 h 47 min" },
      { from: "Ash Shati, Dammam Corniche", km: 237, time: "2 h 51 min" },
      { from: "King Abdulaziz Port", km: 242, time: "2 h 55 min" },
      { from: "Qatif", km: 247, time: "2 h 57 min" },
      { from: "King Fahd International Airport", km: 250, time: "2 h 58 min" },
    ],
    unit: "km",
    note: "Coming from Hofuf instead? It's about 162 km, roughly 2 hours. Ask us for the price.",
  },
  road: {
    heading: "Four governorates on one road",
    intro: "From central Dammam the car heads south down the coast. It doesn't go through Hofuf or Abqaiq town. Distances from central Dammam.",
    stops: [
      { km: "0", place: "Dammam", text: "Out of the city on Prince Mohammed bin Fahd, King Abdulaziz and King Fahd roads." },
      { km: "≈48", place: "Highway 95", text: "Onto the Khobar–Salwa coastal road. You stay on it for about 164 km." },
      { km: "≈50", place: "Abqaiq Governorate", text: "Open sand and power lines, with the city behind you." },
      { km: "≈77", place: "Al-Ahsa Governorate", text: "The road keeps well east of Hofuf and the oasis." },
      { km: "≈130", place: "Al-Udeid Governorate", text: "The far south-east of the Eastern Province, all the way down to Salwa." },
      { km: "≈225", place: "Salwa", text: "The small town on the Saudi side, then the last stretch to the crossing." },
      { km: "≈233", place: "Saudi side of the crossing", text: "Your drop-off." },
    ],
    unit: "km",
    stopsNote: "The driver stops whenever you ask, for prayer, food or a rest. Tell us at booking if you want a particular stop.",
  },
  leave: {
    heading: "When to leave Dammam",
    intro: "Plan your pickup from the time you want to reach the Saudi side. We've added a few minutes to the measured driving time.",
    cols: ["At the Saudi side by", "Leave Dammam, Khobar or Dhahran", "Leave Qatif, the port or the airport"],
    rows: [
      ["06:00", "03:00", "02:45"],
      ["09:00", "06:00", "05:45"],
      ["13:00", "10:00", "09:45"],
      ["18:00", "15:00", "14:45"],
    ],
    note: "Driving time only. The time you spend at the border varies and isn't something we can predict, so leave room for it if you have an appointment or a flight in Qatar.",
  },
  docs: {
    heading: "Before you set off for the border",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "A passport valid for your journey",
      "Permission to enter Qatar, if your nationality needs it",
      "If you live in Saudi Arabia: your residency documents and the exit and re-entry permission that applies to you",
      "Your onward plan from Abu Samra, arranged before you leave",
      "The current status of the crossing and the latest rules, checked on the day",
      "Child seats requested, with the children's ages",
    ],
    linksTitle: "Official sources",
    links: [
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
      { href: "https://www.hayya.qa", label: "Hayya Portal (Qatar visas and entry)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "Visit Qatar visa check (Qatar Tourism)" },
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa", label: "ZATCA (Saudi Zakat, Tax and Customs Authority)" },
    ],
    note: "This is general information, not legal or immigration advice. Requirements can change, so confirm them with the official sources.",
  },
  askCars: "Need a van, or more than 7 people? Send us the details on WhatsApp and we'll suggest a car and price.",
  next: {
    heading: "Going further, or coming back",
    items: [
      { title: "Coming back from Salwa", text: "We can collect you from the Saudi side of Salwa and drive you to Dammam, Khobar or the airport. Send your expected time and we'll quote.", link: null as null | { href: string; label: string }, photo: "waterTower" as DqbPk },
      { title: "All the way to Doha", text: "Starting from Khobar or the airport and going into Qatar? Those are separate rides with their own pages.", link: { href: "/routes/al-khobar-to-doha", label: "Khobar to Doha" }, photo: "doha" as DqbPk },
      { title: "The border, in more detail", text: "Salwa and Abu Samra, the road from four Saudi cities, and documents, on one page.", link: { href: "/border-transfers/qatar-border", label: "Qatar border transfers" }, photo: "gulf" as DqbPk },
    ],
    extra: { href: "/routes/dammam-airport-to-doha", label: "Dammam Airport to Doha" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/taxi-service/dammam", label: "Taxi in Dammam", text: "Rides around Dammam and the Corniche", photo: "marjan" as DqbPk },
      { href: "/taxi-service/khobar", label: "Taxi in Khobar", text: "Pickups across Khobar and Dhahran", photo: "khobar" as DqbPk },
      { href: "/routes/dammam-to-hofuf", label: "Dammam to Hofuf", text: "To the Al-Ahsa oasis instead", photo: "palms" as DqbPk },
      { href: "/routes/riyadh-to-qatar-border", label: "Riyadh to the Qatar border", text: "From the capital, about 480 km", photo: "riyadh" as DqbPk },
    ],
    chips: [
      { href: "/routes/dammam-to-bahrain", label: "Dammam to Bahrain" },
      { href: "/routes/dammam-to-al-batha-border", label: "Dammam to Al Batha border" },
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup address, date, the time you want to reach the border, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, Toyota Fortuner for up to 5, or GMC Yukon for up to 7." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 500." },
    { title: "Travel", text: "Door to the Saudi side of Salwa, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Car to the Qatar Border", text: "Send your pickup address, the date, the time you want to reach the Saudi side of Salwa, and how many passengers and bags. We reply with your car and price." },
};

export const DQB_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to the Qatar border?", answer: "From SAR 500 for a sedan (up to 3 passengers), SAR 1,000 for a Toyota Fortuner (up to 5) and SAR 2,000 for a GMC Yukon (up to 7), one way for the whole car." },
  { question: "How far is the Qatar border from Dammam?", answer: "About 233 km by road from central Dammam to the Saudi side of Salwa Border Crossing. From Al Khobar it's about 231 km, from Dhahran about 218 km and from King Fahd International Airport about 250 km." },
  { question: "How long does the drive take?", answer: "About 2½ to 3 hours of driving from Dammam, Khobar or Dhahran in light traffic, before any stops. Time at the border is extra and varies." },
  { question: "Which road does the car take?", answer: "South on Highway 95, the Khobar–Salwa coastal road, for about 164 km, then the Salwa road for the last stretch. It doesn't go through Hofuf." },
  { question: "Does the car take me into Qatar?", answer: "No. This ride ends at the agreed drop-off point on the Saudi side of Salwa. The border formalities and your transport on the Qatar side, from Abu Samra, are separate arrangements." },
  { question: "What is the Qatar side of the border called?", answer: "Abu Samra. It's about 90 km from Doha." },
  { question: "Can you pick me up from the border when I come back?", answer: "Yes. We can collect you from the Saudi side of Salwa and take you to Dammam, Khobar or the airport. Send your expected time and we'll give you a price." },
  { question: "What documents do I need?", answer: "A valid passport and any Qatar entry permission your nationality needs, plus Saudi residency and exit documents if you live in Saudi Arabia. Check the current rules with official sources such as the Qatar Ministry of Interior and Hayya before you travel." },
  { question: "Can you collect me from Dammam Airport?", answer: "Yes. King Fahd International Airport is about 250 km from the Saudi side of Salwa, just under 3 hours of driving. Same starting prices." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you want to reach the border and we'll set the pickup time." },
];

export const DQB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to the Qatar border (Salwa, Saudi side). My pickup, date and time:",
  waLabel: "Prefer WhatsApp?",
  k: { ends: "The handover", bars: "Distances", road: "The road", leave: "Timing", docs: "Documents", next: "After Salwa", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Qatar border questions",
  form: { serviceType: "Border Transfer", route: "Dammam to Qatar Border", pickup: "Dammam", dropoff: "Salwa Border (Saudi side)", message: "Pickup address, the time you want to reach the border, passengers, bags, child seats" },
};

export const DQB_UI_AR: typeof DQB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى حدود قطر (منفذ سلوى، الجانب السعودي). مكان الاستلام والتاريخ والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { ends: "أين تنتهي الرحلة", bars: "المسافات", road: "الطريق", leave: "التوقيت", docs: "الوثائق", next: "بعد سلوى", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى حدود قطر",
  form: { serviceType: "نقل إلى الحدود", route: "Dammam to Qatar Border", pickup: "Dammam", dropoff: "Salwa Border (Saudi side)", message: "عنوان الاستلام، والوقت الذي تريد الوصول فيه إلى الحدود، وعدد الركاب، والحقائب، ومقاعد الأطفال" },
};

export const DQB_AR: typeof DQB = {
  h1: "من الدمام إلى حدود قطر بسيارة خاصة",
  kicker: "الدمام ← سلوى، الجانب السعودي · نحو 233 كم · من ساعتين ونصف إلى 3 ساعات",
  intro:
    "سيارة خاصة مع سائق من باب بيتك في الدمام أو الخبر أو الظهران إلى الجانب السعودي من منفذ سلوى، المنفذ البري مع قطر. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الدمام إلى حدود قطر نحو 233 كم بالطريق من وسط الدمام إلى الجانب السعودي من منفذ سلوى، أي من ساعتين ونصف إلى 3 ساعات تقريبًا من القيادة. يتجه الطريق جنوبًا على طريق الخبر سلوى الساحلي (الطريق 95) معظم المسافة، ثم المقطع الأخير من طريق سلوى. تنتهي رحلتك على الجانب السعودي، أما إجراءات الحدود والتنقل على الجانب القطري من أبو سمرة فترتيبات منفصلة. سعر السيدان الخاصة (حتى 3 ركاب) من 500 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 1,000 ريال، وجي إم سي يوكن (حتى 7 ركاب) من 2,000 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "500 ريال", note: "سيدان · فورتشنر من 1,000 · يوكن من 2,000" },
  formTitle: "اعرف سعر رحلتك إلى حدود قطر",
  glance: [
    { k: "المسافة", v: "نحو 233 كم من وسط الدمام" },
    { k: "وقت القيادة", v: "من ساعتين ونصف إلى 3 ساعات، إضافة إلى الوقت عند الحدود" },
    { k: "الطريق", v: "الطريق 95، طريق الخبر سلوى الساحلي" },
    { k: "نقطة النزول", v: "الجانب السعودي من منفذ سلوى" },
    { k: "الجانب القطري", v: "أبو سمرة، نحو 90 كم من الدوحة" },
    { k: "أوقات العمل", v: "على مدار الساعة، والتوقف متى طلبت" },
  ],
  ends: {
    heading: "أين تنتهي رحلتك",
    intro: "هذه رحلة إلى الحدود وليست عبرها. إليك من يتولى كل جزء.",
    panels: [
      { step: "1", title: "باب بيتك", text: "نستلمك من أي مكان في الدمام أو الخبر أو الظهران أو القطيف، أو من مطار الملك فهد الدولي.", tag: "سيارتنا", photo: "dammam" },
      { step: "2", title: "الجانب السعودي من سلوى", text: "على بعد نحو 233 كم جنوب وسط الدمام، في محافظة العديد. يوصلك السائق إلى النقطة المتفق عليها وتنتهي الرحلة هنا.", tag: "نقطة النزول", photo: "gulf" },
      { step: "3", title: "أبو سمرة وقطر", text: "الجانب القطري من المنفذ، على بعد نحو 90 كم من الدوحة. الإجراءات والتنقل بعدها ترتيبات خاصة بك.", tag: "ليست ضمن هذه الرحلة", photo: "doha" },
    ],
  },
  bars: {
    heading: "كم تبعد الحدود عن مكان استلامك؟",
    intro: "المسافة بالطريق ووقت القيادة إلى الجانب السعودي من سلوى، قسناها لهذه الصفحة. في حركة سير خفيفة ومن دون توقف.",
    max: 250,
    rows: [
      { from: "الظهران", km: 218, time: "ساعتان و42 دقيقة" },
      { from: "الفيصلية، الدمام", km: 225, time: "ساعتان و44 دقيقة" },
      { from: "الخبر", km: 231, time: "ساعتان و47 دقيقة" },
      { from: "محطة قطار الدمام", km: 231, time: "ساعتان و48 دقيقة" },
      { from: "وسط الدمام", km: 233, time: "ساعتان و47 دقيقة" },
      { from: "الشاطئ، كورنيش الدمام", km: 237, time: "ساعتان و51 دقيقة" },
      { from: "ميناء الملك عبدالعزيز", km: 242, time: "ساعتان و55 دقيقة" },
      { from: "القطيف", km: 247, time: "ساعتان و57 دقيقة" },
      { from: "مطار الملك فهد الدولي", km: 250, time: "ساعتان و58 دقيقة" },
    ],
    unit: "كم",
    note: "قادم من الهفوف بدلًا من ذلك؟ المسافة نحو 162 كم، قرابة ساعتين. اسألنا عن السعر.",
  },
  road: {
    heading: "أربع محافظات على طريق واحد",
    intro: "من وسط الدمام تتجه السيارة جنوبًا على الساحل، ولا تمر بالهفوف ولا بمدينة بقيق. المسافات من وسط الدمام.",
    stops: [
      { km: "0", place: "الدمام", text: "الخروج من المدينة عبر طريق الأمير محمد بن فهد وطريق الملك عبدالعزيز وطريق الملك فهد." },
      { km: "نحو 48", place: "الطريق 95", text: "الدخول إلى طريق الخبر سلوى الساحلي، والبقاء عليه نحو 164 كم." },
      { km: "نحو 50", place: "محافظة بقيق", text: "رمال مفتوحة وخطوط كهرباء، والمدينة خلفك." },
      { km: "نحو 77", place: "محافظة الأحساء", text: "يبقى الطريق شرق الهفوف والواحة بمسافة كبيرة." },
      { km: "نحو 130", place: "محافظة العديد", text: "أقصى جنوب شرق المنطقة الشرقية، حتى سلوى." },
      { km: "نحو 225", place: "سلوى", text: "البلدة الصغيرة على الجانب السعودي، ثم المقطع الأخير إلى المنفذ." },
      { km: "نحو 233", place: "الجانب السعودي من المنفذ", text: "نقطة نزولك." },
    ],
    unit: "كم",
    stopsNote: "يتوقف السائق متى طلبت، للصلاة أو الطعام أو الاستراحة. أخبرنا عند الحجز إن أردت التوقف في مكان معين.",
  },
  leave: {
    heading: "متى تغادر الدمام؟",
    intro: "حدد وقت الاستلام بحسب الوقت الذي تريد الوصول فيه إلى الجانب السعودي. أضفنا بضع دقائق إلى وقت القيادة المقيس.",
    cols: ["الوصول إلى الجانب السعودي قبل", "المغادرة من الدمام أو الخبر أو الظهران", "المغادرة من القطيف أو الميناء أو المطار"],
    rows: [
      ["06:00", "03:00", "02:45"],
      ["09:00", "06:00", "05:45"],
      ["13:00", "10:00", "09:45"],
      ["18:00", "15:00", "14:45"],
    ],
    note: "هذا وقت القيادة فقط. يختلف الوقت الذي تقضيه عند الحدود ولا يمكننا توقعه، فاترك له متسعًا إن كان لديك موعد أو رحلة طيران في قطر.",
  },
  docs: {
    heading: "قبل أن تنطلق إلى الحدود",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "جواز سفر صالح لرحلتك",
      "إذن دخول قطر إن كانت جنسيتك تتطلبه",
      "إن كنت مقيمًا في السعودية: وثائق إقامتك وتأشيرة الخروج والعودة التي تنطبق عليك",
      "خطتك للتنقل من أبو سمرة، مرتبة قبل أن تغادر",
      "الوضع الحالي للمنفذ وأحدث الأنظمة، تتحقق منها في يوم السفر",
      "طلب مقاعد الأطفال مع أعمار الأطفال",
    ],
    linksTitle: "مصادر رسمية",
    links: [
      { href: "https://portal.moi.gov.qa", label: "وزارة الداخلية القطرية" },
      { href: "https://www.hayya.qa", label: "بوابة هيّا (تأشيرات قطر والدخول إليها)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "التحقق من التأشيرة عبر زوروا قطر (قطر للسياحة)" },
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية الرسمية" },
      { href: "https://zatca.gov.sa", label: "هيئة الزكاة والضريبة والجمارك" },
    ],
    note: "هذه معلومات عامة وليست استشارة قانونية أو استشارة في الهجرة. قد تتغير المتطلبات، فتأكد منها لدى المصادر الرسمية.",
  },
  askCars: "تحتاج إلى فان، أو أنتم أكثر من 7 أشخاص؟ أرسل لنا التفاصيل عبر واتساب ونقترح عليك السيارة والسعر.",
  next: {
    heading: "إلى أبعد من ذلك، أو في طريق العودة",
    items: [
      { title: "العودة من سلوى", text: "يمكننا استلامك من الجانب السعودي من سلوى وإيصالك إلى الدمام أو الخبر أو المطار. أرسل وقت وصولك المتوقع ونرسل لك السعر.", link: null, photo: "waterTower" },
      { title: "حتى الدوحة", text: "تنطلق من الخبر أو من المطار وتتجه إلى داخل قطر؟ هذه رحلات منفصلة ولكل منها صفحتها.", link: { href: "/routes/al-khobar-to-doha", label: "من الخبر إلى الدوحة" }, photo: "doha" },
      { title: "الحدود بالتفصيل", text: "سلوى وأبو سمرة، والطريق من أربع مدن سعودية، والوثائق، في صفحة واحدة.", link: { href: "/border-transfers/qatar-border", label: "التوصيل إلى حدود قطر" }, photo: "gulf" },
    ],
    extra: { href: "/routes/dammam-airport-to-doha", label: "من مطار الدمام إلى الدوحة" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/taxi-service/dammam", label: "تاكسي الدمام", text: "مشاوير داخل الدمام وعلى الكورنيش", photo: "marjan" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر", text: "الاستلام من أنحاء الخبر والظهران", photo: "khobar" },
      { href: "/routes/dammam-to-hofuf", label: "من الدمام إلى الهفوف", text: "إلى واحة الأحساء بدلًا من ذلك", photo: "palms" },
      { href: "/routes/riyadh-to-qatar-border", label: "من الرياض إلى حدود قطر", text: "من العاصمة، نحو 480 كم", photo: "riyadh" },
    ],
    chips: [
      { href: "/routes/dammam-to-bahrain", label: "من الدمام إلى البحرين" },
      { href: "/routes/dammam-to-al-batha-border", label: "من الدمام إلى منفذ البطحاء" },
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوان الاستلام والتاريخ والوقت الذي تريد الوصول فيه إلى الحدود وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو تويوتا فورتشنر حتى 5، أو جي إم سي يوكن حتى 7." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 500 ريال." },
    { title: "سافر", text: "من بابك إلى الجانب السعودي من سلوى، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك إلى حدود قطر", text: "أرسل عنوان الاستلام والتاريخ والوقت الذي تريد الوصول فيه إلى الجانب السعودي من سلوى وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DQB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى حدود قطر؟", answer: "من 500 ريال للسيدان (حتى 3 ركاب)، و1,000 ريال لتويوتا فورتشنر (حتى 5)، و2,000 ريال لجي إم سي يوكن (حتى 7)، للاتجاه الواحد وللسيارة كاملة." },
  { question: "كم تبعد حدود قطر عن الدمام؟", answer: "نحو 233 كم بالطريق من وسط الدمام إلى الجانب السعودي من منفذ سلوى. ومن الخبر نحو 231 كم، ومن الظهران نحو 218 كم، ومن مطار الملك فهد الدولي نحو 250 كم." },
  { question: "كم تستغرق الرحلة؟", answer: "من ساعتين ونصف إلى 3 ساعات تقريبًا من القيادة من الدمام أو الخبر أو الظهران في حركة سير خفيفة، قبل أي توقف. الوقت عند الحدود إضافي ويختلف." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "جنوبًا على الطريق 95، طريق الخبر سلوى الساحلي، نحو 164 كم، ثم طريق سلوى للمقطع الأخير. ولا يمر بالهفوف." },
  { question: "هل توصلني السيارة إلى داخل قطر؟", answer: "لا. تنتهي هذه الرحلة عند نقطة النزول المتفق عليها على الجانب السعودي من سلوى. أما إجراءات الحدود والتنقل على الجانب القطري من أبو سمرة فترتيبات منفصلة." },
  { question: "ما اسم الجانب القطري من الحدود؟", answer: "أبو سمرة، ويبعد نحو 90 كم عن الدوحة." },
  { question: "هل تستلمونني من الحدود عند عودتي؟", answer: "نعم. يمكننا استلامك من الجانب السعودي من سلوى وإيصالك إلى الدمام أو الخبر أو المطار. أرسل وقت وصولك المتوقع ونرسل لك السعر." },
  { question: "ما الوثائق التي أحتاجها؟", answer: "جواز سفر صالح وإذن دخول قطر إن كانت جنسيتك تتطلبه، إضافة إلى وثائق الإقامة والخروج السعودية إن كنت مقيمًا في السعودية. تحقق من الأنظمة الحالية لدى المصادر الرسمية مثل وزارة الداخلية القطرية وبوابة هيّا قبل السفر." },
  { question: "هل تستلمونني من مطار الدمام؟", answer: "نعم. يبعد مطار الملك فهد الدولي نحو 250 كم عن الجانب السعودي من سلوى، أي أقل بقليل من 3 ساعات من القيادة، بالأسعار الابتدائية نفسها." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الوصول فيه إلى الحدود ونحدد لك وقت الاستلام." },
];

const W = "https://en.wikipedia.org/wiki/";
export const DQB_MENTIONS = [
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "Place", name: "Abu Samra", sameAs: `${W}Abu_Samra` },
  { "@type": "Place", name: "Eastern Province", sameAs: `${W}Eastern_Province,_Saudi_Arabia` },
  { "@type": "Place", name: "Al-Ahsa Governorate", sameAs: `${W}Al-Ahsa_Governorate` },
  { "@type": "Country", name: "Qatar", sameAs: `${W}Qatar` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
