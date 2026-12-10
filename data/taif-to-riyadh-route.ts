import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { TAIF_PHOTOS } from "@/data/jeddah-to-taif-route";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";

/**
 * /routes/taif-to-riyadh and its Arabic page — copy for components/routes/TaifRiyadhRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: the drive home from the mountains to the capital as a road log
 * (km from Taif, where the towns are, the empty stretch), Riyadh arrival points, pickups around Taif.
 * The reverse page (data/riyadh-to-taif-route.ts) covers car vs plane and what to see in Taif.
 *
 * Prices (owner price list, 10 Dec 2026): sedan from 1,200 SAR, GMC Yukon from 1,500 SAR, starting
 * prices for the whole car. 24/7, stops on request, no overnight stays.
 * Routing (OSRM, 10 Dec 2026) from Taif centre (21.2703, 40.4158): west Riyadh (Al Suwaidi) 776.7 km ·
 *   Olaya / Kingdom Centre 788.5 km · Diriyah 791.9 km · KAFD 795.5 km · Riyadh Front 809.0 km ·
 *   King Khalid International Airport 820.9 km.
 * Road log = 787 km (Taif centre ↔ Kingdom Centre) minus each town's km from the Kingdom Centre
 *   (data/riyadh-makkah/shared.ts): Al-Hawiyah ≈22, Al-Muwayh ≈194, Zalim ≈247, Halaban ≈496,
 *   Al-Quway'iyah ≈616, Al-Muzahimiyah ≈730; no town between Zalim and Halaban (≈250 km).
 */

export const TFR_PATH = "/routes/taif-to-riyadh";
export const TFR_REVIEWED = "2026-12-10";

export const TFR_PHOTOS = {
  hero: B2R_PHOTOS.hero,
  plateau: TAIF_PHOTOS.plateau,
  muwayh: RMC_NEW_PHOTOS.muwayh,
  fuel: MP.fuelStop,
  tuwaiq: MP.tuwaiq,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  airport: RIYADH_PHOTOS.airport,
  turaif: RIYADH_PHOTOS.turaif,
};

type Pk = keyof typeof TFR_PHOTOS;

