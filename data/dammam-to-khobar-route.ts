import type { Faq } from "@/data/faqs";
import { DK_PHOTOS, DK_PHOTOS_AR, type DkPk } from "@/data/dammam-khobar-shared";

/**
 * /routes/dammam-to-khobar and its Arabic page: copy for components/routes/DammamKhobarRouteView.tsx (rebuilt
 * 13 Dec 2026). Angle: the short hop down the coast. A "line" of stops from central Dammam past Dhahran to the Khobar
 * Corniche with measured distances, reasons people take the ride, fares, a timing note, a checklist and links.
 * Facts and routing: data/dammam-khobar-shared.ts.
 */

export const DKH_PATH = "/routes/dammam-to-khobar";
export const DKH_REVIEWED = "2026-12-13";
export const DKH_PHOTOS = DK_PHOTOS;
export const DKH_PHOTOS_AR = DK_PHOTOS_AR;

export const DKH = {
  h1: "Dammam to Al Khobar by Private Car",
  kicker: "Dammam → Al Khobar · about 20 minutes",
  intro:
    "Dammam and Al Khobar are neighbours on the Gulf coast, about 20 minutes apart. A private car collects you anywhere in Dammam and drops you at your hotel, office, home or the Corniche in Khobar. From SAR 200 for the whole car.",
  summary:
    "Dammam to Al Khobar is about 22 km by road from central Dammam (Al Adamah) to central Khobar, roughly 18–20 minutes in light traffic. Dhahran and Ithra are on the way, about 14 km from central Dammam. A private sedan for up to 3 passengers costs from SAR 200, and a Toyota Fortuner for up to 5 from SAR 250, one way for the whole car, door to door. We run 24 hours a day, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 200", note: "sedan, whole car · Toyota Fortuner from SAR 250" },
  formTitle: "Get your price for Dammam to Khobar",
  line: {
    heading: "The ride, stop by stop",
    intro: "Road distance and driving time from Al Adamah in central Dammam, measured for this page. Light traffic.",
    stops: [
      { place: "Central Dammam (Al Adamah)", km: "Start", time: "", note: "Pickup at your door anywhere in Dammam" },
      { place: "Ithra, Dhahran", km: "≈14 km", time: "≈14 min", note: "The cultural centre known for its pebble-shaped building" },
      { place: "Ar Rakah", km: "≈16 km", time: "≈16 min", note: "North Khobar, between the two cities" },
      { place: "Central Khobar", km: "≈22 km", time: "≈18 min", note: "Shops, hotels and offices off King Khalid Street" },
      { place: "Al Aqrabiyah", km: "≈22 km", time: "≈18 min", note: "Homes and offices west of the centre" },
      { place: "Khobar Corniche, Water Tower", km: "≈22 km", time: "≈19 min", note: "Seafront parks, cafés and hotels" },
    ],
    timing: "Leaving at the start or end of the working day? The roads between the two cities are busier then, so allow extra time.",
  },
  why: {
    heading: "Why people take this ride",
    intro: "A short trip, but it's often part of a bigger day.",
    items: [
      { photo: "skyline" as DkPk, title: "Meetings in Khobar", text: "Offices and banks line the streets of central Khobar. Arrive without hunting for parking." },
      { photo: "lawns" as DkPk, title: "An evening on the Corniche", text: "Parks, cafés and the sea breeze. Book the ride back as a second trip when you're ready." },
      { photo: "ithra" as DkPk, title: "A visit to Ithra", text: "The King Abdulaziz Center for World Culture in Dhahran, on the way to Khobar." },
      { photo: "causeway" as DkPk, title: "On towards Bahrain", text: "Khobar is the last city before the King Fahd Causeway. Crossing the border is a separate trip.", href: "/routes/khobar-to-bahrain", linkLabel: "Khobar to Bahrain" },
    ],
  },
  back: {
    heading: "Coming back to Dammam?",
    text: "Book the return as a second ride, Khobar to Dammam, which also starts from SAR 200. Send both times in one message and we confirm both rides together.",
    link: { href: "/routes/khobar-to-dammam", label: "Khobar to Dammam" },
  },
  checklist: {
    heading: "Before you book",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Dammam pickup address or a location pin",
      "The address in Khobar: hotel, office, home or Corniche spot",
      "How many passengers and bags",
      "Child seats, with the children's ages",
      "Going back later? The time for the second ride",
    ],
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/khobar-to-dammam", label: "Khobar to Dammam", photo: "marjan" as DkPk },
      { href: "/routes/dammam-to-dhahran", label: "Dammam to Dhahran", photo: "ithra" as DkPk },
      { href: "/routes/khobar-to-bahrain", label: "Khobar to Bahrain", photo: "causeway" as DkPk },
      { href: "/taxi-service/khobar", label: "Khobar taxi", photo: "waterTower" as DkPk },
    ],
    chips: [
      { href: "/routes/khobar-to-dammam-airport", label: "Khobar to Dammam Airport" },
      { href: "/routes/dammam-to-riyadh", label: "Dammam to Riyadh" },
      { href: "/taxi-service/dammam", label: "Dammam taxi" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Dammam pickup, Khobar address, date, time, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 200." },
    { title: "Ride", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Dammam to Khobar Car", text: "Send your Dammam pickup, your address in Khobar, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const DKH_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Al Khobar?", answer: "From SAR 200 for a sedan (up to 3 passengers) or SAR 250 for a Toyota Fortuner (up to 5), one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Al Khobar from Dammam?", answer: "About 22 km by road from central Dammam to central Khobar or the Corniche. Ar Rakah in north Khobar is about 16 km." },
  { question: "How long is the drive?", answer: "About 18–20 minutes in light traffic. Allow extra time at the start and end of the working day." },
  { question: "Can you drop me at Ithra in Dhahran?", answer: "Yes. Ithra is about 14 km from central Dammam, on the way to Khobar. See also our Dammam to Dhahran page." },
  { question: "Can I book the ride back as well?", answer: "Yes. Book Khobar to Dammam as a second ride, also from SAR 200. Send both times together and we confirm both." },
  { question: "Can you take me on to Bahrain?", answer: "Crossing the King Fahd Causeway is a separate trip. See Khobar to Bahrain, or send us the details and we'll tell you the options." },
  { question: "Is it a private car?", answer: "Yes. The car is yours alone, with no other passengers, and it goes straight to your address." },
  { question: "Do you run late at night?", answer: "Yes, 24 hours a day. Tell us the time you want to be collected." },
];

export const DKH_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Al Khobar. My pickup area and time:",
  waLabel: "Prefer WhatsApp?",
  k: { line: "The route", why: "Al Khobar", back: "Return", checklist: "Checklist", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Khobar questions",
  form: { serviceType: "Intercity Transfer", route: "Dammam to Al Khobar", pickup: "Dammam", dropoff: "Al Khobar", message: "Dammam pickup, Khobar address, passengers, bags, child seats" },
};

export const DKH_UI_AR: typeof DKH_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى الخبر. منطقة الاستلام والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { line: "المسار", why: "الخبر", back: "العودة", checklist: "قائمة التحقق", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن المشوار من الدمام إلى الخبر",
  form: { serviceType: "نقل بين المدن", route: "Dammam to Al Khobar", pickup: "Dammam", dropoff: "Al Khobar", message: "مكان الاستلام في الدمام، العنوان في الخبر، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DKH_AR: typeof DKH = {
  h1: "من الدمام إلى الخبر بسيارة خاصة",
  kicker: "الدمام ← الخبر · نحو 20 دقيقة",
  intro:
    "الدمام والخبر جارتان على ساحل الخليج، بينهما نحو 20 دقيقة. تستلمك سيارة خاصة من أي مكان في الدمام وتوصلك إلى فندقك أو مكتبك أو بيتك أو الكورنيش في الخبر. من 200 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الدمام إلى الخبر نحو 22 كم بالطريق من وسط الدمام (العدامة) إلى وسط الخبر، أي قرابة 18 إلى 20 دقيقة في حركة سير خفيفة. والظهران ومركز إثراء في الطريق، على بعد نحو 14 كم من وسط الدمام. سعر السيارة الخاصة من 200 ريال للسيدان (حتى 3 ركاب)، ومن 250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة، من الباب إلى الباب. نعمل على مدار الساعة، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "200 ريال", note: "سيدان، للسيارة كاملة · تويوتا فورتشنر من 250 ريالًا" },
  formTitle: "اعرف سعر مشوارك من الدمام إلى الخبر",
  line: {
    heading: "المشوار محطةً محطة",
    intro: "المسافة بالطريق ووقت القيادة من العدامة في وسط الدمام، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    stops: [
      { place: "وسط الدمام (العدامة)", km: "البداية", time: "", note: "الاستلام من بابك في أي مكان في الدمام" },
      { place: "إثراء، الظهران", km: "نحو 14 كم", time: "نحو 14 دقيقة", note: "المركز الثقافي المعروف بمبناه الشبيه بالحصى" },
      { place: "الراكة", km: "نحو 16 كم", time: "نحو 16 دقيقة", note: "شمال الخبر، بين المدينتين" },
      { place: "وسط الخبر", km: "نحو 22 كم", time: "نحو 18 دقيقة", note: "محلات وفنادق ومكاتب حول شارع الملك خالد" },
      { place: "العقربية", km: "نحو 22 كم", time: "نحو 18 دقيقة", note: "أحياء سكنية ومكاتب غرب الوسط" },
      { place: "كورنيش الخبر، برج المياه", km: "نحو 22 كم", time: "نحو 19 دقيقة", note: "حدائق ومقاهٍ وفنادق على البحر" },
    ],
    timing: "تنطلق في بداية الدوام أو نهايته؟ الطرق بين المدينتين أكثر ازدحامًا في هذه الأوقات، فاحسب وقتًا إضافيًا.",
  },
  why: {
    heading: "لماذا يطلب الناس هذا المشوار",
    intro: "مشوار قصير، لكنه كثيرًا ما يكون جزءًا من يوم أطول.",
    items: [
      { photo: "skyline", title: "اجتماعات في الخبر", text: "المكاتب والبنوك على شوارع وسط الخبر. تصل دون البحث عن موقف." },
      { photo: "lawns", title: "مساء على الكورنيش", text: "حدائق ومقاهٍ ونسيم البحر. احجز العودة مشوارًا ثانيًا متى كنت جاهزًا." },
      { photo: "ithra", title: "زيارة إثراء", text: "مركز الملك عبدالعزيز الثقافي العالمي في الظهران، في الطريق إلى الخبر." },
      { photo: "causeway", title: "إلى البحرين بعدها", text: "الخبر آخر مدينة قبل جسر الملك فهد. عبور الحدود رحلة منفصلة.", href: "/routes/khobar-to-bahrain", linkLabel: "من الخبر إلى البحرين" },
    ],
  },
  back: {
    heading: "عائد إلى الدمام؟",
    text: "احجز العودة مشوارًا ثانيًا من الخبر إلى الدمام، ويبدأ كذلك من 200 ريال. أرسل الوقتين في رسالة واحدة ونؤكد لك المشوارين معًا.",
    link: { href: "/routes/khobar-to-dammam", label: "من الخبر إلى الدمام" },
  },
  checklist: {
    heading: "قبل الحجز",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الدمام أو موقع على الخريطة",
      "العنوان في الخبر: فندق أو مكتب أو بيت أو مكان على الكورنيش",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال مع أعمار الأطفال",
      "عائد لاحقًا؟ وقت المشوار الثاني",
    ],
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/khobar-to-dammam", label: "من الخبر إلى الدمام", photo: "marjan" },
      { href: "/routes/dammam-to-dhahran", label: "من الدمام إلى الظهران", photo: "ithra" },
      { href: "/routes/khobar-to-bahrain", label: "من الخبر إلى البحرين", photo: "causeway" },
      { href: "/taxi-service/khobar", label: "تاكسي الخبر", photo: "waterTower" },
    ],
    chips: [
      { href: "/routes/khobar-to-dammam-airport", label: "من الخبر إلى مطار الدمام" },
      { href: "/routes/dammam-to-riyadh", label: "من الدمام إلى الرياض" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الدمام، والعنوان في الخبر، والتاريخ والوقت، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 200 ريال." },
    { title: "انطلق", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الدمام إلى الخبر", text: "أرسل مكان الاستلام في الدمام، وعنوانك في الخبر، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DKH_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى الخبر؟", answer: "من 200 ريال للسيدان (حتى 3 ركاب) أو 250 ريالًا لتويوتا فورتشنر (حتى 5 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد الخبر عن الدمام؟", answer: "نحو 22 كم بالطريق من وسط الدمام إلى وسط الخبر أو الكورنيش. والراكة في شمال الخبر على بعد نحو 16 كم." },
  { question: "كم يستغرق المشوار؟", answer: "نحو 18 إلى 20 دقيقة في حركة سير خفيفة. احسب وقتًا إضافيًا في بداية الدوام ونهايته." },
  { question: "هل توصلونني إلى إثراء في الظهران؟", answer: "نعم. يبعد إثراء نحو 14 كم عن وسط الدمام، في الطريق إلى الخبر. وانظر أيضًا صفحة الدمام إلى الظهران." },
  { question: "هل يمكنني حجز العودة أيضًا؟", answer: "نعم. احجز من الخبر إلى الدمام مشوارًا ثانيًا، ويبدأ كذلك من 200 ريال. أرسل الوقتين معًا ونؤكد لك المشوارين." },
  { question: "هل توصلونني إلى البحرين بعدها؟", answer: "عبور جسر الملك فهد رحلة منفصلة. انظر صفحة الخبر إلى البحرين، أو أرسل لنا التفاصيل ونخبرك بالخيارات." },
  { question: "هل السيارة خاصة؟", answer: "نعم. السيارة لك وحدك دون ركاب آخرين، وتتجه مباشرة إلى عنوانك." },
  { question: "هل تعملون في وقت متأخر من الليل؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت الذي تريد أن نستلمك فيه." },
];
