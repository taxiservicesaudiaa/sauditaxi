import type { Faq } from "@/data/faqs";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { KWI_PHOTOS } from "@/data/dammam-to-kuwait-airport-route";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";

/**
 * /routes/dammam-to-kuwait-city and its Arabic page — copy for components/routes/DammamKuwaitCityRouteView.tsx
 * (rebuilt 11 Dec 2026). Angle: a door-to-door drive from the Eastern Province to an address in Kuwait —
 * the coast road as a photo journey, the districts of Kuwait with distances, the border, what's included and a
 * first-evening gallery. The sister page /routes/dammam-to-kuwait-airport covers flights and terminals.
 *
 * OWNER (11 Dec 2026): Dammam → Kuwait City from SAR 500 (sedan) and SAR 1,200 (GMC Yukon), the SAME CAR all the
 * way. Inclusions as Riyadh–Kuwait (fuel, tolls, cross-border insurance, border help, luggage help, no-charge
 * waiting if the border is slow; pay the driver at the end in KD or SAR). 24/7, stops on request, no overnight
 * stays, drivers speak Arabic and Urdu. NOT stated: crossing times.
 * Routing (OSRM, 11 Dec 2026) from central Dammam (26.4344, 50.1033): Kuwait Towers 412.9 km (269 min) · Sharq
 *   412.9 · Grand Mosque 413.9 · The Avenues 415.6 · Salmiya 406.2 · Hawalli 406.8 · Jabriya 408.2 · Fahaheel
 *   378.9 · Mangaf 378.0 · Al Jahra 443.8 · KWI 407.7. Jubail 84 km, Al Khafji 298 km, Saudi exit ≈310 km;
 *   Saudi border → Kuwait Towers ≈111 km. Khobar → Kuwait Towers 430.9 km; Jubail → Kuwait Towers 349.7 km.
 */

export const DKC_PATH = "/routes/dammam-to-kuwait-city";
export const DKC_REVIEWED = "2026-12-11";

export const DKC_PHOTOS = {
  hero: KUWAIT_PHOTOS.skyline,
  dammam: D2B_PHOTOS.hero,
  jubail: JUBAIL_PHOTOS.aerial,
  gulfRoad: KUWAIT_PHOTOS.gulfRoad,
  towers: KUWAIT_PHOTOS.towers,
  marina: KUWAIT_PHOTOS.marina,
  salmiya: KUWAIT_PHOTOS.salmiya,
  hamra: KUWAIT_PHOTOS.hamra,
  airport: KWI_PHOTOS.t4,
  mubarakiya: KUWAIT_PHOTOS.mubarakiya,
  towersNight: KUWAIT_PHOTOS.towersNight,
  mosque: KUWAIT_PHOTOS.mosque,
  dasman: KUWAIT_PHOTOS.dasman,
};
type Pk = keyof typeof DKC_PHOTOS;

