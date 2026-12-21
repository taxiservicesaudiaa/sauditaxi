import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { KFC_PHOTOS } from "@/data/bahrain-causeway-page";
import { AL_PHOTOS } from "@/data/madinah-alula-shared";
import { FARE_VEHICLES, ROUTE_FARES, VEHICLE_PHOTOS, type VehicleId } from "@/data/route-vehicle-fares";
import { routes } from "@/data/routes";
import { longRoutePages } from "@/data/long-route-pages";
import { cities } from "@/data/cities";

/**
 * /intercity-transfers: copy and data for components/services/IntercityHubView.tsx (rebuilt 21 Dec 2026).
 * Replaces data/service-pages-v2/intercity-transfers.ts + IntercityTransfersHub (kept, no longer routed).
 *
 * Removed from the old page: "fixed price", "firm, pre-agreed price", "meet-and-greet", "corporate travel accounts",
 * "we build in at least one rest stop", "a specific driver confirmed", and a vehicle list (Accent, Yaris, Sonata,
 * E-Class, Lexus ES, Land Cruiser, Coaster) that is not the owner's fleet.
 *
 * PRICES: every amount is the lowest "from" fare in data/route-vehicle-fares.ts (owner price list, 10 Dec 2026),
 *   whole car, one way. The finder lists only fare routes that have a /routes page (data/routes.ts or
 *   data/long-route-pages.ts), so every result links somewhere real.
 * DISTANCES/TIMES in the corridor tables are copied from each route's rebuilt page (summaries in data/*-route.ts,
 *   measured Nov–Dec 2026), so they always match what the route page says.
 * OWNER: 24/7; stops on request; trips are driven on the day (no overnight stays); drivers speak Arabic and Urdu;
 *   airport pickup = city price; reverse direction = same price unless the route page says otherwise.
 */

export const IC_PATH = "/intercity-transfers";
export const IC_REVIEWED = "2026-12-21";

export const IC_PHOTOS = {
  hero: MP.tuwaiq,
  holy: MP.plaza,
  east: RIYADH_PHOTOS.kafd,
  long: MP.hada,
  border: KFC_PHOTOS.tower,
  north: AL_PHOTOS.elephant,
};
export type IcPk = keyof typeof IC_PHOTOS;
export const IC_PHOTOS_AR: typeof IC_PHOTOS = {
  hero: { ...IC_PHOTOS.hero, alt: "طريق الرياض مكة السريع ينحدر بين منحدرات جبال طويق الشاحبة غرب الرياض", caption: "طريق مكة عبر جبال طويق" },
  holy: { ...IC_PHOTOS.holy, alt: "الساحة أمام المسجد الحرام في مكة المكرمة ومن خلفها برج الساعة والأبراج الفندقية", caption: "الساحة عند الحرم وبرج الساعة" },
  east: { ...IC_PHOTOS.east, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  long: { ...IC_PHOTOS.long, alt: "طريق يتعرج في وادٍ عميق بين سلاسل جبلية يكسوها الضباب على عقبة الهدا", caption: "الطريق صاعدًا عبر جبال الهدا" },
  border: { ...IC_PHOTOS.border, alt: "جسر الملك فهد يمتد فوق المياه الزرقاء نحو الساحل السعودي، كما يُرى من برج المراقبة عند الحدود السعودية البحرينية", caption: "الساحل السعودي كما يُرى من البرج في جزيرة الجوازات" },
  north: { ...IC_PHOTOS.north, alt: "جبل الفيل، تكوين ضخم من الحجر الرملي على شكل فيل يلامس خرطومه الرمل، قرب العلا", caption: "جبل الفيل" },
};

/* ── Route finder data ─────────────────────────────────────────────────────────────────────────── */

export type FinderRoute = { slug: string; from: string; to: string; price: number; currency: "SAR" | "KWD"; border: boolean };

const pageSlugs = new Set<string>([...routes.map((r) => r.slug), ...Object.keys(longRoutePages)]);
const borderSlugs = new Set(routes.filter((r) => r.category === "border").map((r) => r.slug));

export const FINDER_ROUTES: FinderRoute[] = Object.entries(ROUTE_FARES)
  .filter(([slug, set]) => pageSlugs.has(slug) && set.fares.length > 0)
  .map(([slug, set]) => {
    const low = set.fares.reduce((a, b) => (b.from < a.from ? b : a));
    return { slug, from: set.from, to: set.to, price: low.from, currency: low.currency, border: borderSlugs.has(slug) };
  })
  .sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to));

