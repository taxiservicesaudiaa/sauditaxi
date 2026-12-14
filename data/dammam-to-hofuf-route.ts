import type { Faq } from "@/data/faqs";
import { DH_PHOTOS, DH_PHOTOS_AR, type DhPk } from "@/data/dammam-hofuf-shared";

/**
 * /routes/dammam-to-hofuf and its Arabic page: copy for components/routes/DammamHofufRouteView.tsx (rebuilt
 * 14 Dec 2026). Angle: a day in the Al-Ahsa Oasis from the coast. The road as a three-point diagram, starting
 * distances across the Dammam area, drop-offs in Al-Ahsa, a plan for a day visit with two rides, fares, car or
 * train, a checklist and links. Facts and routing: data/dammam-hofuf-shared.ts.
 */

export const DHF_PATH = "/routes/dammam-to-hofuf";
export const DHF_REVIEWED = "2026-12-14";
export const DHF_PHOTOS = DH_PHOTOS;
export const DHF_PHOTOS_AR = DH_PHOTOS_AR;

export const DHF = {
  h1: "Dammam to Hofuf by Private Car",
  kicker: "Dammam → Al-Ahsa Oasis · about 1¾ hours",
  intro:
    "From the Gulf coast to the palm groves of Al-Ahsa: a private car collects you anywhere in Dammam, Khobar or Dhahran and drives you about 150 km south-west to your door in Hofuf or Al-Mubarraz. From SAR 700 for a Toyota Fortuner, the whole car.",
  summary:
    "Dammam to Hofuf is about 151 km by road from central Dammam to central Hofuf, roughly 1¾ hours of driving. Most of the way is on Route 615, past Abqaiq, into the Al-Ahsa Oasis, a UNESCO World Heritage Site. A private Toyota Fortuner for up to 5 passengers costs from SAR 700, one way for the whole car, door to door; for a sedan, a van or a larger car, ask us on WhatsApp. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 700", note: "Toyota Fortuner, up to 5 · other cars: ask us" },
  formTitle: "Get your price for Dammam to Hofuf",
  road: {
    heading: "The road in three points",
    intro: "Measured for this page from Al Adamah in central Dammam.",
    points: [
      { place: "Dammam", km: "0 km", text: "Pickup at your door" },
      { place: "Abqaiq", km: "≈83 km", text: "The road passes the town on Route 615" },
      { place: "Hofuf", km: "≈151 km", text: "Into the oasis, about 1¾ h" },
    ],
    fromHeading: "Starting somewhere else?",
    from: [
      { place: "Dhahran, Ithra", km: "≈142 km" },
      { place: "Dammam railway station", km: "≈149 km" },
      { place: "Central Khobar", km: "≈151 km" },
      { place: "Dammam Corniche", km: "≈155 km" },
    ],
    fromNote: "Distance to central Hofuf.",
  },
  dropoffs: {
    heading: "Where in Al-Ahsa?",
    intro: "Road distance and driving time from central Dammam, measured for this page.",
    rows: [
      { place: "Al-Mubarraz", km: "≈147 km", time: "about 1¾ h", photo: "palms" as DhPk | null },
      { place: "Hofuf railway station", km: "≈149 km", time: "about 1¾ h", photo: null as DhPk | null },
      { place: "Central Hofuf, Qasr Ibrahim", km: "≈151 km", time: "about 1¾ h", photo: "palace" as DhPk | null },
      { place: "Jabal Al-Qarah", km: "≈156 km", time: "about 2 h", photo: "qarah" as DhPk | null },
      { place: "Al-Ahsa International Airport", km: "≈168 km", time: "about 2 h", photo: null as DhPk | null },
    ],
  },
  day: {
    heading: "A day in the oasis",
    intro: "Many people go for the day. Book it as two rides: there in the morning, back when you're done.",
    blocks: [
      { time: "Morning", title: "Ride to Hofuf", text: "About 1¾ hours from Dammam. Leave early to beat the heat in summer.", photo: "palms" as DhPk },
      { time: "In Al-Ahsa", title: "Qasr Ibrahim, the souq, Jabal Al-Qarah", text: "The Ottoman-era fort, the covered lanes of the Qaisariah Souq and the rock passages of Al-Qarah.", photo: "souqLane" as DhPk, href: "/taxi-service/hofuf", linkLabel: "Getting around Hofuf" },
      { time: "Evening", title: "Ride back to Dammam", text: "Book Hofuf to Dammam as a second ride, from SAR 700 for a Fortuner.", photo: "marjan" as DhPk, href: "/routes/hofuf-to-dammam", linkLabel: "Hofuf to Dammam" },
    ],
    note: "Check opening times before you go; they change with the season and in Ramadan.",
  },
  askCars: "Need a sedan, a van or a larger car? Send us the number of passengers and bags on WhatsApp and we'll give you a price.",
  train: {
    heading: "Car or train?",
    text: "Saudi Arabia Railways' Riyadh–Dammam line stops at Hofuf, which suits a traveller with light bags going station to station. A car is simpler for a family, for luggage, or for an address away from the station: one ride from your door to your door, with stops whenever you want.",
    source: { href: "https://www.sar.com.sa", label: "Saudi Arabia Railways (official site)" },
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Dammam, Khobar or Dhahran, or a location pin",
      "The address in Al-Ahsa: Hofuf, Al-Mubarraz or a village",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Coming back the same day? The time for the second ride",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/hofuf-to-dammam", label: "Hofuf to Dammam", photo: "marjan" as DhPk },
      { href: "/routes/dammam-airport-to-hofuf", label: "Dammam Airport to Hofuf", photo: "airport" as DhPk },
      { href: "/routes/riyadh-to-hofuf", label: "Riyadh to Hofuf", photo: "dome" as DhPk },
      { href: "/taxi-service/hofuf", label: "Hofuf taxi", photo: "souqGate" as DhPk },
    ],
    chips: [
      { href: "/routes/dammam-to-abqaiq", label: "Dammam to Abqaiq" },
      { href: "/routes/dammam-to-riyadh", label: "Dammam to Riyadh" },
      { href: "/taxi-service/dammam", label: "Dammam taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup address, address in Al-Ahsa, date, time, passengers and bags." },
    { title: "Pick the car", text: "A Toyota Fortuner for up to 5, or ask us for another car." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 700." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Dammam to Hofuf Car", text: "Send your pickup address, your address in Al-Ahsa, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const DHF_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Hofuf?", answer: "From SAR 700 for a Toyota Fortuner (up to 5 passengers), one way for the whole car. For a sedan, a van or a larger car, ask us on WhatsApp. We confirm your exact price when you book." },
  { question: "How far is Hofuf from Dammam?", answer: "About 151 km by road from central Dammam to central Hofuf, roughly 1¾ hours. Al-Mubarraz is a little closer, about 147 km." },
  { question: "Which road does the car take?", answer: "Mostly Route 615, which passes Abqaiq on the way south-west to Al-Ahsa." },
  { question: "Can I go and come back the same day?", answer: "Yes. Book the trip back as a second ride, Hofuf to Dammam, which also starts from SAR 700 for a Fortuner." },
  { question: "Can you collect me in Khobar or Dhahran?", answer: "Yes. Central Khobar is about 151 km from central Hofuf and Ithra in Dhahran about 142 km. Send the address." },
  { question: "Can you drop me at Al-Ahsa Airport?", answer: "Yes. Al-Ahsa International Airport is about 168 km from central Dammam, about 2 hours. Send your flight time and we'll suggest when to leave." },
  { question: "Is the train an option?", answer: "Yes, the Riyadh–Dammam line stops at Hofuf. A car is simpler with family, luggage or an address away from the station." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const DHF_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Hofuf. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { road: "The road", dropoffs: "Drop-off", day: "Day visit", train: "Car or train", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Hofuf questions",
  th: { place: "Drop-off", km: "From Dammam", time: "Driving" },
  form: { serviceType: "Intercity Transfer", route: "Dammam to Hofuf", pickup: "Dammam", dropoff: "Hofuf", message: "Pickup address, address in Al-Ahsa, passengers, bags, child seats" },
};

export const DHF_UI_AR: typeof DHF_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى الهفوف. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { road: "الطريق", dropoffs: "التوصيل", day: "زيارة يوم", train: "السيارة أم القطار", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى الهفوف",
  th: { place: "التوصيل", km: "من الدمام", time: "القيادة" },
  form: { serviceType: "نقل بين المدن", route: "Dammam to Hofuf", pickup: "Dammam", dropoff: "Hofuf", message: "عنوان الاستلام، العنوان في الأحساء، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DHF_AR: typeof DHF = {
  h1: "من الدمام إلى الهفوف بسيارة خاصة",
  kicker: "الدمام ← واحة الأحساء · نحو ساعة و45 دقيقة",
  intro:
    "من ساحل الخليج إلى نخيل الأحساء: تستلمك سيارة خاصة من أي مكان في الدمام أو الخبر أو الظهران وتقطع بك نحو 150 كم جنوبًا غربًا حتى بابك في الهفوف أو المبرز. من 700 ريال لتويوتا فورتشنر، للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الدمام إلى الهفوف نحو 151 كم بالطريق من وسط الدمام إلى وسط الهفوف، أي قرابة ساعة و45 دقيقة من القيادة. معظم الطريق على الطريق 615 مرورًا بأبقيق حتى واحة الأحساء، وهي من مواقع التراث العالمي لليونسكو. سعر تويوتا فورتشنر الخاصة (حتى 5 ركاب) من 700 ريال، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب؛ ولسيارة سيدان أو فان أو سيارة أكبر اسألنا عبر واتساب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "700 ريال", note: "تويوتا فورتشنر حتى 5 ركاب · السيارات الأخرى: اسألنا" },
  formTitle: "اعرف سعر رحلتك من الدمام إلى الهفوف",
  road: {
    heading: "الطريق في ثلاث نقاط",
    intro: "قسناها لهذه الصفحة من حي العدامة في وسط الدمام.",
    points: [
      { place: "الدمام", km: "0 كم", text: "الاستلام من بابك" },
      { place: "أبقيق", km: "نحو 83 كم", text: "يمر الطريق 615 بالمدينة" },
      { place: "الهفوف", km: "نحو 151 كم", text: "إلى الواحة، نحو ساعة و45 دقيقة" },
    ],
    fromHeading: "تنطلق من مكان آخر؟",
    from: [
      { place: "الظهران، إثراء", km: "نحو 142 كم" },
      { place: "محطة قطار الدمام", km: "نحو 149 كم" },
      { place: "وسط الخبر", km: "نحو 151 كم" },
      { place: "كورنيش الدمام", km: "نحو 155 كم" },
    ],
    fromNote: "المسافة إلى وسط الهفوف.",
  },
  dropoffs: {
    heading: "إلى أين في الأحساء؟",
    intro: "المسافة بالطريق ووقت القيادة من وسط الدمام، قسناها لهذه الصفحة.",
    rows: [
      { place: "المبرز", km: "نحو 147 كم", time: "نحو ساعة و45 دقيقة", photo: "palms" },
      { place: "محطة قطار الهفوف", km: "نحو 149 كم", time: "نحو ساعة و45 دقيقة", photo: null },
      { place: "وسط الهفوف، قصر إبراهيم", km: "نحو 151 كم", time: "نحو ساعة و45 دقيقة", photo: "palace" },
      { place: "جبل القارة", km: "نحو 156 كم", time: "نحو ساعتين", photo: "qarah" },
      { place: "مطار الأحساء الدولي", km: "نحو 168 كم", time: "نحو ساعتين", photo: null },
    ],
  },
  day: {
    heading: "يوم في الواحة",
    intro: "كثيرون يذهبون ليوم واحد. احجزه مشوارين: الذهاب صباحًا، والعودة حين تنتهي.",
    blocks: [
      { time: "الصباح", title: "الطريق إلى الهفوف", text: "نحو ساعة و45 دقيقة من الدمام. انطلق باكرًا لتسبق الحر في الصيف.", photo: "palms" },
      { time: "في الأحساء", title: "قصر إبراهيم والسوق وجبل القارة", text: "الحصن العثماني، وممرات سوق القيصرية المسقوفة، وممرات جبل القارة الصخرية.", photo: "souqLane", href: "/taxi-service/hofuf", linkLabel: "التنقل في الهفوف" },
      { time: "المساء", title: "العودة إلى الدمام", text: "احجز من الهفوف إلى الدمام مشوارًا ثانيًا، من 700 ريال للفورتشنر.", photo: "marjan", href: "/routes/hofuf-to-dammam", linkLabel: "من الهفوف إلى الدمام" },
    ],
    note: "تحقق من مواعيد الزيارة قبل الذهاب؛ فهي تتغير حسب الموسم وفي رمضان.",
  },
  askCars: "تحتاج سيارة سيدان أو فان أو سيارة أكبر؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونعطيك السعر.",
  train: {
    heading: "السيارة أم القطار؟",
    text: "يتوقف خط الخطوط الحديدية السعودية بين الرياض والدمام في الهفوف، وهذا مناسب لمسافر بحقائب خفيفة من محطة إلى محطة. أما السيارة فأبسط مع العائلة أو الأمتعة أو عنوان بعيد عن المحطة: مشوار واحد من بابك إلى بابك، والتوقف متى شئت.",
    source: { href: "https://www.sar.com.sa", label: "الخطوط الحديدية السعودية (الموقع الرسمي)" },
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الدمام أو الخبر أو الظهران، أو موقع على الخريطة",
      "العنوان في الأحساء: الهفوف أو المبرز أو إحدى القرى",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد في اليوم نفسه؟ وقت المشوار الثاني",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/hofuf-to-dammam", label: "من الهفوف إلى الدمام", photo: "marjan" },
      { href: "/routes/dammam-airport-to-hofuf", label: "من مطار الدمام إلى الهفوف", photo: "airport" },
      { href: "/routes/riyadh-to-hofuf", label: "من الرياض إلى الهفوف", photo: "dome" },
      { href: "/taxi-service/hofuf", label: "تاكسي الهفوف", photo: "souqGate" },
    ],
    chips: [
      { href: "/routes/dammam-to-abqaiq", label: "من الدمام إلى أبقيق" },
      { href: "/routes/dammam-to-riyadh", label: "من الدمام إلى الرياض" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوان الاستلام، والعنوان في الأحساء، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "تويوتا فورتشنر حتى 5 ركاب، أو اسألنا عن سيارة أخرى." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 700 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الدمام إلى الهفوف", text: "أرسل عنوان الاستلام، وعنوانك في الأحساء، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DHF_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى الهفوف؟", answer: "من 700 ريال لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. ولسيارة سيدان أو فان أو سيارة أكبر اسألنا عبر واتساب. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الهفوف عن الدمام؟", answer: "نحو 151 كم بالطريق من وسط الدمام إلى وسط الهفوف، أي قرابة ساعة و45 دقيقة. والمبرز أقرب قليلًا، نحو 147 كم." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "معظمه على الطريق 615 الذي يمر بأبقيق في الطريق جنوبًا غربًا إلى الأحساء." },
  { question: "هل يمكنني الذهاب والعودة في اليوم نفسه؟", answer: "نعم. احجز العودة مشوارًا ثانيًا من الهفوف إلى الدمام، ويبدأ كذلك من 700 ريال للفورتشنر." },
  { question: "هل تستلمونني من الخبر أو الظهران؟", answer: "نعم. وسط الخبر على بعد نحو 151 كم من وسط الهفوف، وإثراء في الظهران نحو 142 كم. أرسل العنوان." },
  { question: "هل توصلونني إلى مطار الأحساء؟", answer: "نعم. يبعد مطار الأحساء الدولي نحو 168 كم عن وسط الدمام، أي نحو ساعتين. أرسل موعد رحلتك ونقترح عليك وقت الانطلاق." },
  { question: "هل القطار خيار مناسب؟", answer: "نعم، يتوقف خط الرياض والدمام في الهفوف. والسيارة أبسط مع العائلة أو الأمتعة أو عنوان بعيد عن المحطة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];
