import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";

/**
 * /routes/riyadh-to-jeddah and its Arabic page — copy for components/routes/RiyadhJeddahRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: how far and how long; what it costs per car and,
 * split between the passengers, per seat; which car for my group; which road and where we stop; can I stop for
 * Umrah or get dropped at a Makkah hotel; where in Riyadh you collect me and where in Jeddah you drop me.
 * The reverse page (data/jeddah-to-riyadh-route.ts) covers Jeddah, Jeddah Airport and Makkah pickups, the
 * Umrah parking supplement at Jeddah Airport, the milestone road and arrivals in Riyadh; FAQs do not repeat.
 * The airport variant (/routes/riyadh-airport-to-jeddah) stays the page for landing at King Khalid Airport.
 *
 * PRICES (data/route-vehicle-fares.ts, owner list 8 Dec 2026): Camry 1,500 · Fortuner 1,700 · Staria/H1 van
 *   2,500 · GMC Yukon XL 3,000, SAR, whole car, one way, starting prices. Pricing rule: Makkah = Jeddah.
 * OWNER: 24/7; stops wherever the client asks; NO overnight stays; drivers speak Arabic and Urdu.
 * Routing (OSRM, 11 Dec 2026), Kingdom Centre, Olaya (24.7114, 46.6744) → central Jeddah (21.5433, 39.1728)
 *   953.7 km / 10.5 h free-flow (reverse 951.0 km). Road: Route 40 "Makkah Road" from km 47 to km 930, then the
 *   Jeddah–Makkah expressway and the Haramain road into Jeddah. The site already publishes ≈950 km · 9.5–10.5 h.
 *   From Olaya: Al-Balad 947 · Tahlia St 953 · North Corniche 967 · KAIA 963 · Obhur 981 · Makkah (Haram) 872.
 *   To central Jeddah: west Riyadh 943 · south Riyadh 954 · north Riyadh 967 · King Khalid Airport 986.
 *   Towns on the road (data/riyadh-makkah/shared.ts, km from Olaya): Al-Muzahimiyah 57 · Al-Quway'iyah 171 ·
 *   Halaban 291 · Zalim 540 · Al-Muwayh 593 · As-Sayl al-Kabir (Qarn al-Manazil miqat) 789 · Makkah 872.
 *   Between Halaban and Zalim (~250 km) there is no town on the road. Routing data shows no toll sections.
 * NOT stated: fixed or all-inclusive prices, fuel/toll inclusions, luggage help, arrival-time guarantees,
 *   flight times or airfares, English-speaking drivers.
 */

export const RJD_PATH = "/routes/riyadh-to-jeddah";
export const RJD_REVIEWED = "2026-12-11";

export const RJD_PHOTOS = {
  hero: RIYADH_PHOTOS.skyline,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  ruh: RIYADH_PHOTOS.airport,
  tuwaiq: MP.tuwaiq,
  muwayh: RMC_NEW_PHOTOS.muwayh,
  fuel: MP.fuelStop,
  miqat: MP.qarnManazil,
  balad: MP.alBalad,
  corniche: MP.jeddahCorniche,
  waterfront: MP.jeddahWaterfront,
  kaia: JED_PHOTOS.aerial,
  abraj: MP.abraj,
};
type Pk = keyof typeof RJD_PHOTOS;