const sar = FINDER_ROUTES.filter((r) => r.currency === "SAR");
export const IC_STATS = {
  routes: FINDER_ROUTES.length,
  lowest: Math.min(...sar.map((r) => r.price)),
  places: new Set(FINDER_ROUTES.flatMap((r) => [r.from, r.to])).size,
};

/* ── Corridors ─────────────────────────────────────────────────────────────────────────────────── */

type Row = { slug: string; label: string; km: string; time: string; ar: [label: string, km: string, time: string] };
const price = (slug: string) => {
  const set = ROUTE_FARES[slug];
  return set && set.fares.length ? Math.min(...set.fares.map((f) => f.from)) : undefined;
};

const CORRIDOR_ROWS: { id: string; title: string; text: string; ar: { title: string; text: string; link?: string }; photo: IcPk; rows: Row[]; link?: { href: string; label: string } }[] = [
  {
    id: "holy",
    title: "The holy cities",
    text: "Jeddah, Makkah and Madinah, plus Taif above Makkah and AlUla beyond Madinah. Most of these trips are part of an Umrah.",
    ar: { title: "المدن المقدسة", text: "جدة ومكة المكرمة والمدينة المنورة، ومعها الطائف فوق مكة والعلا بعد المدينة. ومعظم هذه الرحلات جزء من رحلة عمرة.", link: "خدمة تاكسي العمرة" },
    photo: "holy",
    link: { href: "/umrah-taxi-service", label: "Umrah taxi service" },
    rows: [
      { slug: "jeddah-to-makkah", label: "Jeddah → Makkah", km: "85–90 km", time: "about 1 h", ar: ["جدة ← مكة المكرمة", "85 إلى 90 كم", "نحو ساعة"] },
      { slug: "jeddah-to-madinah", label: "Jeddah → Madinah", km: "≈403 km", time: "about 4½ h", ar: ["جدة ← المدينة المنورة", "نحو 403 كم", "نحو 4 ساعات ونصف"] },
      { slug: "makkah-to-madinah", label: "Makkah → Madinah", km: "≈436 km", time: "about 4¾ h", ar: ["مكة المكرمة ← المدينة المنورة", "نحو 436 كم", "نحو 4 ساعات و45 د"] },
      { slug: "taif-to-makkah", label: "Taif → Makkah", km: "≈88 km", time: "about 1¼ h", ar: ["الطائف ← مكة المكرمة", "نحو 88 كم", "نحو ساعة وربع"] },
      { slug: "madinah-to-alula", label: "Madinah → AlUla", km: "≈340 km", time: "3½–4 h", ar: ["المدينة المنورة ← العلا", "نحو 340 كم", "3 ساعات ونصف إلى 4"] },
    ],
  },
  {
    id: "east",
    title: "Riyadh and the Eastern Province",
    text: "The capital and the Gulf coast: business trips, family visits and airport runs, most of them about four hours.",
    ar: { title: "الرياض والمنطقة الشرقية", text: "العاصمة وساحل الخليج: رحلات عمل وزيارات عائلية ومشاوير إلى المطار، ومعظمها نحو أربع ساعات." },
    photo: "east",
    rows: [
      { slug: "riyadh-to-dammam", label: "Riyadh → Dammam", km: "≈414 km", time: "about 4 h", ar: ["الرياض ← الدمام", "نحو 414 كم", "نحو 4 ساعات"] },
      { slug: "riyadh-to-khobar", label: "Riyadh → Al Khobar", km: "≈423 km", time: "about 4 h", ar: ["الرياض ← الخبر", "نحو 423 كم", "نحو 4 ساعات"] },
      { slug: "riyadh-to-jubail", label: "Riyadh → Jubail", km: "≈457 km", time: "about 4½ h", ar: ["الرياض ← الجبيل", "نحو 457 كم", "نحو 4 ساعات ونصف"] },
      { slug: "riyadh-to-hofuf", label: "Riyadh → Hofuf (Al Ahsa)", km: "≈326 km", time: "about 3¾ h", ar: ["الرياض ← الهفوف (الأحساء)", "نحو 326 كم", "نحو 3 ساعات و45 د"] },
      { slug: "riyadh-to-qassim", label: "Riyadh → Qassim (Buraidah)", km: "≈345 km", time: "3¼–3½ h", ar: ["الرياض ← القصيم (بريدة)", "نحو 345 كم", "3 ساعات وربع إلى نصف"] },
      { slug: "dammam-to-jubail", label: "Dammam → Jubail", km: "≈84 km", time: "about 1 h", ar: ["الدمام ← الجبيل", "نحو 84 كم", "نحو ساعة"] },
      { slug: "dammam-to-khobar", label: "Dammam → Al Khobar", km: "≈22 km", time: "about 20 min", ar: ["الدمام ← الخبر", "نحو 22 كم", "نحو 20 دقيقة"] },
    ],
  },
  {
    id: "long",
    title: "Long drives across the Kingdom",
    text: "Coast to coast and into the north and south-west. Long days on the road, driven on the day with stops whenever you ask.",
    ar: { title: "رحلات طويلة عبر المملكة", text: "من ساحل إلى ساحل، وإلى الشمال والجنوب الغربي. أيام طويلة على الطريق، تُقطع في اليوم نفسه مع التوقف متى طلبت." },
    photo: "long",
    rows: [
      { slug: "riyadh-to-makkah", label: "Riyadh → Makkah", km: "≈870 km", time: "8–9½ h", ar: ["الرياض ← مكة المكرمة", "نحو 870 كم", "8 إلى 9 ساعات ونصف"] },
      { slug: "riyadh-to-jeddah", label: "Riyadh → Jeddah", km: "≈950 km", time: "9½–10½ h", ar: ["الرياض ← جدة", "نحو 950 كم", "9 ساعات ونصف إلى 10 ونصف"] },
      { slug: "riyadh-to-taif", label: "Riyadh → Taif", km: "≈787 km", time: "about 8 h", ar: ["الرياض ← الطائف", "نحو 787 كم", "نحو 8 ساعات"] },
      { slug: "riyadh-to-abha", label: "Riyadh → Abha", km: "940–960 km", time: "11–12 h", ar: ["الرياض ← أبها", "940 إلى 960 كم", "11 إلى 12 ساعة"] },
      { slug: "riyadh-to-alula", label: "Riyadh → AlUla", km: "1,035–1,045 km", time: "10½–11 h", ar: ["الرياض ← العلا", "1,035 إلى 1,045 كم", "10 ساعات ونصف إلى 11"] },
      { slug: "riyadh-to-tabuk", label: "Riyadh → Tabuk", km: "1,285–1,355 km", time: "12½–14 h", ar: ["الرياض ← تبوك", "1,285 إلى 1,355 كم", "12 ساعة ونصف إلى 14"] },
    ],
  },
  {
    id: "border",
    title: "Across the border",
    text: "To Bahrain, Qatar, the UAE and Kuwait by road. Border time comes on top of the driving time.",
    ar: { title: "عبر الحدود", text: "إلى البحرين وقطر والإمارات والكويت برًا. ووقت الحدود يُضاف إلى وقت القيادة.", link: "كل رحلات الحدود" },
    photo: "border",
    link: { href: "/border-transfers", label: "All border transfers" },
    rows: [
      { slug: "dammam-to-bahrain", label: "Dammam → Bahrain", km: "≈73 km", time: "about 1 h + border", ar: ["الدمام ← البحرين", "نحو 73 كم", "نحو ساعة + الحدود"] },
      { slug: "dammam-to-kuwait-city", label: "Dammam → Kuwait City", km: "≈413 km", time: "about 4½ h + border", ar: ["الدمام ← الكويت", "نحو 413 كم", "نحو 4 ساعات ونصف + الحدود"] },
      { slug: "riyadh-to-bahrain", label: "Riyadh → Bahrain", km: "≈470 km", time: "4½–5 h + border", ar: ["الرياض ← البحرين", "نحو 470 كم", "4 ساعات ونصف إلى 5 + الحدود"] },
      { slug: "riyadh-to-doha", label: "Riyadh → Doha", km: "≈583 km", time: "about 6½ h + border", ar: ["الرياض ← الدوحة", "نحو 583 كم", "نحو 6 ساعات ونصف + الحدود"] },
      { slug: "riyadh-to-dubai", label: "Riyadh → Dubai", km: "980–1,010 km", time: "about 10 h + border", ar: ["الرياض ← دبي", "980 إلى 1,010 كم", "نحو 10 ساعات + الحدود"] },
    ],
  },
];

