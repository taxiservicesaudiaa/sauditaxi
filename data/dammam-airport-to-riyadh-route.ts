import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RYH_PHOTOS } from "@/data/riyadh-city-hub";
import { B2R_PHOTOS } from "@/data/bahrain-to-riyadh-route";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { MAKKAH_EXTRA_PHOTOS } from "@/data/makkah-photos";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { DMB_PHOTOS } from "@/data/dammam-airport-to-bahrain-route";

/**
 * /routes/dammam-airport-to-riyadh and its Arabic page: copy for components/routes/DmmRiyadhRouteView.tsx and the live
 * parts in components/routes/DmmRiyadhLive.tsx (rebuilt 21 Dec 2026).
 *
 * Intent: "I land at King Fahd International (DMM) and need to get to Riyadh: how far, how long, how much, what do I
 * need to know at the airport and on the road?" Angle: the traveller's four hours. A night-photo hero with a route
 * ticket; five short answers; a live arrival planner (type your landing time, see when you reach your district and
 * which prayers, the sunset and Riyadh's rush hour fall on the way); the airport guide over a photo of the terminal;
 * the road as a climbing elevation profile (38 m to 634 m) with the Ad-Dahna sands marked; live weather at three
 * points on the road; a traveller's notebook; car vs connecting flight vs train as door-to-door bars; a photo board of
 * Riyadh drop-offs; fares; return; related; FAQs. Distinct from /routes/dammam-to-riyadh (three starting points) and
 * /routes/riyadh-to-dammam (departure board, day-trip schedule).
 *
 * PRICES: data/route-vehicle-fares.ts "dammam-airport-to-riyadh": sedan 550, Toyota Fortuner 700, van 750, GMC Yukon
 *   1,000 SAR, one way for the whole car, starting prices.
 * ROUTING (OSRM, 21 Dec 2026), driving only, light traffic, from DMM (26.4689, 49.7968): central Riyadh (24.7136,
 *   46.6753) 397.1 km 228 min · KAFD 395.2 km 227 · Kingdom Centre / Olaya 398.2 km 229 · Diplomatic Quarter 406.4 km
 *   233 · King Khalid Intl Airport 391.2 km 234 · Boulevard City 397.8 km 230 · At-Turaif, Diriyah 399.5 km 230 ·
 *   Riyadh railway station 397.8 km 233 · Al Malqa 398.6 km 228 · Masmak Fort 400.6 km 233 · Riyadh Front 387.9 km
 *   219 · King Saud University 398.1 km 228 · Al Naseem (east) 385.3 km 222 · Dammam railway station 41.1 km 33 ·
 *   central Dammam 35.9 km 27. Points: OpenStreetMap Nominatim (Al Malqa and Al Naseem set by hand).
 *   Road (OSRM steps): airport access 3 km → King Fahd Road (Route 605) → Route 6466 south ≈11 km → Highway 40 joined at
 *   km 19.5 → Highway 40 to km 381 → Riyadh Eastern Ring Road → Al Urubah Road to the centre (km 397).
 *   Ad-Dahna: the route is inside OpenStreetMap's "الدهناء" natural=sand polygon from km 218.5 to km 283.2.
 *   Elevation (Open-Meteo elevation API): DMM 38 m · km 218 415 m · km 283 516 m · central Riyadh 634 m.
 * AIRPORT (Wikipedia, read 21 Dec 2026): opened 28 November 1999; 31 km north-west of downtown Dammam; operated by the
 *   Dammam Airports Company since 1 July 2017; the Passenger Terminal serves public flights (the Aramco Terminal and the
 *   Royal Terminal are separate); described as the largest airport in the world by area.
 * HIGHWAY 40 (Wikipedia): the Riyadh–Dammam section was built first, completed in 1961; numerous rest areas, almost all
 *   with a mosque. No tolls (as on /routes/riyadh-to-dammam).
 * CUSTOMS: cash, gold and other valuables worth SAR 60,000 or more must be declared on arrival (ZATCA rule).
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu; child seats on request.
 *   Not claimed (the old page did): flight tracking, meet-and-greet, free waiting, fixed prices, "4 hours" flat.
 */

export const DMR_PATH = "/routes/dammam-airport-to-riyadh";
export const DMR_REVIEWED = "2026-12-21";

export const DMR_PHOTOS = {
  night: B2R_PHOTOS.hero,
  apron: DMB_PHOTOS.hero,
  terminal: BATHA_PHOTOS.airport,
  station: RB_PHOTOS.highway,
  fuel: MAKKAH_EXTRA_PHOTOS.fuelStop,
  rings: B2R_PHOTOS.roads,
  kafd: RIYADH_PHOTOS.kafd,
  kingdom: RIYADH_PHOTOS.kingdom,
  dq: RIYADH_PHOTOS.dq,
  turaif: RIYADH_PHOTOS.turaif,
  boulevard: RYH_PHOTOS.boulevard,
  masmak: RYH_PHOTOS.masmak,
  ruh: RIYADH_PHOTOS.airport,
  skyline: RIYADH_PHOTOS.skyline,
};
export type DmrPk = keyof typeof DMR_PHOTOS;

export const DMR_PHOTOS_AR: typeof DMR_PHOTOS = {
  night: { ...DMR_PHOTOS.night, alt: "أفق الرياض عند الغسق، يظهر برج الفيصلية المضاء على اليمين وقوس برج المملكة في الوسط فوق أحياء المدينة المنخفضة", caption: "الرياض عند الغسق: برج الفيصلية وبرج المملكة" },
  apron: { ...DMR_PHOTOS.apron, alt: "مبنى الركاب في مطار الملك فهد الدولي بالدمام من ساحة الطائرات عند الفجر، واسم المطار على الواجهة وسلالم الصعود وسيارات الخدمة أمامه", caption: "مطار الملك فهد الدولي (DMM) بالدمام" },
  terminal: { ...DMR_PHOTOS.terminal, alt: "البهو الواسع في مبنى الركاب بمطار الملك فهد الدولي بالدمام، بسلالمه المتحركة وحوض الزهور", caption: "مبنى الركاب في مطار الملك فهد الدولي" },
  station: { ...DMR_PHOTOS.station, alt: "محطة خدمة مضاءة على الطريق 40 عند الغسق، بمضخات الوقود تحت مظلة طويلة ومتجر خلفها", caption: "محطة خدمة على الطريق 40 عند الغسق" },
  fuel: { ...DMR_PHOTOS.fuel, alt: "محطة وقود ومتجر مضاءان بجانب الطريق 40 عند الغسق، والساحة الأمامية خالية", caption: "استراحة على الطريق 40 عند الغسق" },
  rings: { ...DMR_PHOTOS.rings, alt: "منظر جوي عمودي لتقاطع طرق في الرياض، وسيارات على الطريق الرئيسي وجسران منحنيان يعبران فوقه", caption: "الكيلومترات الأخيرة على الطرق الدائرية والسريعة في الرياض" },
  kafd: { ...DMR_PHOTOS.kafd, alt: "أبراج مركز الملك عبدالله المالي فوق تقاطع طرق في شمال الرياض", caption: "مركز الملك عبدالله المالي (كافد)" },
  kingdom: { ...DMR_PHOTOS.kingdom, alt: "برج المملكة بقمته المقوسة فوق شارع في حي العليا بالرياض", caption: "برج المملكة في العليا بجانب طريق الملك فهد" },
  dq: { ...DMR_PHOTOS.dq, alt: "أفق الرياض عند الغسق كما يُرى عبر الأشجار من حي السفارات", caption: "أفق المدينة من حي السفارات" },
  turaif: { ...DMR_PHOTOS.turaif, alt: "أسوار وأبراج طينية مرممة في حي الطريف بالدرعية تحت سماء زرقاء", caption: "حي الطريف في الدرعية، موقع تراث عالمي لليونسكو" },
  boulevard: { ...DMR_PHOTOS.boulevard, alt: "زوار بجانب كرة أرضية عملاقة مضيئة ودوارة في بوليفارد سيتي بالرياض ليلًا", caption: "بوليفارد سيتي في موسم الرياض" },
  masmak: { ...DMR_PHOTOS.masmak, alt: "أسوار قصر المصمك الطينية وأبراج المراقبة المستديرة في وسط الرياض القديم تحت سماء زرقاء، مع العلم السعودي", caption: "قصر المصمك في وسط الرياض القديم" },
  ruh: { ...DMR_PHOTOS.ruh, alt: "سيارات على طريق المغادرة أمام مباني الصالات المقوسة في مطار الملك خالد الدولي", caption: "واجهة الصالات في مطار الملك خالد الدولي" },
  skyline: { ...DMR_PHOTOS.skyline, alt: "أفق الرياض عند الغروب، ويظهر برج المملكة وأبراج مركز الملك عبدالله المالي خلفه", caption: "الرياض عند الغروب" },
};

