import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RMC_NEW_PHOTOS } from "@/data/riyadh-makkah/shared";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";

/**
 * /routes/jeddah-to-riyadh and its Arabic page — copy for components/routes/JeddahRiyadhRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: what it costs and which car; can you collect me
 * at Jeddah Airport or my Makkah hotel (and is there an extra charge); how far, how long, where we stop; where in
 * Riyadh you drop me; can I go straight to King Khalid Airport for a flight. The reverse page
 * (data/riyadh-to-jeddah-route.ts) covers Riyadh pickups, per-seat costs, the Highway 40 strip, Umrah on the way
 * and Jeddah drop-offs; FAQs do not repeat. /routes/jeddah-airport-to-riyadh and /routes/makkah-to-riyadh stay
 * the dedicated pages for those starting points.
 *
 * PRICES (data/route-vehicle-fares.ts, owner list 8 Dec 2026): Camry 1,500 · Fortuner 1,700 · Staria/H1 van
 *   2,500 · GMC Yukon XL 3,000, SAR, whole car, one way, starting prices. Owner rules: Jeddah = Makkah = Jeddah
 *   Airport (same price); Umrah travellers collected at Jeddah Airport add SAR 90 airport parking.
 * OWNER: 24/7; stops wherever the client asks; NO overnight stays; drivers speak Arabic and Urdu.
 * Routing (OSRM, 11 Dec 2026), central Jeddah (21.5433, 39.1728) → Olaya / Kingdom Centre 951.0 km, 10.5 h
 *   free-flow. From central Jeddah: Diplomatic Quarter 944 · Diriyah 955 · south Riyadh 955 · KAFD 958 ·
 *   east (Ar Rawdah) 960 · north (Al Malqa) 964 · King Khalid Airport 983. To Olaya: Al-Balad 946 · north
 *   Corniche 961 · KAIA 956 · Makkah (Haram) 871. Milestones from central Jeddah (951 − km from Olaya, towns from
 *   data/riyadh-makkah/shared.ts, cross-checked with the Jeddah → Dubai measurement): Makkah ≈85 · As-Sayl
 *   al-Kabir ≈162 · Al-Muwayh ≈358 · Zalim ≈411 · Halaban ≈660 · Al-Quway'iyah ≈780 · Al-Muzahimiyah ≈894.
 * NOT stated: fixed or all-inclusive prices, fuel/toll inclusions, luggage help, waiting time, flight tracking,
 *   arrival-time guarantees, English-speaking drivers.
 */

export const JRD_PATH = "/routes/jeddah-to-riyadh";
export const JRD_REVIEWED = "2026-12-11";

export const JRD_PHOTOS = {
  hero: MP.jeddahWaterfront,
  fountain: MP.fountain,
  kaia: JED_PHOTOS.aerial,
  abraj: MP.abraj,
  gate: MP.gate,
  miqat: MP.qarnManazil,
  muwayh: RMC_NEW_PHOTOS.muwayh,
  fuel: MP.fuelStop,
  tuwaiq: MP.tuwaiq,
  kingdom: RIYADH_PHOTOS.kingdom,
  dq: RIYADH_PHOTOS.dq,
  diriyah: RIYADH_PHOTOS.diriyah,
  kafd: RIYADH_PHOTOS.kafd,
  ruh: RIYADH_PHOTOS.airport,
  skyline: RIYADH_PHOTOS.skyline,
};
type Pk = keyof typeof JRD_PHOTOS;