export const TFR = {
  h1: "Taif to Riyadh Private Transfer",
  kicker: "Taif → Riyadh · the drive home to the capital",
  summary:
    "A private car from Taif to anywhere in Riyadh: about 777–821 km on Route 40, roughly 8–9 hours of driving depending on where in Riyadh you're going. Sedan from 1,200 SAR, GMC Yukon from 1,500 SAR, for the whole car.",
  intro: "Summer's over, or the work trip is done. We collect you in Taif, Al Hada or Al Shafa and drive you home to Riyadh in one car, stopping wherever you need.",
  stat: [
    { k: "≈788 km", v: "Taif to Olaya" },
    { k: "8–9 h", v: "of driving" },
    { k: "from 1,200 SAR", v: "whole car" },
  ],
  formTitle: "Get your Taif to Riyadh price",
  log: {
    heading: "The road log, from Taif",
    intro: "Kilometres from central Taif along Route 40. Plan your stops around the towns.",
    items: [
      { km: "0", title: "Taif", text: "Pickup at your hotel, home or chalet.", photo: "plateau" as Pk },
      { km: "≈22", title: "Al-Hawiyah", text: "Taif's northern district, where you join Route 40.", photo: null },
      { km: "≈194", title: "Al-Muwayh", text: "A town on the road, with the old King Abdulaziz palace.", photo: "muwayh" as Pk },
      { km: "≈247", title: "Zalim", text: "The last town for a long way. Stop here if anyone needs a break.", photo: null },
      { km: "247–496", title: "About 250 km of open desert", text: "No towns on the road between Zalim and Halaban.", photo: null, warn: true },
      { km: "≈496", title: "Halaban", text: "Back among towns: a good place to stop.", photo: "fuel" as Pk },
      { km: "≈616", title: "Al-Quway'iyah", text: "A last break before the final stretch to Riyadh.", photo: null },
      { km: "≈730", title: "Al-Muzahimiyah and the Tuwaiq escarpment", text: "The road climbs through the cliffs towards Riyadh.", photo: "tuwaiq" as Pk },
      { km: "≈777–821", title: "Riyadh", text: "Your address anywhere in the city.", photo: null },
    ] as { km: string; title: string; text: string; photo: Pk | null; warn?: boolean }[],
  },
  riyadh: {
    heading: "Where in Riyadh?",
    intro: "Road distance from central Taif.",
    items: [
      { name: "West Riyadh (Al Suwaidi)", km: "≈777 km", photo: null as Pk | null },
      { name: "Olaya & the Kingdom Centre", km: "≈788 km", photo: "kingdom" as Pk },
      { name: "Diriyah", km: "≈792 km", photo: "turaif" as Pk },
      { name: "KAFD", km: "≈796 km", photo: "kafd" as Pk },
      { name: "Riyadh Front", km: "≈809 km", photo: null },
      { name: "King Khalid International Airport", km: "≈821 km", photo: "airport" as Pk },
    ],
  },
  pickup: {
    heading: "Pickup around Taif",
    text: "Anywhere in Taif city, Al-Hawiyah and Taif Regional Airport, or up in the hills at Al Hada and Al Shafa (from Al Shafa, add about 30 km). For trips around the city itself, see our [Taif taxi service](/taxi-service/taif). Not in Taif? [Makkah to Riyadh](/routes/makkah-to-riyadh) and [Jeddah to Riyadh](/routes/jeddah-to-riyadh) have pages of their own.",
  },
  flight: {
    heading: "Catching a flight from Riyadh?",
    text: "King Khalid International Airport is on the far north side of Riyadh, about 821 km from Taif. Add your airline's check-in time and a good margin; our [Riyadh Airport transfers](/airport-transfer/riyadh-airport) page has the terminal details.",
  },
  who: [
    { title: "Families after the summer", text: "Back to Riyadh with the whole holiday in the boot." },
    { title: "Students and staff", text: "The start of term or a new posting in the capital." },
    { title: "Rose buyers", text: "Taif rose water and oil, carried home safely." },
    { title: "After Umrah via Taif", text: "Already in the mountains after Makkah? We start from Taif." },
  ],
  steps: [
    { title: "Send the trip", text: "Taif pickup, Riyadh address, date, passengers and bags." },
    { title: "Get the price", text: "We reply with the car and the price, from 1,200 SAR." },
    { title: "Confirm", text: "Check the details and the pickup time." },
    { title: "Drive home", text: "Your driver collects you at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Taif to Riyadh Car", text: "Send your Taif pickup, Riyadh address, date and number of passengers. We reply with your price and the car." },
};

export const TFR_FAQS: Faq[] = [
  { question: "How much is a taxi from Taif to Riyadh?", answer: "A private sedan from Taif to Riyadh starts from 1,200 SAR and a GMC Yukon from 1,500 SAR, one way for the whole car. We confirm the exact price when you book." },
  { question: "How long is the drive from Taif to Riyadh?", answer: "About 8–9 hours of driving. Central Taif to Olaya is about 788 km; west Riyadh is a little closer and King Khalid Airport about 821 km." },
  { question: "Where is the long stretch with no towns?", answer: "Between Zalim (about 247 km from Taif) and Halaban (about 496 km), roughly 250 km of open desert. Stop in Zalim or Al-Muwayh before it." },
  { question: "Can you collect us from Al Hada or Al Shafa?", answer: "Yes. Pickups anywhere around Taif are fine, including Al Hada, Al Shafa and Taif Regional Airport." },
  { question: "Can you drop me at King Khalid International Airport?", answer: "Yes. It's about 821 km from central Taif. Leave enough time for check-in and a margin for stops." },
  { question: "Which car is best for a family with luggage?", answer: "The GMC Yukon, from 1,500 SAR: room for up to 7 people and their suitcases." },
  { question: "Can we break the trip overnight?", answer: "No, we don't provide overnight stays. We stop wherever you like during the day's drive." },
  { question: "Can I leave Taif at night?", answer: "Yes. We work 24/7." },
];

export const TFR_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Taif to Riyadh.",
  waLabel: "Prefer WhatsApp?",
  waStop: "Plan stops on WhatsApp",
  k: { log: "On the road", riyadh: "Arrival", pickup: "Pickup", flight: "Airport", who: "Who books it", booking: "Booking", faq: "Questions" },
  whoTitle: "Who drives home this way",
  stepsTitle: "Book in four steps",
  faqTitle: "Taif to Riyadh questions",
  chips: [
    { href: "/routes/riyadh-to-taif", label: "Riyadh to Taif" },
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/airport-transfer/taif-airport", label: "Taif Airport transfers" },
    { href: "/routes/taif-to-makkah", label: "Taif to Makkah" },
  ],
  form: { serviceType: "Intercity Transfer", route: "Taif to Riyadh", pickup: "Taif", dropoff: "Riyadh", message: "Your Taif address, Riyadh address, bags, child seats" },
};