export const IC_CORRIDORS = CORRIDOR_ROWS.map((c) => ({
  ...c,
  rows: c.rows.filter((r) => pageSlugs.has(r.slug)).map((r) => ({ ...r, href: `/routes/${r.slug}`, price: price(r.slug) })),
}));

/* ── Vehicles ──────────────────────────────────────────────────────────────────────────────────── */

const FLEET: { id: VehicleId; use: string; useAr: string }[] = [
  { id: "camry", use: "Most couples and small families. The starting price on most routes.", useAr: "لمعظم الأزواج والعائلات الصغيرة. وهي السعر الأدنى في معظم الطرق." },
  { id: "fortuner", use: "Extra room and higher seats for up to five.", useAr: "مساحة أكبر ومقاعد أعلى لحتى خمسة ركاب." },
  { id: "van", use: "Families and small groups with plenty of bags.", useAr: "للعائلات والمجموعات الصغيرة مع حقائب كثيرة." },
  { id: "yukon", use: "A large SUV for up to seven, on longer drives and border trips.", useAr: "سيارة دفع رباعي كبيرة لحتى سبعة ركاب، في الرحلات الطويلة ورحلات الحدود." },
  { id: "hiace", use: "Bigger groups, for example an Umrah party.", useAr: "للمجموعات الأكبر، مثل مجموعة عمرة." },
  { id: "s-class", use: "A luxury saloon, on request on some routes.", useAr: "سيدان فاخرة، عند الطلب في بعض الطرق." },
];
export const IC_FLEET = FLEET.map((x) => ({ ...x, v: FARE_VEHICLES[x.id] }));
export const IC_FLEET_PHOTOS = {
  camry: VEHICLE_PHOTOS.camry,
  fortuner: VEHICLE_PHOTOS.fortuner,
  van: VEHICLE_PHOTOS.staria,
  yukon: VEHICLE_PHOTOS.yukon,
  hiace: VEHICLE_PHOTOS.hiace,
  "s-class": VEHICLE_PHOTOS["s-class"],
};

