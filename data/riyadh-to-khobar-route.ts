import type { Faq } from "@/data/faqs";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";

/**
 * /routes/riyadh-to-khobar and its Arabic page — copy for components/routes/RiyadhKhobarRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: leaving the capital for the Gulf coast (Khobar, Dhahran, the Corniche,
 * onward to Bahrain). The reverse page (data/khobar-to-riyadh-route.ts) is about arriving in Riyadh on
 * time, so the two pages answer different questions.
 *
 * Prices (owner price list, 10 Dec 2026; already on the site): sedan from 650 SAR, Toyota Fortuner and
 * van from 800 SAR, GMC Yukon from 1,200 SAR. Starting prices for the whole car. 24/7, stops on request,
 * no overnight stays (owner operations).
 * Routing (OSRM, 10 Dec 2026) from central Riyadh (Olaya, 24.7136, 46.6753): Dhahran (Saudi Aramco)
 *   417.0 km 235 min · KFUPM 419.4 km 238 min · Thuqbah 421.5 km 238 min · Al Rakah 422.1 km 241 min ·
 *   Al Ulaya 423.0 km 239 min · Khobar Corniche 423.3 km 239 min · Half Moon Bay 428.3 km 247 min ·
 *   causeway approach 430.6 km 243 min. Roads: Northern Ring Road → Highway 40 (Riyadh–Dammam expressway)
 *   for most of the way → Highways 613 / 619 → Dhahran Road → King Fahd Road into Khobar. The line passes
 *   the edge of Dammam at ≈399 km and Dhahran at ≈416 km. The old page said ~405 km.
 * Inline links use [label](/path); the view maps them to Arabic paths on the Arabic page.
 */

export const RKH_PATH = "/routes/riyadh-to-khobar";
export const RKH_REVIEWED = "2026-12-10";

export const RKH_PHOTOS = {
  lawns: KHOBAR_PHOTOS.lawns,
  tower: KHOBAR_PHOTOS.waterTower,
  ithra: KHOBAR_PHOTOS.ithra,
};