export const TFR_UI_AR: typeof TFR_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الطائف إلى الرياض.",
  waLabel: "تفضّل واتساب؟",
  waStop: "خطط للتوقفات عبر واتساب",
  k: { log: "على الطريق", riyadh: "الوصول", pickup: "الاستلام", flight: "المطار", who: "من يحجز الرحلة", booking: "الحجز", faq: "أسئلة" },
  whoTitle: "من يعود إلى الرياض بهذا الطريق",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الطائف إلى الرياض",
  chips: [
    { href: "/routes/riyadh-to-taif", label: "من الرياض إلى الطائف" },
    { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    { href: "/airport-transfer/taif-airport", label: "النقل من مطار الطائف" },
    { href: "/routes/taif-to-makkah", label: "من الطائف إلى مكة" },
  ],
  form: { serviceType: "نقل بين المدن", route: "Taif to Riyadh", pickup: "Taif", dropoff: "Riyadh", message: "عنوانك في الطائف، العنوان في الرياض، الحقائب، مقاعد الأطفال" },
};

export const TFR_PHOTOS_AR: typeof TFR_PHOTOS = {
  hero: { ...TFR_PHOTOS.hero, alt: "أفق الرياض عند الغسق وبرج الفيصلية المضيء وقوس برج المملكة فوق شوارع المدينة", caption: "الرياض عند الغسق: برج الفيصلية وبرج المملكة" },
  plateau: { ...TFR_PHOTOS.plateau, alt: "تلال متموجة تتناثر فيها الشجيرات على الهضبة المرتفعة حول الطائف", caption: "الهضبة حول الطائف، نقطة الانطلاق" },
  muwayh: { ...TFR_PHOTOS.muwayh, alt: "الأسوار الطينية وبرج البوابة لقصر الملك عبدالعزيز في المويه", caption: "قصر الملك عبدالعزيز في المويه" },
  fuel: { ...TFR_PHOTOS.fuel, alt: "محطة وقود مضاءة بجانب الطريق عند الغروب", caption: "محطة استراحة على الطريق" },
  tuwaiq: { ...TFR_PHOTOS.tuwaiq, alt: "طريق مكة يشق منحدرات جبال طويق غرب الرياض", caption: "جبال طويق قبل الرياض" },
  kingdom: { ...TFR_PHOTOS.kingdom, alt: "برج المملكة في العليا بالرياض", caption: "برج المملكة، العليا" },
  kafd: { ...TFR_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي في الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  airport: { ...TFR_PHOTOS.airport, alt: "واجهة مبنى الركاب في مطار الملك خالد الدولي", caption: "مطار الملك خالد الدولي" },
  turaif: { ...TFR_PHOTOS.turaif, alt: "مباني حي الطريف الطينية في الدرعية", caption: "حي الطريف في الدرعية" },
};

export const TFR_AR: typeof TFR = {
  h1: "نقل خاص من الطائف إلى الرياض",
  kicker: "الطائف ← الرياض · طريق العودة إلى العاصمة",
  summary:
    "سيارة خاصة من الطائف إلى أي مكان في الرياض: نحو 777 ـ 821 كم على الطريق 40، وقرابة 8 ـ 9 ساعات من القيادة حسب وجهتك في الرياض. السيدان من 1,200 ريال، وجي إم سي يوكن من 1,500 ريال، للسيارة كاملة.",
  intro: "انتهى الصيف أو انتهت رحلة العمل. نستلمك في الطائف أو الهدا أو الشفا ونعيدك إلى الرياض بسيارة واحدة، مع التوقف حيث تحتاج.",
  stat: [
    { k: "نحو 788 كم", v: "من الطائف إلى العليا" },
    { k: "8 ـ 9 ساعات", v: "من القيادة" },
    { k: "من 1,200 ريال", v: "للسيارة كاملة" },
  ],
  formTitle: "اطلب سعر رحلتك من الطائف إلى الرياض",
  log: {
    heading: "سجل الطريق من الطائف",
    intro: "الكيلومترات من وسط الطائف على الطريق 40. خطط لتوقفاتك حول المدن.",
    items: [
      { km: "0", title: "الطائف", text: "الاستلام من فندقك أو منزلك أو شاليهك.", photo: "plateau" as Pk },
      { km: "≈22", title: "الحوية", text: "الحي الشمالي للطائف، حيث تدخل الطريق 40.", photo: null },
      { km: "≈194", title: "المويه", text: "بلدة على الطريق، وفيها قصر الملك عبدالعزيز القديم.", photo: "muwayh" as Pk },
      { km: "≈247", title: "ظلم", text: "آخر بلدة لمسافة طويلة. توقف هنا إن احتاج أحد إلى استراحة.", photo: null },
      { km: "247–496", title: "نحو 250 كم من الصحراء المفتوحة", text: "لا مدن على الطريق بين ظلم وحلبان.", photo: null, warn: true },
      { km: "≈496", title: "حلبان", text: "عودة إلى المدن: مكان مناسب للتوقف.", photo: "fuel" as Pk },
      { km: "≈616", title: "القويعية", text: "استراحة أخيرة قبل المرحلة الأخيرة إلى الرياض.", photo: null },
      { km: "≈730", title: "المزاحمية وجبال طويق", text: "يصعد الطريق عبر المنحدرات نحو الرياض.", photo: "tuwaiq" as Pk },
      { km: "≈777–821", title: "الرياض", text: "عنوانك في أي مكان بالمدينة.", photo: null },
    ] as { km: string; title: string; text: string; photo: Pk | null; warn?: boolean }[],
  },
  riyadh: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق من وسط الطائف.",
    items: [
      { name: "غرب الرياض (السويدي)", km: "نحو 777 كم", photo: null as Pk | null },
      { name: "العليا وبرج المملكة", km: "نحو 788 كم", photo: "kingdom" as Pk },
      { name: "الدرعية", km: "نحو 792 كم", photo: "turaif" as Pk },
      { name: "كافد", km: "نحو 796 كم", photo: "kafd" as Pk },
      { name: "واجهة الرياض", km: "نحو 809 كم", photo: null },
      { name: "مطار الملك خالد الدولي", km: "نحو 821 كم", photo: "airport" as Pk },
    ],
  },
  pickup: {
    heading: "الاستلام حول الطائف",
    text: "من أي مكان في مدينة الطائف والحوية ومطار الطائف الإقليمي، أو من المرتفعات في الهدا والشفا (من الشفا أضف نحو 30 كم). وللتنقل داخل المدينة نفسها، راجع [خدمة التاكسي في الطائف](/taxi-service/taif). لست في الطائف؟ لرحلتي [من مكة إلى الرياض](/routes/makkah-to-riyadh) و[من جدة إلى الرياض](/routes/jeddah-to-riyadh) صفحتان خاصتان.",
  },
  flight: {
    heading: "لديك رحلة طيران من الرياض؟",
    text: "يقع مطار الملك خالد الدولي في أقصى شمال الرياض، على بعد نحو 821 كم من الطائف. أضف وقت تسجيل الوصول لدى شركة الطيران وهامشًا جيدًا؛ وفي صفحة [النقل من مطار الرياض](/airport-transfer/riyadh-airport) تفاصيل الصالات.",
  },
  who: [
    { title: "العائلات بعد الصيف", text: "العودة إلى الرياض ومعها كل أغراض الإجازة." },
    { title: "الطلاب والموظفون", text: "بداية الدراسة أو عمل جديد في العاصمة." },
    { title: "مشترو الورد", text: "ماء الورد الطائفي ودهنه يصلان إلى البيت بأمان." },
    { title: "بعد العمرة مرورًا بالطائف", text: "في الجبال بعد مكة؟ ننطلق بك من الطائف." },
  ],
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الطائف، والعنوان في الرياض، والتاريخ، وعدد الركاب والحقائب." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر، ويبدأ من 1,200 ريال." },
    { title: "أكّد الحجز", text: "راجع التفاصيل وموعد الاستلام." },
    { title: "عُد إلى البيت", text: "يستلمك سائقك في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الطائف إلى الرياض", text: "أرسل مكان الاستلام في الطائف والعنوان في الرياض والتاريخ وعدد الركاب، ونرد عليك بالسعر والسيارة." },
};