/* ── Cities ────────────────────────────────────────────────────────────────────────────────────── */

const CITY_AR: Record<string, string> = {
  riyadh: "الرياض", jeddah: "جدة", makkah: "مكة المكرمة", madinah: "المدينة المنورة", dammam: "الدمام", khobar: "الخبر",
  jubail: "الجبيل", taif: "الطائف", abha: "أبها", tabuk: "تبوك", alula: "العلا", yanbu: "ينبع", hail: "حائل", najran: "نجران",
  jazan: "جازان", buraidah: "بريدة", hofuf: "الهفوف", "al-ahsa": "الأحساء", "khamis-mushait": "خميس مشيط",
};
export const IC_CITIES = cities.map((c) => ({ name: c.name, nameAr: CITY_AR[c.slug] ?? c.name, href: `/taxi-service/${c.slug}` }));

/* ── Copy ──────────────────────────────────────────────────────────────────────────────────────── */

export const IC = {
  kicker: "City to city · private car with driver",
  h1: "Intercity Transfers Across Saudi Arabia",
  intro:
    "A private car and driver from your door in one city to your door in another. Jeddah to Makkah, Riyadh to Dammam, Makkah to Madinah or a full day across the country. The price is for the whole car, and you see it before you book.",
  formTitle: "Where are you going?",
  pricing: {
    heading: "How the prices work",
    items: [
      { t: "For the whole car", d: "Every price is for the car, not per seat, one way. Bring the family and the luggage." },
      { t: "Starting prices", d: "Each route shows a 'from' price for each car. We confirm your exact price on WhatsApp before you travel." },
      { t: "Airport or city, same price", d: "A pickup at the airport costs the same as a pickup in that city. Going back the other way usually costs the same too." },
      { t: "Done on the day", d: "Long trips are driven in one go, with stops whenever you ask for prayer, food or a rest. We run 24 hours a day." },
    ],
  },
  drivers: "Drivers speak Arabic and Urdu.",
  faqs: [
    { question: "How much is an intercity taxi in Saudi Arabia?", answer: "It depends on the route and the car. Short hops like Dammam to Al Khobar start from SAR 200, Jeddah to Makkah from SAR 300, Riyadh to Dammam from SAR 550 and Riyadh to Jeddah from SAR 1,500. Every price is for the whole car, one way, and we confirm yours before you travel." },
    { question: "Is the price per person or per car?", answer: "Per car. One price covers everyone in the car and their luggage, up to the car's seats." },
    { question: "How do I book?", answer: "Send your pickup, destination, date, time, passengers and bags through the form or on WhatsApp. We reply with the car and the price, and you confirm." },
    { question: "Is an airport pickup more expensive?", answer: "No. A pickup at the airport costs the same as a pickup in that city, for example Jeddah Airport to Makkah is the same price as Jeddah to Makkah." },
    { question: "Is the return trip the same price?", answer: "Usually, yes. Where a route is priced differently in each direction, the route page says so." },
    { question: "Can we stop on the way?", answer: "Yes. The driver stops whenever you ask, for prayer, food or a rest. Long trips are driven on the same day." },
    { question: "Which car should I choose?", answer: "A sedan for up to three passengers, a Fortuner for up to five, a van or a GMC Yukon for up to seven, and a HiAce for bigger groups. Not every car is offered on every route; each route page lists its cars and prices." },
    { question: "Do you go to Bahrain, Qatar, the UAE or Kuwait?", answer: "Yes, on the routes listed under Across the border. Border time is on top of the driving time, and every passenger needs the right documents for the crossing." },
    { question: "What time can you pick us up?", answer: "Any time. We run 24 hours a day, including late-night and early-morning departures." },
  ] satisfies Faq[],
  cta: { heading: "Get your intercity price", text: "Tell us the two cities, the date and time, and how many passengers and bags. We reply with your car and price." },
};