export const RKH = {
  h1: "Riyadh to Khobar Private Transfer",
  kicker: "Riyadh → Al Khobar · Highway 40 to the Gulf coast",
  summary:
    "A private car from anywhere in Riyadh to your address in Al Khobar: about 423 km and 4 hours of driving, almost all of it on Highway 40. Sedan from 650 SAR, Toyota Fortuner or van from 800 SAR, GMC Yukon from 1,200 SAR, for the whole car.",
  intro: "Four hours from the capital to the sea. One driver collects you in Riyadh and drops you at your door in Khobar, with stops whenever you want them.",
  chips: [
    { k: "≈423 km", v: "Riyadh to the Corniche" },
    { k: "about 4 h", v: "of driving" },
    { k: "from 650 SAR", v: "sedan, whole car" },
  ],
  story: [
    {
      kicker: "Chapter 1",
      title: "Leaving the capital",
      paras: [
        "The trip starts wherever you are: an apartment in Al Malaz, a hotel in Olaya, an office in KAFD, or straight off a flight at [King Khalid International Airport](/airport-transfer/riyadh-airport). The driver picks you up at the time you choose, puts the bags in the boot and heads for the ring road.",
        "Within half an hour the city thins out and you're on Highway 40, the Riyadh–Dammam expressway. That's the road for almost the whole journey.",
      ],
      photo: null,
    },
    {
      kicker: "Chapter 2",
      title: "Four hours east",
      paras: [
        "It's about 423 km from central Riyadh to the Khobar Corniche, roughly four hours of driving through open desert. Most people stop once: for prayer, coffee or fuel. Just tell the driver when.",
        "Travelling with family or a lot of luggage? A Toyota Fortuner, a van or a GMC Yukon gives everyone more room than a sedan for a drive this long.",
      ],
      photo: null,
    },
    {
      kicker: "Chapter 3",
      title: "Arriving at the Gulf",
      paras: [
        "Near the end the car leaves Highway 40 for the Dhahran road. Dhahran comes first: the Saudi Aramco campus, KFUPM and Ithra are all about 417–419 km from Riyadh. A few minutes later you're in Khobar.",
        "From there it's your address: a Corniche hotel, a flat in Al Rakah or Thuqbah, or a compound towards Half Moon Bay. Staying a while? Our [Khobar taxi service](/taxi-service/khobar) covers trips around the city.",
      ],
      photo: "ithra" as const,
    },
  ],
  drops: {
    heading: "Where in Khobar and Dhahran?",
    intro: "Road distance from central Riyadh and normal driving time.",
    items: [
      { name: "Dhahran (Saudi Aramco)", km: "≈417 km", time: "about 3 h 55" },
      { name: "KFUPM", km: "≈419 km", time: "about 4 h" },
      { name: "Thuqbah", km: "≈422 km", time: "about 4 h" },
      { name: "Al Rakah", km: "≈422 km", time: "about 4 h" },
      { name: "Al Ulaya", km: "≈423 km", time: "about 4 h" },
      { name: "Khobar Corniche", km: "≈423 km", time: "about 4 h" },
      { name: "Half Moon Bay", km: "≈428 km", time: "about 4 h 10" },
    ],
  },
  further: {
    heading: "Going further than Khobar?",
    paras: [
      "Khobar is the last Saudi city before the [King Fahd Causeway](/border-transfers/bahrain-causeway). If Bahrain is where you're really going, book [Riyadh to Bahrain](/routes/riyadh-to-bahrain) and the same car takes you across; if you'd rather spend a night in Khobar first, [Khobar to Bahrain](/routes/khobar-to-bahrain) is about 49 km the next day.",
      "Heading to Dammam rather than Khobar? [Riyadh to Dammam](/routes/riyadh-to-dammam) has its own page and prices. Catching a flight on the coast? The Khobar Corniche is about 57 km from [King Fahd International Airport](/airport-transfer/dammam-airport).",
    ],
  },
  who: {
    heading: "Who takes this trip",
    items: [
      { title: "A weekend by the sea", text: "Families heading for the Corniche, the beaches and the restaurants for the weekend." },
      { title: "Work in Dhahran", text: "Meetings at Saudi Aramco, KFUPM or the business district, door to door from Riyadh." },
      { title: "Visiting family", text: "Give us the house address or a map pin, and any second pickup in Riyadh." },
      { title: "On to Bahrain", text: "A night in Khobar, then across the causeway with us the next morning." },
    ],
  },
  steps: [
    { title: "Send the trip", text: "Riyadh pickup, Khobar address, date, time, passengers and bags." },
    { title: "Get the price", text: "We reply with the car and the price, from 650 SAR." },
    { title: "Confirm", text: "Check the details and the pickup time." },
    { title: "Drive east", text: "Your driver collects you at the agreed time." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Riyadh to Khobar Car",
    text: "Send your Riyadh pickup, Khobar address, date and number of passengers. We reply with your price and the car.",
  },
};

export const RKH_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Khobar?", answer: "A private sedan from Riyadh to Khobar starts from 650 SAR, a Toyota Fortuner or a van from 800 SAR and a GMC Yukon from 1,200 SAR, one way for the whole car. We confirm the exact price when you book." },
  { question: "How far is Khobar from Riyadh?", answer: "About 423 km by road from central Riyadh to the Khobar Corniche, roughly 4 hours of driving. Dhahran is a little closer, about 417 km." },
  { question: "Which road do you take?", answer: "Highway 40, the Riyadh–Dammam expressway, for almost the whole way, then the Dhahran road into Khobar." },
  { question: "Can you pick me up at Riyadh airport?", answer: "Yes. We can collect you from King Khalid International Airport and drive straight to Khobar." },
  { question: "Can you drop me in Dhahran instead of Khobar?", answer: "Yes. Dhahran, Saudi Aramco, KFUPM and Ithra are all on the way, about 417–419 km from central Riyadh." },
  { question: "Can we stop on the way?", answer: "Yes, wherever you need: prayer, food, fuel or a rest. We don't provide overnight stays." },
  { question: "Can I continue to Bahrain?", answer: "Yes. Book Riyadh to Bahrain and the same car crosses the King Fahd Causeway with you, or book Khobar to Bahrain separately for another day." },
  { question: "Do you drive at night?", answer: "Yes. We work 24/7." },
  { question: "Is the price per person?", answer: "No. It's for the whole car, whether one person travels or the car is full." },
];