export const TFR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الطائف إلى الرياض؟", answer: "يبدأ سعر السيدان الخاصة من الطائف إلى الرياض من 1,200 ريال، وجي إم سي يوكن من 1,500 ريال، للاتجاه الواحد وللسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "كم تستغرق القيادة من الطائف إلى الرياض؟", answer: "نحو 8 ـ 9 ساعات. من وسط الطائف إلى العليا نحو 788 كم؛ وغرب الرياض أقرب قليلًا، ومطار الملك خالد نحو 821 كم." },
  { question: "أين المسافة الطويلة التي لا مدن فيها؟", answer: "بين ظلم (نحو 247 كم من الطائف) وحلبان (نحو 496 كم)، أي قرابة 250 كم من الصحراء المفتوحة. توقف في ظلم أو المويه قبلها." },
  { question: "هل تستلموننا من الهدا أو الشفا؟", answer: "نعم. الاستلام من أي مكان حول الطائف، بما في ذلك الهدا والشفا ومطار الطائف الإقليمي." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي؟", answer: "نعم. يبعد نحو 821 كم عن وسط الطائف. اترك وقتًا كافيًا لتسجيل الوصول وهامشًا للتوقفات." },
  { question: "أي سيارة أنسب لعائلة معها أمتعة؟", answer: "جي إم سي يوكن، من 1,500 ريال: تتسع لسبعة أشخاص وحقائبهم." },
  { question: "هل يمكن تقسيم الرحلة بالمبيت؟", answer: "لا، لا نوفر رحلات تتضمن المبيت. نتوقف حيث تشاء خلال يوم القيادة." },
  { question: "هل يمكنني مغادرة الطائف ليلًا؟", answer: "نعم. نعمل على مدار الساعة." },
];