/* ── Live parts (planner + weather): measured numbers shared by both languages ───────────────────── */

export const DMR_POINTS = {
  dmm: { lat: 26.4689, lon: 49.7968, elev: 38 },
  dahna: { lat: 25.33, lon: 47.9, elev: 456, km: 250 },
  riyadh: { lat: 24.7136, lon: 46.6753, elev: 634 },
};

/** Elevation along the route every 10 km (Open-Meteo elevation API on the OSRM geometry, 21 Dec 2026): [km, metres]. */
export const DMR_PROFILE: [number, number][] = [[0, 38], [10, 13], [20, 7], [30, 40], [40, 30], [50, 39], [60, 88], [70, 117], [80, 199], [90, 185], [100, 168], [110, 167], [120, 172], [130, 152], [140, 246], [150, 288], [160, 336], [170, 347], [180, 352], [190, 366], [200, 376], [210, 383], [220, 417], [230, 414], [240, 459], [250, 471], [260, 491], [270, 496], [280, 515], [290, 524], [300, 560], [310, 586], [320, 639], [330, 677], [340, 679], [350, 696], [360, 638], [371, 582], [380, 626], [390, 636], [397, 634]];

/** Road milestones from DMM (km) used by the planner and the profile. */
export const DMR_KM = { highway: 19.5, dahnaIn: 218, dahnaOut: 283, riyadhEdge: 381, centre: 397 };

/** Drop-offs: measured km and minutes from DMM (light traffic). Order = planner list. */
export const DMR_DROPS = [
  { id: "centre", km: 397, min: 228 },
  { id: "kafd", km: 395, min: 227 },
  { id: "olaya", km: 398, min: 229 },
  { id: "dq", km: 406, min: 233 },
  { id: "diriyah", km: 400, min: 230 },
  { id: "boulevard", km: 398, min: 230 },
  { id: "masmak", km: 401, min: 233 },
  { id: "ruh", km: 391, min: 234 },
  { id: "front", km: 388, min: 219 },
  { id: "ksu", km: 398, min: 228 },
  { id: "station", km: 398, min: 233 },
  { id: "malqa", km: 399, min: 228 },
  { id: "naseem", km: 385, min: 222 },
] as const;
export type DmrDropId = (typeof DMR_DROPS)[number]["id"];

/* ── Copy ──────────────────────────────────────────────────────────────────────────────────────── */