export const RKH_UI = {
  seePrices: "See cars and prices",
  whatsapp: "WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh to Khobar.",
  waLabel: "Prefer WhatsApp?",
  k: { story: "The journey", drops: "Drop-off", further: "Beyond Khobar", who: "Who books it", booking: "Booking", faq: "Questions" },
  storyTitle: "Riyadh to Khobar in three parts",
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh to Khobar questions",
  chips: [
    { href: "/taxi-service/riyadh", label: "Riyadh taxi service" },
    { href: "/routes/riyadh-to-jubail", label: "Riyadh to Jubail" },
    { href: "/routes/riyadh-to-hofuf", label: "Riyadh to Hofuf" },
    { href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh" },
  ],
  form: { serviceType: "Intercity Transfer", route: "Riyadh to Khobar", pickup: "Riyadh", dropoff: "Khobar", message: "Your Riyadh address, Khobar address, bags, child seats" },
};

export const RKH_UI_AR: typeof RKH_UI = {
  seePrices: "السيارات والأسعار",
  whatsapp: "واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الرياض إلى الخبر.",
  waLabel: "تفضّل واتساب؟",
  k: { story: "الرحلة", drops: "الوصول", further: "بعد الخبر", who: "من يحجز الرحلة", booking: "الحجز", faq: "أسئلة" },
  storyTitle: "من الرياض إلى الخبر في ثلاثة فصول",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الرياض إلى الخبر",
  chips: [
    { href: "/taxi-service/riyadh", label: "تاكسي الرياض" },
    { href: "/routes/riyadh-to-jubail", label: "من الرياض إلى الجبيل" },
    { href: "/routes/riyadh-to-hofuf", label: "من الرياض إلى الهفوف" },
    { href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض" },
  ],
  form: { serviceType: "نقل بين المدن", route: "Riyadh to Khobar", pickup: "Riyadh", dropoff: "Khobar", message: "عنوانك في الرياض، العنوان في الخبر، الحقائب، مقاعد الأطفال" },
};

export const RKH_PHOTOS_AR: typeof RKH_PHOTOS = {
  lawns: { ...RKH_PHOTOS.lawns, alt: "مساحات خضراء على كورنيش الخبر في آخر النهار والبحر خلفها", caption: "آخر النهار على كورنيش الخبر" },
  tower: { ...RKH_PHOTOS.tower, alt: "برج المياه في الخبر على الكورنيش", caption: "برج المياه على كورنيش الخبر" },
  ithra: { ...RKH_PHOTOS.ithra, alt: "نوافير في ساحة مركز الملك عبدالعزيز الثقافي العالمي (إثراء) في الظهران", caption: "نوافير إثراء في الظهران" },
};

export const RKH_AR: typeof RKH = {
  h1: "نقل خاص من الرياض إلى الخبر",
  kicker: "الرياض ← الخبر · الطريق 40 إلى ساحل الخليج",
  summary:
    "سيارة خاصة من أي مكان في الرياض إلى عنوانك في الخبر: نحو 423 كم وقرابة 4 ساعات من القيادة، معظمها على الطريق 40. السيدان من 650 ريالًا، وتويوتا فورتشنر أو الفان من 800 ريال، وجي إم سي يوكن من 1,200 ريال، للسيارة كاملة.",
  intro: "أربع ساعات من العاصمة إلى البحر. يستلمك سائق واحد في الرياض ويوصلك إلى بابك في الخبر، مع التوقف متى شئت.",
  chips: [
    { k: "نحو 423 كم", v: "من الرياض إلى الكورنيش" },
    { k: "نحو 4 ساعات", v: "من القيادة" },
    { k: "من 650 ريالًا", v: "سيدان، للسيارة كاملة" },
  ],
  story: [
    {
      kicker: "الفصل 1",
      title: "مغادرة العاصمة",
      paras: [
        "تبدأ الرحلة من حيث أنت: شقة في الملز، أو فندق في العليا، أو مكتب في كافد، أو مباشرة بعد رحلتك من [مطار الملك خالد الدولي](/airport-transfer/riyadh-airport). يستلمك السائق في الوقت الذي تختاره، ويضع الحقائب في السيارة ويتجه إلى الطريق الدائري.",
        "خلال نصف ساعة تقريبًا تتباعد المباني وتصبح على الطريق 40، طريق الرياض ـ الدمام السريع، وهو طريق الرحلة كلها تقريبًا.",
      ],
      photo: null,
    },
    {
      kicker: "الفصل 2",
      title: "أربع ساعات شرقًا",
      paras: [
        "تبلغ المسافة من وسط الرياض إلى كورنيش الخبر نحو 423 كم، أي قرابة أربع ساعات من القيادة عبر الصحراء المفتوحة. يتوقف معظم المسافرين مرة واحدة: للصلاة أو القهوة أو الوقود. أخبر السائق متى تريد.",
        "تسافر مع العائلة أو بأمتعة كثيرة؟ تويوتا فورتشنر أو الفان أو جي إم سي يوكن تمنح الجميع مساحة أكبر من السيدان في رحلة بهذا الطول.",
      ],
      photo: null,
    },
    {
      kicker: "الفصل 3",
      title: "الوصول إلى الخليج",
      paras: [
        "قرب النهاية تغادر السيارة الطريق 40 إلى طريق الظهران. تأتي الظهران أولًا: مقر أرامكو السعودية وجامعة الملك فهد للبترول والمعادن ومركز إثراء على بعد نحو 417 ـ 419 كم من الرياض. وبعد دقائق تكون في الخبر.",
        "ومن هناك إلى عنوانك: فندق على الكورنيش، أو شقة في الراكة أو الثقبة، أو مجمع سكني باتجاه شاطئ نصف القمر. ستبقى فترة؟ تغطي [خدمة التاكسي في الخبر](/taxi-service/khobar) تنقلاتك داخل المدينة.",
      ],
      photo: "ithra" as const,
    },
  ],
  drops: {
    heading: "إلى أين في الخبر والظهران؟",
    intro: "المسافة بالطريق من وسط الرياض ومدة القيادة المعتادة.",
    items: [
      { name: "الظهران (أرامكو السعودية)", km: "نحو 417 كم", time: "نحو 3 س 55 د" },
      { name: "جامعة الملك فهد للبترول والمعادن", km: "نحو 419 كم", time: "نحو 4 ساعات" },
      { name: "الثقبة", km: "نحو 422 كم", time: "نحو 4 ساعات" },
      { name: "الراكة", km: "نحو 422 كم", time: "نحو 4 ساعات" },
      { name: "العليا", km: "نحو 423 كم", time: "نحو 4 ساعات" },
      { name: "كورنيش الخبر", km: "نحو 423 كم", time: "نحو 4 ساعات" },
      { name: "شاطئ نصف القمر", km: "نحو 428 كم", time: "نحو 4 س 10 د" },
    ],
  },
  further: {
    heading: "ستذهب أبعد من الخبر؟",
    paras: [
      "الخبر آخر مدينة سعودية قبل [جسر الملك فهد](/border-transfers/bahrain-causeway). إذا كانت البحرين وجهتك الحقيقية فاحجز [من الرياض إلى البحرين](/routes/riyadh-to-bahrain) لتعبر بالسيارة نفسها، وإذا فضّلت قضاء ليلة في الخبر أولًا فرحلة [من الخبر إلى البحرين](/routes/khobar-to-bahrain) نحو 49 كم في اليوم التالي.",
      "متجه إلى الدمام لا الخبر؟ لرحلة [من الرياض إلى الدمام](/routes/riyadh-to-dammam) صفحة وأسعار خاصة بها. ولديك رحلة طيران من الساحل؟ يبعد كورنيش الخبر نحو 57 كم عن [مطار الملك فهد الدولي](/airport-transfer/dammam-airport).",
    ],
  },
  who: {
    heading: "من يسافر هذه الرحلة",
    items: [
      { title: "عطلة على البحر", text: "عائلات متجهة إلى الكورنيش والشواطئ والمطاعم لقضاء عطلة نهاية الأسبوع." },
      { title: "عمل في الظهران", text: "اجتماعات في أرامكو السعودية أو الجامعة أو الحي التجاري، من الباب إلى الباب." },
      { title: "زيارة الأهل", text: "أرسل عنوان المنزل أو موقعًا على الخريطة، وأي استلام إضافي في الرياض." },
      { title: "ثم إلى البحرين", text: "ليلة في الخبر، ثم عبور الجسر معنا صباح اليوم التالي." },
    ],
  },
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الرياض، والعنوان في الخبر، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر، ويبدأ من 650 ريالًا." },
    { title: "أكّد الحجز", text: "راجع التفاصيل وموعد الاستلام." },
    { title: "انطلق شرقًا", text: "يستلمك سائقك في الموعد المتفق عليه." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: {
    heading: "احجز سيارتك من الرياض إلى الخبر",
    text: "أرسل مكان الاستلام في الرياض والعنوان في الخبر والتاريخ وعدد الركاب، ونرد عليك بالسعر والسيارة.",
  },
};

export const RKH_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الرياض إلى الخبر؟", answer: "يبدأ سعر السيدان الخاصة من الرياض إلى الخبر من 650 ريالًا، وتويوتا فورتشنر أو الفان من 800 ريال، وجي إم سي يوكن من 1,200 ريال، للاتجاه الواحد وللسيارة كاملة. نؤكد السعر النهائي عند الحجز." },
  { question: "كم تبعد الخبر عن الرياض؟", answer: "نحو 423 كم بالطريق من وسط الرياض إلى كورنيش الخبر، وقرابة 4 ساعات من القيادة. الظهران أقرب قليلًا، نحو 417 كم." },
  { question: "أي طريق تسلكون؟", answer: "الطريق 40، طريق الرياض ـ الدمام السريع، معظم الرحلة، ثم طريق الظهران إلى الخبر." },
  { question: "هل تستلمونني من مطار الرياض؟", answer: "نعم. نستطيع استلامك من مطار الملك خالد الدولي والتوجه مباشرة إلى الخبر." },
  { question: "هل توصلونني إلى الظهران بدلًا من الخبر؟", answer: "نعم. الظهران وأرامكو السعودية وجامعة الملك فهد للبترول والمعادن وإثراء كلها في الطريق، على بعد نحو 417 ـ 419 كم من وسط الرياض." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم، حيث تحتاج: للصلاة أو الطعام أو الوقود أو الراحة. لا نوفر رحلات تتضمن المبيت." },
  { question: "هل يمكنني إكمال الرحلة إلى البحرين؟", answer: "نعم. احجز من الرياض إلى البحرين لتعبر بالسيارة نفسها جسر الملك فهد، أو احجز من الخبر إلى البحرين ليوم آخر." },
  { question: "هل تعملون ليلًا؟", answer: "نعم. نعمل على مدار الساعة." },
  { question: "هل السعر للشخص الواحد؟", answer: "لا. السعر للسيارة كاملة، سواء سافر شخص واحد أو امتلأت السيارة." },
];