export const IC_UI = {
  wa: "Hello! I'd like a price for a private car between two cities in Saudi Arabia. From, to, date and passengers:",
  form: { serviceType: "Intercity Transfer", message: "Date and time, passengers, bags, stops on the way" },
};

/* ── Interface text, both languages ────────────────────────────────────────────────────────────── */

export const IC_TEXT = {
  en: {
    whatsapp: "Chat on WhatsApp",
    findBtn: "Find your route and price",
    stats: ["priced routes", "lowest starting price", "pickups, every day", "drivers speak"],
    statLang: "Arabic · Urdu",
    sar: "SAR",
    finder: {
      kicker: "Route finder",
      title: "Find your route and price",
      intro: (n: number, p: number) => `Pick where you're starting and see every route we've priced from there, ${n} in all, across ${p} cities, airports and border points.`,
      points: ["Prices are for the whole car, one way.", "Each route page lists every car and its price.", "Not listed? Ask us on WhatsApp. We go to most places in the Kingdom."],
      ui: { from: "From", to: "To", anywhere: "Anywhere", swap: "Swap direction", count: { one: "1 route from {from}. Starting price for the whole car, one way.", two: "2 routes from {from}. Starting price for the whole car, one way.", few: "{n} routes from {from}. Starting price for the whole car, one way.", many: "{n} routes from {from}. Starting price for the whole car, one way." }, fromWord: "from", border: "Crosses a border" },
    },
    corr: { kicker: "Popular routes", title: "The main routes, region by region", intro: "Distances and times come from each route's own page, measured door to door. Times are driving only.", head: ["Route", "Distance", "Driving", "From"], ask: "Ask us", caption: "distance, driving time and starting price" },
    priceKicker: "Prices",
    fleet: { kicker: "The cars", title: "Pick the car for your group", intro: "Not every car runs on every route. Each route page shows the cars and prices for that trip.", seats: (n: number) => `Up to ${n} passengers` },
    cities: { kicker: "Cities", title: "Rides within each city", intro: "Need a car around town before or after your trip? Every city has its own page." },
    more: [
      { href: "/airport-transfers", t: "Airport transfers", d: "To and from every major airport" },
      { href: "/border-transfers", t: "Border transfers", d: "Bahrain, Qatar, the UAE and Kuwait" },
      { href: "/umrah-taxi-service", t: "Umrah taxi service", d: "Every part of your Umrah trip" },
    ],
    faqTitle: "Intercity transfer questions",
    faqKicker: "Questions",
    waLabel: "Prefer WhatsApp?",
  },
  ar: {
    whatsapp: "تحدث معنا عبر واتساب",
    findBtn: "ابحث عن طريقك وسعره",
    stats: ["طريقًا بأسعار معلنة", "أقل سعر يبدأ من", "على مدار الساعة", "لغة السائقين"],
    statLang: "العربية · الأردية",
    sar: "ريال",
    finder: {
      kicker: "البحث عن الطريق",
      title: "ابحث عن طريقك وسعره",
      intro: (n: number, p: number) => `اختر مدينة الانطلاق وشاهد كل الطرق التي سعّرناها منها، ${n} طريقًا في المجمل، بين ${p} مدينة ومطارًا ومنفذًا حدوديًا.`,
      points: ["الأسعار للسيارة كاملة وللاتجاه الواحد.", "صفحة كل طريق تعرض كل السيارات وأسعارها.", "لم تجد طريقك؟ اسألنا عبر واتساب، فنحن نصل إلى معظم أنحاء المملكة."],
      ui: { from: "من", to: "إلى", anywhere: "كل الوجهات", swap: "عكس الاتجاه", count: { one: "طريق واحد من {from}. السعر يبدأ من، للسيارة كاملة وللاتجاه الواحد.", two: "طريقان من {from}. السعر يبدأ من، للسيارة كاملة وللاتجاه الواحد.", few: "{n} طرق من {from}. السعر يبدأ من، للسيارة كاملة وللاتجاه الواحد.", many: "{n} طريقًا من {from}. السعر يبدأ من، للسيارة كاملة وللاتجاه الواحد." }, fromWord: "من", border: "يعبر الحدود" },
    },
    corr: { kicker: "الطرق الأكثر طلبًا", title: "أهم الطرق، منطقة بمنطقة", intro: "المسافات والأوقات مأخوذة من صفحة كل طريق، مقيسة من الباب إلى الباب. والأوقات للقيادة فقط.", head: ["الطريق", "المسافة", "القيادة", "يبدأ من"], ask: "اسألنا", caption: "المسافة ووقت القيادة والسعر الأدنى" },
    priceKicker: "الأسعار",
    fleet: { kicker: "السيارات", title: "اختر السيارة المناسبة لمجموعتك", intro: "ليست كل السيارات متاحة في كل الطرق. وصفحة كل طريق تعرض سياراتها وأسعارها.", seats: (n: number) => `حتى ${n} ${n >= 11 ? "راكبًا" : "ركاب"}` },
    cities: { kicker: "المدن", title: "مشاوير داخل كل مدينة", intro: "تحتاج سيارة داخل المدينة قبل رحلتك أو بعدها؟ لكل مدينة صفحتها." },
    more: [
      { href: "/airport-transfers", t: "التوصيل من وإلى المطارات", d: "من وإلى كل المطارات الرئيسية" },
      { href: "/border-transfers", t: "رحلات الحدود", d: "البحرين وقطر والإمارات والكويت" },
      { href: "/umrah-taxi-service", t: "خدمة تاكسي العمرة", d: "كل مراحل رحلة العمرة" },
    ],
    faqTitle: "أسئلة عن التنقل بين المدن",
    faqKicker: "أسئلة",
    waLabel: "تفضّل واتساب؟",
  },
};