export const DKC = {
  h1: "Dammam to Kuwait City Private Transfer",
  kicker: "Dammam → Kuwait · door to door, one car",
  summary:
    "A private car from Dammam to Kuwait City: about 413 km to the Kuwait Towers, roughly 4½ hours of driving plus the Al Khafji–Nuwaiseeb border. The same car drives you to your address anywhere in Kuwait, from SAR 500 for a sedan or SAR 1,200 for a GMC Yukon, fuel, tolls and the car's cross-border insurance included. Pay the driver in KD or riyals.",
  intro:
    "Up the Gulf coast from your door in Dammam to your door in Kuwait. One car and one driver the whole way, through the border at Al Khafji, to a home, hotel or office anywhere from Fahaheel to Jahra.",
  chips: ["≈413 km", "about 4½ h + border", "no clock change", "pay in KD or SAR"],
  price: { label: "From", value: "SAR 500", note: "sedan, whole car · GMC Yukon from SAR 1,200" },
  formTitle: "Get your Dammam to Kuwait price",
  journey: {
    heading: "Up the coast to Kuwait",
    intro: "One road most of the way: Highway 95 north along the Gulf. Distances from central Dammam.",
    items: [
      { km: "0", title: "Dammam", text: "We collect you from your home, hotel or office, or from Khobar, Dhahran or Qatif.", photo: "dammam" as Pk },
      { km: "≈84", title: "Jubail", text: "The first big city north on Highway 95, and an easy first stop if you'd like one.", photo: "jubail" as Pk },
      { km: "≈298–310", title: "Al Khafji and the border", text: "The last Saudi town, then the Saudi exit post. A short drive on, you enter Kuwait at Nuwaiseeb. You stay with the car.", photo: null },
      { km: "≈379–444", title: "Kuwait", text: "North through Ahmadi past Fahaheel and Mangaf, then into Kuwait City and the areas around it.", photo: "gulfRoad" as Pk },
    ],
  },
  areas: {
    heading: "Where in Kuwait?",
    intro: "We drive to the exact address. Road distances from central Dammam.",
    cards: [
      { name: "Kuwait City", km: "≈413 km", text: "Sharq, Qibla, Dasman and the towers along the Gulf Road.", photo: "marina" as Pk },
      { name: "Salmiya", km: "≈406 km", text: "Seafront apartments, hotels and shopping streets.", photo: "salmiya" as Pk },
      { name: "Kuwait International Airport", km: "≈408 km", text: "Flying out? See our airport page for terminals.", photo: "airport" as Pk },
    ],
    more: [
      { name: "Mangaf", km: "≈378 km" },
      { name: "Fahaheel", km: "≈379 km" },
      { name: "Hawalli", km: "≈407 km" },
      { name: "Jabriya", km: "≈408 km" },
      { name: "Grand Mosque", km: "≈414 km" },
      { name: "The Avenues", km: "≈416 km" },
      { name: "Al Jahra", km: "≈444 km" },
    ],
  },
  border: {
    heading: "Crossing at Al Khafji and Nuwaiseeb",
    intro: "About 310 km north of Dammam you leave Saudi Arabia at Al Khafji, then enter Kuwait at Nuwaiseeb. Both countries keep the same time, so your watch doesn't change.",
    driver: { title: "Your driver", items: ["Has the car's registration and cross-border insurance ready", "Handles the car's checks at both posts", "Tells you which queue to join", "Waits at no charge if the border is slow"] },
    you: { title: "You", items: ["A valid passport for every traveller, children included", "Any Kuwait visa your nationality needs", "Saudi residents: Iqama and an exit/re-entry visa if you're coming back", "Documents in a bag inside the car, not in the boot"] },
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "Kuwait Visa Portal (Ministry of Interior)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
    ],
    note: "Entry decisions belong to the Saudi and Kuwaiti authorities. We don't promise a crossing time.",
  },
  included: {
    heading: "What the fare covers",
    items: ["The whole car, one driver, door to door", "Fuel and road tolls", "The car's cross-border insurance", "Help with your luggage", "Stops for prayer, food and rest when you ask"],
    pay: { title: "Pay on arrival", text: "Pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals." },
  },
  gallery: { heading: "Your first evening in Kuwait City", items: ["mubarakiya", "towersNight", "mosque", "dasman"] as Pk[] },
  related:
    "Catching a flight instead? [Dammam to Kuwait Airport](/routes/dammam-to-kuwait-airport) explains the terminals. Coming back? [Kuwait City to Dammam](/routes/kuwait-city-to-dammam) is the return trip. Starting from the capital? See [Riyadh to Kuwait](/routes/riyadh-to-kuwait-city). Our [Kuwait border guide](/border-transfers/kuwait-border) covers the crossing, and [Dammam to Al Khafji](/routes/dammam-to-al-khafji) stops on the Saudi side. Landing at [Dammam Airport](/airport-transfer/dammam-airport) first? We can collect you there.",
  steps: [
    { title: "Send the trip", text: "Your Dammam pickup, Kuwait address, date, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3 or a GMC Yukon for up to 7. Other cars on request." },
    { title: "Get the price", text: "We confirm the car and your price, from SAR 500." },
    { title: "Travel", text: "Same car to your door in Kuwait. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Dammam to Kuwait Car", text: "Send your Dammam pickup, Kuwait address, date, number of passengers and bags. We reply with your car and price." },
};

export const DKC_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Kuwait City?", answer: "From SAR 500 for a sedan (up to 3 passengers) or SAR 1,200 for a GMC Yukon (up to 7), one way for the whole car. We confirm the exact price when you book." },
  { question: "How far is Kuwait City from Dammam?", answer: "About 413 km by road from central Dammam to the Kuwait Towers, roughly 4½ hours of driving plus time at the border." },
  { question: "Do I change cars at the border?", answer: "No. The same car and driver take you from Dammam through Al Khafji and Nuwaiseeb to your address in Kuwait." },
  { question: "Which border do you use to Kuwait?", answer: "Al Khafji on the Saudi side and Nuwaiseeb on the Kuwaiti side, about 310 km north of Dammam on Highway 95." },
  { question: "Can you drop me in Salmiya, Fahaheel or Jahra?", answer: "Yes, anywhere in Kuwait. Salmiya is about 406 km from central Dammam, Fahaheel about 379 km and Al Jahra about 444 km." },
  { question: "Is there a time difference between Dammam and Kuwait?", answer: "No. Saudi Arabia and Kuwait keep the same time." },
  { question: "Can you collect me from Khobar or Jubail?", answer: "Yes. Khobar is about 431 km from the Kuwait Towers and Jubail about 350 km. Send us your address." },
  { question: "Can we stop on the way?", answer: "Yes, wherever you need for prayer, food or rest. We don't provide overnight stays." },
];