export const DMR = {
  h1: "Dammam Airport to Riyadh by Private Car",
  kicker: "King Fahd International Airport (DMM) → Riyadh",
  intro:
    "You've landed at King Fahd International and Riyadh is the plan. Skip the second flight and the train station: a private car with driver takes you from the terminal to your door in the capital, about 397 km and a little under four hours west on Highway 40. From SAR 550 for the whole car.",
  summary:
    "Dammam Airport to Riyadh is about 397 km by road from King Fahd International Airport (DMM) to central Riyadh, and 385–406 km to most districts. Driving takes about 3¾–4 hours in light traffic. The car leaves the airport on King Fahd Road (Route 605) and Route 6466, joins Highway 40 after about 19 km, crosses the red sands of the Ad-Dahna and enters Riyadh on the Eastern Ring Road. A private sedan for up to 3 passengers costs from SAR 550, a Toyota Fortuner for up to 5 from SAR 700, a van for up to 7 from SAR 750 and a GMC Yukon for up to 7 from SAR 1,000, one way for the whole car. We run 24 hours a day, stop whenever you ask, and drivers speak Arabic and Urdu.",
  ticket: {
    from: { code: "DMM", name: "King Fahd International Airport" },
    to: { code: "RIYADH", name: "Your door in the capital" },
    cells: [
      { k: "By road", v: "≈397 km" },
      { k: "Driving", v: "3¾–4 h" },
      { k: "Main road", v: "Highway 40" },
      { k: "Pickups", v: "24/7" },
    ],
    priceLabel: "From",
    price: "SAR 550",
    priceNote: "Sedan · Fortuner 700 · van 750 · Yukon 1,000",
  },
  formTitle: "Get your price from DMM to Riyadh",
  answers: {
    heading: "Dammam Airport to Riyadh in five answers",
    items: [
      { q: "How far?", a: "About 397 km from the airport to central Riyadh. 385 km to east Riyadh, 406 km to the Diplomatic Quarter." },
      { q: "How long?", a: "About 3¾–4 hours of driving in light traffic. Riyadh's rush hour and your stops add to that." },
      { q: "Which road?", a: "Route 605 and Route 6466 out of the airport, then Highway 40 for about 360 km." },
      { q: "How much?", a: "Sedan from SAR 550, Fortuner 700, van 750, GMC Yukon 1,000. One way, whole car." },
      { q: "When?", a: "Any hour. Late-night landings are fine: we run 24/7." },
    ],
  },
  planner: {
    heading: "Land at DMM, and see when you'll reach Riyadh",
    intro:
      "Put in your landing time and where you're going in Riyadh. The planner works out when you'll be on Highway 40, in the Ad-Dahna sands and at your door, and which prayers, the sunset and Riyadh's rush hour fall on the way. It runs in your browser; nothing is sent.",
  },
  airport: {
    heading: "Before you walk out of King Fahd International",
    intro: "A few things I'd want to know before landing at DMM with a four-hour drive ahead.",
    facts: [
      { k: "Opened", v: "28 November 1999" },
      { k: "Where", v: "31 km north-west of downtown Dammam" },
      { k: "Run by", v: "Dammam Airports Company" },
      { k: "Size", v: "Called the largest airport in the world by area; most of it is open desert" },
    ],
    terminalNote:
      "Public flights use the Passenger Terminal. The Aramco Terminal and the Royal Terminal are separate buildings, so check your arrival is at the Passenger Terminal before you share it with us.",
    noCity:
      "You don't need to go into Dammam. The airport sits north-west of the city, and the car heads straight out to Highway 40, about 19 km away.",
    tips: [
      { title: "Switch your phone on at the belt", text: "Message us on WhatsApp once you have your bags. A location pin or a photo of where you're standing saves a phone call." },
      { title: "The pickup point is agreed in writing", text: "We confirm the meeting point, the car and the price with you when you book, so you know exactly where to walk." },
      { title: "Slow at passport control?", text: "Send us a message if the queue or the bags are taking a while, so we can work the pickup out with you." },
      { title: "SAR 60,000 or more? Declare it", text: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to customs on arrival." },
      { title: "Medicines in your hand luggage", text: "Keep prescriptions with any personal medicines. Some medicines are controlled in Saudi Arabia, so check before you fly." },
      { title: "Four hours ahead: get ready", text: "Use the restroom and buy water before you leave the terminal. The first rest area is out on Highway 40." },
    ],
  },
  road: {
    heading: "The road climbs 600 metres to Riyadh",
    intro:
      "The airport is 38 m above sea level and central Riyadh is 634 m. The climb is so gradual you won't feel it, but the land changes: the coastal plain, the red dunes of the Ad-Dahna, then the plateau around the capital.",
    stops: [
      { km: 0, name: "King Fahd International Airport", text: "Out of the airport on King Fahd Road (Route 605), then south on Route 6466." },
      { km: 19.5, name: "Onto Highway 40", text: "West on the Riyadh–Dammam expressway. You'll stay on it for about 360 km." },
      { km: 218, name: "Into the Ad-Dahna", text: "A long belt of red sand dunes that curves through the middle of the country. About 65 km of it here." },
      { km: 283, name: "Out of the sands", text: "Flatter ground again, rising slowly towards Riyadh." },
      { km: 381, name: "Riyadh's Eastern Ring Road", text: "Off Highway 40 and onto the city's ring roads to your district." },
      { km: 397, name: "Central Riyadh", text: "Your door, wherever it is in the city." },
    ],
    facts: [
      "The Riyadh–Dammam section of Highway 40 was the first part of the highway to be built, finished in 1961.",
      "There are rest areas along the way, almost all with a mosque. The driver stops whenever you ask.",
      "The highest point, close to 700 m, comes about 45 km before Riyadh. Then the road dips slightly into the city.",
      "There are no tolls.",
    ],
  },
  weather: {
    heading: "Weather along the road, right now",
    intro: "The airport, the Ad-Dahna and Riyadh can feel like three different places on the same afternoon. Live readings, updated every time you open the page.",
    seasons: [
      { t: "Summer (Jun–Sep)", d: "Inland afternoons often pass 40°C and the coast is humid. Keep water with you." },
      { t: "Winter (Dec–Feb)", d: "Mild days and cool nights, sometimes cold in the desert. Bring a layer for a night drive." },
      { t: "Windy days", d: "Strong wind can lift dust over the open desert and lower visibility. The driver slows down." },
    ],
  },
  notes: {
    heading: "A traveller's notes for the four hours",
    intro: "The small things that make a long drive easier, from people who have done it.",
    items: [
      { title: "Have your address in Arabic", text: "Drivers speak Arabic and Urdu. A map pin, or your hotel's name in Arabic, is the quickest way to agree where you're going." },
      { title: "Passport or iqama within reach", text: "Keep your ID in your hand luggage, not in the boot. Highways can have checkpoints." },
      { title: "The afternoon sun is ahead of you", text: "Driving west in the afternoon, the sun sits low in front of the car for the last stretch. Keep sunglasses handy." },
      { title: "Bring a power bank", text: "Four hours of maps and messages drain a phone. Keep a charger cable in your hand luggage too." },
      { title: "Plan your stops", text: "Prayer, coffee, a stretch: tell the driver when you want to stop, and the car pulls in at the next rest area." },
      { title: "Riyadh's rush hour", text: "Landing so you reach Riyadh on a weekday afternoon? The city's roads are busiest in the morning and late afternoon. Allow extra time." },
      { title: "In Ramadan", text: "Roads get busy in the hour before iftar. If you want to break your fast on the road, tell us and the driver will stop." },
      { title: "Children", text: "Child seats can be requested. Tell us how many and the children's ages so we can confirm." },
    ],
  },
  compare: {
    heading: "Car, connecting flight or train?",
    intro: "From the moment you clear arrivals at DMM to the moment you're at an address in central Riyadh. Rough door-to-door figures.",
    rows: [
      {
        mode: "Private car",
        total: "About 4 hours",
        parts: [{ label: "Terminal to your door", min: 235, tone: "brass" }],
        note: "One car for everyone and the bags. You leave when you're ready.",
        best: true,
      },
      {
        mode: "Connecting flight",
        total: "Often 4–5 hours",
        parts: [
          { label: "Check in again and wait", min: 120, tone: "mid" },
          { label: "About 1 h 10 in the air", min: 70, tone: "mid2" },
          { label: "Bags and about 35 km into Riyadh", min: 75, tone: "mid" },
        ],
        note: "A second ticket per person, a second security check, and your bags under the airline's rules.",
        best: false,
      },
      {
        mode: "Train",
        total: "About 6 hours",
        parts: [
          { label: "41 km to Dammam station", min: 35, tone: "mid" },
          { label: "Wait for a departure", min: 45, tone: "mid2" },
          { label: "About 4 h 10–4 h 25 by train", min: 255, tone: "mid" },
          { label: "Station to your door", min: 30, tone: "mid2" },
        ],
        note: "Comfortable if a departure suits you. A ticket for each person, and a car at both ends.",
        best: false,
      },
    ],
    footnote: "Flight and train times vary: check with the airline or the train operator. Waiting times depend on the timetable.",
  },
  drops: {
    heading: "Where in Riyadh are you going?",
    intro: "Road distance and driving time from the airport, measured for this page in light traffic.",
    featured: [
      { id: "kafd", name: "King Abdullah Financial District", text: "Towers, offices and the KAFD metro station", photo: "kafd" as DmrPk },
      { id: "olaya", name: "Olaya and the Kingdom Centre", text: "Hotels, malls and offices along King Fahd Road", photo: "kingdom" as DmrPk },
      { id: "dq", name: "Diplomatic Quarter", text: "Embassies and homes in the west of the city", photo: "dq" as DmrPk },
      { id: "diriyah", name: "Diriyah and At-Turaif", text: "The UNESCO-listed old capital", photo: "turaif" as DmrPk },
      { id: "boulevard", name: "Boulevard City", text: "Riyadh Season events in the north-west", photo: "boulevard" as DmrPk },
      { id: "masmak", name: "Old centre and Masmak Fort", text: "Al Dirah, the souqs and the fort", photo: "masmak" as DmrPk },
    ],
    more: [
      { id: "ruh", name: "King Khalid International Airport" },
      { id: "front", name: "Riyadh Front" },
      { id: "naseem", name: "East Riyadh (Al Naseem)" },
      { id: "ksu", name: "King Saud University" },
      { id: "station", name: "Riyadh railway station" },
      { id: "malqa", name: "North Riyadh (Al Malqa)" },
    ],
    note: "East Riyadh and Riyadh Front are closest, because Highway 40 comes into the city on that side.",
  },
  askCars: "More than 7 people, or a lot of luggage? Send us the details on WhatsApp and we'll suggest a car.",
  back: {
    heading: "Flying out of Dammam later?",
    text: "Book Riyadh to Dammam for the ride back to King Fahd International, about 399 km from central Riyadh. Send your flight time and we'll set the pickup with you.",
    link: { href: "/routes/riyadh-to-dammam", label: "Riyadh to Dammam" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/dammam-to-riyadh", label: "Dammam to Riyadh", text: "Starting from an address in Dammam, Khobar or Dhahran", photo: "station" as DmrPk },
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers", text: "Every ride from King Fahd International", photo: "terminal" as DmrPk },
      { href: "/taxi-service/riyadh", label: "Taxi in Riyadh", text: "Rides around the capital once you're there", photo: "skyline" as DmrPk },
      { href: "/routes/khobar-to-riyadh", label: "Khobar to Riyadh", text: "From the Corniche to the capital", photo: "rings" as DmrPk },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-khobar", label: "Dammam Airport to Khobar" },
      { href: "/routes/dammam-airport-to-jubail", label: "Dammam Airport to Jubail" },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, landing date and time, and your address in Riyadh." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car, the pickup point and the price, from SAR 550." },
    { title: "Land and ride", text: "Terminal to your door, stops whenever you ask. Drivers speak Arabic and Urdu." },
  ],
  cta: { heading: "Book Your Dammam Airport to Riyadh Car", text: "Send your flight number, landing time, your address in Riyadh, and how many passengers and bags. We reply with your car and price." },
};

export const DMR_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam Airport to Riyadh?", answer: "A private sedan for up to 3 passengers starts from SAR 550, a Toyota Fortuner for up to 5 from SAR 700, a van for up to 7 from SAR 750 and a GMC Yukon for up to 7 from SAR 1,000, one way for the whole car. We confirm your exact price before you travel." },
  { question: "How far is Riyadh from Dammam Airport?", answer: "About 397 km by road from King Fahd International Airport to central Riyadh. Most districts are 385–406 km away: east Riyadh is closest, the Diplomatic Quarter furthest." },
  { question: "How long is the drive from Dammam Airport to Riyadh?", answer: "About 3¾–4 hours of driving in light traffic. Allow more if you reach Riyadh in the weekday rush hour or want stops." },
  { question: "Is the price per person?", answer: "No. The price is for the car, so everyone travelling together pays one price, as long as all the passengers and bags fit." },
  { question: "Do we have to go into Dammam first?", answer: "No. The airport is 31 km north-west of downtown Dammam, and the car goes straight out on Route 605 and Route 6466 to join Highway 40 after about 19 km." },
  { question: "Which road does the driver take?", answer: "Highway 40, the Riyadh–Dammam expressway, for about 360 km. It crosses the Ad-Dahna sand belt and enters Riyadh on the Eastern Ring Road." },
  { question: "Is a car better than a connecting flight to Riyadh?", answer: "Door to door they are often close. The flight is about 1 hour 10 minutes in the air, but you check in again, wait, and then travel about 35 km from King Khalid International into the city. The car takes about 4 hours from the terminal to your door, for one price for the whole group." },
  { question: "What about the train?", answer: "The train leaves from Dammam railway station, about 41 km from the airport, and takes about 4 hours 10 minutes to 4 hours 25 minutes to Riyadh. With the transfers at both ends it usually comes to around six hours." },
  { question: "My flight lands in the middle of the night. Is that a problem?", answer: "No. We run 24 hours a day. Send your landing time when you book." },
  { question: "Where do I meet the driver at the airport?", answer: "The meeting point is agreed with you in writing when you book. Message us on WhatsApp once you have your bags." },
  { question: "Will the driver stop on the way?", answer: "Yes, whenever you ask, for prayer, food or rest. There are rest areas along Highway 40, almost all with a mosque." },
  { question: "Are there tolls between Dammam and Riyadh?", answer: "No. There are no tolls on Highway 40." },
  { question: "Can you drop me at King Khalid International Airport in Riyadh?", answer: "Yes. It's about 391 km from Dammam Airport, around 3 hours 55 minutes of driving. Allow plenty of time before your flight." },
  { question: "Can I request child seats?", answer: "Yes. Tell us how many you need and the children's ages so we can confirm." },
  { question: "What languages do the drivers speak?", answer: "Arabic and Urdu. Having your Riyadh address as a map pin or in Arabic helps." },
  { question: "Can I book the trip back to Dammam Airport?", answer: "Yes. Book Riyadh to Dammam and give your flight time; King Fahd International is about 399 km from central Riyadh." },
];