export const IC_AR: typeof IC = {
  kicker: "من مدينة إلى مدينة · سيارة خاصة مع سائق",
  h1: "النقل الخاص بين المدن في السعودية",
  intro:
    "سيارة خاصة مع سائق من بابك في مدينة إلى بابك في مدينة أخرى: من جدة إلى مكة المكرمة، ومن الرياض إلى الدمام، ومن مكة إلى المدينة المنورة، أو يوم كامل عبر المملكة. السعر للسيارة كاملة، وتعرفه قبل أن تحجز.",
  formTitle: "إلى أين وجهتك؟",
  pricing: {
    heading: "كيف تعمل الأسعار",
    items: [
      { t: "للسيارة كاملة", d: "كل سعر للسيارة لا للمقعد، وللاتجاه الواحد. أحضر العائلة والحقائب." },
      { t: "أسعار تبدأ من", d: "كل طريق يعرض سعرًا يبدأ من لكل سيارة، ونؤكد لك سعرك النهائي عبر واتساب قبل السفر." },
      { t: "المطار أو المدينة، السعر نفسه", d: "الاستلام من المطار بسعر الاستلام من المدينة نفسها. والعودة في الاتجاه المعاكس غالبًا بالسعر نفسه أيضًا." },
      { t: "في اليوم نفسه", d: "الرحلات الطويلة تُقطع دفعة واحدة، مع التوقف متى طلبت للصلاة أو الطعام أو الراحة. نعمل على مدار الساعة." },
    ],
  },
  drivers: "السائقون يتحدثون العربية والأردية.",
  faqs: [
    { question: "كم سعر التاكسي بين المدن في السعودية؟", answer: "يعتمد على الطريق والسيارة. الرحلات القصيرة مثل الدمام إلى الخبر تبدأ من 200 ريال، ومن جدة إلى مكة المكرمة من 300 ريال، ومن الرياض إلى الدمام من 550 ريالًا، ومن الرياض إلى جدة من 1,500 ريال. كل سعر للسيارة كاملة وللاتجاه الواحد، ونؤكد لك سعرك قبل السفر." },
    { question: "هل السعر للشخص أم للسيارة؟", answer: "للسيارة. سعر واحد يشمل كل من في السيارة وحقائبهم، في حدود مقاعدها." },
    { question: "كيف أحجز؟", answer: "أرسل مكان الانطلاق والوجهة والتاريخ والوقت وعدد الركاب والحقائب عبر النموذج أو واتساب، ونرد عليك بالسيارة والسعر لتؤكد الحجز." },
    { question: "هل الاستلام من المطار أغلى؟", answer: "لا. الاستلام من المطار بسعر الاستلام من المدينة نفسها، فمثلًا من مطار جدة إلى مكة المكرمة بسعر من جدة إلى مكة." },
    { question: "هل رحلة العودة بالسعر نفسه؟", answer: "غالبًا نعم. وإن اختلف السعر بين الاتجاهين في طريق ما، تذكر ذلك صفحة الطريق." },
    { question: "هل يمكننا التوقف في الطريق؟", answer: "نعم. يتوقف السائق متى طلبت للصلاة أو الطعام أو الراحة. والرحلات الطويلة تُقطع في اليوم نفسه." },
    { question: "أي سيارة أختار؟", answer: "سيدان حتى 3 ركاب، وفورتشنر حتى 5، وفان أو جي إم سي يوكن حتى 7، وهايس للمجموعات الأكبر. وليست كل السيارات متاحة في كل الطرق، وصفحة كل طريق تعرض سياراتها وأسعارها." },
    { question: "هل توصلون إلى البحرين أو قطر أو الإمارات أو الكويت؟", answer: "نعم، في الطرق المذكورة تحت «عبر الحدود». ووقت الحدود يُضاف إلى وقت القيادة، ويحتاج كل راكب إلى الوثائق المطلوبة للعبور." },
    { question: "في أي وقت يمكنكم استلامنا؟", answer: "في أي وقت. نعمل على مدار الساعة، بما في ذلك الانطلاق في آخر الليل أو الصباح الباكر." },
  ],
  cta: { heading: "اعرف سعر رحلتك بين المدن", text: "أخبرنا بالمدينتين والتاريخ والوقت وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const IC_UI_AR: typeof IC_UI = {
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة بين مدينتين في السعودية. من، إلى، التاريخ وعدد الركاب:",
  form: { serviceType: "Intercity Transfer", message: "التاريخ والوقت، عدد الركاب، الحقائب، التوقفات في الطريق" },
};