export const DKC_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Kuwait. My Kuwait address and date:",
  waLabel: "Prefer WhatsApp?",
  k: { journey: "The road", areas: "Drop-off", border: "The border", included: "Included", gallery: "Kuwait City", booking: "Booking", faq: "Questions", related: "Related trips" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Kuwait City questions",
  more: "Also on the map",
  form: { serviceType: "Cross-border Transfer", route: "Dammam to Kuwait City", pickup: "Dammam", dropoff: "Kuwait City", message: "Your Dammam address, Kuwait address, passengers, bags, child seats" },
};

export const DKC_UI_AR: typeof DKC_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى الكويت. عنواني في الكويت والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { journey: "الطريق", areas: "الوصول", border: "الحدود", included: "يشمل السعر", gallery: "مدينة الكويت", booking: "الحجز", faq: "أسئلة", related: "رحلات ذات صلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى الكويت",
  more: "مناطق أخرى",
  form: { serviceType: "نقل عبر الحدود", route: "Dammam to Kuwait City", pickup: "Dammam", dropoff: "Kuwait City", message: "عنوانك في الدمام، العنوان في الكويت، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DKC_PHOTOS_AR: typeof DKC_PHOTOS = {
  hero: { ...DKC_PHOTOS.hero, alt: "أفق مدينة الكويت بأبراجه الزجاجية فوق المباني المنخفضة في الشرق، ومآذن مسجد على اليمين", caption: "مدينة الكويت من منطقة شرق" },
  dammam: { ...DKC_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه هادئة زرقاء، ببرجها الحلزوني الأبيض والنخيل", caption: "جزيرة المرجان على كورنيش الدمام" },
  jubail: { ...DKC_PHOTOS.jubail, alt: "ساحل الجبيل وجزره من نافذة طائرة فوق الخليج", caption: "ساحل الجبيل من الجو" },
  gulfRoad: { ...DKC_PHOTOS.gulfRoad, alt: "خطوط ضوء السيارات على طريق سريع في مدينة الكويت ليلًا مع برج التحرير في الأفق", caption: "طريق سريع في الكويت ليلًا" },
  towers: { ...DKC_PHOTOS.towers, alt: "أبراج الكويت الثلاثة تحت سماء زرقاء صافية", caption: "أبراج الكويت" },
  marina: { ...DKC_PHOTOS.marina, alt: "قوارب راسية في مرسى سوق شرق بمدينة الكويت وخلفها أبراج المكاتب", caption: "مرسى سوق شرق، مدينة الكويت" },
  salmiya: { ...DKC_PHOTOS.salmiya, alt: "جناح أبيض بقبة ورواق منحنٍ على واجهة السالمية البحرية مع النخيل والخليج", caption: "الواجهة البحرية في السالمية" },
  hamra: { ...DKC_PHOTOS.hamra, alt: "واجهة برج الحمراء المنحنية في مدينة الكويت تحت ضوء العصر", caption: "برج الحمراء، مدينة الكويت" },
  airport: { ...DKC_PHOTOS.airport, alt: "المبنى رقم 4 في مطار الكويت الدولي بواجهته الزجاجية الطويلة وسقفه الأسود الحاد", caption: "المبنى رقم 4، مطار الكويت الدولي" },
  mubarakiya: { ...DKC_PHOTOS.mubarakiya, alt: "مدخل سوق المباركية المسقوف في مدينة الكويت ليلًا مزينًا بالأضواء والأعلام الكويتية", caption: "سوق المباركية ليلًا" },
  towersNight: { ...DKC_PHOTOS.towersNight, alt: "أبراج الكويت مضاءة بالذهبي والأبيض ليلًا", caption: "أبراج الكويت ليلًا" },
  mosque: { ...DKC_PHOTOS.mosque, alt: "المسجد الكبير في الكويت بلونه الرملي وقبته ومئذنته والنخيل أمامه", caption: "المسجد الكبير، مدينة الكويت" },
  dasman: { ...DKC_PHOTOS.dasman, alt: "شاطئ رملي واسع في دسمان بمدينة الكويت، ورصيف وأبراج المدينة في البعيد", caption: "شاطئ دسمان، مدينة الكويت" },
};

export const DKC_AR: typeof DKC = {
  h1: "نقل خاص من الدمام إلى مدينة الكويت",
  kicker: "الدمام ← الكويت · من الباب إلى الباب بسيارة واحدة",
  summary:
    "سيارة خاصة من الدمام إلى مدينة الكويت: نحو 413 كم حتى أبراج الكويت، وقرابة 4 ساعات ونصف من القيادة إضافة إلى منفذ الخفجي ـ النويصيب. السيارة نفسها توصلك إلى عنوانك في أي مكان بالكويت، يبدأ السعر من 500 ريال لسيارة سيدان أو 1,200 ريال لسيارة GMC Yukon، ويشمل الوقود والرسوم وتأمين السيارة عبر الحدود. ادفع للسائق بالدينار أو الريال.",
  intro:
    "على امتداد ساحل الخليج من بابك في الدمام إلى بابك في الكويت. سيارة واحدة وسائق واحد طوال الطريق عبر منفذ الخفجي، إلى منزل أو فندق أو مكتب في أي مكان من الفحيحيل إلى الجهراء.",
  chips: ["نحو 413 كم", "نحو 4 ساعات ونصف + الحدود", "دون فرق في التوقيت", "الدفع بالدينار أو الريال"],
  price: { label: "يبدأ من", value: "500 ريال", note: "سيدان للسيارة كاملة · GMC Yukon من 1,200 ريال" },
  formTitle: "اطلب سعر رحلتك من الدمام إلى الكويت",
  journey: {
    heading: "على الساحل حتى الكويت",
    intro: "طريق واحد في معظم الرحلة: الطريق 95 شمالًا بمحاذاة الخليج. المسافات من وسط الدمام.",
    items: [
      { km: "0", title: "الدمام", text: "نستلمك من منزلك أو فندقك أو مكتبك، أو من الخبر أو الظهران أو القطيف.", photo: "dammam" as Pk },
      { km: "≈84", title: "الجبيل", text: "أول مدينة كبيرة شمالًا على الطريق 95، ومحطة مناسبة للتوقف الأول إن أردت.", photo: "jubail" as Pk },
      { km: "≈298–310", title: "الخفجي والحدود", text: "آخر مدينة سعودية ثم منفذ الخروج السعودي، وبعد مسافة قصيرة تدخل الكويت من النويصيب. تبقى مع السيارة.", photo: null },
      { km: "≈379–444", title: "الكويت", text: "شمالًا عبر الأحمدي مرورًا بالفحيحيل والمنقف، ثم إلى مدينة الكويت والمناطق المحيطة بها.", photo: "gulfRoad" as Pk },
    ],
  },
  areas: {
    heading: "إلى أين في الكويت؟",
    intro: "نوصلك إلى العنوان بالضبط. المسافات بالطريق من وسط الدمام.",
    cards: [
      { name: "مدينة الكويت", km: "نحو 413 كم", text: "شرق والقبلة ودسمان والأبراج على شارع الخليج.", photo: "marina" as Pk },
      { name: "السالمية", km: "نحو 406 كم", text: "شقق وفنادق على البحر وشوارع تسوق.", photo: "salmiya" as Pk },
      { name: "مطار الكويت الدولي", km: "نحو 408 كم", text: "مسافر؟ اطّلع على صفحة المطار لمعرفة المباني.", photo: "airport" as Pk },
    ],
    more: [
      { name: "المنقف", km: "نحو 378 كم" },
      { name: "الفحيحيل", km: "نحو 379 كم" },
      { name: "حولي", km: "نحو 407 كم" },
      { name: "الجابرية", km: "نحو 408 كم" },
      { name: "المسجد الكبير", km: "نحو 414 كم" },
      { name: "الأفنيوز", km: "نحو 416 كم" },
      { name: "الجهراء", km: "نحو 444 كم" },
    ],
  },
  border: {
    heading: "العبور من الخفجي والنويصيب",
    intro: "على بعد نحو 310 كم شمال الدمام تغادر السعودية من الخفجي، ثم تدخل الكويت من النويصيب. التوقيت واحد في البلدين، فلا تتغير ساعتك.",
    driver: { title: "سائقك", items: ["يجهّز استمارة السيارة وتأمينها عبر الحدود", "يتولى فحص السيارة في المنفذين", "يرشدك إلى المسار الذي تقف فيه", "ينتظر دون رسوم إذا تأخر العبور"] },
    you: { title: "أنت", items: ["جواز سفر ساري لكل مسافر بمن فيهم الأطفال", "تأشيرة الكويت إذا كانت جنسيتك تحتاجها", "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة إن كنت ستعود", "المستندات في حقيبة داخل السيارة لا في صندوقها"] },
    sources: [
      { href: "https://kuwaitvisa.moi.gov.kw", label: "بوابة تأشيرات الكويت (وزارة الداخلية)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرة الخروج والعودة)" },
    ],
    note: "قرارات الدخول بيد السلطات السعودية والكويتية. لا نعد بمدة محددة للعبور.",
  },
  included: {
    heading: "ما يشمله السعر",
    items: ["السيارة كاملة وسائق واحد من الباب إلى الباب", "الوقود ورسوم الطرق", "تأمين السيارة عبر الحدود", "المساعدة في حمل الأمتعة", "التوقف للصلاة والطعام والراحة متى طلبت"],
    pay: { title: "ادفع عند الوصول", text: "تدفع للسائق في نهاية الرحلة بالدينار الكويتي أو الريال السعودي." },
  },
  gallery: { heading: "أمسيتك الأولى في مدينة الكويت", items: ["mubarakiya", "towersNight", "mosque", "dasman"] as Pk[] },
  related:
    "مسافر جوًا بدلًا من ذلك؟ تشرح رحلة [من الدمام إلى مطار الكويت](/routes/dammam-to-kuwait-airport) مباني المطار. ستعود لاحقًا؟ رحلة [من مدينة الكويت إلى الدمام](/routes/kuwait-city-to-dammam) هي رحلة العودة. تنطلق من العاصمة؟ اطّلع على رحلة [من الرياض إلى الكويت](/routes/riyadh-to-kuwait-city). ويشرح [دليل حدود الكويت](/border-transfers/kuwait-border) العبور، وتتوقف رحلة [من الدمام إلى الخفجي](/routes/dammam-to-al-khafji) على الجانب السعودي. تصل إلى [مطار الدمام](/airport-transfer/dammam-airport) أولًا؟ نستلمك من هناك.",
  steps: [
    { title: "أرسل الرحلة", text: "عنوانك في الدمام والعنوان في الكويت والتاريخ وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب أو GMC Yukon حتى 7، وسيارات أخرى عند الطلب." },
    { title: "احصل على السعر", text: "نؤكد السيارة والسعر، ابتداءً من 500 ريال." },
    { title: "سافر", text: "السيارة نفسها حتى بابك في الكويت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنتأكد من توفرها.",
  cta: { heading: "احجز سيارتك من الدمام إلى الكويت", text: "أرسل عنوانك في الدمام والعنوان في الكويت والتاريخ وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DKC_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى مدينة الكويت؟", answer: "يبدأ من 500 ريال لسيارة سيدان (حتى 3 ركاب) أو 1,200 ريال لسيارة GMC Yukon (حتى 7)، في اتجاه واحد للسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "كم المسافة من الدمام إلى مدينة الكويت؟", answer: "نحو 413 كم بالطريق من وسط الدمام إلى أبراج الكويت، وقرابة 4 ساعات ونصف من القيادة إضافة إلى وقت الحدود." },
  { question: "هل أبدّل السيارة عند الحدود؟", answer: "لا. السيارة والسائق أنفسهما يوصلانك من الدمام عبر الخفجي والنويصيب حتى عنوانك في الكويت." },
  { question: "أي منفذ تستخدمون إلى الكويت؟", answer: "منفذ الخفجي على الجانب السعودي والنويصيب على الجانب الكويتي، على بعد نحو 310 كم شمال الدمام على الطريق 95." },
  { question: "هل توصلونني إلى السالمية أو الفحيحيل أو الجهراء؟", answer: "نعم، إلى أي مكان في الكويت. تبعد السالمية نحو 406 كم عن وسط الدمام، والفحيحيل نحو 379 كم، والجهراء نحو 444 كم." },
  { question: "هل يوجد فرق في التوقيت بين الدمام والكويت؟", answer: "لا. التوقيت واحد في السعودية والكويت." },
  { question: "هل تستلمونني من الخبر أو الجبيل؟", answer: "نعم. تبعد الخبر نحو 431 كم عن أبراج الكويت، والجبيل نحو 350 كم. أرسل لنا عنوانك." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم، أينما احتجت للصلاة أو الطعام أو الراحة. لا نوفر رحلات تتضمن المبيت." },
];
