import type { Faq } from "@/data/faqs";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";
import { RJB_PHOTOS, RJB_PHOTOS_AR } from "@/data/riyadh-to-jubail-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";

/**
 * /routes/dammam-to-jubail and its Arabic page: copy for components/routes/DammamJubailRouteView.tsx (rebuilt
 * 16 Dec 2026). Angle: the short run up the coast for work or family: a pickup × destination distance grid, the road
 * north on the Dhahran–Jubail Expressway, what each car works out at per seat, a Jubail photo guide, and the ride back.
 * Stays distinct from /routes/riyadh-to-jubail (old Jubail vs Industrial City split panel, KKIA, Highway 40) and
 * /routes/jubail-to-dammam (older layout).
 *
 * PRICES: data/route-vehicle-fares.ts: sedan (Camry, up to 3) from SAR 450, van (Staria / H1, up to 7) from SAR 700,
 *   Toyota Fortuner (up to 5) from SAR 800, whole car, one way. Per seat when full: 150 / 100 / 160.
 * ROUTING (OSRM, 16 Dec 2026; endpoints from OpenStreetMap Nominatim; same Jubail points as data/jubail-to-dammam-route.ts):
 *   Central Dammam (26.4367, 50.1039) → old Jubail (27.0007, 49.6532) 84.0 km 59 min · Jubail Commercial Port
 *   (27.0226, 49.6646) 85.9 km 62 min · Al Fanateer (27.074, 49.565) 97.8 km 69 min · Royal Commission offices
 *   (27.1017, 49.5647) 100.2 km 69 min · Ras Al Khair (27.4728, 49.3011) 195.9 km 142 min.
 *   Dammam Railway Station (26.4097, 50.1263): 89.7 / 91.7 / 103.5 / 106.0 km. Ash Shati (26.4742, 50.1211):
 *   87.4 / 89.3 / 101.2 / 103.6. Al Faisaliyah (26.3931, 50.0635): 84.2 / 86.1 / 98.0 / 100.4. King Abdulaziz Port
 *   (26.5112, 50.2032): 99.8 / 101.8 / 113.6 / 116.1. Times 59–86 min.
 *   Road: King Khalid Street out of Dammam, then the Dhahran–Jubail Expressway (OSM ref 613) for ≈66 km, passing
 *   Saihat (≈11 km), Qatif (≈24 km, 5 km off the road) and Safwa (≈34 km) before Jubail.
 *   Earlier Valhalla runs (25 Nov 2026): 84–85 km to old Jubail, 106–113 km to the Industrial City, up to 75 min.
 *   Published: "about 84 km to old Jubail, about 100 km to the Industrial City", "about 1–1¼ hours".
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu. Not claimed: shift schedules,
 *   regular contracts, site or plant access, waiting time, fixed prices.
 */

export const DJB_PATH = "/routes/dammam-to-jubail";
export const DJB_REVIEWED = "2026-12-16";

export const DJB_PHOTOS = {
  aerial: JUBAIL_PHOTOS.aerial,
  marina: RJB_PHOTOS.marina,
  plants: RJB_PHOTOS.plants,
  port: RJB_PHOTOS.port,
  minaret: RJB_PHOTOS.minaret,
  fanateer: RJB_PHOTOS.fanateer,
  evening: RJB_PHOTOS.evening,
  marjan: DK_PHOTOS.marjan,
  dammam: DK_PHOTOS.dammam,
};
export type DjbPk = keyof typeof DJB_PHOTOS;

export const DJB_PHOTOS_AR: typeof DJB_PHOTOS = {
  aerial: { ...JUBAIL_PHOTOS.aerial, alt: "ساحل الجبيل وجزره كما يبدو من نافذة طائرة فوق الخليج العربي", caption: "ساحل الجبيل من الجو" },
  marina: RJB_PHOTOS_AR.marina,
  plants: RJB_PHOTOS_AR.plants,
  port: RJB_PHOTOS_AR.port,
  minaret: RJB_PHOTOS_AR.minaret,
  fanateer: RJB_PHOTOS_AR.fanateer,
  evening: RJB_PHOTOS_AR.evening,
  marjan: DK_PHOTOS_AR.marjan,
  dammam: DK_PHOTOS_AR.dammam,
};