export const RJD = {
  h1: "Riyadh to Jeddah by Private Car",
  kicker: "Najd to the Red Sea · one car, door to door",
  summary:
    "Riyadh to Jeddah is about 950 km by road on Highway 40, roughly 9½–10½ hours of driving before stops. A private car costs from SAR 1,500 one way for a Toyota Camry (whole car), SAR 1,700 for a Toyota Fortuner, SAR 2,500 for a van and SAR 3,000 for a GMC Yukon XL. Available 24/7, stops whenever you ask, drop-off anywhere in Jeddah or at your hotel in Makkah.",
  intro:
    "From your door in Riyadh to your door in Jeddah, across the middle of the country on one road. You choose the car, the time you leave and where you stop; the price is for the whole car, not per seat.",
  big: "≈950",
  bigUnit: "km on Highway 40",
  price: { label: "From", value: "SAR 1,500", note: "Toyota Camry · whole car · one way" },
  formTitle: "Get your Riyadh to Jeddah price",
  answers: {
    heading: "The short answers",
    items: [
      { q: "How far?", a: "About 950 km from Olaya to central Jeddah. Starting in north Riyadh or ending on the north Corniche adds about 13 km each." },
      { q: "How long?", a: "Roughly 9½–10½ hours of driving. With prayer, food and rest stops, plan for a full day." },
      { q: "How much?", a: "From SAR 1,500 for a sedan, up to SAR 3,000 for a GMC Yukon XL. One price for the whole car." },
      { q: "Which road?", a: "Highway 40, the Makkah road, for almost 900 km, then the Jeddah–Makkah expressway into the city." },
    ],
  },
  split: {
    heading: "What it comes to per seat",
    intro: "The fare is for the car, so the more of you travel, the less each person pays. Starting fares divided by the seats in each car:",
    rows: [
      { car: "Toyota Camry", seats: "3 passengers", fare: "SAR 1,500", each: "SAR 500 each" },
      { car: "Toyota Fortuner", seats: "5 passengers", fare: "SAR 1,700", each: "SAR 340 each" },
      { car: "Hyundai Staria or H1", seats: "7 passengers", fare: "SAR 2,500", each: "about SAR 357 each" },
      { car: "GMC Yukon XL", seats: "7 passengers", fare: "SAR 3,000", each: "about SAR 429 each" },
    ],
    note: "Simple arithmetic on the starting fares, with every seat taken. You pay one price for the car; how you share it is up to you.",
  },
  road: {
    heading: "Highway 40, west across the country",
    intro: "Almost the whole trip is one road. Distances are from Olaya; the driver stops wherever you ask.",
    stops: [
      { km: 0, label: "Riyadh", text: "Pickup at your door" },
      { km: 171, label: "Al-Quway'iyah", text: "First proper town: fuel and breakfast" },
      { km: 291, label: "Halaban", text: "Then about 250 km with no town on the road" },
      { km: 593, label: "Al-Muwayh", text: "Into Makkah Province" },
      { km: 789, label: "Qarn al-Manazil", text: "The miqat at As-Sayl al-Kabir" },
      { km: 872, label: "Makkah", text: "Your hotel, if Makkah is your stop" },
      { km: 950, label: "Jeddah", text: "Your address on the Red Sea" },
    ],
    photos: ["tuwaiq", "muwayh", "fuel"] as Pk[],
    tolls: "The routing data we checked shows no toll sections on this road.",
    makkahNote: "Entry to Makkah is for Muslims only, and the road is planned for everyone in the car.",
  },
  umrah: {
    heading: "Umrah on the way to Jeddah?",
    text: "The road passes the Qarn al-Manazil miqat about 80 km before Makkah. Tell us and the driver stops so you can enter ihram there. If you'd rather end the trip at your Makkah hotel, the starting price is the same as Jeddah. Want to perform Umrah and then carry on to Jeddah the same day? Ask on WhatsApp and we'll price it with you.",
    permit: "Umrah permits are issued through Nusuk, the Ministry of Hajj and Umrah's platform.",
    source: { label: "Nusuk (Umrah permits)", href: "https://www.nusuk.sa/" },
    waLabel: "Ask about Umrah on the way",
  },
  pickups: {
    heading: "Where in Riyadh we collect you",
    intro: "Road distance to central Jeddah.",
    items: [
      { name: "Olaya and the Kingdom Centre", km: "≈954 km", photo: "kingdom" as Pk },
      { name: "KAFD and north Riyadh", km: "≈967 km", photo: "kafd" as Pk },
      { name: "King Khalid International Airport", km: "≈986 km", photo: "ruh" as Pk, link: { label: "Landing at RUH? See Riyadh Airport to Jeddah", href: "/routes/riyadh-airport-to-jeddah" } },
    ],
    more: "West Riyadh about 943 km · south Riyadh about 954 km",
  },
  drops: {
    heading: "Where in Jeddah we drop you",
    intro: "Road distance from Olaya.",
    items: [
      { name: "Al-Balad, the old town", km: "≈947 km", photo: "balad" as Pk },
      { name: "Tahlia Street and the centre", km: "≈953 km", photo: "waterfront" as Pk },
      { name: "King Abdulaziz International Airport", km: "≈963 km", photo: "kaia" as Pk },
      { name: "The north Corniche", km: "≈967 km", photo: "corniche" as Pk },
    ],
    more: "Obhur about 981 km · your hotel in Makkah about 872 km (same starting price as Jeddah)",
  },
  plan: {
    heading: "Planning the day",
    items: [
      { title: "Leave when it suits you", text: "We run 24/7. Many people leave early in the morning so they reach Jeddah in daylight; others prefer to drive through the night. Tell us the time." },
      { title: "Stops are yours", text: "Prayer, food, fuel or a stretch: tell the driver. There are service stations along Highway 40, but the stretch after Halaban is long and empty." },
      { title: "One day, no overnight", text: "It's one long day on the road. We don't plan overnight stays on the way." },
      { title: "Bags and children", text: "Tell us how many suitcases you have so we suggest a car with room for them, and whether you need child seats." },
    ],
  },
  related:
    "Going back later? [Jeddah to Riyadh](/routes/jeddah-to-riyadh) is the return trip. Landing at King Khalid Airport first? Book [Riyadh Airport to Jeddah](/routes/riyadh-airport-to-jeddah). Heading for Umrah instead? See [Riyadh to Makkah](/routes/riyadh-to-makkah) and our [Umrah taxi service](/umrah-taxi-service). Other long drives from the capital: [Riyadh to Madinah](/routes/riyadh-to-madinah) and [Riyadh to Taif](/routes/riyadh-to-taif). Once you're in Jeddah, there's [Jeddah taxi](/taxi-service/jeddah) and [Jeddah to Makkah](/routes/jeddah-to-makkah).",
  steps: [
    { title: "Send the trip", text: "Your Riyadh pickup, Jeddah or Makkah address, date, passengers and bags." },
    { title: "Choose the car", text: "From SAR 1,500 for a sedan to SAR 3,000 for a GMC Yukon XL." },
    { title: "Get the price", text: "We confirm the car, the pickup time and your price." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Riyadh to Jeddah Car", text: "Send your Riyadh pickup, Jeddah or Makkah address, date, passengers and bags. We reply with your car and price." },
};

export const RJD_FAQS: Faq[] = [
  { question: "How much is a private car from Riyadh to Jeddah?", answer: "From SAR 1,500 one way for a Toyota Camry, SAR 1,700 for a Toyota Fortuner, SAR 2,500 for a Hyundai Staria or H1 van and SAR 3,000 for a GMC Yukon XL. Each price is for the whole car, not per seat. We confirm your exact price when you book." },
  { question: "How far is Jeddah from Riyadh by road?", answer: "About 950 km from central Riyadh (Olaya) to central Jeddah, almost all of it on Highway 40." },
  { question: "How long does the drive take?", answer: "Roughly 9½–10½ hours of driving before stops. With prayer, food and rest stops it is a full day." },
  { question: "How much is it per person?", answer: "The fare is per car. Split between full seats, the starting fares come to about SAR 500 each in a Camry (3), SAR 340 in a Fortuner (5), SAR 357 in a van (7) and SAR 429 in a Yukon XL (7)." },
  { question: "Which car is best for a family?", answer: "For up to 5 people the Toyota Fortuner has room for bags. For 6 or 7, or a lot of luggage, choose the van or the GMC Yukon XL." },
  { question: "Can we stop at the miqat or go to Makkah first?", answer: "Yes. The road passes Qarn al-Manazil, and the driver stops there if you ask. A drop-off at your Makkah hotel has the same starting price as Jeddah; for Umrah and then on to Jeddah the same day, ask us for the price." },
  { question: "Do you stop overnight on the way?", answer: "No. It's one long day with stops whenever you ask; we don't plan overnight stays." },
  { question: "Can you pick me up at King Khalid Airport?", answer: "Yes. It's about 986 km from the airport to central Jeddah; see our Riyadh Airport to Jeddah page for how the airport pickup is arranged." },
  { question: "Are there tolls on the road?", answer: "The routing data we checked shows no toll sections between Riyadh and Jeddah." },
];

export const RJD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Jeddah. Pickup area, Jeddah address, date and passengers:",
  waUmrah: "Hello! I'm travelling from Riyadh to Jeddah and want to stop for Umrah on the way. Date and passengers:",
  waLabel: "Prefer WhatsApp?",
  k: { answers: "Quick answers", split: "Per seat", road: "The road", umrah: "Umrah", pickups: "Pickup", drops: "Drop-off", plan: "Before you go", related: "Related trips", booking: "Booking", faq: "Questions" },
  th: { car: "Car", seats: "Seats", fare: "From (whole car)", each: "Per person" },
  km: "km",
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Jeddah questions",
  relatedTitle: "Other trips you might need",
  form: { serviceType: "Intercity Transfer", route: "Riyadh to Jeddah", pickup: "Riyadh", dropoff: "Jeddah", message: "Your Riyadh area, Jeddah or Makkah address, passengers, bags, child seats" },
};

export const RJD_UI_AR: typeof RJD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى جدة. منطقة الاستلام وعنوان جدة والتاريخ وعدد الركاب:",
  waUmrah: "مرحبًا، سأسافر من الرياض إلى جدة وأرغب في التوقف لأداء العمرة في الطريق. التاريخ وعدد الركاب:",
  waLabel: "تفضّل واتساب؟",
  k: { answers: "إجابات سريعة", split: "للمقعد", road: "الطريق", umrah: "العمرة", pickups: "الاستلام", drops: "الوصول", plan: "قبل الانطلاق", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  th: { car: "السيارة", seats: "المقاعد", fare: "يبدأ من (للسيارة)", each: "للشخص" },
  km: "كم",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى جدة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  form: { serviceType: "نقل بين المدن", route: "Riyadh to Jeddah", pickup: "Riyadh", dropoff: "Jeddah", message: "منطقتك في الرياض، العنوان في جدة أو مكة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const RJD_PHOTOS_AR: typeof RJD_PHOTOS = {
  hero: { ...RJD_PHOTOS.hero, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج مركز الملك عبدالله المالي", caption: "الرياض عند الغروب" },
  kingdom: { ...RJD_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا" },
  kafd: { ...RJD_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي" },
  ruh: { ...RJD_PHOTOS.ruh, alt: "سيارات أمام مباني الصالات المقوسة في مطار الملك خالد الدولي", caption: "واجهة مطار الملك خالد الدولي" },
  tuwaiq: { ...RJD_PHOTOS.tuwaiq, alt: "طريق الرياض ـ مكة يشق منحدرات جبال طويق غرب الرياض", caption: "الطريق عبر جبال طويق" },
  muwayh: { ...RJD_PHOTOS.muwayh, alt: "أسوار وبرج قصر الملك عبدالعزيز الطيني في المويه تحت سماء صافية", caption: "قصر الملك عبدالعزيز في المويه" },
  fuel: { ...RJD_PHOTOS.fuel, alt: "محطة وقود مضاءة على الطريق 40 عند الغروب", caption: "استراحة على الطريق 40 عند الغروب" },
  miqat: { ...RJD_PHOTOS.miqat, alt: "مسجد الميقات في قرن المنازل بالسيل الكبير", caption: "ميقات قرن المنازل (السيل الكبير)" },
  balad: { ...RJD_PHOTOS.balad, alt: "بوابة تاريخية من الحجر المرجاني في جدة البلد", caption: "جدة البلد" },
  corniche: { ...RJD_PHOTOS.corniche, alt: "ممشى كورنيش جدة على البحر الأحمر", caption: "كورنيش جدة" },
  waterfront: { ...RJD_PHOTOS.waterfront, alt: "منظر جوي لواجهة جدة البحرية والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  kaia: { ...RJD_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  abraj: { ...RJD_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
};

export const RJD_AR: typeof RJD = {
  h1: "من الرياض إلى جدة بسيارة خاصة",
  kicker: "من نجد إلى البحر الأحمر · سيارة واحدة من الباب إلى الباب",
  summary:
    "المسافة من الرياض إلى جدة نحو 950 كم على الطريق 40، أي قرابة 9 ساعات ونصف إلى 10 ساعات ونصف من القيادة قبل التوقفات. تبدأ أسعار السيارة الخاصة من 1,500 ريال للاتجاه الواحد لسيارة تويوتا كامري (السيارة كاملة)، و1,700 ريال لتويوتا فورتشنر، و2,500 ريال للفان، و3,000 ريال لجي إم سي يوكن XL. متاحون على مدار الساعة، نتوقف متى طلبت، والتوصيل إلى أي مكان في جدة أو إلى فندقك في مكة.",
  intro:
    "من بابك في الرياض إلى بابك في جدة، عبر قلب المملكة على طريق واحد. أنت تختار السيارة ووقت الانطلاق وأماكن التوقف، والسعر للسيارة كاملة لا للمقعد.",
  big: "نحو 950",
  bigUnit: "كم على الطريق 40",
  price: { label: "يبدأ من", value: "1,500 ريال", note: "تويوتا كامري · السيارة كاملة · اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك من الرياض إلى جدة",
  answers: {
    heading: "الإجابات المختصرة",
    items: [
      { q: "كم المسافة؟", a: "نحو 950 كم من العليا إلى وسط جدة. الانطلاق من شمال الرياض أو الوصول إلى شمال الكورنيش يضيف نحو 13 كم لكل منهما." },
      { q: "كم تستغرق؟", a: "قرابة 9 ساعات ونصف إلى 10 ساعات ونصف من القيادة. ومع توقفات الصلاة والطعام والراحة خطّط ليوم كامل." },
      { q: "كم السعر؟", a: "من 1,500 ريال للسيدان حتى 3,000 ريال لجي إم سي يوكن XL. سعر واحد للسيارة كاملة." },
      { q: "أي طريق؟", a: "الطريق 40، طريق مكة، لقرابة 900 كم، ثم طريق جدة ـ مكة السريع إلى المدينة." },
    ],
  },
  split: {
    heading: "كم يدفع كل راكب؟",
    intro: "السعر للسيارة، فكلما زاد عددكم قلّ ما يدفعه كل شخص. الأسعار المبدئية مقسومة على مقاعد كل سيارة:",
    rows: [
      { car: "تويوتا كامري", seats: "3 ركاب", fare: "1,500 ريال", each: "500 ريال للشخص" },
      { car: "تويوتا فورتشنر", seats: "5 ركاب", fare: "1,700 ريال", each: "340 ريالًا للشخص" },
      { car: "هيونداي ستاريا أو H1", seats: "7 ركاب", fare: "2,500 ريال", each: "نحو 357 ريالًا للشخص" },
      { car: "جي إم سي يوكن XL", seats: "7 ركاب", fare: "3,000 ريال", each: "نحو 429 ريالًا للشخص" },
    ],
    note: "حساب بسيط على الأسعار المبدئية مع امتلاء كل المقاعد. تدفع سعرًا واحدًا للسيارة، وطريقة تقسيمه بينكم تعود إليكم.",
  },
  road: {
    heading: "الطريق 40 غربًا عبر المملكة",
    intro: "الرحلة كلها تقريبًا على طريق واحد. المسافات من العليا، والسائق يتوقف حيث تطلب.",
    stops: [
      { km: 0, label: "الرياض", text: "الاستلام من بابك" },
      { km: 171, label: "القويعية", text: "أول مدينة فعلية: وقود وإفطار" },
      { km: 291, label: "حلبان", text: "ثم نحو 250 كم بلا مدن على الطريق" },
      { km: 593, label: "المويه", text: "الدخول إلى منطقة مكة المكرمة" },
      { km: 789, label: "قرن المنازل", text: "الميقات في السيل الكبير" },
      { km: 872, label: "مكة المكرمة", text: "فندقك إن كانت مكة وجهتك" },
      { km: 950, label: "جدة", text: "عنوانك على البحر الأحمر" },
    ],
    photos: ["tuwaiq", "muwayh", "fuel"] as Pk[],
    tolls: "بيانات المسارات التي راجعناها لا تُظهر أي رسوم طرق على هذا الطريق.",
    makkahNote: "دخول مكة المكرمة للمسلمين فقط، ويُخطط الطريق بحسب جميع من في السيارة.",
  },
  umrah: {
    heading: "عمرة في الطريق إلى جدة؟",
    text: "يمر الطريق بميقات قرن المنازل قبل مكة بنحو 80 كم. أخبرنا ويتوقف السائق لتُحرم من هناك. وإن أردت إنهاء الرحلة في فندقك بمكة فالسعر المبدئي نفس سعر جدة. تريد أداء العمرة ثم إكمال الطريق إلى جدة في اليوم نفسه؟ اسألنا عبر واتساب ونحدد السعر معك.",
    permit: "تصدر تصاريح العمرة عبر منصة نسك التابعة لوزارة الحج والعمرة.",
    source: { label: "نسك (تصاريح العمرة)", href: "https://www.nusuk.sa/" },
    waLabel: "اسأل عن العمرة في الطريق",
  },
  pickups: {
    heading: "أين نستلمك في الرياض",
    intro: "المسافة بالطريق حتى وسط جدة.",
    items: [
      { name: "العليا وبرج المملكة", km: "نحو 954 كم", photo: "kingdom" as Pk },
      { name: "المركز المالي وشمال الرياض", km: "نحو 967 كم", photo: "kafd" as Pk },
      { name: "مطار الملك خالد الدولي", km: "نحو 986 كم", photo: "ruh" as Pk, link: { label: "قادم بالطائرة؟ صفحة مطار الرياض إلى جدة", href: "/routes/riyadh-airport-to-jeddah" } },
    ],
    more: "غرب الرياض نحو 943 كم · جنوب الرياض نحو 954 كم",
  },
  drops: {
    heading: "أين نوصلك في جدة",
    intro: "المسافة بالطريق من العليا.",
    items: [
      { name: "جدة البلد، المدينة القديمة", km: "نحو 947 كم", photo: "balad" as Pk },
      { name: "شارع التحلية ووسط المدينة", km: "نحو 953 كم", photo: "waterfront" as Pk },
      { name: "مطار الملك عبدالعزيز الدولي", km: "نحو 963 كم", photo: "kaia" as Pk },
      { name: "شمال الكورنيش", km: "نحو 967 كم", photo: "corniche" as Pk },
    ],
    more: "أبحر نحو 981 كم · فندقك في مكة نحو 872 كم (بنفس السعر المبدئي لجدة)",
  },
  plan: {
    heading: "تخطيط اليوم",
    items: [
      { title: "انطلق متى يناسبك", text: "نعمل على مدار الساعة. كثيرون ينطلقون في الصباح الباكر ليصلوا جدة في النهار، وآخرون يسافرون ليلًا. أخبرنا بالوقت." },
      { title: "التوقفات بيدك", text: "صلاة أو طعام أو وقود أو استراحة: أخبر السائق. توجد محطات خدمة على الطريق 40، لكن المسافة بعد حلبان طويلة وخالية." },
      { title: "يوم واحد بلا مبيت", text: "إنها رحلة يوم طويل واحد، ولا نخطط لمبيت في الطريق." },
      { title: "الحقائب والأطفال", text: "أخبرنا بعدد الحقائب لنقترح سيارة تتسع لها، وهل تحتاج مقاعد أطفال." },
    ],
  },
  related:
    "ستعود لاحقًا؟ رحلة [من جدة إلى الرياض](/routes/jeddah-to-riyadh) هي رحلة العودة. تصل أولًا إلى مطار الملك خالد؟ احجز [من مطار الرياض إلى جدة](/routes/riyadh-airport-to-jeddah). متجه إلى العمرة؟ راجع [من الرياض إلى مكة](/routes/riyadh-to-makkah) و[خدمة تاكسي العمرة](/umrah-taxi-service). ومن رحلات العاصمة الطويلة أيضًا [من الرياض إلى المدينة المنورة](/routes/riyadh-to-madinah) و[من الرياض إلى الطائف](/routes/riyadh-to-taif). وبعد وصولك إلى جدة تجد [تاكسي جدة](/taxi-service/jeddah) و[من جدة إلى مكة](/routes/jeddah-to-makkah).",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الرياض، العنوان في جدة أو مكة، التاريخ، عدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "من 1,500 ريال للسيدان حتى 3,000 ريال لجي إم سي يوكن XL." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر." },
    { title: "سافر", text: "من الباب إلى الباب، مع التوقف متى طلبت. يتحدث السائقون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الرياض إلى جدة", text: "أرسل مكان الاستلام في الرياض، والعنوان في جدة أو مكة، والتاريخ، وعدد الركاب والحقائب. نرد عليك بالسيارة والسعر." },
};

export const RJD_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من الرياض إلى جدة؟", answer: "يبدأ من 1,500 ريال للاتجاه الواحد لتويوتا كامري، و1,700 ريال لتويوتا فورتشنر، و2,500 ريال لفان هيونداي ستاريا أو H1، و3,000 ريال لجي إم سي يوكن XL. كل سعر للسيارة كاملة لا للمقعد، ونؤكد لك السعر النهائي عند الحجز." },
  { question: "كم المسافة بين الرياض وجدة بالطريق؟", answer: "نحو 950 كم من وسط الرياض (العليا) إلى وسط جدة، وأغلبها على الطريق 40." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة 9 ساعات ونصف إلى 10 ساعات ونصف من القيادة قبل التوقفات، ومع توقفات الصلاة والطعام والراحة تصبح يومًا كاملًا." },
  { question: "كم يدفع الشخص الواحد؟", answer: "السعر للسيارة. إذا قُسّم على المقاعد كاملة فالأسعار المبدئية تعادل نحو 500 ريال للشخص في الكامري (3)، و340 ريالًا في الفورتشنر (5)، و357 ريالًا في الفان (7)، و429 ريالًا في اليوكن XL (7)." },
  { question: "ما السيارة الأنسب للعائلة؟", answer: "حتى 5 أشخاص تتسع تويوتا فورتشنر للحقائب. ولـ6 أو 7 أشخاص أو لحقائب كثيرة اختر الفان أو جي إم سي يوكن XL." },
  { question: "هل يمكن التوقف في الميقات أو الذهاب إلى مكة أولًا؟", answer: "نعم. يمر الطريق بقرن المنازل ويتوقف السائق هناك إن طلبت. التوصيل إلى فندقك في مكة بنفس السعر المبدئي لجدة، أما العمرة ثم إكمال الطريق إلى جدة في اليوم نفسه فاسألنا عن سعرها." },
  { question: "هل تبيتون في الطريق؟", answer: "لا. إنها رحلة يوم طويل واحد مع التوقف متى طلبت، ولا نخطط لمبيت في الطريق." },
  { question: "هل تستلمونني من مطار الملك خالد؟", answer: "نعم. المسافة نحو 986 كم من المطار إلى وسط جدة، وتجد طريقة ترتيب الاستلام من المطار في صفحة مطار الرياض إلى جدة." },
  { question: "هل توجد رسوم طرق؟", answer: "بيانات المسارات التي راجعناها لا تُظهر أي رسوم طرق بين الرياض وجدة." },
];
