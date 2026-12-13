import type { Faq } from "@/data/faqs";
import { DK_PHOTOS, DK_PHOTOS_AR, type DkPk } from "@/data/dammam-khobar-shared";

/**
 * /routes/khobar-to-dammam and its Arabic page: copy for components/routes/KhobarDammamRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: from the Khobar Corniche up the coast to Dammam. Destination "tickets" with measured distances,
 * a pickup photo strip across Khobar and Dhahran, a section for travellers catching a train at Dammam station,
 * fares, the ride back, a checklist and links. Facts and routing: data/dammam-khobar-shared.ts.
 * Train: Dammam station is the eastern end of Saudi Arabia Railways' Riyadh–Dammam line; no times or fares stated.
 */

export const KHD_PATH = "/routes/khobar-to-dammam";
export const KHD_REVIEWED = "2026-12-13";
export const KHD_PHOTOS = DK_PHOTOS;
export const KHD_PHOTOS_AR = DK_PHOTOS_AR;

export const KHD = {
  h1: "Al Khobar to Dammam by Private Car",
  kicker: "Al Khobar → Dammam · about 20 minutes",
  intro:
    "From the Khobar Corniche to the centre of Dammam in about 20 minutes. A private car collects you at your hotel, office or home in Khobar or Dhahran and drives you to your door in Dammam. From SAR 200 for the whole car.",
  summary:
    "Al Khobar to Dammam is about 21 km by road from central Khobar to central Dammam (Al Adamah), roughly 17–20 minutes in light traffic. Dammam railway station is about 19 km, and the Dammam Corniche at Ash Shati about 25 km. A private sedan for up to 3 passengers costs from SAR 200, and a Toyota Fortuner for up to 5 from SAR 250, one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 200", note: "sedan, whole car · Toyota Fortuner from SAR 250" },
  formTitle: "Get your price for Khobar to Dammam",
  tickets: {
    heading: "Where in Dammam?",
    intro: "Road distance and driving time from central Khobar, measured for this page. Light traffic.",
    items: [
      { place: "Dammam railway station", km: "≈19 km", time: "≈16 min", note: "For trains on the Riyadh line" },
      { place: "Central Dammam (Al Adamah)", km: "≈21 km", time: "≈17 min", note: "Offices, shops and hotels" },
      { place: "Al Faisaliyah", km: "≈23 km", time: "≈21 min", note: "West Dammam, towards Dhahran" },
      { place: "Dammam Corniche (Ash Shati)", km: "≈25 km", time: "≈20 min", note: "Seafront parks and Marjan Island" },
    ],
    from: "From central Khobar",
    timing: "At the start and end of the working day the roads between the two cities are busier, so allow extra time.",
  },
  pickups: {
    heading: "Collected anywhere in Khobar",
    intro: "Send the exact address or a location pin. The car comes to your door.",
    items: [
      { photo: "waterTower" as DkPk, title: "Corniche hotels and cafés", text: "Along the seafront, from the Water Tower south." },
      { photo: "skyline" as DkPk, title: "Offices in central Khobar", text: "Towers and banks off King Khalid Street." },
      { photo: "ithra" as DkPk, title: "Dhahran and Ithra", text: "Ithra is about 14 km from central Dammam, so the ride is shorter." },
    ],
  },
  train: {
    heading: "Catching a train at Dammam?",
    text: "Dammam station is the eastern end of Saudi Arabia Railways' line to Riyadh, with a stop at Hofuf on the way. Send us your train's departure time and we'll suggest when to leave Khobar so you reach the station with time to spare.",
    source: { href: "https://www.sar.com.sa", label: "Saudi Arabia Railways (official site)" },
    alt: { text: "Rather go all the way by car?", links: [{ href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh" }, { href: "/routes/dammam-to-hofuf", label: "Dammam to Hofuf" }] },
  },
  back: {
    heading: "Heading back to Khobar later?",
    text: "Book it as a second ride, Dammam to Khobar, which also starts from SAR 200. Send both times in one message and we confirm both rides together.",
    link: { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar" },
  },
  checklist: {
    heading: "Before you book",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Khobar or Dhahran pickup address, or a location pin",
      "The address in Dammam, or your train time",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Going back later? The time for the second ride",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar", photo: "waterTower" as DkPk },
      { href: "/routes/khobar-to-dammam-airport", label: "Khobar to Dammam Airport", photo: "airport" as DkPk },
      { href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh", photo: "skyline" as DkPk },
      { href: "/taxi-service/dammam", label: "Dammam taxi", photo: "dammam" as DkPk },
    ],
    chips: [
      { href: "/routes/khobar-to-bahrain", label: "Khobar to Bahrain" },
      { href: "/routes/dammam-to-dhahran", label: "Dammam to Dhahran" },
      { href: "/taxi-service/khobar", label: "Khobar taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Khobar pickup, Dammam address or train time, date, time, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 200." },
    { title: "Ride", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Khobar to Dammam Car", text: "Send your Khobar pickup, your address in Dammam or your train time, the date, and how many passengers and bags. We reply with your car and price." },
};

export const KHD_FAQS: Faq[] = [
  { question: "How much is a taxi from Al Khobar to Dammam?", answer: "From SAR 200 for a sedan (up to 3 passengers) or SAR 250 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Dammam from Al Khobar?", answer: "About 21 km by road from central Khobar to central Dammam. The Dammam Corniche at Ash Shati is about 25 km." },
  { question: "How long is the drive?", answer: "About 17–20 minutes in light traffic. Allow extra time at the start and end of the working day." },
  { question: "Can you take me to Dammam railway station?", answer: "Yes. It's about 19 km from central Khobar. Send your train's departure time and we'll suggest when to leave." },
  { question: "Can you collect me in Dhahran?", answer: "Yes. Send the address or a location pin; from Dhahran the ride to central Dammam is shorter." },
  { question: "Can I book the ride back as well?", answer: "Yes. Book Dammam to Khobar as a second ride, also from SAR 200. Send both times together and we confirm both." },
  { question: "Is it a private car?", answer: "Yes. The car is yours alone, with no other passengers, and it goes straight to your address." },
  { question: "Do you run late at night?", answer: "Yes, 24 hours a day. Tell us the time you want to be collected." },
];

export const KHD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Al Khobar to Dammam. My pickup area and time:",
  waLabel: "Prefer WhatsApp?",
  k: { tickets: "Drop-off", pickups: "Pickup", train: "By train", back: "Return", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Khobar to Dammam questions",
  form: { serviceType: "Intercity Transfer", route: "Al Khobar to Dammam", pickup: "Al Khobar", dropoff: "Dammam", message: "Khobar pickup, Dammam address or train time, passengers, bags, child seats" },
};

export const KHD_UI_AR: typeof KHD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الخبر إلى الدمام. منطقة الاستلام والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { tickets: "التوصيل", pickups: "الاستلام", train: "بالقطار", back: "العودة", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن المشوار من الخبر إلى الدمام",
  form: { serviceType: "نقل بين المدن", route: "Al Khobar to Dammam", pickup: "Al Khobar", dropoff: "Dammam", message: "مكان الاستلام في الخبر، العنوان في الدمام أو موعد القطار، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const KHD_AR: typeof KHD = {
  h1: "من الخبر إلى الدمام بسيارة خاصة",
  kicker: "الخبر ← الدمام · نحو 20 دقيقة",
  intro:
    "من كورنيش الخبر إلى وسط الدمام في نحو 20 دقيقة. تستلمك سيارة خاصة من فندقك أو مكتبك أو بيتك في الخبر أو الظهران وتوصلك إلى بابك في الدمام. من 200 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الخبر إلى الدمام نحو 21 كم بالطريق من وسط الخبر إلى وسط الدمام (العدامة)، أي قرابة 17 إلى 20 دقيقة في حركة سير خفيفة. ومحطة قطار الدمام على بعد نحو 19 كم، وكورنيش الدمام في الشاطئ نحو 25 كم. سعر السيارة الخاصة من 200 ريال للسيدان (حتى 3 ركاب)، ومن 250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "200 ريال", note: "سيدان، للسيارة كاملة · تويوتا فورتشنر من 250 ريالًا" },
  formTitle: "اعرف سعر مشوارك من الخبر إلى الدمام",
  tickets: {
    heading: "إلى أين في الدمام؟",
    intro: "المسافة بالطريق ووقت القيادة من وسط الخبر، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    items: [
      { place: "محطة قطار الدمام", km: "نحو 19 كم", time: "نحو 16 دقيقة", note: "لقطارات خط الرياض" },
      { place: "وسط الدمام (العدامة)", km: "نحو 21 كم", time: "نحو 17 دقيقة", note: "مكاتب ومحلات وفنادق" },
      { place: "الفيصلية", km: "نحو 23 كم", time: "نحو 21 دقيقة", note: "غرب الدمام باتجاه الظهران" },
      { place: "كورنيش الدمام (الشاطئ)", km: "نحو 25 كم", time: "نحو 20 دقيقة", note: "حدائق على البحر وجزيرة المرجان" },
    ],
    from: "من وسط الخبر",
    timing: "في بداية الدوام ونهايته تكون الطرق بين المدينتين أكثر ازدحامًا، فاحسب وقتًا إضافيًا.",
  },
  pickups: {
    heading: "نستلمك من أي مكان في الخبر",
    intro: "أرسل العنوان الدقيق أو موقعًا على الخريطة، وتأتي السيارة إلى بابك.",
    items: [
      { photo: "waterTower", title: "فنادق الكورنيش ومقاهيه", text: "على الواجهة البحرية، من برج المياه جنوبًا." },
      { photo: "skyline", title: "مكاتب وسط الخبر", text: "الأبراج والبنوك حول شارع الملك خالد." },
      { photo: "ithra", title: "الظهران وإثراء", text: "يبعد إثراء نحو 14 كم عن وسط الدمام، فالمشوار أقصر." },
    ],
  },
  train: {
    heading: "ستركب القطار من الدمام؟",
    text: "محطة الدمام هي الطرف الشرقي لخط الخطوط الحديدية السعودية إلى الرياض، مع توقف في الهفوف. أرسل لنا موعد انطلاق قطارك ونقترح عليك وقت المغادرة من الخبر لتصل إلى المحطة قبل الموعد بوقت كافٍ.",
    source: { href: "https://www.sar.com.sa", label: "الخطوط الحديدية السعودية (الموقع الرسمي)" },
    alt: { text: "تفضّل الرحلة كلها بالسيارة؟", links: [{ href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض" }, { href: "/routes/dammam-to-hofuf", label: "من الدمام إلى الهفوف" }] },
  },
  back: {
    heading: "عائد إلى الخبر لاحقًا؟",
    text: "احجز العودة مشوارًا ثانيًا من الدمام إلى الخبر، ويبدأ كذلك من 200 ريال. أرسل الوقتين في رسالة واحدة ونؤكد لك المشوارين معًا.",
    link: { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر" },
  },
  checklist: {
    heading: "قبل الحجز",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الخبر أو الظهران، أو موقع على الخريطة",
      "العنوان في الدمام، أو موعد قطارك",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ وقت المشوار الثاني",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر", photo: "waterTower" },
      { href: "/routes/khobar-to-dammam-airport", label: "من الخبر إلى مطار الدمام", photo: "airport" },
      { href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض", photo: "skyline" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام", photo: "dammam" },
    ],
    chips: [
      { href: "/routes/khobar-to-bahrain", label: "من الخبر إلى البحرين" },
      { href: "/routes/dammam-to-dhahran", label: "من الدمام إلى الظهران" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الخبر، والعنوان في الدمام أو موعد القطار، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 200 ريال." },
    { title: "انطلق", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الخبر إلى الدمام", text: "أرسل مكان الاستلام في الخبر، وعنوانك في الدمام أو موعد قطارك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const KHD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الخبر إلى الدمام؟", answer: "من 200 ريال للسيدان (حتى 3 ركاب) أو 250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الدمام عن الخبر؟", answer: "نحو 21 كم بالطريق من وسط الخبر إلى وسط الدمام. وكورنيش الدمام في الشاطئ على بعد نحو 25 كم." },
  { question: "كم يستغرق المشوار؟", answer: "نحو 17 إلى 20 دقيقة في حركة سير خفيفة. احسب وقتًا إضافيًا في بداية الدوام ونهايته." },
  { question: "هل توصلونني إلى محطة قطار الدمام؟", answer: "نعم. تبعد نحو 19 كم عن وسط الخبر. أرسل موعد انطلاق قطارك ونقترح عليك وقت المغادرة." },
  { question: "هل تستلمونني من الظهران؟", answer: "نعم. أرسل العنوان أو موقعًا على الخريطة؛ والمشوار من الظهران إلى وسط الدمام أقصر." },
  { question: "هل يمكنني حجز العودة أيضًا؟", answer: "نعم. احجز من الدمام إلى الخبر مشوارًا ثانيًا، ويبدأ كذلك من 200 ريال. أرسل الوقتين معًا ونؤكد لك المشوارين." },
  { question: "هل السيارة خاصة؟", answer: "نعم. السيارة لك وحدك دون ركاب آخرين، وتتجه مباشرة إلى عنوانك." },
  { question: "هل تعملون في وقت متأخر من الليل؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد أن نستلمك فيه." },
];