export const DJB = {
  h1: "Dammam to Jubail by Private Car",
  kicker: "Dammam → Jubail · about 84–100 km · about an hour up the coast",
  intro:
    "A private car with driver from your home, hotel or office in Dammam to old Jubail or Jubail Industrial City. About an hour up the coast, door to door. From SAR 450 for the whole car.",
  summary:
    "Dammam to Jubail is about 84 km by road from central Dammam to old Jubail, roughly an hour of driving, and about 100 km to Jubail Industrial City (Al Fanateer, Al Huwaylat and the Royal Commission offices), roughly 1 hour 10 minutes. The road runs north on the Dhahran–Jubail Expressway past Saihat, Qatif and Safwa. A private sedan for up to 3 passengers costs from SAR 450, a van for up to 7 from SAR 700 and a Toyota Fortuner for up to 5 from SAR 800, one way for the whole car. We run 24 hours a day, stop when you ask, and drivers speak Arabic and Urdu.",
  price: { label: "From", value: "SAR 450", note: "Sedan · van from 700 · Fortuner from 800" },
  formTitle: "Get your price for Dammam to Jubail",
  grid: {
    heading: "From your part of Dammam to your part of Jubail",
    intro: "Road distance and driving time, measured for this page. Light traffic.",
    corner: "From ↓ / To →",
    cols: ["Old Jubail", "Commercial Port", "Al Fanateer", "Royal Commission"],
    rows: [
      { from: "Central Dammam", cells: ["84 km · 59 min", "86 km · 62 min", "98 km · 69 min", "100 km · 69 min"] },
      { from: "Al Faisaliyah", cells: ["84 km · 60 min", "86 km · 63 min", "98 km · 70 min", "100 km · 70 min"] },
      { from: "Ash Shati", cells: ["87 km · 63 min", "89 km · 66 min", "101 km · 72 min", "104 km · 73 min"] },
      { from: "Dammam Railway Station", cells: ["90 km · 63 min", "92 km · 66 min", "104 km · 73 min", "106 km · 73 min"] },
      { from: "King Abdulaziz Port", cells: ["100 km · 75 min", "102 km · 78 min", "114 km · 85 min", "116 km · 86 min"] },
    ],
    note: "Going further north to Ras Al Khair? It's about 196 km from central Dammam. Ask us for the price.",
  },
  road: {
    heading: "The road north",
    intro: "Out of Dammam on King Khalid Street, then about 66 km on the Dhahran–Jubail Expressway. Distances from central Dammam.",
    stops: [
      { km: "0", place: "Dammam", text: "Pickup at your address" },
      { km: "≈11", place: "Saihat", text: "Onto the expressway north" },
      { km: "≈24", place: "Qatif", text: "Just off the road to the east" },
      { km: "≈34", place: "Safwa", text: "Farms and palm groves" },
      { km: "≈84", place: "Old Jubail", text: "Or on to the Industrial City" },
    ],
    unit: "km",
  },
  seats: {
    heading: "What it works out at per seat",
    intro: "Each fare is for the whole car. Shared by a full car, this is the starting price per person:",
    cards: [
      { car: "Sedan", seats: "up to 3", whole: "SAR 450", each: "SAR 150", per: "each for 3" },
      { car: "Van", seats: "up to 7", whole: "SAR 700", each: "SAR 100", per: "each for 7" },
      { car: "Toyota Fortuner", seats: "up to 5", whole: "SAR 800", each: "SAR 160", per: "each for 5" },
    ],
    wholeLabel: "Whole car from",
  },
  guide: {
    heading: "Jubail, in pictures",
    intro: "Tell us which part of Jubail you're going to. These are the places people most often ask for.",
    items: [
      { photo: "minaret" as DjbPk, title: "Old Jubail", text: "The original town by the sea, about 84 km from central Dammam." },
      { photo: "port" as DjbPk, title: "Jubail Commercial Port", text: "Just north of the old town, about 86 km." },
      { photo: "plants" as DjbPk, title: "The industrial area", text: "Plants and offices west of the Industrial City. Send the gate or building your host gave you." },
      { photo: "marina" as DjbPk, title: "Jubail Industrial City", text: "Homes, hotels and the marina, about 98–100 km." },
      { photo: "fanateer" as DjbPk, title: "Al Fanateer", text: "The corniche and beach in the Industrial City, about 98 km." },
      { photo: "evening" as DjbPk, title: "Evening rides", text: "We run 24 hours, so late finishes are fine. Tell us the time when you book." },
    ],
  },
  askCars: "More than 7 people, or tools and equipment as well as bags? Send us the details on WhatsApp and we'll suggest a car.",
  checklist: {
    heading: "Before you book",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your pickup address in Dammam, or a location pin",
      "The exact place in Jubail: old town, port, Industrial City district, or the gate or building your host gave you",
      "The time you need to be there",
      "How many passengers and bags",
      "Coming back the same day? The time you want to leave Jubail",
      "Child seats, with the children's ages",
    ],
  },
  back: {
    heading: "Coming back to Dammam?",
    text: "Book Jubail to Dammam for the return, at the same starting prices. You can book both rides at once.",
    link: { href: "/routes/jubail-to-dammam", label: "Jubail to Dammam" },
    airport: { text: "Flying in? Book Dammam Airport to Jubail and go straight from King Fahd International Airport.", link: { href: "/routes/dammam-airport-to-jubail", label: "Dammam Airport to Jubail" } },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/taxi-service/jubail", label: "Taxi in Jubail", text: "Rides around old Jubail and the Industrial City", photo: "marina" as DjbPk },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam", text: "Rides around Dammam and the Corniche", photo: "marjan" as DjbPk },
      { href: "/routes/riyadh-to-jubail", label: "Riyadh to Jubail", text: "From the capital, about 460 km", photo: "port" as DjbPk },
      { href: "/routes/dammam-to-khobar", label: "Dammam to Khobar", text: "South instead of north", photo: "dammam" as DjbPk },
    ],
    chips: [
      { href: "/routes/jubail-to-riyadh", label: "Jubail to Riyadh" },
      { href: "/routes/dammam-to-al-khafji", label: "Dammam to Al Khafji" },
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup in Dammam, place in Jubail, time, passengers and bags." },
    { title: "Pick the car", text: "Sedan for up to 3, van for up to 7, or a Toyota Fortuner for up to 5." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 450." },
    { title: "Travel", text: "Door to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Dammam to Jubail Car", text: "Send your pickup address in Dammam, the place in Jubail, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const DJB_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Jubail?", answer: "From SAR 450 for a sedan (up to 3 passengers), SAR 700 for a van (up to 7) and SAR 800 for a Toyota Fortuner (up to 5), one way for the whole car." },
  { question: "How far is Jubail from Dammam?", answer: "About 84 km from central Dammam to old Jubail, and about 98–100 km to Jubail Industrial City (Al Fanateer and the Royal Commission offices)." },
  { question: "How long does the drive take?", answer: "About an hour to old Jubail and about 1 hour 10 minutes to the Industrial City in light traffic." },
  { question: "Which road does the car take?", answer: "King Khalid Street out of Dammam, then the Dhahran–Jubail Expressway north past Saihat, Qatif and Safwa." },
  { question: "What's the cheapest way for a group?", answer: "For up to 7 people, the van from SAR 700 works out at about SAR 100 each when full. For 3 people, the sedan from SAR 450 is about SAR 150 each." },
  { question: "Can you take me to a plant or site in the Industrial City?", answer: "We take you to the address, gate or building you give us. Entry to the site is arranged by your host." },
  { question: "Can I go there and back in one day?", answer: "Yes. Book Dammam to Jubail and Jubail to Dammam, each from SAR 450 by sedan, and tell us both times." },
  { question: "Do you run early in the morning or late at night?", answer: "Yes, 24 hours a day. Tell us the time when you book." },
  { question: "Can you go further north to Ras Al Khair?", answer: "Yes. Ras Al Khair is about 196 km from central Dammam. Ask us for the price." },
  { question: "Can you collect me from Dammam Airport instead?", answer: "Yes. Book Dammam Airport to Jubail, at the same starting prices." },
];

export const DJB_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Jubail. My pickup, the place in Jubail and the time:",
  waLabel: "Prefer WhatsApp?",
  k: { grid: "Distances", road: "The road", seats: "Per seat", guide: "Jubail", checklist: "Checklist", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Jubail questions",
  form: { serviceType: "Intercity Transfer", route: "Dammam to Jubail", pickup: "Dammam", dropoff: "Jubail", message: "Pickup address in Dammam, place in Jubail (old town, port, Industrial City district or gate), passengers, bags, child seats" },
};

export const DJB_UI_AR: typeof DJB_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى الجبيل. مكان الاستلام والوجهة في الجبيل والوقت:",
  waLabel: "تفضّل واتساب؟",
  k: { grid: "المسافات", road: "الطريق", seats: "للراكب", guide: "الجبيل", checklist: "قائمة التحقق", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى الجبيل",
  form: { serviceType: "نقل بين المدن", route: "Dammam to Jubail", pickup: "Dammam", dropoff: "Jubail", message: "عنوان الاستلام في الدمام، الوجهة في الجبيل (البلدة القديمة، الميناء، حي في المدينة الصناعية أو البوابة)، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DJB_AR: typeof DJB = {
  h1: "من الدمام إلى الجبيل بسيارة خاصة",
  kicker: "الدمام ← الجبيل · نحو 84 إلى 100 كم · قرابة ساعة على الساحل",
  intro:
    "سيارة خاصة مع سائق من بيتك أو فندقك أو مكتبك في الدمام إلى الجبيل البلد أو مدينة الجبيل الصناعية. قرابة ساعة شمالًا على الساحل، من الباب إلى الباب. من 450 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من الدمام إلى الجبيل نحو 84 كم بالطريق من وسط الدمام إلى الجبيل البلد، أي قرابة ساعة من القيادة، ونحو 100 كم إلى مدينة الجبيل الصناعية (الفناتير والحويلات ومقر الهيئة الملكية)، أي قرابة ساعة و10 دقائق. يتجه الطريق شمالًا على طريق الظهران الجبيل السريع مرورًا بسيهات والقطيف وصفوى. سعر السيدان الخاصة (حتى 3 ركاب) من 450 ريالًا، والفان (حتى 7 ركاب) من 700 ريال، وتويوتا فورتشنر (حتى 5 ركاب) من 800 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  price: { label: "من", value: "450 ريالًا", note: "سيدان · فان من 700 · فورتشنر من 800" },
  formTitle: "اعرف سعر رحلتك من الدمام إلى الجبيل",
  grid: {
    heading: "من حيّك في الدمام إلى وجهتك في الجبيل",
    intro: "المسافة بالطريق ووقت القيادة، قسناها لهذه الصفحة. في حركة سير خفيفة.",
    corner: "من ↓ / إلى ←",
    cols: ["الجبيل البلد", "الميناء التجاري", "الفناتير", "الهيئة الملكية"],
    rows: [
      { from: "وسط الدمام", cells: ["84 كم · 59 دقيقة", "86 كم · 62 دقيقة", "98 كم · 69 دقيقة", "100 كم · 69 دقيقة"] },
      { from: "الفيصلية", cells: ["84 كم · 60 دقيقة", "86 كم · 63 دقيقة", "98 كم · 70 دقيقة", "100 كم · 70 دقيقة"] },
      { from: "الشاطئ", cells: ["87 كم · 63 دقيقة", "89 كم · 66 دقيقة", "101 كم · 72 دقيقة", "104 كم · 73 دقيقة"] },
      { from: "محطة قطار الدمام", cells: ["90 كم · 63 دقيقة", "92 كم · 66 دقيقة", "104 كم · 73 دقيقة", "106 كم · 73 دقيقة"] },
      { from: "ميناء الملك عبدالعزيز", cells: ["100 كم · 75 دقيقة", "102 كم · 78 دقيقة", "114 كم · 85 دقيقة", "116 كم · 86 دقيقة"] },
    ],
    note: "متجه أبعد شمالًا إلى رأس الخير؟ تبعد نحو 196 كم عن وسط الدمام. اسألنا عن السعر.",
  },
  road: {
    heading: "الطريق شمالًا",
    intro: "الخروج من الدمام عبر شارع الملك خالد، ثم نحو 66 كم على طريق الظهران الجبيل السريع. المسافات من وسط الدمام.",
    stops: [
      { km: "0", place: "الدمام", text: "الاستلام من عنوانك" },
      { km: "نحو 11", place: "سيهات", text: "إلى الطريق السريع شمالًا" },
      { km: "نحو 24", place: "القطيف", text: "على مقربة من الطريق شرقًا" },
      { km: "نحو 34", place: "صفوى", text: "مزارع وبساتين نخيل" },
      { km: "نحو 84", place: "الجبيل البلد", text: "أو إلى المدينة الصناعية" },
    ],
    unit: "كم",
  },
  seats: {
    heading: "كم تكلفة المقعد الواحد؟",
    intro: "كل سعر للسيارة كاملة. إذا امتلأت السيارة، هذا هو السعر الابتدائي للشخص:",
    cards: [
      { car: "سيدان", seats: "حتى 3 ركاب", whole: "450 ريالًا", each: "150 ريالًا", per: "للفرد إن كنتم 3" },
      { car: "فان", seats: "حتى 7 ركاب", whole: "700 ريال", each: "100 ريال", per: "للفرد إن كنتم 7" },
      { car: "تويوتا فورتشنر", seats: "حتى 5 ركاب", whole: "800 ريال", each: "160 ريالًا", per: "للفرد إن كنتم 5" },
    ],
    wholeLabel: "السيارة كاملة من",
  },
  guide: {
    heading: "الجبيل بالصور",
    intro: "أخبرنا بالجزء الذي تتجه إليه في الجبيل. هذه أكثر الأماكن التي يُطلب التوصيل إليها.",
    items: [
      { photo: "minaret", title: "الجبيل البلد", text: "البلدة الأصلية على البحر، على بعد نحو 84 كم من وسط الدمام." },
      { photo: "port", title: "ميناء الجبيل التجاري", text: "شمال البلدة القديمة مباشرة، نحو 86 كم." },
      { photo: "plants", title: "المنطقة الصناعية", text: "مصانع ومكاتب غرب المدينة الصناعية. أرسل اسم البوابة أو المبنى الذي أعطاك إياه مضيفك." },
      { photo: "marina", title: "مدينة الجبيل الصناعية", text: "أحياء سكنية وفنادق والمرسى، نحو 98 إلى 100 كم." },
      { photo: "fanateer", title: "الفناتير", text: "الكورنيش والشاطئ في المدينة الصناعية، نحو 98 كم." },
      { photo: "evening", title: "مشاوير المساء", text: "نعمل على مدار الساعة، فلا مشكلة في المواعيد المتأخرة. أخبرنا بالوقت عند الحجز." },
    ],
  },
  askCars: "أكثر من 7 أشخاص، أو معدات وأدوات مع الحقائب؟ أرسل لنا التفاصيل عبر واتساب ونقترح عليك السيارة المناسبة.",
  checklist: {
    heading: "قبل الحجز",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوان الاستلام في الدمام، أو موقع على الخريطة",
      "المكان بالضبط في الجبيل: البلد، الميناء، حي في المدينة الصناعية، أو البوابة أو المبنى الذي أعطاك إياه مضيفك",
      "الوقت الذي تريد الوصول فيه",
      "عدد الركاب والحقائب",
      "عائد في اليوم نفسه؟ الوقت الذي تريد مغادرة الجبيل فيه",
      "مقاعد الأطفال مع أعمار الأطفال",
    ],
  },
  back: {
    heading: "عائد إلى الدمام؟",
    text: "احجز من الجبيل إلى الدمام لرحلة العودة بالأسعار الابتدائية نفسها. يمكنك حجز المشوارين معًا.",
    link: { href: "/routes/jubail-to-dammam", label: "من الجبيل إلى الدمام" },
    airport: { text: "قادم بالطائرة؟ احجز من مطار الدمام إلى الجبيل وانطلق مباشرة من مطار الملك فهد الدولي.", link: { href: "/routes/dammam-airport-to-jubail", label: "من مطار الدمام إلى الجبيل" } },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/taxi-service/jubail", label: "تاكسي الجبيل", text: "مشاوير داخل الجبيل البلد والمدينة الصناعية", photo: "marina" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام", text: "مشاوير داخل الدمام وعلى الكورنيش", photo: "marjan" },
      { href: "/routes/riyadh-to-jubail", label: "من الرياض إلى الجبيل", text: "من العاصمة، نحو 460 كم", photo: "port" },
      { href: "/routes/dammam-to-khobar", label: "من الدمام إلى الخبر", text: "جنوبًا بدلًا من الشمال", photo: "dammam" },
    ],
    chips: [
      { href: "/routes/jubail-to-riyadh", label: "من الجبيل إلى الرياض" },
      { href: "/routes/dammam-to-al-khafji", label: "من الدمام إلى الخفجي" },
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "مكان الاستلام في الدمام والوجهة في الجبيل والوقت وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو فان حتى 7، أو تويوتا فورتشنر حتى 5." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 450 ريالًا." },
    { title: "سافر", text: "من الباب إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الدمام إلى الجبيل", text: "أرسل عنوان الاستلام في الدمام، والوجهة في الجبيل، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DJB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى الجبيل؟", answer: "من 450 ريالًا للسيدان (حتى 3 ركاب)، و700 ريال للفان (حتى 7)، و800 ريال لتويوتا فورتشنر (حتى 5)، للاتجاه الواحد وللسيارة كاملة." },
  { question: "كم تبعد الجبيل عن الدمام؟", answer: "نحو 84 كم من وسط الدمام إلى الجبيل البلد، ونحو 98 إلى 100 كم إلى مدينة الجبيل الصناعية (الفناتير ومقر الهيئة الملكية)." },
  { question: "كم تستغرق الرحلة؟", answer: "قرابة ساعة إلى الجبيل البلد، وقرابة ساعة و10 دقائق إلى المدينة الصناعية في حركة سير خفيفة." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "شارع الملك خالد للخروج من الدمام، ثم طريق الظهران الجبيل السريع شمالًا مرورًا بسيهات والقطيف وصفوى." },
  { question: "ما الخيار الأوفر للمجموعات؟", answer: "حتى 7 أشخاص، الفان من 700 ريال أي نحو 100 ريال للفرد إذا امتلأت. ولثلاثة أشخاص، السيدان من 450 ريالًا أي نحو 150 ريالًا للفرد." },
  { question: "هل توصلونني إلى مصنع أو موقع عمل في المدينة الصناعية؟", answer: "نوصلك إلى العنوان أو البوابة أو المبنى الذي تعطينا إياه. أما الدخول إلى الموقع فيرتبه مضيفك." },
  { question: "هل يمكنني الذهاب والعودة في اليوم نفسه؟", answer: "نعم. احجز من الدمام إلى الجبيل ومن الجبيل إلى الدمام، كلٌّ منهما من 450 ريالًا بالسيدان، وأخبرنا بالموعدين." },
  { question: "هل تعملون في الصباح الباكر أو في وقت متأخر من الليل؟", answer: "نعم، على مدار الساعة. أخبرنا بالوقت عند الحجز." },
  { question: "هل توصلون أبعد شمالًا إلى رأس الخير؟", answer: "نعم. تبعد رأس الخير نحو 196 كم عن وسط الدمام. اسألنا عن السعر." },
  { question: "هل تستلمونني من مطار الدمام بدلًا من ذلك؟", answer: "نعم. احجز من مطار الدمام إلى الجبيل بالأسعار الابتدائية نفسها." },
];

const W = "https://en.wikipedia.org/wiki/";
export const DJB_MENTIONS = [
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "City", name: "Jubail", sameAs: `${W}Jubail` },
  { "@type": "City", name: "Qatif", sameAs: `${W}Qatif` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
