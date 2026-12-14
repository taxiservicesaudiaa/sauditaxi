import type { Faq } from "@/data/faqs";
import { DH_PHOTOS, DH_PHOTOS_AR, type DhPk } from "@/data/dammam-hofuf-shared";

/**
 * /routes/hofuf-to-dammam and its Arabic page: copy for components/routes/HofufDammamRouteView.tsx (rebuilt
 * 14 Dec 2026). Angle: from the oasis to the coast. A departures board of drop-offs across Dammam, Khobar, Dhahran
 * and King Fahd International Airport with measured distances, a note for flights from Dammam, pickups across
 * Al-Ahsa, fares, a checklist with the ride back and links. Facts and routing: data/dammam-hofuf-shared.ts.
 */

export const HFD_PATH = "/routes/hofuf-to-dammam";
export const HFD_REVIEWED = "2026-12-14";
export const HFD_PHOTOS = DH_PHOTOS;
export const HFD_PHOTOS_AR = DH_PHOTOS_AR;

export const HFD = {
  h1: "Hofuf to Dammam by Private Car",
  kicker: "Al-Ahsa → the Gulf coast · about 1¾ hours",
  intro:
    "From the palm groves of Al-Ahsa to the Gulf coast: a private car collects you anywhere in Hofuf or Al-Mubarraz and drives you about 150 km to your door in Dammam, Khobar or Dhahran, or to Dammam Airport. From SAR 700 for a Toyota Fortuner, the whole car.",
  summary:
    "Hofuf to Dammam is about 151 km by road from central Hofuf to central Dammam, roughly 1¾ hours of driving, mostly on Route 615 past Abqaiq. King Fahd International Airport is about 169 km, around 2 hours. A private Toyota Fortuner for up to 5 passengers costs from SAR 700, one way for the whole car, door to door; for a sedan, a van or a larger car, ask us on WhatsApp. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 700", note: "Toyota Fortuner, up to 5 · other cars: ask us" },
  formTitle: "Get your price for Hofuf to Dammam",
  board: {
    heading: "Where are you going?",
    intro: "Road distance and driving time from central Hofuf, measured for this page. Light traffic.",
    cols: { place: "Destination", km: "Distance", time: "Driving" },
    rows: [
      { place: "Dhahran, Ithra", km: "≈142 km", time: "1 h 40" },
      { place: "Dammam railway station", km: "≈149 km", time: "1 h 45" },
      { place: "Central Dammam", km: "≈151 km", time: "1 h 45" },
      { place: "Central Khobar", km: "≈151 km", time: "1 h 45" },
      { place: "Dammam Corniche", km: "≈155 km", time: "1 h 50" },
      { place: "King Fahd International Airport (DMM)", km: "≈169 km", time: "about 2 h" },
    ],
  },
  flight: {
    heading: "Flying from Dammam?",
    text: "King Fahd International Airport is about 169 km from central Hofuf, around 2 hours of driving. Send us your flight time and we'll suggest when to leave Al-Ahsa, with time for check-in.",
    link: { href: "/routes/hofuf-to-dammam-airport", label: "Hofuf to Dammam Airport" },
    link2: { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
  },
  pickups: {
    heading: "Collected anywhere in Al-Ahsa",
    intro: "Send the exact address or a location pin. The car comes to your door.",
    items: [
      { photo: "palace" as DhPk, title: "Central Hofuf", text: "Hotels and homes around Qasr Ibrahim and the souq." },
      { photo: "palms" as DhPk, title: "Al-Mubarraz", text: "About 147 km from central Dammam, the closest part of Al-Ahsa." },
      { photo: "qarah" as DhPk, title: "The villages and Jabal Al-Qarah", text: "Farms and villages across the oasis. Send a pin." },
    ],
  },
  askCars: "Need a sedan, a van or a larger car? Send us the number of passengers and bags on WhatsApp and we'll give you a price.",
  back: {
    heading: "Coming back to Al-Ahsa?",
    text: "Book Dammam to Hofuf as a second ride, also from SAR 700 for a Fortuner. Send both times in one message and we confirm both rides together.",
    link: { href: "/routes/dammam-to-hofuf", label: "Dammam to Hofuf" },
  },
  checklist: {
    heading: "Before you set off",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Al-Ahsa, or a location pin",
      "The address in Dammam, Khobar or Dhahran, or your flight time",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Going back later? The time for the second ride",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/dammam-to-hofuf", label: "Dammam to Hofuf", photo: "palms" as DhPk },
      { href: "/routes/hofuf-to-dammam-airport", label: "Hofuf to Dammam Airport", photo: "airport" as DhPk },
      { href: "/routes/hofuf-to-riyadh", label: "Hofuf to Riyadh", photo: "dome" as DhPk },
      { href: "/taxi-service/dammam", label: "Dammam taxi", photo: "dammam" as DhPk },
    ],
    chips: [
      { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar" },
      { href: "/taxi-service/khobar", label: "Khobar taxi" },
      { href: "/taxi-service/hofuf", label: "Hofuf taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup in Al-Ahsa, destination or flight time, date, time, passengers and bags." },
    { title: "Pick the car", text: "A Toyota Fortuner for up to 5, or ask us for another car." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 700." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Hofuf to Dammam Car", text: "Send your pickup in Al-Ahsa, your destination or flight time, the date, and how many passengers and bags. We reply with your car and price." },
};

export const HFD_FAQS: Faq[] = [
  { question: "How much is a taxi from Hofuf to Dammam?", answer: "From SAR 700 for a Toyota Fortuner (up to 5 passengers), one way for the whole car. For a sedan, a van or a larger car, ask us on WhatsApp. We confirm your exact price when you book." },
  { question: "How far is Dammam from Hofuf?", answer: "About 151 km by road from central Hofuf to central Dammam, roughly 1¾ hours. Central Khobar is about the same distance." },
  { question: "Can you take me to Dammam Airport?", answer: "Yes. King Fahd International Airport is about 169 km from central Hofuf, around 2 hours. Send your flight time and we'll suggest when to leave." },
  { question: "Can you drop me in Khobar or Dhahran?", answer: "Yes. Central Khobar is about 151 km and Ithra in Dhahran about 142 km from central Hofuf. Send the address." },
  { question: "Can you collect me in Al-Mubarraz or a village?", answer: "Yes, anywhere in Al-Ahsa. Send the address or a location pin." },
  { question: "Can I book the ride back as well?", answer: "Yes. Book Dammam to Hofuf as a second ride, also from SAR 700 for a Fortuner." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver whenever you'd like to stop for prayer, food or a rest." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day. Tell us the time you'd like to leave." },
];

export const HFD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Hofuf to Dammam. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { board: "Drop-off", flight: "Flights", pickups: "Pickup", back: "Return", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Hofuf to Dammam questions",
  form: { serviceType: "Intercity Transfer", route: "Hofuf to Dammam", pickup: "Hofuf", dropoff: "Dammam", message: "Pickup in Al-Ahsa, destination or flight time, passengers, bags, child seats" },
};

export const HFD_UI_AR: typeof HFD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الهفوف إلى الدمام. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { board: "التوصيل", flight: "الرحلات الجوية", pickups: "الاستلام", back: "العودة", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الهفوف إلى الدمام",
  form: { serviceType: "نقل بين المدن", route: "Hofuf to Dammam", pickup: "Hofuf", dropoff: "Dammam", message: "مكان الاستلام في الأحساء، الوجهة أو موعد الرحلة، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const HFD_AR: typeof HFD = {
  h1: "من الهفوف إلى الدمام بسيارة خاصة",
  kicker: "الأحساء ← ساحل الخليج · نحو ساعة و45 دقيقة",
  intro:
    "من نخيل الأحساء إلى ساحل الخليج: تستلمك سيارة خاصة من أي مكان في الهفوف أو المبرز وتقطع بك نحو 150 كم حتى بابك في الدمام أو الخبر أو الظهران، أو إلى مطار الدمام. من 700 ريال لتويوتا فورتشنر، للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الهفوف إلى الدمام نحو 151 كم بالطريق من وسط الهفوف إلى وسط الدمام، أي قرابة ساعة و45 دقيقة من القيادة، معظمها على الطريق 615 مرورًا بأبقيق. ومطار الملك فهد الدولي على بعد نحو 169 كم، أي نحو ساعتين. سعر تويوتا فورتشنر الخاصة (حتى 5 ركاب) من 700 ريال، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب؛ ولسيارة سيدان أو فان أو سيارة أكبر اسألنا عبر واتساب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "700 ريال", note: "تويوتا فورتشنر حتى 5 ركاب · السيارات الأخرى: اسألنا" },
  formTitle: "اعرف سعر رحلتك من الهفوف إلى الدمام",
  board: {
    heading: "إلى أين تتجه؟",
    intro: "المسافة بالطريق ووقت القيادة من وسط الهفوف، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    cols: { place: "الوجهة", km: "المسافة", time: "القيادة" },
    rows: [
      { place: "الظهران، إثراء", km: "نحو 142 كم", time: "ساعة و40 د" },
      { place: "محطة قطار الدمام", km: "نحو 149 كم", time: "ساعة و45 د" },
      { place: "وسط الدمام", km: "نحو 151 كم", time: "ساعة و45 د" },
      { place: "وسط الخبر", km: "نحو 151 كم", time: "ساعة و45 د" },
      { place: "كورنيش الدمام", km: "نحو 155 كم", time: "ساعة و50 د" },
      { place: "مطار الملك فهد الدولي (DMM)", km: "نحو 169 كم", time: "نحو ساعتين" },
    ],
  },
  flight: {
    heading: "مسافر جوًا من الدمام؟",
    text: "يبعد مطار الملك فهد الدولي نحو 169 كم عن وسط الهفوف، أي قرابة ساعتين من القيادة. أرسل لنا موعد رحلتك ونقترح عليك وقت المغادرة من الأحساء مع وقت كافٍ لإجراءات السفر.",
    link: { href: "/routes/hofuf-to-dammam-airport", label: "من الهفوف إلى مطار الدمام" },
    link2: { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام" },
  },
  pickups: {
    heading: "نستلمك من أي مكان في الأحساء",
    intro: "أرسل العنوان الدقيق أو موقعًا على الخريطة، وتأتي السيارة إلى بابك.",
    items: [
      { photo: "palace", title: "وسط الهفوف", text: "الفنادق والبيوت حول قصر إبراهيم والسوق." },
      { photo: "palms", title: "المبرز", text: "على بعد نحو 147 كم من وسط الدمام، وهي أقرب أجزاء الأحساء." },
      { photo: "qarah", title: "القرى وجبل القارة", text: "المزارع والقرى في أرجاء الواحة. أرسل موقعك على الخريطة." },
    ],
  },
  askCars: "تحتاج سيارة سيدان أو فان أو سيارة أكبر؟ أرسل لنا عدد الركاب والحقائب عبر واتساب ونعطيك السعر.",
  back: {
    heading: "عائد إلى الأحساء؟",
    text: "احجز من الدمام إلى الهفوف مشوارًا ثانيًا، ويبدأ كذلك من 700 ريال للفورتشنر. أرسل الوقتين في رسالة واحدة ونؤكد لك المشوارين معًا.",
    link: { href: "/routes/dammam-to-hofuf", label: "من الدمام إلى الهفوف" },
  },
  checklist: {
    heading: "قبل الانطلاق",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الأحساء، أو موقع على الخريطة",
      "العنوان في الدمام أو الخبر أو الظهران، أو موعد رحلتك",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ وقت المشوار الثاني",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/dammam-to-hofuf", label: "من الدمام إلى الهفوف", photo: "palms" },
      { href: "/routes/hofuf-to-dammam-airport", label: "من الهفوف إلى مطار الدمام", photo: "airport" },
      { href: "/routes/hofuf-to-riyadh", label: "من الهفوف إلى الرياض", photo: "dome" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام", photo: "dammam" },
    ],
    chips: [
      { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر" },
      { href: "/taxi-service/hofuf", label: "تاكسي الهفوف" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الأحساء، والوجهة أو موعد الرحلة، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "تويوتا فورتشنر حتى 5 ركاب، أو اسألنا عن سيارة أخرى." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 700 ريال." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الهفوف إلى الدمام", text: "أرسل مكان الاستلام في الأحساء، ووجهتك أو موعد رحلتك، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const HFD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الهفوف إلى الدمام؟", answer: "من 700 ريال لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. ولسيارة سيدان أو فان أو سيارة أكبر اسألنا عبر واتساب. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الدمام عن الهفوف؟", answer: "نحو 151 كم بالطريق من وسط الهفوف إلى وسط الدمام، أي قرابة ساعة و45 دقيقة. ووسط الخبر على المسافة نفسها تقريبًا." },
  { question: "هل توصلونني إلى مطار الدمام؟", answer: "نعم. يبعد مطار الملك فهد الدولي نحو 169 كم عن وسط الهفوف، أي نحو ساعتين. أرسل موعد رحلتك ونقترح عليك وقت المغادرة." },
  { question: "هل توصلونني إلى الخبر أو الظهران؟", answer: "نعم. وسط الخبر على بعد نحو 151 كم، وإثراء في الظهران نحو 142 كم من وسط الهفوف. أرسل العنوان." },
  { question: "هل تستلمونني من المبرز أو من إحدى القرى؟", answer: "نعم، من أي مكان في الأحساء. أرسل العنوان أو موقعًا على الخريطة." },
  { question: "هل يمكنني حجز العودة أيضًا؟", answer: "نعم. احجز من الدمام إلى الهفوف مشوارًا ثانيًا، ويبدأ كذلك من 700 ريال للفورتشنر." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى أردت التوقف للصلاة أو الطعام أو الراحة." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد الانطلاق فيه." },
];