export const DMR_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam Airport (DMM) to Riyadh. My flight, landing time and address in Riyadh:",
  waLabel: "Prefer WhatsApp?",
  k: { answers: "Quick answers", planner: "Arrival planner", airport: "At the airport", road: "The road", weather: "Live weather", notes: "Travel notes", compare: "Your options", drops: "Drop-offs", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam Airport to Riyadh questions",
  kmUnit: "km",
  mUnit: "m",
  minUnit: (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Airport Transfer", route: "Dammam Airport to Riyadh", pickup: "King Fahd International Airport (DMM)", dropoff: "Riyadh", message: "Flight number and landing time, address in Riyadh, passengers, bags, child seats" },
};

/* ── Live UI strings (passed to the client component, plain data only) ──────────────────────────── */

export const DMR_LIVE = {
  en: {
    landing: "Landing date and time",
    exit: "Time to get out of the terminal",
    exits: [
      { v: 30, l: "Quick: hand luggage only (about 30 min)" },
      { v: 60, l: "Usual: checked bags (about 1 hour)" },
      { v: 90, l: "Busy: long queues (about 1½ hours)" },
    ],
    dest: "Going to",
    stops: "Stops on the way",
    stopOpts: [
      { v: 0, l: "No stop" },
      { v: 20, l: "One short stop (20 min)" },
      { v: 45, l: "A longer break (45 min)" },
    ],
    drops: {
      centre: "Central Riyadh", kafd: "KAFD", olaya: "Olaya / Kingdom Centre", dq: "Diplomatic Quarter", diriyah: "Diriyah (At-Turaif)",
      boulevard: "Boulevard City", masmak: "Old centre (Masmak)", ruh: "King Khalid Intl Airport", front: "Riyadh Front", ksu: "King Saud University",
      station: "Riyadh railway station", malqa: "North Riyadh (Al Malqa)", naseem: "East Riyadh (Al Naseem)",
    },
    steps: { land: "You land at DMM", leave: "Car leaves the airport", hw: "On Highway 40", dIn: "Into the Ad-Dahna sands", dOut: "Out of the sands", edge: "Riyadh's Eastern Ring Road", arrive: "At your door" },
    km: "km",
    summary: "Land {land}, at your door around {arrive}.",
    total: "{h} from landing to your door",
    onTheWay: "On the way",
    prayerAt: "{p} around {t}",
    prayerWhere: { airport: "while you're still at the airport", road: "near km {km} on Highway 40", city: "as you reach Riyadh" },
    sunset: "Sunset around {t}. Heading west, the sun is low in front of you in the last hour before it.",
    rush: "You reach Riyadh in the weekday rush hour. Allow extra time for the last few kilometres.",
    friday: "It's Friday: the Jumu'ah prayer is at midday. Tell the driver if you'd like to stop for it.",
    ramadan: "It's Ramadan: Maghrib is iftar. Roads are busy in the hour before it.",
    night: "You arrive in the small hours. We run 24/7; let your hotel know you're checking in late.",
    nothing: "No prayer times fall during the drive.",
    nextDay: "next day",
    when: "Your timeline",
    landTime: "Landing time",
    landDate: "Date",
    disclaimer: "Estimates for light traffic, from times measured on this route. Prayer times use the Umm al-Qura method and are worked out for where the car is at the time.",
    prayers: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha", jumuah: "Jumu'ah" },
    wx: {
      points: { dmm: "Dammam Airport", dahna: "Ad-Dahna (km 250)", riyadh: "Riyadh" },
      feels: "Feels like", gusts: "Gusts", vis: "Visibility", hum: "Humidity", today: "Today", elev: "Elevation",
      loading: "Loading the live weather…",
      failed: "The live weather couldn't load right now. The seasonal notes below still apply.",
      ok: "Good conditions for the drive.",
      dust: "Strong gusts over the open desert. Dust can lower visibility; the driver will slow down.",
      haze: "Visibility is reduced somewhere on the road. Expect a slower drive.",
      heat: "Very hot. Keep water with you, and limit time outside at stops.",
      rain: "Rain on the road. Desert roads can be slippery and flood in low spots.",
      fog: "Fog near the coast. It usually lifts after sunrise.",
      cold: "A cold night in the desert. Bring a jacket for the stops.",
      source: "Live data: Open-Meteo.",
      kmh: "km/h",
      m: "m",
      codes: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", showers: "Showers", storm: "Thunderstorm", other: "Mixed" },
      days: ["Today", "Tomorrow", "Day after"],
    },
  },
  ar: {
    landing: "تاريخ الهبوط ووقته",
    exit: "وقت الخروج من صالة الوصول",
    exits: [
      { v: 30, l: "سريع: حقيبة يد فقط (نحو 30 دقيقة)" },
      { v: 60, l: "معتاد: مع حقائب مشحونة (نحو ساعة)" },
      { v: 90, l: "مزدحم: طوابير طويلة (نحو ساعة ونصف)" },
    ],
    dest: "الوجهة",
    stops: "التوقف في الطريق",
    stopOpts: [
      { v: 0, l: "بدون توقف" },
      { v: 20, l: "توقف قصير (20 دقيقة)" },
      { v: 45, l: "استراحة أطول (45 دقيقة)" },
    ],
    drops: {
      centre: "وسط الرياض", kafd: "مركز الملك عبدالله المالي", olaya: "العليا / برج المملكة", dq: "حي السفارات", diriyah: "الدرعية (الطريف)",
      boulevard: "بوليفارد سيتي", masmak: "وسط الرياض القديم (المصمك)", ruh: "مطار الملك خالد الدولي", front: "واجهة الرياض", ksu: "جامعة الملك سعود",
      station: "محطة قطار الرياض", malqa: "شمال الرياض (الملقا)", naseem: "شرق الرياض (النسيم)",
    },
    steps: { land: "تهبط في مطار الدمام", leave: "السيارة تغادر المطار", hw: "على الطريق 40", dIn: "دخول رمال الدهناء", dOut: "الخروج من الرمال", edge: "الطريق الدائري الشرقي في الرياض", arrive: "عند بابك" },
    km: "كم",
    summary: "تهبط {land}، وتصل إلى بابك نحو {arrive}.",
    total: "{h} من الهبوط إلى بابك",
    onTheWay: "في الطريق",
    prayerAt: "{p} نحو {t}",
    prayerWhere: { airport: "وأنت ما زلت في المطار", road: "قرب الكيلومتر {km} على الطريق 40", city: "عند وصولك إلى الرياض" },
    sunset: "الغروب نحو {t}. وأنت متجه غربًا تكون الشمس منخفضة أمامك في الساعة التي تسبقه.",
    rush: "تصل إلى الرياض في ذروة الزحام في يوم عمل. احسب وقتًا إضافيًا للكيلومترات الأخيرة.",
    friday: "اليوم الجمعة: صلاة الجمعة وقت الظهر. أخبر السائق إن أردت التوقف لها.",
    ramadan: "نحن في رمضان: المغرب موعد الإفطار، والطرق مزدحمة في الساعة التي تسبقه.",
    night: "تصل في ساعات الفجر الأولى. نعمل على مدار الساعة؛ أخبر فندقك بأنك ستصل متأخرًا.",
    nothing: "لا يحين وقت أي صلاة أثناء الرحلة.",
    nextDay: "اليوم التالي",
    when: "جدولك الزمني",
    landTime: "وقت الهبوط",
    landDate: "التاريخ",
    disclaimer: "تقديرات في حركة سير خفيفة، مبنية على أوقات قسناها لهذا الطريق. أوقات الصلاة بطريقة أم القرى، ومحسوبة لموقع السيارة في ذلك الوقت.",
    prayers: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء", jumuah: "الجمعة" },
    wx: {
      points: { dmm: "مطار الدمام", dahna: "الدهناء (الكيلومتر 250)", riyadh: "الرياض" },
      feels: "المحسوسة", gusts: "الهبات", vis: "مدى الرؤية", hum: "الرطوبة", today: "اليوم", elev: "الارتفاع",
      loading: "جارٍ تحميل الطقس المباشر…",
      failed: "تعذر تحميل الطقس المباشر الآن. الملاحظات الموسمية أدناه تبقى صالحة.",
      ok: "أجواء مناسبة للرحلة.",
      dust: "هبات قوية فوق الصحراء المفتوحة. قد يقلل الغبار مدى الرؤية، وسيخفف السائق السرعة.",
      haze: "مدى الرؤية منخفض في جزء من الطريق. توقع رحلة أبطأ.",
      heat: "حرارة شديدة. احمل الماء معك، وقلل وقتك خارج السيارة في التوقفات.",
      rain: "أمطار على الطريق. قد تكون الطرق الصحراوية زلقة وتتجمع المياه في المنخفضات.",
      fog: "ضباب قرب الساحل، وعادة ما ينقشع بعد الشروق.",
      cold: "ليلة باردة في الصحراء. أحضر سترة للتوقفات.",
      source: "بيانات مباشرة: Open-Meteo.",
      kmh: "كم/س",
      m: "م",
      codes: { clear: "صافٍ", partly: "غائم جزئيًا", cloudy: "غائم", fog: "ضباب", drizzle: "رذاذ", rain: "مطر", showers: "زخات", storm: "عاصفة رعدية", other: "متقلب" },
      days: ["اليوم", "غدًا", "بعد غد"],
    },
  },
};
export type DmrLiveText = (typeof DMR_LIVE)["en"];

export const DMR_UI_AR: typeof DMR_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الدمام إلى الرياض. رقم رحلتي وموعد الهبوط وعنواني في الرياض:",
  waLabel: "تفضّل واتساب؟",
  k: { answers: "إجابات سريعة", planner: "مخطط الوصول", airport: "في المطار", road: "الطريق", weather: "الطقس المباشر", notes: "ملاحظات السفر", compare: "خياراتك", drops: "نقاط الوصول", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الدمام إلى الرياض",
  kmUnit: "كم",
  mUnit: "م",
  minUnit: (m: number) => `${Math.floor(m / 60)} س ${String(m % 60).padStart(2, "0")} د`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "نقل من المطار", route: "Dammam Airport to Riyadh", pickup: "King Fahd International Airport (DMM)", dropoff: "Riyadh", message: "رقم الرحلة وموعد الهبوط، عنوانك في الرياض، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const DMR_AR: typeof DMR = {
  h1: "من مطار الدمام إلى الرياض بسيارة خاصة",
  kicker: "مطار الملك فهد الدولي (DMM) ← الرياض",
  intro:
    "هبطت في مطار الملك فهد الدولي ووجهتك الرياض؟ استغنِ عن الرحلة الجوية الثانية وعن محطة القطار: سيارة خاصة مع سائق تنقلك من صالة الوصول إلى بابك في العاصمة، نحو 397 كم وأقل بقليل من أربع ساعات غربًا على الطريق 40. من 550 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الدمام إلى الرياض نحو 397 كم بالطريق من مطار الملك فهد الدولي (DMM) إلى وسط الرياض، و385 إلى 406 كم إلى معظم الأحياء. تستغرق القيادة نحو 3 ساعات و45 دقيقة إلى 4 ساعات في حركة سير خفيفة. تخرج السيارة من المطار على طريق الملك فهد (الطريق 605) ثم الطريق 6466، وتدخل الطريق 40 بعد نحو 19 كم، وتعبر رمال الدهناء الحمراء، ثم تدخل الرياض من الطريق الدائري الشرقي. سعر السيدان الخاصة (حتى 3 ركاب) من 550 ريالًا، وتويوتا فورتشنر (حتى 5 ركاب) من 700 ريال، والفان (حتى 7 ركاب) من 750 ريالًا، وجي إم سي يوكن (حتى 7 ركاب) من 1,000 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  ticket: {
    from: { code: "DMM", name: "مطار الملك فهد الدولي" },
    to: { code: "RIYADH", name: "بابك في العاصمة" },
    cells: [
      { k: "بالطريق", v: "نحو 397 كم" },
      { k: "القيادة", v: "3 س 45 د إلى 4 س" },
      { k: "الطريق الرئيسي", v: "الطريق 40" },
      { k: "الاستلام", v: "على مدار الساعة" },
    ],
    priceLabel: "من",
    price: "550 ريالًا",
    priceNote: "سيدان · فورتشنر 700 · فان 750 · يوكن 1,000",
  },
  formTitle: "اعرف سعر رحلتك من مطار الدمام إلى الرياض",
  answers: {
    heading: "من مطار الدمام إلى الرياض في خمس إجابات",
    items: [
      { q: "كم المسافة؟", a: "نحو 397 كم من المطار إلى وسط الرياض. 385 كم إلى شرق الرياض، و406 كم إلى حي السفارات." },
      { q: "كم المدة؟", a: "نحو 3 ساعات و45 دقيقة إلى 4 ساعات من القيادة في حركة سير خفيفة. وزحام الرياض والتوقفات تزيد ذلك." },
      { q: "أي طريق؟", a: "الطريق 605 ثم الطريق 6466 للخروج من المطار، ثم الطريق 40 نحو 360 كم." },
      { q: "كم السعر؟", a: "السيدان من 550 ريالًا، فورتشنر 700، فان 750، جي إم سي يوكن 1,000. للاتجاه الواحد وللسيارة كاملة." },
      { q: "متى؟", a: "في أي ساعة. الهبوط في آخر الليل لا مشكلة فيه: نعمل على مدار الساعة." },
    ],
  },
  planner: {
    heading: "تهبط في مطار الدمام، فمتى تصل إلى الرياض؟",
    intro:
      "أدخل موعد هبوطك ووجهتك في الرياض. يحسب المخطط متى تكون على الطريق 40، ومتى تعبر رمال الدهناء، ومتى تصل إلى بابك، وأي الصلوات والغروب وزحام الرياض تصادفك في الطريق. يعمل في متصفحك ولا يُرسل شيئًا.",
  },
  airport: {
    heading: "قبل أن تخرج من مطار الملك فهد الدولي",
    intro: "أمور كنت سأود معرفتها قبل الهبوط في مطار الدمام وأمامي أربع ساعات من القيادة.",
    facts: [
      { k: "الافتتاح", v: "28 نوفمبر 1999" },
      { k: "الموقع", v: "31 كم شمال غرب وسط الدمام" },
      { k: "التشغيل", v: "شركة مطارات الدمام" },
      { k: "المساحة", v: "يوصف بأنه أكبر مطار في العالم مساحةً، ومعظمه صحراء مفتوحة" },
    ],
    terminalNote:
      "تستخدم الرحلات العامة مبنى الركاب. أما صالة أرامكو والصالة الملكية فمبنيان منفصلان، لذا تأكد أن وصولك إلى مبنى الركاب قبل أن ترسله لنا.",
    noCity:
      "لا داعي للدخول إلى الدمام. يقع المطار شمال غرب المدينة، وتتجه السيارة مباشرة إلى الطريق 40 على بعد نحو 19 كم.",
    tips: [
      { title: "شغّل هاتفك عند سير الحقائب", text: "راسلنا عبر واتساب عندما تستلم حقائبك. رابط موقعك أو صورة للمكان الذي تقف فيه يغنيان عن مكالمة." },
      { title: "نقطة الاستلام متفق عليها كتابيًا", text: "نؤكد معك نقطة اللقاء والسيارة والسعر عند الحجز، فتعرف تمامًا إلى أين تتجه." },
      { title: "تأخرت في الجوازات؟", text: "أرسل لنا رسالة إن طال الطابور أو تأخرت الحقائب، لننسق الاستلام معك." },
      { title: "60,000 ريال أو أكثر؟ أفصح عنها", text: "النقد والذهب والمقتنيات الثمينة بقيمة 60,000 ريال أو أكثر يجب الإفصاح عنها للجمارك عند الوصول." },
      { title: "الأدوية في حقيبة اليد", text: "احتفظ بالوصفات الطبية مع أدويتك الشخصية. بعض الأدوية مقيدة في السعودية، فتحقق قبل السفر." },
      { title: "أمامك أربع ساعات: استعد", text: "استخدم دورة المياه واشترِ الماء قبل مغادرة الصالة. أول استراحة على الطريق 40." },
    ],
  },
  road: {
    heading: "الطريق يرتفع 600 متر حتى الرياض",
    intro:
      "يرتفع المطار 38 مترًا عن سطح البحر، ووسط الرياض 634 مترًا. الصعود تدريجي لدرجة أنك لن تشعر به، لكن الأرض تتغير: السهل الساحلي، ثم كثبان الدهناء الحمراء، ثم الهضبة حول العاصمة.",
    stops: [
      { km: 0, name: "مطار الملك فهد الدولي", text: "الخروج من المطار على طريق الملك فهد (الطريق 605)، ثم جنوبًا على الطريق 6466." },
      { km: 19.5, name: "الدخول إلى الطريق 40", text: "غربًا على طريق الرياض الدمام السريع، وتبقى عليه نحو 360 كم." },
      { km: 218, name: "دخول الدهناء", text: "حزام طويل من الكثبان الرملية الحمراء يمتد عبر وسط المملكة. نحو 65 كم منه هنا." },
      { km: 283, name: "الخروج من الرمال", text: "أرض أكثر استواءً من جديد، ترتفع ببطء نحو الرياض." },
      { km: 381, name: "الطريق الدائري الشرقي في الرياض", text: "الخروج من الطريق 40 إلى الطرق الدائرية نحو حيّك." },
      { km: 397, name: "وسط الرياض", text: "بابك، أينما كان في المدينة." },
    ],
    facts: [
      "كان قسم الرياض الدمام أول جزء يُبنى من الطريق 40، واكتمل عام 1961.",
      "توجد استراحات على طول الطريق، ومعظمها فيها مسجد. ويتوقف السائق متى طلبت.",
      "أعلى نقطة، نحو 700 متر، تأتي قبل الرياض بنحو 45 كم، ثم ينخفض الطريق قليلًا عند دخول المدينة.",
      "لا توجد رسوم عبور.",
    ],
  },
  weather: {
    heading: "الطقس على الطريق الآن",
    intro: "قد يبدو المطار والدهناء والرياض كأنها ثلاثة أماكن مختلفة في العصر نفسه. قراءات مباشرة تتحدث في كل مرة تفتح فيها الصفحة.",
    seasons: [
      { t: "الصيف (يونيو–سبتمبر)", d: "كثيرًا ما تتجاوز الحرارة 40 درجة بعد الظهر في الداخل، والساحل رطب. احمل الماء معك." },
      { t: "الشتاء (ديسمبر–فبراير)", d: "نهار معتدل وليالٍ باردة، وأحيانًا شديدة البرودة في الصحراء. أحضر سترة لرحلة الليل." },
      { t: "الأيام العاصفة", d: "قد تثير الرياح القوية الغبار فوق الصحراء المفتوحة وتقلل الرؤية، فيخفف السائق السرعة." },
    ],
  },
  notes: {
    heading: "ملاحظات مسافر للساعات الأربع",
    intro: "تفاصيل صغيرة تجعل الرحلة الطويلة أسهل، ممن قطعوها من قبل.",
    items: [
      { title: "جهّز عنوانك بالعربية", text: "السائقون يتحدثون العربية والأردية. رابط الموقع أو اسم فندقك بالعربية أسرع طريقة للاتفاق على الوجهة." },
      { title: "الجواز أو الإقامة في متناول يدك", text: "احتفظ بهويتك في حقيبة اليد لا في صندوق السيارة، فقد توجد نقاط تفتيش على الطرق السريعة." },
      { title: "شمس العصر أمامك", text: "وأنت متجه غربًا بعد الظهر تكون الشمس منخفضة أمام السيارة في الجزء الأخير. أبقِ نظارتك الشمسية في متناولك." },
      { title: "أحضر شاحنًا متنقلًا", text: "أربع ساعات من الخرائط والرسائل تستنزف الهاتف. واحتفظ بسلك الشحن في حقيبة اليد أيضًا." },
      { title: "خطط لتوقفاتك", text: "صلاة أو قهوة أو استراحة: أخبر السائق متى تريد التوقف، فيقف في أقرب استراحة." },
      { title: "زحام الرياض", text: "ستصل إلى الرياض بعد ظهر يوم عمل؟ تكون الطرق في أشد زحامها صباحًا وآخر العصر. احسب وقتًا إضافيًا." },
      { title: "في رمضان", text: "تزدحم الطرق في الساعة التي تسبق الإفطار. إن أردت الإفطار في الطريق فأخبرنا، وسيتوقف السائق." },
      { title: "الأطفال", text: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
    ],
  },
  compare: {
    heading: "سيارة أم رحلة جوية أم قطار؟",
    intro: "من لحظة خروجك من صالة الوصول في مطار الدمام إلى لحظة وصولك إلى عنوان في وسط الرياض. أرقام تقريبية من الباب إلى الباب.",
    rows: [
      {
        mode: "سيارة خاصة",
        total: "نحو 4 ساعات",
        parts: [{ label: "من الصالة إلى بابك", min: 235, tone: "brass" }],
        note: "سيارة واحدة للجميع وللحقائب، وتنطلق متى كنت جاهزًا.",
        best: true,
      },
      {
        mode: "رحلة جوية ثانية",
        total: "غالبًا 4 إلى 5 ساعات",
        parts: [
          { label: "إنهاء الإجراءات من جديد والانتظار", min: 120, tone: "mid" },
          { label: "نحو ساعة و10 دقائق في الجو", min: 70, tone: "mid2" },
          { label: "الحقائب ونحو 35 كم إلى الرياض", min: 75, tone: "mid" },
        ],
        note: "تذكرة ثانية لكل شخص، وتفتيش أمني ثانٍ، وحقائبك وفق قواعد شركة الطيران.",
        best: false,
      },
      {
        mode: "القطار",
        total: "نحو 6 ساعات",
        parts: [
          { label: "41 كم إلى محطة الدمام", min: 35, tone: "mid" },
          { label: "انتظار موعد الرحلة", min: 45, tone: "mid2" },
          { label: "نحو 4 س 10 د إلى 4 س 25 د بالقطار", min: 255, tone: "mid" },
          { label: "من المحطة إلى بابك", min: 30, tone: "mid2" },
        ],
        note: "مريح إن ناسبك موعد الرحلة. تذكرة لكل شخص، وسيارة في الطرفين.",
        best: false,
      },
    ],
    footnote: "تختلف مواعيد الطيران والقطار: تحقق منها مع شركة الطيران أو مشغل القطار. وأوقات الانتظار تعتمد على الجدول.",
  },
  drops: {
    heading: "إلى أين في الرياض؟",
    intro: "المسافة بالطريق ووقت القيادة من المطار، قسناها لهذه الصفحة في حركة سير خفيفة.",
    featured: [
      { id: "kafd", name: "مركز الملك عبدالله المالي", text: "أبراج ومكاتب ومحطة مترو كافد", photo: "kafd" },
      { id: "olaya", name: "العليا وبرج المملكة", text: "فنادق ومراكز تسوق ومكاتب على طريق الملك فهد", photo: "kingdom" },
      { id: "dq", name: "حي السفارات", text: "السفارات والمساكن غرب المدينة", photo: "dq" },
      { id: "diriyah", name: "الدرعية والطريف", text: "العاصمة القديمة المسجلة في اليونسكو", photo: "turaif" },
      { id: "boulevard", name: "بوليفارد سيتي", text: "فعاليات موسم الرياض في الشمال الغربي", photo: "boulevard" },
      { id: "masmak", name: "وسط الرياض القديم وقصر المصمك", text: "الديرة والأسواق والقصر", photo: "masmak" },
    ],
    more: [
      { id: "ruh", name: "مطار الملك خالد الدولي" },
      { id: "front", name: "واجهة الرياض" },
      { id: "naseem", name: "شرق الرياض (النسيم)" },
      { id: "ksu", name: "جامعة الملك سعود" },
      { id: "station", name: "محطة قطار الرياض" },
      { id: "malqa", name: "شمال الرياض (الملقا)" },
    ],
    note: "شرق الرياض وواجهة الرياض هما الأقرب، لأن الطريق 40 يدخل المدينة من تلك الجهة.",
  },
  askCars: "أكثر من 7 أشخاص، أو حقائب كثيرة؟ أرسل لنا التفاصيل عبر واتساب ونقترح عليك السيارة المناسبة.",
  back: {
    heading: "ستسافر من الدمام لاحقًا؟",
    text: "احجز من الرياض إلى الدمام لرحلة العودة إلى مطار الملك فهد الدولي، على بعد نحو 399 كم من وسط الرياض. أرسل موعد رحلتك ونحدد معك وقت الاستلام.",
    link: { href: "/routes/riyadh-to-dammam", label: "من الرياض إلى الدمام" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/dammam-to-riyadh", label: "من الدمام إلى الرياض", text: "انطلاقًا من عنوان في الدمام أو الخبر أو الظهران", photo: "station" },
      { href: "/airport-transfer/dammam-airport", label: "التوصيل من وإلى مطار الدمام", text: "كل الرحلات من مطار الملك فهد الدولي", photo: "terminal" },
      { href: "/taxi-service/riyadh", label: "تاكسي الرياض", text: "مشاوير داخل العاصمة بعد وصولك", photo: "skyline" },
      { href: "/routes/khobar-to-riyadh", label: "من الخبر إلى الرياض", text: "من الكورنيش إلى العاصمة", photo: "rings" },
    ],
    chips: [
      { href: "/routes/dammam-airport-to-khobar", label: "من مطار الدمام إلى الخبر" },
      { href: "/routes/dammam-airport-to-jubail", label: "من مطار الدمام إلى الجبيل" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة وتاريخ الهبوط ووقته، وعنوانك في الرياض." },
    { title: "من المسافرون", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ونقطة الاستلام والسعر، من 550 ريالًا." },
    { title: "اهبط وانطلق", text: "من الصالة إلى بابك، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  cta: { heading: "احجز سيارتك من مطار الدمام إلى الرياض", text: "أرسل رقم رحلتك وموعد الهبوط وعنوانك في الرياض وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const DMR_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الدمام إلى الرياض؟", answer: "السيدان الخاصة (حتى 3 ركاب) من 550 ريالًا، وتويوتا فورتشنر (حتى 5) من 700 ريال، والفان (حتى 7) من 750 ريالًا، وجي إم سي يوكن (حتى 7) من 1,000 ريال، للاتجاه الواحد وللسيارة كاملة. ونؤكد لك السعر النهائي قبل السفر." },
  { question: "كم تبعد الرياض عن مطار الدمام؟", answer: "نحو 397 كم بالطريق من مطار الملك فهد الدولي إلى وسط الرياض. ومعظم الأحياء على بعد 385 إلى 406 كم: شرق الرياض الأقرب، وحي السفارات الأبعد." },
  { question: "كم تستغرق الرحلة من مطار الدمام إلى الرياض؟", answer: "نحو 3 ساعات و45 دقيقة إلى 4 ساعات من القيادة في حركة سير خفيفة. احسب وقتًا أطول إن وصلت إلى الرياض في ذروة الزحام أو أردت التوقف." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة، فيدفع المسافرون معًا سعرًا واحدًا ما دام الركاب والحقائب يتسعون في السيارة." },
  { question: "هل يجب أن ندخل الدمام أولًا؟", answer: "لا. يقع المطار على بعد 31 كم شمال غرب وسط الدمام، وتخرج السيارة مباشرة على الطريق 605 والطريق 6466 لتدخل الطريق 40 بعد نحو 19 كم." },
  { question: "ما الطريق الذي يسلكه السائق؟", answer: "الطريق 40، طريق الرياض الدمام السريع، نحو 360 كم. يعبر حزام رمال الدهناء ويدخل الرياض من الطريق الدائري الشرقي." },
  { question: "هل السيارة أفضل من رحلة جوية إلى الرياض؟", answer: "من الباب إلى الباب كثيرًا ما يتقاربان. الرحلة الجوية نحو ساعة و10 دقائق في الجو، لكنك تنهي الإجراءات من جديد وتنتظر، ثم تقطع نحو 35 كم من مطار الملك خالد الدولي إلى المدينة. أما السيارة فتستغرق نحو 4 ساعات من الصالة إلى بابك، بسعر واحد للمجموعة كلها." },
  { question: "وماذا عن القطار؟", answer: "ينطلق القطار من محطة الدمام على بعد نحو 41 كم من المطار، ويستغرق نحو 4 ساعات و10 دقائق إلى 4 ساعات و25 دقيقة إلى الرياض. ومع التنقل في الطرفين يصل المجموع عادة إلى نحو ست ساعات." },
  { question: "رحلتي تهبط في منتصف الليل. هل هذه مشكلة؟", answer: "لا. نعمل على مدار الساعة. أرسل موعد الهبوط عند الحجز." },
  { question: "أين ألتقي بالسائق في المطار؟", answer: "نتفق معك على نقطة اللقاء كتابيًا عند الحجز. راسلنا عبر واتساب عندما تستلم حقائبك." },
  { question: "هل يتوقف السائق في الطريق؟", answer: "نعم، متى طلبت، للصلاة أو الطعام أو الراحة. توجد استراحات على الطريق 40، ومعظمها فيها مسجد." },
  { question: "هل توجد رسوم عبور بين الدمام والرياض؟", answer: "لا. لا توجد رسوم عبور على الطريق 40." },
  { question: "هل توصلونني إلى مطار الملك خالد الدولي في الرياض؟", answer: "نعم. يبعد نحو 391 كم عن مطار الدمام، أي قرابة 3 ساعات و55 دقيقة من القيادة. احسب وقتًا كافيًا قبل رحلتك." },
  { question: "هل يمكنني طلب مقاعد الأطفال؟", answer: "نعم. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "ما اللغات التي يتحدثها السائقون؟", answer: "العربية والأردية. ويساعد أن يكون عنوانك في الرياض رابط موقع أو مكتوبًا بالعربية." },
  { question: "هل يمكنني حجز رحلة العودة إلى مطار الدمام؟", answer: "نعم. احجز من الرياض إلى الدمام وأرسل موعد رحلتك؛ يبعد مطار الملك فهد الدولي نحو 399 كم عن وسط الرياض." },
];

const W = "https://en.wikipedia.org/wiki/";
export const DMR_MENTIONS = [
  { "@type": "Airport", name: "King Fahd International Airport", iataCode: "DMM", sameAs: `${W}King_Fahd_International_Airport` },
  { "@type": "City", name: "Riyadh", sameAs: `${W}Riyadh` },
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "Place", name: "Highway 40 (Saudi Arabia)", sameAs: `${W}Highway_40_(Saudi_Arabia)` },
  { "@type": "Place", name: "Ad-Dahna desert", sameAs: `${W}Ad-Dahna_desert` },
  { "@type": "Place", name: "King Abdullah Financial District", sameAs: `${W}King_Abdullah_Financial_District` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