export const JRD = {
  h1: "Jeddah to Riyadh by Private Car",
  kicker: "Red Sea to the capital · from Jeddah, the airport or Makkah",
  summary:
    "Jeddah to Riyadh is about 950 km by road, roughly 9½–10½ hours of driving on Highway 40 before stops. A private car costs from SAR 1,500 one way for a Toyota Camry (whole car), SAR 1,700 for a Toyota Fortuner, SAR 2,500 for a van and SAR 3,000 for a GMC Yukon XL. Pickup anywhere in Jeddah, at Jeddah Airport or at your Makkah hotel at the same starting price; Umrah travellers collected at Jeddah Airport add SAR 90 airport parking. Available 24/7.",
  intro:
    "Leaving the coast for the capital? One car takes you, your family and your bags from Jeddah, the airport or your hotel in Makkah to your address in Riyadh. You set the time, you call the stops.",
  facts: [
    { k: "Road distance", v: "≈950 km" },
    { k: "Driving", v: "9½–10½ h + stops" },
    { k: "Road", v: "Highway 40" },
    { k: "Available", v: "24/7" },
  ],
  price: { label: "From", value: "SAR 1,500", note: "whole car · one way" },
  formTitle: "Get your Jeddah to Riyadh price",
  starts: {
    heading: "Three places to start, one price",
    intro: "Jeddah, Jeddah Airport and Makkah share the same starting fares to Riyadh.",
    items: [
      { name: "Anywhere in Jeddah", km: "≈946–961 km to Olaya", photo: "fountain" as Pk, text: "Al-Balad, Al-Hamra, Al-Rawdah, the north Corniche or Obhur. We collect you at the door.", tag: "" },
      { name: "King Abdulaziz International Airport", km: "≈956 km to Olaya", photo: "kaia" as Pk, text: "Straight from your flight. Send the flight number and arrival time when you book.", tag: "Umrah travellers: + SAR 90 airport parking" },
      { name: "Your hotel in Makkah", km: "≈871 km to Olaya", photo: "abraj" as Pk, text: "After Umrah, from the hotel door. About 80 km shorter than starting in Jeddah, at the same starting price.", tag: "" },
    ],
    links: "Flying into Jeddah? See [Jeddah Airport to Riyadh](/routes/jeddah-airport-to-riyadh). Starting in Makkah? See [Makkah to Riyadh](/routes/makkah-to-riyadh).",
  },
  pick: {
    heading: "Which car for your group?",
    items: [
      { who: "1–3 people", car: "Toyota Camry", from: "SAR 1,500", text: "Light bags, couples, business trips." },
      { who: "4–5 people", car: "Toyota Fortuner", from: "SAR 1,700", text: "A small family with suitcases." },
      { who: "6–7 people", car: "Hyundai Staria or H1", from: "SAR 2,500", text: "A bigger family, room to move." },
      { who: "6–7 people, more comfort", car: "GMC Yukon XL", from: "SAR 3,000", text: "A long full-size SUV with the most luggage space." },
    ],
    note: "More than 7, or something else in mind? Ask on WhatsApp and we'll price a HiAce or a second car.",
  },
  milestones: {
    heading: "Kilometre by kilometre",
    intro: "Distances from central Jeddah. Tell the driver wherever you want to stop.",
    items: [
      { km: "0", title: "Jeddah", text: "East out of the city on the Makkah expressway.", photo: null },
      { km: "≈85", title: "Makkah", text: "Past the city, or your pickup if you're starting at your hotel.", photo: "gate" as Pk },
      { km: "≈162", title: "As-Sayl al-Kabir", text: "The Qarn al-Manazil miqat beside the road.", photo: "miqat" as Pk },
      { km: "≈358", title: "Al-Muwayh", text: "Over the Hejaz plateau into Najd.", photo: "muwayh" as Pk },
      { km: "≈411–660", title: "Zalim to Halaban", text: "About 250 km of open plateau with no town on the road. Fuel up before it.", photo: "fuel" as Pk },
      { km: "≈780", title: "Al-Quway'iyah", text: "The last long stop before the capital.", photo: null },
      { km: "≈900", title: "Tuwaiq escarpment", text: "The road climbs the cliffs into Riyadh.", photo: "tuwaiq" as Pk },
      { km: "≈951", title: "Riyadh", text: "To your door.", photo: null },
    ],
    note: "Entry to Makkah is for Muslims only, and the road is planned for everyone in the car. The routing data we checked shows no toll sections on this road.",
  },
  arrive: {
    heading: "Where in Riyadh are you going?",
    intro: "Road distance from central Jeddah.",
    items: [
      { name: "Olaya and the Kingdom Centre", km: "≈951 km", photo: "kingdom" as Pk },
      { name: "Diplomatic Quarter", km: "≈944 km", photo: "dq" as Pk },
      { name: "Diriyah", km: "≈955 km", photo: "diriyah" as Pk },
      { name: "KAFD and north Riyadh", km: "≈958–964 km", photo: "kafd" as Pk },
      { name: "King Khalid International Airport", km: "≈983 km", photo: "ruh" as Pk },
    ],
    more: "South Riyadh about 955 km · east Riyadh about 960 km",
    flight: "Catching a flight from King Khalid Airport? Tell us your departure time and we'll plan the pickup with enough margin for a 950 km day.",
  },
  plan: {
    heading: "Good to know before you go",
    items: [
      { title: "One long day", text: "It's a full day on the road with stops whenever you ask. We don't plan overnight stays." },
      { title: "Leave any time", text: "We run 24/7. Leave early and you reach Riyadh in daylight, or travel through the night if that suits you better." },
      { title: "Moving house?", text: "Tell us how many suitcases and boxes you have. A van or the Yukon XL has the most space." },
      { title: "Children", text: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
    ],
  },
  related:
    "Coming back to the coast? [Riyadh to Jeddah](/routes/riyadh-to-jeddah) is the return trip. Starting at the airport or in Makkah, the dedicated pages are [Jeddah Airport to Riyadh](/routes/jeddah-airport-to-riyadh) and [Makkah to Riyadh](/routes/makkah-to-riyadh). Going further east? [Jeddah to Dubai](/routes/jeddah-to-dubai) runs through Riyadh. Other trips from Jeddah: [Jeddah to Madinah](/routes/jeddah-to-madinah) and [Jeddah to Makkah](/routes/jeddah-to-makkah). In the capital, see [Riyadh taxi](/taxi-service/riyadh) and [Riyadh Airport transfers](/airport-transfer/riyadh-airport).",
  steps: [
    { title: "Send the trip", text: "Pickup in Jeddah, at the airport or in Makkah, your Riyadh address, date, passengers and bags." },
    { title: "Choose the car", text: "From SAR 1,500 for a sedan to SAR 3,000 for a GMC Yukon XL." },
    { title: "Get the price", text: "We confirm the car, the pickup time and your price." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  cta: { heading: "Book Your Jeddah to Riyadh Car", text: "Send your pickup in Jeddah, at the airport or in Makkah, your Riyadh address, date, passengers and bags. We reply with your car and price." },
};

export const JRD_FAQS: Faq[] = [
  { question: "How much is a private car from Jeddah to Riyadh?", answer: "From SAR 1,500 one way for a Toyota Camry, SAR 1,700 for a Toyota Fortuner, SAR 2,500 for a Hyundai Staria or H1 van and SAR 3,000 for a GMC Yukon XL, for the whole car. We confirm your exact price when you book." },
  { question: "Is the price the same from Jeddah Airport or Makkah?", answer: "Yes, the starting fares are the same. Umrah travellers collected at Jeddah Airport add SAR 90 for airport parking; other travellers pay the fare shown." },
  { question: "How far is Riyadh from Jeddah by road?", answer: "About 950 km from central Jeddah to Olaya in Riyadh, and about 871 km if you start at a hotel in Makkah." },
  { question: "How many hours is the drive?", answer: "Roughly 9½–10½ hours of driving before stops. With prayer, food and rest stops, plan for a full day." },
  { question: "Where do we stop on the way?", answer: "Wherever you ask. Common stops are Al-Muwayh and Al-Quway'iyah; between Zalim and Halaban there's about 250 km with no town on the road." },
  { question: "Can you take me straight to King Khalid Airport?", answer: "Yes. It's about 983 km from central Jeddah. Tell us your flight time and we'll plan the pickup with enough margin." },
  { question: "Which car fits 6 or 7 people with luggage?", answer: "The Hyundai Staria or H1 van (from SAR 2,500) or the GMC Yukon XL (from SAR 3,000). For more than 7, ask us about a HiAce or a second car." },
  { question: "Do you stop overnight?", answer: "No. It's one long day; we don't plan overnight stays on the way." },
];

export const JRD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Jeddah to Riyadh. Pickup (Jeddah / airport / Makkah), date and passengers:",
  waBig: "Hello! We are more than 7 people travelling from Jeddah to Riyadh. Please send a price. Date and number of people:",
  waBigLabel: "Ask for a bigger group",
  waLabel: "Prefer WhatsApp?",
  k: { starts: "Pickup", pick: "Your car", milestones: "The road", arrive: "Drop-off", plan: "Before you go", related: "Related trips", booking: "Booking", faq: "Questions" },
  from: "From",
  kmFrom: "km from Jeddah",
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah to Riyadh questions",
  relatedTitle: "Other trips you might need",
  form: { serviceType: "Intercity Transfer", route: "Jeddah to Riyadh", pickup: "Jeddah", dropoff: "Riyadh", message: "Pickup in Jeddah, at the airport or in Makkah, your Riyadh address, passengers, bags, child seats" },
};

export const JRD_UI_AR: typeof JRD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من جدة إلى الرياض. مكان الاستلام (جدة / المطار / مكة) والتاريخ وعدد الركاب:",
  waBig: "مرحبًا، نحن أكثر من 7 أشخاص ونسافر من جدة إلى الرياض. أرجو إرسال السعر. التاريخ وعدد الأشخاص:",
  waBigLabel: "اسأل عن مجموعة أكبر",
  waLabel: "تفضّل واتساب؟",
  k: { starts: "الاستلام", pick: "سيارتك", milestones: "الطريق", arrive: "الوصول", plan: "قبل الانطلاق", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  from: "يبدأ من",
  kmFrom: "كم من جدة",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من جدة إلى الرياض",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  form: { serviceType: "نقل بين المدن", route: "Jeddah to Riyadh", pickup: "Jeddah", dropoff: "Riyadh", message: "الاستلام من جدة أو المطار أو مكة، عنوانك في الرياض، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const JRD_PHOTOS_AR: typeof JRD_PHOTOS = {
  hero: { ...JRD_PHOTOS.hero, alt: "منظر جوي لواجهة جدة البحرية والكورنيش والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  fountain: { ...JRD_PHOTOS.fountain, alt: "نافورة الملك فهد في جدة تقذف الماء في سماء الغروب", caption: "نافورة الملك فهد، جدة" },
  kaia: { ...JRD_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة", caption: "مطار الملك عبدالعزيز الدولي من الجو" },
  abraj: { ...JRD_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  gate: { ...JRD_PHOTOS.gate, alt: "بوابة مكة على الطريق السريع القادم من جدة", caption: "بوابة مكة على طريق جدة" },
  miqat: { ...JRD_PHOTOS.miqat, alt: "مسجد الميقات في قرن المنازل بالسيل الكبير", caption: "ميقات قرن المنازل (السيل الكبير)" },
  muwayh: { ...JRD_PHOTOS.muwayh, alt: "أسوار وبرج قصر الملك عبدالعزيز الطيني في المويه تحت سماء صافية", caption: "قصر الملك عبدالعزيز في المويه" },
  fuel: { ...JRD_PHOTOS.fuel, alt: "محطة وقود مضاءة على الطريق 40 عند الغروب", caption: "استراحة على الطريق 40 عند الغروب" },
  tuwaiq: { ...JRD_PHOTOS.tuwaiq, alt: "طريق مكة ـ الرياض يشق منحدرات جبال طويق", caption: "الطريق عبر جبال طويق" },
  kingdom: { ...JRD_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا" },
  dq: { ...JRD_PHOTOS.dq, alt: "أفق الرياض عند الغسق من بين الأشجار في الحي الدبلوماسي", caption: "أفق المدينة من الحي الدبلوماسي" },
  diriyah: { ...JRD_PHOTOS.diriyah, alt: "أسوار وأبراج حي الطريف الطينية المرممة في الدرعية تحت سماء زرقاء", caption: "حي الطريف في الدرعية، موقع تراث عالمي" },
  kafd: { ...JRD_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي" },
  ruh: { ...JRD_PHOTOS.ruh, alt: "سيارات أمام مباني الصالات المقوسة في مطار الملك خالد الدولي", caption: "واجهة مطار الملك خالد الدولي" },
  skyline: { ...JRD_PHOTOS.skyline, alt: "أفق الرياض عند الغروب مع برج المملكة وأبراج المركز المالي", caption: "الرياض عند الغروب" },
};

export const JRD_AR: typeof JRD = {
  h1: "من جدة إلى الرياض بسيارة خاصة",
  kicker: "من البحر الأحمر إلى العاصمة · من جدة أو المطار أو مكة",
  summary:
    "المسافة من جدة إلى الرياض نحو 950 كم بالطريق، أي قرابة 9 ساعات ونصف إلى 10 ساعات ونصف من القيادة على الطريق 40 قبل التوقفات. تبدأ أسعار السيارة الخاصة من 1,500 ريال للاتجاه الواحد لتويوتا كامري (السيارة كاملة)، و1,700 ريال لتويوتا فورتشنر، و2,500 ريال للفان، و3,000 ريال لجي إم سي يوكن XL. الاستلام من أي مكان في جدة أو من مطار جدة أو من فندقك في مكة بنفس السعر المبدئي، ويُضاف 90 ريالًا رسوم موقف المطار لمسافري العمرة الذين نستقبلهم في مطار جدة. متاحون على مدار الساعة.",
  intro:
    "تغادر الساحل إلى العاصمة؟ سيارة واحدة تنقلك مع عائلتك وحقائبك من جدة أو المطار أو فندقك في مكة إلى عنوانك في الرياض. أنت تحدد الوقت وأماكن التوقف.",
  facts: [
    { k: "المسافة بالطريق", v: "نحو 950 كم" },
    { k: "القيادة", v: "9.5 إلى 10.5 ساعات + التوقفات" },
    { k: "الطريق", v: "الطريق 40" },
    { k: "متاحون", v: "على مدار الساعة" },
  ],
  price: { label: "يبدأ من", value: "1,500 ريال", note: "السيارة كاملة · اتجاه واحد" },
  formTitle: "اطلب سعر رحلتك من جدة إلى الرياض",
  starts: {
    heading: "ثلاثة أماكن للانطلاق وسعر واحد",
    intro: "جدة ومطار جدة ومكة لها نفس الأسعار المبدئية إلى الرياض.",
    items: [
      { name: "أي مكان في جدة", km: "نحو 946 إلى 961 كم حتى العليا", photo: "fountain" as Pk, text: "البلد أو الحمراء أو الروضة أو شمال الكورنيش أو أبحر. نستلمك من الباب.", tag: "" },
      { name: "مطار الملك عبدالعزيز الدولي", km: "نحو 956 كم حتى العليا", photo: "kaia" as Pk, text: "مباشرة بعد رحلتك. أرسل رقم الرحلة ووقت الوصول عند الحجز.", tag: "مسافرو العمرة: + 90 ريالًا رسوم موقف المطار" },
      { name: "فندقك في مكة", km: "نحو 871 كم حتى العليا", photo: "abraj" as Pk, text: "بعد العمرة، من باب الفندق. أقصر بنحو 80 كم من الانطلاق من جدة، وبنفس السعر المبدئي.", tag: "" },
    ],
    links: "قادم بالطائرة إلى جدة؟ راجع [من مطار جدة إلى الرياض](/routes/jeddah-airport-to-riyadh). تنطلق من مكة؟ راجع [من مكة إلى الرياض](/routes/makkah-to-riyadh).",
  },
  pick: {
    heading: "أي سيارة تناسب مجموعتك؟",
    items: [
      { who: "1 إلى 3 أشخاص", car: "تويوتا كامري", from: "1,500 ريال", text: "حقائب خفيفة، أزواج، رحلات عمل." },
      { who: "4 إلى 5 أشخاص", car: "تويوتا فورتشنر", from: "1,700 ريال", text: "عائلة صغيرة مع حقائبها." },
      { who: "6 إلى 7 أشخاص", car: "هيونداي ستاريا أو H1", from: "2,500 ريال", text: "عائلة أكبر بمساحة للحركة." },
      { who: "6 إلى 7 أشخاص براحة أكبر", car: "جي إم سي يوكن XL", from: "3,000 ريال", text: "دفع رباعي كبير بقاعدة طويلة وأكبر مساحة للحقائب." },
    ],
    note: "أكثر من 7 أشخاص أو تفكر في سيارة أخرى؟ اسألنا عبر واتساب ونرسل لك سعر هايس أو سيارة ثانية.",
  },
  milestones: {
    heading: "كيلومترًا بعد كيلومتر",
    intro: "المسافات من وسط جدة. أخبر السائق أين تريد التوقف.",
    items: [
      { km: "0", title: "جدة", text: "شرقًا خارج المدينة على طريق مكة السريع.", photo: null },
      { km: "نحو 85", title: "مكة المكرمة", text: "مرورًا بالمدينة، أو نقطة الاستلام إن كنت تنطلق من فندقك.", photo: "gate" as Pk },
      { km: "نحو 162", title: "السيل الكبير", text: "ميقات قرن المنازل بجانب الطريق.", photo: "miqat" as Pk },
      { km: "نحو 358", title: "المويه", text: "عبر هضبة الحجاز إلى نجد.", photo: "muwayh" as Pk },
      { km: "نحو 411 إلى 660", title: "من ظلم إلى حلبان", text: "نحو 250 كم من الهضبة المفتوحة بلا مدن على الطريق. املأ الوقود قبلها.", photo: "fuel" as Pk },
      { km: "نحو 780", title: "القويعية", text: "آخر توقف طويل قبل العاصمة.", photo: null },
      { km: "نحو 900", title: "جبال طويق", text: "يصعد الطريق المنحدرات إلى الرياض.", photo: "tuwaiq" as Pk },
      { km: "نحو 951", title: "الرياض", text: "حتى بابك.", photo: null },
    ],
    note: "دخول مكة المكرمة للمسلمين فقط، ويُخطط الطريق بحسب جميع من في السيارة. بيانات المسارات التي راجعناها لا تُظهر أي رسوم طرق على هذا الطريق.",
  },
  arrive: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق من وسط جدة.",
    items: [
      { name: "العليا وبرج المملكة", km: "نحو 951 كم", photo: "kingdom" as Pk },
      { name: "الحي الدبلوماسي", km: "نحو 944 كم", photo: "dq" as Pk },
      { name: "الدرعية", km: "نحو 955 كم", photo: "diriyah" as Pk },
      { name: "المركز المالي وشمال الرياض", km: "نحو 958 إلى 964 كم", photo: "kafd" as Pk },
      { name: "مطار الملك خالد الدولي", km: "نحو 983 كم", photo: "ruh" as Pk },
    ],
    more: "جنوب الرياض نحو 955 كم · شرق الرياض نحو 960 كم",
    flight: "لديك رحلة من مطار الملك خالد؟ أخبرنا بموعد الإقلاع لنخطط وقت الاستلام بهامش كافٍ ليوم من 950 كم.",
  },
  plan: {
    heading: "قبل أن تنطلق",
    items: [
      { title: "يوم طويل واحد", text: "يوم كامل على الطريق مع التوقف متى طلبت، ولا نخطط لمبيت في الطريق." },
      { title: "انطلق في أي وقت", text: "نعمل على مدار الساعة. انطلق مبكرًا لتصل الرياض في النهار، أو سافر ليلًا إن كان ذلك أنسب لك." },
      { title: "تنقل سكنك؟", text: "أخبرنا بعدد الحقائب والصناديق. الفان أو اليوكن XL فيهما أكبر مساحة." },
      { title: "الأطفال", text: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها." },
    ],
  },
  related:
    "ستعود إلى الساحل؟ رحلة [من الرياض إلى جدة](/routes/riyadh-to-jeddah) هي رحلة العودة. إن كنت تنطلق من المطار أو من مكة فالصفحات المخصصة هي [من مطار جدة إلى الرياض](/routes/jeddah-airport-to-riyadh) و[من مكة إلى الرياض](/routes/makkah-to-riyadh). تتجه أبعد شرقًا؟ رحلة [من جدة إلى دبي](/routes/jeddah-to-dubai) تمر بالرياض. ومن رحلات جدة الأخرى [من جدة إلى المدينة المنورة](/routes/jeddah-to-madinah) و[من جدة إلى مكة](/routes/jeddah-to-makkah). وفي العاصمة تجد [تاكسي الرياض](/taxi-service/riyadh) و[التوصيل من مطار الرياض](/airport-transfer/riyadh-airport).",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "الاستلام من جدة أو المطار أو مكة، عنوانك في الرياض، التاريخ، عدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "من 1,500 ريال للسيدان حتى 3,000 ريال لجي إم سي يوكن XL." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر." },
    { title: "سافر", text: "من الباب إلى الباب، مع التوقف متى طلبت. يتحدث السائقون العربية والأردية." },
  ],
  cta: { heading: "احجز سيارتك من جدة إلى الرياض", text: "أرسل مكان الاستلام في جدة أو المطار أو مكة، وعنوانك في الرياض، والتاريخ، وعدد الركاب والحقائب. نرد عليك بالسيارة والسعر." },
};

export const JRD_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من جدة إلى الرياض؟", answer: "يبدأ من 1,500 ريال للاتجاه الواحد لتويوتا كامري، و1,700 ريال لتويوتا فورتشنر، و2,500 ريال لفان هيونداي ستاريا أو H1، و3,000 ريال لجي إم سي يوكن XL، للسيارة كاملة. ونؤكد لك السعر النهائي عند الحجز." },
  { question: "هل السعر نفسه من مطار جدة أو من مكة؟", answer: "نعم، الأسعار المبدئية واحدة. ويُضاف 90 ريالًا رسوم موقف المطار لمسافري العمرة الذين نستقبلهم في مطار جدة، أما باقي المسافرين فيدفعون السعر الظاهر." },
  { question: "كم المسافة بين جدة والرياض بالطريق؟", answer: "نحو 950 كم من وسط جدة إلى العليا في الرياض، ونحو 871 كم إذا انطلقت من فندق في مكة." },
  { question: "كم ساعة تستغرق القيادة؟", answer: "قرابة 9 ساعات ونصف إلى 10 ساعات ونصف قبل التوقفات، ومع توقفات الصلاة والطعام والراحة خطّط ليوم كامل." },
  { question: "أين نتوقف في الطريق؟", answer: "حيث تطلب. من التوقفات المعتادة المويه والقويعية، وبين ظلم وحلبان نحو 250 كم بلا مدن على الطريق." },
  { question: "هل توصلونني مباشرة إلى مطار الملك خالد؟", answer: "نعم. المسافة نحو 983 كم من وسط جدة. أخبرنا بموعد رحلتك لنخطط وقت الاستلام بهامش كافٍ." },
  { question: "أي سيارة تتسع لـ6 أو 7 أشخاص مع الحقائب؟", answer: "فان هيونداي ستاريا أو H1 (من 2,500 ريال) أو جي إم سي يوكن XL (من 3,000 ريال). ولأكثر من 7 أشخاص اسألنا عن هايس أو سيارة ثانية." },
  { question: "هل تبيتون في الطريق؟", answer: "لا. إنها رحلة يوم طويل واحد، ولا نخطط لمبيت في الطريق." },
];
