import type { Faq } from "@/data/faqs";
import { KUWAIT_PHOTOS } from "@/data/riyadh-to-kuwait-route";
import { KWI_PHOTOS } from "@/data/dammam-to-kuwait-airport-route";
import { JUBAIL_PHOTOS } from "@/data/jubail-city-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";

/**
 * /routes/kuwait-city-to-dammam and its Arabic page: copy for components/routes/KuwaitCityDammamRouteView.tsx
 * (rebuilt 12 Dec 2026). Angle: the drive home told as a day on the road. Moving "postcard" cards from Kuwait to the
 * Eastern Province, pickups across Kuwait with measured distances, drop-offs with photos, the two border posts, a
 * night-before checklist and a bento of connecting trips. The sister page /routes/kuwait-airport-to-dammam covers
 * arrivals at KWI.
 *
 * PRICES: partner sheet row 42 "Dammam ⇄ Kuwait": from SAR 500 (sedan) and SAR 1,200 (GMC Yukon), the same price in
 * both directions. Read-me rule 2: airport = city (Kuwait included).
 * SAME CAR AND INCLUSIONS: owner-confirmed 11 Dec 2026 for Dammam → Kuwait and 4 Dec 2026 for Kuwait → Riyadh (same
 * car from the Kuwait address); applied here to Kuwait → Dammam. Flagged to the owner for confirmation.
 * 24/7, stops on request, no overnight stays, drivers speak Arabic and Urdu. NOT stated: crossing times.
 * Routing (OSRM, 12 Dec 2026) to central Dammam (26.4344, 50.1033): Kuwait Towers 413.6 km (269 min) · Sharq 412.6 ·
 *   The Avenues 413.2 · Salmiya 404.6 · Hawalli 405.9 · Jabriya 408.3 · KWI T1 408.2 · Fahaheel 377.7 · Mangaf 377.9 ·
 *   Jahra 440.7 (287 min). From Kuwait Towers: Jubail 348.1 · Qatif 403.2 · DMM 398.8 · Dhahran 428.4 · Khobar 434.7.
 *   Highway 95 begins just after the Al Khafji post, about 107 km from Kuwait Towers.
 */

export const KCD_PATH = "/routes/kuwait-city-to-dammam";
export const KCD_REVIEWED = "2026-12-12";

export const KCD_PHOTOS = {
  hero: KUWAIT_PHOTOS.towers,
  skyline: KUWAIT_PHOTOS.skyline,
  gulfRoad: KUWAIT_PHOTOS.gulfRoad,
  jubail: JUBAIL_PHOTOS.aerial,
  dammam: D2B_PHOTOS.hero,
  khobar: KHOBAR_PHOTOS.waterTower,
  salmiya: KUWAIT_PHOTOS.salmiya,
  mosque: KUWAIT_PHOTOS.mosque,
  marina: KUWAIT_PHOTOS.marina,
  dmm: BATHA_PHOTOS.airport,
  ithra: KHOBAR_PHOTOS.ithra,
  jubailMarina: JUBAIL_PHOTOS.marina,
  kwi: KWI_PHOTOS.t4,
  hall: KWI_PHOTOS.hall,
  causeway: KHOBAR_PHOTOS.causeway,
  towersNight: KUWAIT_PHOTOS.towersNight,
};
type Pk = keyof typeof KCD_PHOTOS;

export const KCD = {
  h1: "Kuwait City to Dammam by Private Car",
  kicker: "Kuwait → Eastern Province · the same car, door to door",
  intro:
    "You leave Kuwait City in the morning with the Towers behind you, and your bags are at a door in Dammam later the same day. One car and one driver take you about 414 km south through the Nuwaiseeb and Al Khafji border. From SAR 500 for the whole car.",
  summary:
    "Kuwait City to Dammam is about 414 km by road from the Kuwait Towers to central Dammam, roughly 4½ hours of driving plus time at the border. You leave Kuwait at Nuwaiseeb and enter Saudi Arabia at Al Khafji, about 105 km into the trip, then follow Highway 95 down the Gulf coast past Jubail to Dammam. A private sedan for up to 3 passengers costs from SAR 500 one way, and a GMC Yukon for up to 7 from SAR 1,200, for the whole car. You stay in the same car from your door in Kuwait to your address in the Eastern Province.",
  price: { label: "From", value: "SAR 500", note: "sedan, whole car · GMC Yukon from SAR 1,200" },
  facts: [
    { k: "Distance", v: "≈414 km", s: "Kuwait Towers → central Dammam" },
    { k: "Driving", v: "about 4½ h", s: "plus the border and your stops" },
    { k: "Border", v: "Nuwaiseeb → Al Khafji", s: "about 105 km from Kuwait City" },
    { k: "Car", v: "the same one", s: "no change at the border" },
  ],
  formTitle: "Get your price for Kuwait to Dammam",
  story: {
    heading: "What the day looks like",
    paragraphs: [
      "People book this drive for all sorts of reasons. Some are going home to the Eastern Province after a family visit. Some are heading back to work in Jubail, Dhahran or Khobar. Some are moving a family of six and a boot full of suitcases in one go. Whatever the reason, the day goes the same way.",
      "The car comes to your door, wherever you are in Kuwait. The first hour is Kuwait's own motorway south, past Ahmadi, Fahaheel and Mangaf, before the land opens out towards the border. At Nuwaiseeb you leave Kuwait, and a short drive later Al Khafji is your way into Saudi Arabia. You stay with the car at both posts, and the driver deals with the car's papers.",
      "After the border it's Highway 95 most of the way: long and straight, running down the coast, with Jubail about two-thirds of the way down. Stop whenever you like for prayer, coffee or lunch. Then you reach Dammam, and the driver unloads at your home, hotel, office or the airport.",
    ],
    quote: "No second check-in and no bags to move from car to car. You sit down in Kuwait and stand up in Dammam.",
  },
  journey: {
    heading: "Kuwait to Dammam in six postcards",
    intro: "The cards move from Kuwait, where you start, to the Eastern Province, where you finish. Hover over them to pause.",
    items: [
      { km: "0 km", title: "Kuwait City", text: "Collected at your door. Bags in the boot, seats set, and you're off.", photo: "skyline" as Pk | null },
      { km: "≈20–70 km", title: "South through Ahmadi", text: "Kuwait's motorway past Fahaheel and Mangaf, the last stretch of city before the open road.", photo: "gulfRoad" as Pk | null },
      { km: "≈105 km", title: "Nuwaiseeb → Al Khafji", text: "Kuwaiti exit, a short drive, then Saudi entry. Passports out; you stay with the car.", photo: null as Pk | null },
      { km: "≈348 km", title: "Jubail", text: "The coast and the industrial city. A good place for a break if you haven't stopped yet.", photo: "jubail" as Pk | null },
      { km: "≈414 km", title: "Dammam", text: "Your door: home, hotel, office or King Fahd International Airport.", photo: "dammam" as Pk | null },
      { km: "≈435 km", title: "Or on to Khobar", text: "Khobar and Dhahran are a little further south. Just send the address.", photo: "khobar" as Pk | null },
    ],
  },
  pickups: {
    heading: "Collected anywhere in Kuwait",
    intro: "Road distance from each area to central Dammam, measured for this page. Driving time only: the border and your stops come on top.",
    rows: [
      { area: "Fahaheel", km: "≈378 km", time: "about 4 h" },
      { area: "Mangaf", km: "≈378 km", time: "about 4 h" },
      { area: "Salmiya", km: "≈405 km", time: "about 4½ h" },
      { area: "Hawalli", km: "≈406 km", time: "about 4½ h" },
      { area: "Jabriya", km: "≈408 km", time: "about 4½ h" },
      { area: "Kuwait International Airport (KWI)", km: "≈408 km", time: "about 4½ h" },
      { area: "Sharq", km: "≈413 km", time: "about 4½ h" },
      { area: "The Avenues, Al Rai", km: "≈413 km", time: "about 4½ h" },
      { area: "Kuwait Towers", km: "≈414 km", time: "about 4½ h" },
      { area: "Jahra", km: "≈441 km", time: "about 4¾ h" },
    ],
    note: "The south of Kuwait is closest. Fahaheel and Mangaf save you about 35 km against central Kuwait City.",
    photos: ["salmiya", "mosque", "marina"] as Pk[],
  },
  dropoffs: {
    heading: "Where in the Eastern Province?",
    intro: "Distances from the Kuwait Towers. Your driver goes straight to the address you give.",
    cards: [
      { name: "Dammam", km: "≈414 km", text: "Homes, hotels and offices across the city, and the Corniche.", photo: "dammam" as Pk, link: { href: "/taxi-service/dammam", label: "Getting around Dammam" } },
      { name: "Khobar", km: "≈435 km", text: "The waterfront, the business district and the causeway to Bahrain.", photo: "khobar" as Pk, link: { href: "/taxi-service/khobar", label: "Khobar taxi" } },
      { name: "King Fahd International Airport (DMM)", km: "≈399 km", text: "Catching a flight? Send the flight time and we'll suggest when to leave Kuwait.", photo: "dmm" as Pk, link: { href: "/airport-transfer/dammam-airport", label: "Dammam airport transfers" } },
      { name: "Jubail", km: "≈348 km", text: "The industrial city and its residential districts, the first big stop on the way.", photo: "jubailMarina" as Pk, link: { href: "/taxi-service/jubail", label: "Jubail taxi" } },
    ],
    more: [
      { name: "Dhahran", km: "≈428 km" },
      { name: "Qatif", km: "≈403 km" },
      { name: "Saihat, Ras Tanura and the rest of the Eastern Province", km: "send the address" },
    ],
  },
  border: {
    heading: "Nuwaiseeb, then Al Khafji",
    intro: "Two posts a short drive apart on the coast road, about 105 km south of Kuwait City. You stay with the car the whole way.",
    posts: [
      { name: "Nuwaiseeb", side: "Leaving Kuwait", text: "Kuwaiti passport control checks you out. If you live in Kuwait, you need a valid residency to leave and come back." },
      { name: "Al Khafji", side: "Entering Saudi Arabia", text: "Saudi immigration checks each passport and visa, and customs may look at your bags. The car's papers and insurance are checked too." },
    ],
    driverTitle: "What the driver does",
    driver: ["Has the car's registration and cross-border insurance ready", "Handles the car's checks at both posts", "Tells you which queue to join", "Waits at no charge if the border is slow"],
    note: "No one can promise how long the crossing takes on a given day. Weekends and public holidays are usually busier.",
  },
  checklist: {
    heading: "The night before: your checklist",
    intro: "Go through it for every passenger, children included. Tick the boxes as you go; nothing is saved or sent.",
    groups: [
      { title: "Documents", items: ["A valid passport for every traveller", "A Saudi visa if your nationality needs one (GCC citizens usually travel on their national ID)", "Saudi residents: your Iqama and the exit/re-entry visa you left on", "Kuwait residents: a valid residency if you're coming back"] },
      { title: "For the booking", items: ["Your exact pickup address in Kuwait, or a location pin", "Your address in the Eastern Province, or your flight time if you're going to DMM", "How many passengers and bags", "Any child seats, with the children's ages"] },
      { title: "For the road", items: ["Medicines in their original packs, with the prescription", "Water and a snack for the stretch after the border", "Kuwaiti dinars or Saudi riyals to pay the driver at the end", "A charged phone, with roaming or a Saudi SIM for the far side"] },
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
    ],
    note: "Entry decisions belong to the Kuwaiti and Saudi authorities. Check the rules for your passport before you travel.",
  },
  included: {
    heading: "What the fare covers",
    items: [
      "The whole car for your group, one driver from your door in Kuwait to your door in Saudi Arabia",
      "Fuel and road tolls",
      "The car's cross-border insurance",
      "Help at the border with the car's papers and checks",
      "Help with your luggage",
      "Waiting at no charge if the border is slow",
    ],
    pay: "Pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals.",
  },
  connections: {
    heading: "Where this trip connects",
    intro: "Going back, flying in first, or carrying on somewhere else after Dammam.",
    feature: { href: "/routes/dammam-to-kuwait-city", tag: "The way back", title: "Dammam to Kuwait City", text: "The same drive northbound, to any address in Kuwait, at the same starting price.", photo: "towersNight" as Pk },
    cards: [
      { href: "/routes/kuwait-airport-to-dammam", tag: "Flying in first", title: "Kuwait Airport to Dammam", text: "Landing at KWI and driving straight down.", photo: "hall" as Pk },
      { href: "/routes/dammam-to-kuwait-airport", tag: "Flight home from KWI", title: "Dammam to Kuwait Airport", text: "Dropped at your terminal for the flight.", photo: "kwi" as Pk },
      { href: "/routes/dammam-to-bahrain", tag: "Onward from Dammam", title: "Dammam to Bahrain", text: "Across the King Fahd Causeway to Manama.", photo: "causeway" as Pk },
    ],
    tickets: [
      { href: "/routes/kuwait-city-to-riyadh", from: "Kuwait", to: "Riyadh", text: "Going straight to the capital instead" },
      { href: "/routes/dammam-to-riyadh", from: "Dammam", to: "Riyadh", text: "Carrying on west after a stop in Dammam" },
      { href: "/border-transfers/kuwait-border", from: "Guide", to: "Kuwait border", text: "The Nuwaiseeb and Al Khafji crossing in detail" },
      { href: "/distance/kuwait-city-to-dammam-distance", from: "Guide", to: "Distance", text: "Kuwait City to Dammam by the kilometre" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Pickup address in Kuwait, address in the Eastern Province, date, passengers and bags." },
    { title: "Pick the car", text: "A sedan for up to 3, a GMC Yukon for up to 7, or ask for another car." },
    { title: "Get the price", text: "We confirm your car, pickup time and price, from SAR 500." },
    { title: "Travel", text: "The same car all the way. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Kuwait to Dammam Car", text: "Send your Kuwait pickup, your address in the Eastern Province, the date, and how many passengers and bags. We reply with your car and price." },
};

export const KCD_FAQS: Faq[] = [
  { question: "How much is a taxi from Kuwait City to Dammam?", answer: "From SAR 500 for a sedan (up to 3 passengers) or SAR 1,200 for a GMC Yukon (up to 7), one way for the whole car. We confirm your exact price when you book." },
  { question: "How long is the drive from Kuwait City to Dammam?", answer: "About 414 km from the Kuwait Towers to central Dammam, roughly 4½ hours of driving, plus the border and any stops. From Fahaheel or Mangaf it's about 378 km." },
  { question: "Do I change cars at the border?", answer: "No. The same car and driver take you from your door in Kuwait through Nuwaiseeb and Al Khafji to your address in the Eastern Province." },
  { question: "Which border crossing does the car use?", answer: "Nuwaiseeb on the Kuwaiti side and Al Khafji on the Saudi side, on the coast road about 105 km south of Kuwait City." },
  { question: "What documents do I need to enter Saudi Arabia by road?", answer: "A valid passport and any Saudi visa your nationality needs; GCC citizens usually travel on their national ID. Saudi residents need their Iqama and exit/re-entry visa, and Kuwait residents need a valid residency to come back." },
  { question: "Can you drop me at Dammam airport (DMM)?", answer: "Yes. King Fahd International Airport is about 399 km from Kuwait City by road. Send your flight time and we'll suggest a pickup time with room for the border." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver when you want to stop for prayer, food or a rest, anywhere along the route." },
  { question: "How do I pay?", answer: "You pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals. Fuel, tolls and the car's cross-border insurance are included." },
];

export const KCD_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Kuwait City to Dammam. My pickup area and date:",
  waLabel: "Prefer WhatsApp?",
  k: { story: "The day", journey: "On the road", pickups: "Pickup", dropoffs: "Drop-off", border: "The border", checklist: "Checklist", included: "Included", connections: "Connections", booking: "Booking", faq: "Questions" },
  pause: "Hover to pause",
  stepsTitle: "Book in four steps",
  faqTitle: "Kuwait City to Dammam questions",
  th: { area: "Pickup area", km: "To central Dammam", time: "Driving" },
  form: { serviceType: "Cross-border Transfer", route: "Kuwait City to Dammam", pickup: "Kuwait City", dropoff: "Dammam", message: "Pickup address in Kuwait, address in the Eastern Province, passengers, bags, child seats" },
};

export const KCD_UI_AR: typeof KCD_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مدينة الكويت إلى الدمام. منطقة الاستلام والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { story: "اليوم", journey: "على الطريق", pickups: "الاستلام", dropoffs: "التوصيل", border: "المنفذ", checklist: "قائمة التحقق", included: "يشمل السعر", connections: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  pause: "مرّر المؤشر للإيقاف",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مدينة الكويت إلى الدمام",
  th: { area: "منطقة الاستلام", km: "إلى وسط الدمام", time: "القيادة" },
  form: { serviceType: "نقل عبر الحدود", route: "Kuwait City to Dammam", pickup: "Kuwait City", dropoff: "Dammam", message: "عنوان الاستلام في الكويت، العنوان في المنطقة الشرقية، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const KCD_PHOTOS_AR: typeof KCD_PHOTOS = {
  hero: { ...KCD_PHOTOS.hero, alt: "أبراج الكويت الثلاثة تحت سماء زرقاء صافية، واثنان منها بكرات كبيرة زرقاء مخضرة مغطاة بأقراص", caption: "أبراج الكويت" },
  skyline: { ...KCD_PHOTOS.skyline, alt: "أفق مدينة الكويت بأبراجه الزجاجية فوق مبانٍ منخفضة ومواقف سيارات في منطقة شرق، ومآذن مسجد إلى اليمين", caption: "أفق مدينة الكويت من منطقة شرق" },
  gulfRoad: { ...KCD_PHOTOS.gulfRoad, alt: "خطوط ضوء السيارات على طريق سريع واسع في مدينة الكويت ليلًا تحت أعمدة إنارة طويلة، وبرج التحرير مضاء في البعيد", caption: "طريق سريع في مدينة الكويت ليلًا" },
  jubail: { ...KCD_PHOTOS.jubail, alt: "ساحل الجبيل وجزره من نافذة طائرة فوق الخليج", caption: "ساحل الجبيل من الجو" },
  dammam: { ...KCD_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه زرقاء هادئة، ببرجها الأبيض الحلزوني وأشجار النخيل والمظلات الملونة على الشاطئ", caption: "جزيرة المرجان على كورنيش الدمام" },
  khobar: { ...KCD_PHOTOS.khobar, alt: "برج المياه في الخبر، برج أبيض طويل بقمة مقببة، يرتفع فوق الأشجار على الكورنيش بجوار الخليج العربي", caption: "برج المياه على كورنيش الخبر" },
  salmiya: { ...KCD_PHOTOS.salmiya, alt: "جناح أبيض بقبة ورواق مقوّس على واجهة السالمية البحرية، مع أشجار النخيل والخليج خلفه", caption: "الواجهة البحرية في السالمية" },
  mosque: { ...KCD_PHOTOS.mosque, alt: "المسجد الكبير في الكويت بلونه الرملي وقبته ومئذنته، وأمامه أشجار النخيل وإلى يمينه برج أبيض", caption: "المسجد الكبير، مدينة الكويت" },
  marina: { ...KCD_PHOTOS.marina, alt: "قوارب راسية في مرسى سوق شرق بمدينة الكويت، وأبراج المكاتب ترتفع خلف الواجهة البحرية", caption: "مرسى سوق شرق" },
  dmm: { ...KCD_PHOTOS.dmm, alt: "البهو الكبير في مبنى الركاب بمطار الملك فهد الدولي في الدمام مع السلالم المتحركة وحوض زهور", caption: "مطار الملك فهد الدولي (DMM)" },
  ithra: { ...KCD_PHOTOS.ithra, alt: "صفوف من النوافير في ساحة واسعة مرصوفة ضمن أرض مركز إثراء في الظهران، مع أشجار النخيل وأعمدة الإنارة", caption: "نوافير مركز إثراء، الظهران" },
  jubailMarina: { ...KCD_PHOTOS.jubailMarina, alt: "مرسى القوارب في مدينة الجبيل الصناعية من الأعلى، مع حواجز الأمواج والقوارب الراسية والأحياء السكنية خلفه", caption: "المرسى في مدينة الجبيل الصناعية" },
  kwi: { ...KCD_PHOTOS.kwi, alt: "المبنى رقم 4 في مطار الكويت الدولي: واجهة زجاجية طويلة تحت سقف أسود حاد، وعليها صورة طائرة للخطوط الجوية الكويتية", caption: "المبنى رقم 4، مطار الكويت الدولي" },
  hall: { ...KCD_PHOTOS.hall, alt: "القاعة الرئيسية في المبنى رقم 1 بمطار الكويت الدولي بأعمدتها البيضاء وسقفها الشبكي والمتاجر في الطابق العلوي", caption: "القاعة الرئيسية، المبنى رقم 1" },
  causeway: { ...KCD_PHOTOS.causeway, alt: "جزء طويل من جسر الملك فهد يعبر مياه الخليج الزرقاء بين السعودية والبحرين", caption: "جزء من جسر الملك فهد" },
  towersNight: { ...KCD_PHOTOS.towersNight, alt: "أبراج الكويت مضاءة بالذهبي والأبيض ليلًا، كما تبدو من الأسفل أمام سماء داكنة", caption: "أبراج الكويت ليلًا" },
};

export const KCD_AR: typeof KCD = {
  h1: "من مدينة الكويت إلى الدمام بسيارة خاصة",
  kicker: "الكويت ← المنطقة الشرقية · السيارة نفسها من الباب إلى الباب",
  intro:
    "تغادر مدينة الكويت صباحًا وأبراج الكويت خلفك، وتصل حقائبك إلى باب في الدمام في اليوم نفسه. سيارة واحدة وسائق واحد ينقلانك نحو 414 كم جنوبًا عبر منفذي النويصيب والخفجي. من 500 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مدينة الكويت إلى الدمام نحو 414 كم بالطريق من أبراج الكويت إلى وسط الدمام، أي قرابة أربع ساعات ونصف من القيادة، يضاف إليها وقت المنفذ. تغادر الكويت من منفذ النويصيب وتدخل السعودية من منفذ الخفجي بعد نحو 105 كم من بداية الرحلة، ثم تسلك طريق 95 على ساحل الخليج مرورًا بالجبيل حتى الدمام. سعر السيارة السيدان حتى 3 ركاب من 500 ريال للاتجاه الواحد، وسيارة جي إم سي يوكن حتى 7 ركاب من 1,200 ريال، للسيارة كاملة. وتبقى في السيارة نفسها من بابك في الكويت حتى عنوانك في المنطقة الشرقية.",
  price: { label: "من", value: "500 ريال", note: "سيدان، للسيارة كاملة · جي إم سي يوكن من 1,200 ريال" },
  facts: [
    { k: "المسافة", v: "نحو 414 كم", s: "من أبراج الكويت إلى وسط الدمام" },
    { k: "القيادة", v: "نحو 4 ساعات ونصف", s: "يضاف إليها المنفذ ووقفاتك" },
    { k: "المنفذ", v: "النويصيب ← الخفجي", s: "على بعد نحو 105 كم من مدينة الكويت" },
    { k: "السيارة", v: "نفسها", s: "دون تبديل عند الحدود" },
  ],
  formTitle: "اعرف سعر رحلتك من الكويت إلى الدمام",
  story: {
    heading: "كيف يمضي يوم الرحلة",
    paragraphs: [
      "يحجز الناس هذه الرحلة لأسباب كثيرة. بعضهم عائد إلى بيته في المنطقة الشرقية بعد زيارة عائلية، وبعضهم راجع إلى عمله في الجبيل أو الظهران أو الخبر، وبعضهم ينقل عائلة من ستة أفراد وصندوقًا مليئًا بالحقائب دفعة واحدة. ومهما كان السبب، يمضي اليوم بالطريقة نفسها.",
      "تأتي السيارة إلى بابك أينما كنت في الكويت. الساعة الأولى على الطريق السريع الكويتي جنوبًا، مرورًا بالأحمدي والفحيحيل والمنقف، قبل أن تنفتح الأرض نحو الحدود. في النويصيب تغادر الكويت، وبعد مسافة قصيرة يكون منفذ الخفجي بوابتك إلى السعودية. تبقى مع السيارة في المنفذين، ويتولى السائق أوراق السيارة.",
      "بعد الحدود يكون معظم الطريق على طريق 95: طويل ومستقيم يمتد مع الساحل، والجبيل على نحو ثلثي المسافة. توقف متى شئت للصلاة أو القهوة أو الغداء. ثم تصل إلى الدمام، فيُنزل السائق حقائبك عند بيتك أو فندقك أو مكتبك أو المطار.",
    ],
    quote: "لا تسجيل دخول ثانيًا، ولا حقائب تنتقل من سيارة إلى أخرى. تجلس في الكويت وتنزل في الدمام.",
  },
  journey: {
    heading: "من الكويت إلى الدمام في ست بطاقات",
    intro: "تتحرك البطاقات من الكويت حيث تبدأ إلى المنطقة الشرقية حيث تنتهي. مرّر المؤشر فوقها لإيقافها.",
    items: [
      { km: "0 كم", title: "مدينة الكويت", text: "الاستلام من بابك. الحقائب في الصندوق، والمقاعد جاهزة، وتنطلق.", photo: "skyline" },
      { km: "نحو 20 إلى 70 كم", title: "جنوبًا عبر الأحمدي", text: "الطريق السريع الكويتي مرورًا بالفحيحيل والمنقف، آخر جزء من المدينة قبل الطريق المفتوح.", photo: "gulfRoad" },
      { km: "نحو 105 كم", title: "النويصيب ← الخفجي", text: "خروج من الكويت، ثم مسافة قصيرة، ثم دخول السعودية. جهّز الجوازات، وتبقى مع السيارة.", photo: null },
      { km: "نحو 348 كم", title: "الجبيل", text: "الساحل والمدينة الصناعية. مكان مناسب للاستراحة إن لم تتوقف بعد.", photo: "jubail" },
      { km: "نحو 414 كم", title: "الدمام", text: "بابك: البيت أو الفندق أو المكتب أو مطار الملك فهد الدولي.", photo: "dammam" },
      { km: "نحو 435 كم", title: "أو إلى الخبر", text: "الخبر والظهران أبعد قليلًا جنوبًا. أرسل العنوان فقط.", photo: "khobar" },
    ],
  },
  pickups: {
    heading: "نستلمك من أي مكان في الكويت",
    intro: "المسافة بالطريق من كل منطقة إلى وسط الدمام، قسناها لهذه الصفحة. وقت القيادة فقط، ويضاف إليه المنفذ ووقفاتك.",
    rows: [
      { area: "الفحيحيل", km: "نحو 378 كم", time: "نحو 4 ساعات" },
      { area: "المنقف", km: "نحو 378 كم", time: "نحو 4 ساعات" },
      { area: "السالمية", km: "نحو 405 كم", time: "نحو 4 ساعات ونصف" },
      { area: "حولي", km: "نحو 406 كم", time: "نحو 4 ساعات ونصف" },
      { area: "الجابرية", km: "نحو 408 كم", time: "نحو 4 ساعات ونصف" },
      { area: "مطار الكويت الدولي", km: "نحو 408 كم", time: "نحو 4 ساعات ونصف" },
      { area: "شرق", km: "نحو 413 كم", time: "نحو 4 ساعات ونصف" },
      { area: "الأفنيوز، الري", km: "نحو 413 كم", time: "نحو 4 ساعات ونصف" },
      { area: "أبراج الكويت", km: "نحو 414 كم", time: "نحو 4 ساعات ونصف" },
      { area: "الجهراء", km: "نحو 441 كم", time: "نحو 4 ساعات و45 دقيقة" },
    ],
    note: "جنوب الكويت هو الأقرب. الفحيحيل والمنقف يوفّران نحو 35 كم مقارنة بوسط مدينة الكويت.",
    photos: ["salmiya", "mosque", "marina"],
  },
  dropoffs: {
    heading: "إلى أين في المنطقة الشرقية؟",
    intro: "المسافات من أبراج الكويت. يتجه السائق مباشرة إلى العنوان الذي تعطيه.",
    cards: [
      { name: "الدمام", km: "نحو 414 كم", text: "البيوت والفنادق والمكاتب في أنحاء المدينة، والكورنيش.", photo: "dammam", link: { href: "/taxi-service/dammam", label: "التنقل في الدمام" } },
      { name: "الخبر", km: "نحو 435 كم", text: "الواجهة البحرية وحي الأعمال والجسر إلى البحرين.", photo: "khobar", link: { href: "/taxi-service/khobar", label: "تاكسي الخبر" } },
      { name: "مطار الملك فهد الدولي (DMM)", km: "نحو 399 كم", text: "لديك رحلة جوية؟ أرسل موعدها ونقترح عليك وقت المغادرة من الكويت.", photo: "dmm", link: { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام" } },
      { name: "الجبيل", km: "نحو 348 كم", text: "المدينة الصناعية وأحياؤها السكنية، أول محطة كبيرة على الطريق.", photo: "jubailMarina", link: { href: "/taxi-service/jubail", label: "تاكسي الجبيل" } },
    ],
    more: [
      { name: "الظهران", km: "نحو 428 كم" },
      { name: "القطيف", km: "نحو 403 كم" },
      { name: "سيهات ورأس تنورة وبقية المنطقة الشرقية", km: "أرسل العنوان" },
    ],
  },
  border: {
    heading: "النويصيب، ثم الخفجي",
    intro: "منفذان تفصل بينهما مسافة قصيرة على الطريق الساحلي، على بعد نحو 105 كم جنوب مدينة الكويت. تبقى مع السيارة طوال الطريق.",
    posts: [
      { name: "النويصيب", side: "الخروج من الكويت", text: "تختم الجوازات الكويتية خروجك. وإن كنت مقيمًا في الكويت فتحتاج إقامة سارية لتغادر وتعود." },
      { name: "الخفجي", side: "الدخول إلى السعودية", text: "تفحص الجوازات السعودية كل جواز وتأشيرة، وقد تطّلع الجمارك على الحقائب. وتُفحص أوراق السيارة وتأمينها أيضًا." },
    ],
    driverTitle: "ما يفعله السائق",
    driver: ["يجهّز استمارة السيارة وتأمينها عبر الحدود", "يتولى فحص السيارة في المنفذين", "يرشدك إلى المسار الذي تقف فيه", "ينتظر دون رسوم إضافية إذا تأخر المنفذ"],
    note: "لا أحد يستطيع أن يعد بمدة العبور في يوم معين. وعطلات نهاية الأسبوع والعطلات الرسمية عادة أكثر ازدحامًا.",
  },
  checklist: {
    heading: "ليلة السفر: قائمة التحقق",
    intro: "راجعها لكل راكب، بمن فيهم الأطفال. ضع علامة على كل بند؛ لا يُحفظ شيء ولا يُرسل.",
    groups: [
      { title: "المستندات", items: ["جواز سفر ساري لكل مسافر", "تأشيرة سعودية إن كانت جنسيتك تحتاجها (مواطنو دول الخليج يسافرون عادة بالهوية الوطنية)", "المقيمون في السعودية: الإقامة وتأشيرة الخروج والعودة التي غادرت بها", "المقيمون في الكويت: إقامة سارية إن كنت ستعود"] },
      { title: "للحجز", items: ["عنوان الاستلام الدقيق في الكويت أو موقع على الخريطة", "عنوانك في المنطقة الشرقية، أو موعد رحلتك إن كنت متجهًا إلى مطار الدمام", "عدد الركاب والحقائب", "مقاعد الأطفال إن احتجتها، مع أعمار الأطفال"] },
      { title: "للطريق", items: ["الأدوية في عبواتها الأصلية مع الوصفة الطبية", "ماء ووجبة خفيفة للمسافة بعد الحدود", "دنانير كويتية أو ريالات سعودية لتدفع للسائق في النهاية", "هاتف مشحون مع تجوال دولي أو شريحة سعودية للجانب الآخر"] },
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية الرسمية (KSA Visa)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرات الخروج والعودة)" },
      { href: "https://zatca.gov.sa/ar/Pages/default.aspx", label: "هيئة الزكاة والضريبة والجمارك" },
    ],
    note: "قرارات الدخول تعود إلى السلطات الكويتية والسعودية. تحقق من القواعد الخاصة بجواز سفرك قبل السفر.",
  },
  included: {
    heading: "ما يشمله السعر",
    items: [
      "السيارة كاملة لمجموعتك، وسائق واحد من بابك في الكويت إلى بابك في السعودية",
      "الوقود ورسوم الطرق",
      "تأمين السيارة عبر الحدود",
      "المساعدة في المنفذ بأوراق السيارة وفحصها",
      "المساعدة في حمل الأمتعة",
      "الانتظار دون رسوم إضافية إذا تأخر المنفذ",
    ],
    pay: "تدفع للسائق في نهاية الرحلة، بالدينار الكويتي أو الريال السعودي.",
  },
  connections: {
    heading: "رحلات ترتبط بهذه الرحلة",
    intro: "العودة، أو الوصول جوًا أولًا، أو مواصلة الطريق إلى مكان آخر بعد الدمام.",
    feature: { href: "/routes/dammam-to-kuwait-city", tag: "طريق العودة", title: "من الدمام إلى مدينة الكويت", text: "الرحلة نفسها شمالًا إلى أي عنوان في الكويت، بسعر البداية نفسه.", photo: "towersNight" },
    cards: [
      { href: "/routes/kuwait-airport-to-dammam", tag: "تصل جوًا أولًا", title: "من مطار الكويت إلى الدمام", text: "تهبط في مطار الكويت وتنطلق مباشرة جنوبًا.", photo: "hall" },
      { href: "/routes/dammam-to-kuwait-airport", tag: "رحلتك من مطار الكويت", title: "من الدمام إلى مطار الكويت", text: "التوصيل إلى مبنى رحلتك.", photo: "kwi" },
      { href: "/routes/dammam-to-bahrain", tag: "بعد الدمام", title: "من الدمام إلى البحرين", text: "عبر جسر الملك فهد إلى المنامة.", photo: "causeway" },
    ],
    tickets: [
      { href: "/routes/kuwait-city-to-riyadh", from: "الكويت", to: "الرياض", text: "إن كنت متجهًا مباشرة إلى العاصمة" },
      { href: "/routes/dammam-to-riyadh", from: "الدمام", to: "الرياض", text: "مواصلة الطريق غربًا بعد الدمام" },
      { href: "/border-transfers/kuwait-border", from: "دليل", to: "منفذ الكويت", text: "عبور النويصيب والخفجي بالتفصيل" },
      { href: "/distance/kuwait-city-to-dammam-distance", from: "دليل", to: "المسافة", text: "من مدينة الكويت إلى الدمام بالكيلومتر" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوان الاستلام في الكويت، والعنوان في المنطقة الشرقية، والتاريخ، وعدد الركاب والحقائب." },
    { title: "اختر السيارة", text: "سيدان حتى 3 ركاب، أو جي إم سي يوكن حتى 7، أو اطلب سيارة أخرى." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 500 ريال." },
    { title: "سافر", text: "السيارة نفسها طوال الطريق. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الكويت إلى الدمام", text: "أرسل عنوان الاستلام في الكويت، وعنوانك في المنطقة الشرقية، والتاريخ، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const KCD_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مدينة الكويت إلى الدمام؟", answer: "من 500 ريال لسيارة سيدان (حتى 3 ركاب) أو 1,200 ريال لسيارة جي إم سي يوكن (حتى 7 ركاب)، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تستغرق الرحلة من مدينة الكويت إلى الدمام؟", answer: "نحو 414 كم من أبراج الكويت إلى وسط الدمام، أي قرابة أربع ساعات ونصف من القيادة، يضاف إليها المنفذ وأي وقفات. ومن الفحيحيل أو المنقف نحو 378 كم." },
  { question: "هل أبدّل السيارة عند الحدود؟", answer: "لا. السيارة نفسها والسائق نفسه من بابك في الكويت عبر النويصيب والخفجي حتى عنوانك في المنطقة الشرقية." },
  { question: "ما المنفذ الذي تعبر منه السيارة؟", answer: "النويصيب على الجانب الكويتي والخفجي على الجانب السعودي، على الطريق الساحلي على بعد نحو 105 كم جنوب مدينة الكويت." },
  { question: "ما المستندات التي أحتاجها لدخول السعودية برًا؟", answer: "جواز سفر ساري وأي تأشيرة سعودية تحتاجها جنسيتك، ومواطنو دول الخليج يسافرون عادة بالهوية الوطنية. ويحتاج المقيمون في السعودية الإقامة وتأشيرة الخروج والعودة، والمقيمون في الكويت إقامة سارية للعودة." },
  { question: "هل توصلونني إلى مطار الدمام (DMM)؟", answer: "نعم. يبعد مطار الملك فهد الدولي نحو 399 كم عن مدينة الكويت بالطريق. أرسل موعد رحلتك ونقترح وقت استلام يترك متسعًا للمنفذ." },
  { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. أخبر السائق متى تريد التوقف للصلاة أو الطعام أو الراحة، في أي مكان على الطريق." },
  { question: "كيف أدفع؟", answer: "تدفع للسائق في نهاية الرحلة، بالدينار الكويتي أو الريال السعودي. ويشمل السعر الوقود ورسوم الطرق وتأمين السيارة عبر الحدود." },
];
