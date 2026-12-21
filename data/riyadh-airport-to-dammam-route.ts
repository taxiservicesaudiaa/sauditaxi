import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { RAR_PHOTOS } from "@/data/riyadh-airport-to-riyadh-route";
import { R2A_PHOTOS } from "@/data/riyadh-to-riyadh-airport-route";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";
import { MAKKAH_EXTRA_PHOTOS } from "@/data/makkah-photos";
import { DMB_PHOTOS } from "@/data/dammam-airport-to-bahrain-route";
import { DK_PHOTOS, DK_PHOTOS_AR } from "@/data/dammam-khobar-shared";
import { DJB_PHOTOS, DJB_PHOTOS_AR } from "@/data/dammam-to-jubail-route";
import { DMR_PHOTOS_AR } from "@/data/dammam-airport-to-riyadh-route";

/**
 * /routes/riyadh-airport-to-dammam and its Arabic page: copy for components/routes/RuhDammamRouteView.tsx and the live
 * parts in components/routes/RuhDammamLive.tsx (new page, 21 Dec 2026).
 *
 * Intent: "I land at King Khalid International (RUH) and need to get to Dammam (or Khobar, Dhahran, Jubail): how far,
 * how long, how much, and what should I know at the airport and on the road?" Angle: "from the capital to the Gulf".
 * A boarding-pass hero over Dammam's Corniche; the dated RUH terminal status; six numbers; a live journey planner drawn
 * as a horizontal track; "two cities, two clocks" (today's prayer times in Riyadh and Dammam side by side); leaving
 * the airport without crossing Riyadh; the road as a 686 m → 11 m descent; live weather from dry Riyadh to the humid
 * coast; a departures-board of Eastern Province drop-offs with a photo mosaic; car vs connecting flight vs train;
 * traveller notes in three stages; fares; return; related; FAQs. Distinct from /routes/riyadh-to-dammam (departure
 * board, day trips) and /routes/dammam-airport-to-riyadh (the same road westbound, climbing).
 *
 * PRICES: data/route-vehicle-fares.ts "riyadh-airport-to-dammam": sedan 550, Toyota Fortuner 700, van 750, GMC Yukon
 *   1,000 SAR (airport = city: the same as riyadh-to-dammam), one way for the whole car, starting prices. Khobar,
 *   Dhahran, Qatif, Jubail and Ras Tanura are quoted on request (not published here).
 * ROUTING (OSRM, 21 Dec 2026), driving only, light traffic, from RUH Terminal 2 (24.9610, 46.7024): central Dammam
 *   (26.4207, 50.0888) 418.1 km 234 min · Dammam Corniche 428.6 km 245 · King Fahd Intl Airport (DMM) 407.3 km 232 ·
 *   Dammam railway station 418.9 km 235 · Saihat 423.3 km 239 · Ithra, Dhahran 422.0 km 238 · KFUPM 427.1 km 241 ·
 *   Qatif 433.7 km 249 · Khobar Water Tower 434.6 km 248 · Khobar Corniche (south) 441.9 km 250 · Ras Tanura 455.1 km
 *   262 · Al Fanateer, Jubail 477.3 km 285 · Riyadh railway station 43.5 km 33 · central Riyadh 36.8 km 27.
 *   Road (OSRM steps): airport roads → King Salman Road (km 4) → Airport Road south (km 6, about 17 km) → Highway 40
 *   joined at km 22.9, east of the city (24.792, 46.722) → Highway 40 to the Dammam area (≈ km 409) → central Dammam.
 *   Central Riyadh → central Dammam is ≈414 km (/routes/riyadh-to-dammam), so starting at the airport adds ≈4 km.
 *   Ad-Dahna: inside OpenStreetMap's "الدهناء" natural=sand polygon at km 122–187.
 *   Elevation (Open-Meteo elevation API every 10 km): RUH 628 m · high point 686 m at km 60 · km 190 384 m ·
 *   km 340 88 m · under 50 m from km ≈350 · central Dammam 11 m.
 * AIRPORT: Wikipedia via data/riyadh-airport-to-riyadh-route.ts: opened 1983; about 35 km north of Riyadh; five
 *   terminals (T1–T4 in one complex, T5 to the south, opened 2016). Status: data/airport-status.ts RUH_STATUS_NOTICE,
 *   last checked 30 Nov 2026 (T1 domestic + T2 Saudi carriers' international resumed 25 Oct 2026; others no date).
 * PRAYER: Umm al-Qura (components/city-transfer/CityToday.tsx). Dammam is ≈3.4° east of Riyadh, so each prayer comes
 *   about 10–17 minutes earlier there (Dhuhr ≈13–14 min; Fajr and Maghrib shift with the season); the page computes the live figures.
 * HIGHWAY 40 (Wikipedia): Riyadh–Dammam section completed 1961; rest areas almost all with a mosque. No tolls.
 * CUSTOMS: cash, gold and valuables worth SAR 60,000 or more must be declared on arrival (ZATCA rule).
 * OWNER: 24/7; stops on request; no overnight stays; drivers speak Arabic and Urdu; child seats on request; RUH pickups
 *   and meeting points confirmed individually. Not claimed: flight tracking, meet-and-greet, free waiting, fixed prices.
 */

export const RDM_PATH = "/routes/riyadh-airport-to-dammam";
export const RDM_REVIEWED = "2026-12-21";

export const RDM_PHOTOS = {
  marjan: DK_PHOTOS.marjan,
  hall: RAR_PHOTOS.hall,
  departures: R2A_PHOTOS.departures,
  gate: R2A_PHOTOS.gate,
  ruh: RIYADH_PHOTOS.airport,
  station: RB_PHOTOS.highway,
  fuel: MAKKAH_EXTRA_PHOTOS.fuelStop,
  waterTower: DK_PHOTOS.waterTower,
  ithra: DK_PHOTOS.ithra,
  dammam: DK_PHOTOS.dammam,
  lawns: DK_PHOTOS.lawns,
  dmm: DMB_PHOTOS.hero,
  fanateer: DJB_PHOTOS.fanateer,
  minaret: DJB_PHOTOS.minaret,
};
export type RdmPk = keyof typeof RDM_PHOTOS;

export const RDM_PHOTOS_AR: typeof RDM_PHOTOS = {
  marjan: DK_PHOTOS_AR.marjan,
  hall: { ...RAR_PHOTOS.hall, alt: "داخل مطار الملك خالد الدولي: ردهة مزروعة بنافورة في الأسفل، وخلفها مسارات الجوازات", caption: "داخل مجمع الصالات في مطار الملك خالد الدولي" },
  departures: { ...R2A_PHOTOS.departures, alt: "أبواب زجاجية تحت لافتة مغادرة زرقاء بالعربية والإنجليزية عند مدخل إحدى صالات مطار الملك خالد الدولي", caption: "مدخل مغادرة في مطار الملك خالد الدولي (2019)" },
  gate: { ...R2A_PHOTOS.gate, alt: "طائرة إيرباص A320 للخطوط السعودية عند جسر الصعود في مطار الرياض، وخلفها أسقف الصالات المقوسة", caption: "طائرة للخطوط السعودية عند البوابة في الرياض (2013)" },
  ruh: DMR_PHOTOS_AR.ruh,
  station: DMR_PHOTOS_AR.station,
  fuel: DMR_PHOTOS_AR.fuel,
  waterTower: DK_PHOTOS_AR.waterTower,
  ithra: DK_PHOTOS_AR.ithra,
  dammam: DK_PHOTOS_AR.dammam,
  lawns: DK_PHOTOS_AR.lawns,
  dmm: DMR_PHOTOS_AR.apron,
  fanateer: DJB_PHOTOS_AR.fanateer,
  minaret: DJB_PHOTOS_AR.minaret,
};

/* ── Live parts (planner, clocks, weather): measured numbers shared by both languages ─────────────── */

export const RDM_POINTS = {
  ruh: { lat: 24.961, lon: 46.7024, elev: 628 },
  dahna: { lat: 25.33, lon: 47.9, elev: 456, km: 155 },
  dammam: { lat: 26.4207, lon: 50.0888, elev: 11 },
  riyadh: { lat: 24.7136, lon: 46.6753 },
};

/** Elevation along the route every 10 km (Open-Meteo elevation API on the OSRM geometry, 21 Dec 2026): [km, metres]. */
export const RDM_PROFILE: [number, number][] = [[0, 628], [10, 618], [20, 638], [30, 602], [40, 601], [50, 658], [60, 686], [70, 660], [80, 645], [90, 617], [100, 577], [110, 542], [120, 517], [130, 505], [140, 496], [150, 482], [160, 462], [170, 435], [180, 431], [190, 384], [200, 373], [211, 365], [220, 359], [230, 349], [240, 340], [250, 299], [260, 251], [270, 172], [280, 178], [290, 170], [300, 187], [310, 180], [320, 208], [330, 177], [340, 88], [350, 46], [360, 42], [370, 33], [380, 16], [390, 8], [400, 13], [410, 18], [418, 11]];

/** Road milestones from RUH (km) used by the planner and the profile. */
export const RDM_KM = { highway: 22.9, high: 60, dahnaIn: 122, dahnaOut: 187, coast: 340, metro: 400, centre: 418 };

/** Drop-offs: measured km and minutes from RUH (light traffic). Order = planner list. */
export const RDM_DROPS = [
  { id: "centre", km: 418, min: 234 },
  { id: "corniche", km: 429, min: 245 },
  { id: "station", km: 419, min: 235 },
  { id: "saihat", km: 423, min: 239 },
  { id: "qatif", km: 434, min: 249 },
  { id: "ithra", km: 422, min: 238 },
  { id: "kfupm", km: 427, min: 241 },
  { id: "tower", km: 435, min: 248 },
  { id: "khobar", km: 442, min: 250 },
  { id: "dmm", km: 407, min: 232 },
  { id: "rastanura", km: 455, min: 262 },
  { id: "jubail", km: 477, min: 285 },
] as const;
export type RdmDropId = (typeof RDM_DROPS)[number]["id"];

/* ── Copy ──────────────────────────────────────────────────────────────────────────────────────── */

export const RDM = {
  h1: "Riyadh Airport to Dammam by Private Car",
  kicker: "King Khalid International Airport (RUH) → Dammam",
  intro:
    "Landed in Riyadh, but the Gulf coast is where you're going? A private car with driver takes you from King Khalid International straight to your door in Dammam, Khobar or Dhahran: about 418 km east on Highway 40, around four hours, and no second flight. From SAR 550 for the whole car.",
  summary:
    "Riyadh Airport to Dammam is about 418 km by road from King Khalid International Airport (RUH) to central Dammam, and 407–442 km to most addresses in Dammam, Dhahran and Khobar. Driving takes about 4 hours in light traffic (3 h 55 to central Dammam, 4 h 10 to the Khobar Corniche). The car leaves the airport on the Airport Road, joins Highway 40 east of Riyadh after about 23 km without crossing the city, passes through the red sands of the Ad-Dahna and drops from 686 m to sea level on the Gulf coast. A private sedan for up to 3 passengers costs from SAR 550, a Toyota Fortuner for up to 5 from SAR 700, a van for up to 7 from SAR 750 and a GMC Yukon for up to 7 from SAR 1,000, one way for the whole car. We run 24 hours a day, stop whenever you ask, and drivers speak Arabic and Urdu.",
  pass: {
    label: "Road pass",
    from: { code: "RUH", name: "King Khalid International" },
    to: { code: "DAMMAM", name: "Your door on the Gulf coast" },
    cells: [
      { k: "Distance", v: "≈418 km" },
      { k: "Driving", v: "About 4 h" },
      { k: "Road", v: "Highway 40" },
      { k: "Seats", v: "The whole car" },
    ],
    stub: { k: "From", v: "SAR 550", note: "Fortuner 700 · van 750 · Yukon 1,000" },
  },
  formTitle: "Get your price from RUH to Dammam",
  status: {
    k: "RUH status · last checked 30 Nov 2026",
    text: "Terminal 1 (domestic flights) and Terminal 2 (international flights of Saudi national carriers) resumed on 25 October 2026 after operations were suspended on 10 October. No date has been given for the other terminals, and some airlines haven't restarted Riyadh flights. Check your flight and terminal with your airline, and send both when you book: every RUH pickup is confirmed individually.",
  },
  numbers: {
    heading: "The trip in six numbers",
    items: [
      { n: "418", u: "km", t: "RUH to central Dammam by road. Khobar's Corniche is 442 km." },
      { n: "≈4", u: "hours", t: "of driving in light traffic, before any stops." },
      { n: "23", u: "km", t: "from the terminal to Highway 40. You skip central Riyadh." },
      { n: "65", u: "km", t: "of red Ad-Dahna sand dunes, about a third of the way." },
      { n: "675", u: "m", t: "lower at the end: from 686 m on the plateau to 11 m in Dammam." },
      { n: "550", u: "SAR", t: "starting price for a sedan, for the whole car, one way." },
    ],
  },
  planner: {
    heading: "Land at RUH, and see when you'll reach the coast",
    intro:
      "Put in your landing time and where you're going. The track shows when you'll be on Highway 40, in the sands and at your door, and which prayers and the sunset fall on the way. It runs in your browser; nothing is sent.",
  },
  clocks: {
    heading: "Two cities, two clocks",
    intro:
      "Dammam is about 3.4° east of Riyadh, so the sun gets there first. Each prayer comes about 10 to 17 minutes earlier on the coast than in the capital, depending on the prayer and the season: driving east, you meet it a little sooner than your Riyadh app says. Today's times, worked out live.",
  },
  airport: {
    heading: "Out of King Khalid International, and straight for the highway",
    intro: "What I'd want to know walking out of RUH with four hours of road ahead.",
    facts: [
      { k: "Opened", v: "1983" },
      { k: "Where", v: "About 35 km north of central Riyadh" },
      { k: "Terminals", v: "Five: 1–4 in one long complex, 5 to the south" },
      { k: "Code", v: "RUH" },
    ],
    noCity:
      "You don't go through Riyadh. The car heads south on the Airport Road and turns east onto Highway 40 about 23 km from the terminal, on the city's eastern edge. Starting at the airport adds only about 4 km compared with leaving from central Riyadh.",
    tips: [
      { title: "Send your terminal and flight number", text: "Terminal use at RUH has changed since October 2026. Tell us both when you book, and we confirm the meeting point with you in writing." },
      { title: "Phone on at the baggage belt", text: "Message us on WhatsApp once you have your bags. A location pin or a photo of the sign above you saves a call." },
      { title: "Held up at passport control?", text: "A short message is enough if the queue or the bags are slow, so the pickup can be worked out with you." },
      { title: "SAR 60,000 or more? Declare it", text: "Cash, gold and other valuables worth SAR 60,000 or more must be declared to customs on arrival." },
      { title: "Medicines with prescriptions", text: "Keep prescriptions with personal medicines in your hand luggage. Some medicines are controlled in Saudi Arabia, so check before you fly." },
      { title: "Water and the restroom first", text: "Four hours is a long sit. Buy water in the terminal; the first rest areas are out on Highway 40." },
    ],
  },
  road: {
    heading: "Downhill all the way to the Gulf",
    intro:
      "The airport sits on the Najd plateau at 628 m. Dammam is 11 m above the sea. The road climbs a little to its high point, crosses the dunes, then loses height almost without you noticing until the last stretch, when the land flattens into the coastal plain.",
    stops: [
      { km: 0, name: "King Khalid International", text: "Out of the terminal area and south on the Airport Road." },
      { km: 22.9, name: "Onto Highway 40, eastbound", text: "The Riyadh–Dammam expressway, joined on the city's eastern edge." },
      { km: 60, name: "The high point, 686 m", text: "The top of the road. From here it's mostly downhill." },
      { km: 122, name: "Into the Ad-Dahna", text: "A long belt of red dunes curving through the middle of the country. About 65 km of it." },
      { km: 340, name: "Down to the coastal plain", text: "The road drops below 100 m and the air starts to feel like the Gulf." },
      { km: 418, name: "Central Dammam", text: "Then Khobar, Dhahran or wherever your address is." },
    ],
    facts: [
      "The Riyadh–Dammam section of Highway 40 was the first part of the highway to be built, finished in 1961.",
      "There are rest areas along the road, almost all with a mosque. The driver stops whenever you ask.",
      "The last 70 km or so run below 50 m: you're on the coastal plain long before you see the sea.",
      "There are no tolls.",
    ],
  },
  weather: {
    heading: "From dry Riyadh to the humid coast, right now",
    intro: "The same afternoon can be dry and breezy at the airport, hot in the dunes and sticky in Dammam. Live readings at three points on your road, updated every time you open the page.",
    seasons: [
      { t: "Summer (Jun–Sep)", d: "Riyadh is hot and dry; Dammam is hot and humid. Glasses and camera lenses can fog up when you step out of the car." },
      { t: "Winter (Dec–Feb)", d: "Mild days, cool nights, and the occasional cold night in the desert. Bring a layer for the stops." },
      { t: "Dust and fog", d: "Strong wind can lift dust over the open desert. On some mornings fog forms near the coast and lifts after sunrise." },
    ],
  },
  drops: {
    heading: "Where on the coast are you going?",
    intro: "Road distance and driving time from RUH Terminal 2, measured for this page in light traffic. Prices on this page are to Dammam; for anywhere else, send the address and we'll confirm your price.",
    board: { dest: "Destination", km: "Road", time: "Driving" },
    names: {
      centre: "Central Dammam", corniche: "Dammam Corniche", station: "Dammam railway station", saihat: "Saihat", qatif: "Qatif",
      ithra: "Ithra, Dhahran", kfupm: "KFUPM, Dhahran", tower: "Khobar Water Tower", khobar: "Khobar Corniche (south)",
      dmm: "King Fahd Intl Airport (DMM)", rastanura: "Ras Tanura", jubail: "Jubail (Al Fanateer)",
    },
    mosaic: [
      { photo: "marjan" as RdmPk, label: "Dammam Corniche" },
      { photo: "waterTower" as RdmPk, label: "Khobar Water Tower" },
      { photo: "ithra" as RdmPk, label: "Ithra, Dhahran" },
      { photo: "fanateer" as RdmPk, label: "Al Fanateer, Jubail" },
      { photo: "dmm" as RdmPk, label: "King Fahd International Airport" },
    ],
    note: "The airport at Dammam (DMM) is the closest point, because it sits beside Highway 40's approach. Khobar and Jubail are 25–60 km beyond central Dammam.",
  },
  compare: {
    heading: "Car, connecting flight or train?",
    intro: "From the moment you clear arrivals at RUH to an address in central Dammam. Rough door-to-door figures, side by side.",
    cols: [
      {
        mode: "Private car",
        total: "About 4 hours",
        rows: ["Terminal to your door, about 3 h 55", "One price for the whole car", "Bags stay with you", "Leave when you're ready, 24/7"],
        best: true,
      },
      {
        mode: "Connecting flight",
        total: "Often 4½–5 hours",
        rows: ["Check in again and wait, often 2 hours", "About 1 h 10 in the air", "Bags, then about 35 km from DMM into Dammam", "A ticket per person"],
        best: false,
      },
      {
        mode: "Train",
        total: "About 6 hours",
        rows: ["44 km across Riyadh to the station", "Wait for a departure", "About 4 h 10–4 h 25 on the train", "Station to your door, and a ticket per person"],
        best: false,
      },
    ],
    footnote: "Flight and train times vary: check with the airline or the train operator. Waiting times depend on the timetable.",
  },
  notes: {
    heading: "A traveller's notes, stage by stage",
    intro: "Small things that make four hours on the road easier.",
    stages: [
      {
        t: "Before you land",
        items: [
          { title: "Your address in Arabic", text: "Drivers speak Arabic and Urdu. A map pin or your hotel's Arabic name is the quickest way to agree where you're going." },
          { title: "ID in your hand luggage", text: "Passport or iqama within reach, not in the boot. Highways can have checkpoints." },
          { title: "A charged phone", text: "Four hours of maps and messages drain a battery. Keep a power bank and cable handy." },
        ],
      },
      {
        t: "On the road",
        items: [
          { title: "Sun ahead in the morning", text: "Heading east, the morning sun is in front of the car; in the afternoon it's behind you. Sunglasses for an early start." },
          { title: "Stops when you want them", text: "Prayer, coffee or a stretch: tell the driver, and the car pulls in at the next rest area." },
          { title: "In Ramadan", text: "Roads fill up in the hour before iftar. Want to break your fast on the road? Tell us and the driver will stop." },
        ],
      },
      {
        t: "Reaching the coast",
        items: [
          { title: "The humidity", text: "In the warm months the coast is far more humid than Riyadh. It's the first thing you notice when the door opens." },
          { title: "Evening traffic", text: "Dammam and Khobar get busy on weekday evenings. Allow a little extra for the last few kilometres." },
          { title: "Children", text: "Child seats can be requested. Tell us how many and the children's ages so we can confirm." },
        ],
      },
    ],
  },
  askCars: "More than 7 people, or a lot of luggage? Send us the details on WhatsApp and we'll suggest a car.",
  back: {
    heading: "Going back to Riyadh?",
    text: "Book Dammam to Riyadh for the drive back west, about 414 km from central Dammam to central Riyadh. Flying out of the coast instead? Dammam Airport to Riyadh covers the same road from King Fahd International.",
    link: { href: "/routes/dammam-to-riyadh", label: "Dammam to Riyadh" },
    link2: { href: "/routes/dammam-airport-to-riyadh", label: "Dammam Airport to Riyadh" },
  },
  related: {
    heading: "Related trips",
    items: [
      { href: "/routes/riyadh-to-dammam", label: "Riyadh to Dammam", text: "Starting from an address in the capital", photo: "station" as RdmPk },
      { href: "/routes/riyadh-to-khobar", label: "Riyadh to Khobar", text: "To the Corniche, Dhahran and the causeway side", photo: "lawns" as RdmPk },
      { href: "/routes/riyadh-to-jubail", label: "Riyadh to Jubail", text: "Up the coast to the Industrial City", photo: "minaret" as RdmPk },
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers", text: "Every ride from King Khalid International", photo: "departures" as RdmPk },
    ],
    chips: [
      { href: "/routes/riyadh-airport-to-riyadh", label: "Riyadh Airport to Riyadh" },
      { href: "/taxi-service/dammam", label: "Taxi in Dammam" },
      { href: "/routes/dammam-airport-to-riyadh", label: "Dammam Airport to Riyadh" },
      { href: "/intercity-transfers", label: "All intercity routes" },
    ],
  },
  steps: [
    { title: "Send your flight", text: "Flight number, terminal, landing date and time, and your address on the coast." },
    { title: "Who's travelling", text: "Passengers, bags, and child seats with the children's ages." },
    { title: "Get the price", text: "We confirm the car, the meeting point and the price, from SAR 550 to Dammam." },
    { title: "Land and ride", text: "Terminal to your door, stops whenever you ask. Drivers speak Arabic and Urdu." },
  ],
  cta: { heading: "Book Your Riyadh Airport to Dammam Car", text: "Send your flight number, terminal, landing time, your address in Dammam or Khobar, and how many passengers and bags. We reply with your car and price." },
};

export const RDM_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh Airport to Dammam?", answer: "A private sedan for up to 3 passengers starts from SAR 550, a Toyota Fortuner for up to 5 from SAR 700, a van for up to 7 from SAR 750 and a GMC Yukon for up to 7 from SAR 1,000, one way for the whole car. We confirm your exact price before you travel." },
  { question: "How far is Dammam from Riyadh Airport?", answer: "About 418 km by road from King Khalid International Airport to central Dammam. Dhahran is about 422–427 km, Khobar 435–442 km and Jubail about 477 km." },
  { question: "How long is the drive from Riyadh Airport to Dammam?", answer: "About 4 hours of driving in light traffic: around 3 hours 55 minutes to central Dammam and 4 hours 10 minutes to the Khobar Corniche. Stops and evening traffic on the coast add to that." },
  { question: "Is it the same price as Riyadh to Dammam?", answer: "Yes. Starting at the airport costs the same as starting in Riyadh: from SAR 550 for a sedan." },
  { question: "Do we have to drive through Riyadh?", answer: "No. The car goes south on the Airport Road and joins Highway 40 on the city's eastern edge, about 23 km from the terminal. It adds only about 4 km compared with starting in central Riyadh." },
  { question: "Is the price per person?", answer: "No. The price is for the car, so everyone travelling together pays one price, as long as all the passengers and bags fit." },
  { question: "Which terminals at Riyadh Airport can you pick up from?", answer: "When we last checked (30 November 2026), Terminals 1 and 2 had resumed operations and no date had been given for the others. Send your flight number and terminal when you book; every RUH pickup is confirmed individually." },
  { question: "Can you take me to Khobar, Dhahran or Jubail instead?", answer: "Yes. The prices on this page are to Dammam; send your address in Khobar, Dhahran, Qatif, Jubail or Ras Tanura and we'll confirm your price." },
  { question: "Is a car better than a connecting flight to Dammam?", answer: "Door to door they are often close. The flight is about 1 hour 10 minutes in the air, but you check in again and wait, then travel about 35 km from King Fahd International into Dammam. The car takes about 4 hours from the terminal to your door, for one price for the whole group." },
  { question: "What about the train?", answer: "Riyadh railway station is about 44 km from the airport, across the city. The train takes about 4 hours 10 minutes to 4 hours 25 minutes to Dammam, so with the transfers at both ends it usually comes to around six hours." },
  { question: "My flight lands late at night. Is that a problem?", answer: "No. We run 24 hours a day. Send your landing time when you book." },
  { question: "Will the driver stop on the way?", answer: "Yes, whenever you ask, for prayer, food or rest. There are rest areas along Highway 40, almost all with a mosque." },
  { question: "Are prayer times different in Dammam?", answer: "Yes, a little earlier. Dammam is about 3.4° east of Riyadh, so each prayer comes roughly 10 to 17 minutes before the Riyadh time, depending on the prayer and the season." },
  { question: "Are there tolls between Riyadh and Dammam?", answer: "No. There are no tolls on Highway 40." },
  { question: "Can I request child seats?", answer: "Yes. Tell us how many you need and the children's ages so we can confirm." },
  { question: "What languages do the drivers speak?", answer: "Arabic and Urdu. Having your address as a map pin or in Arabic helps." },
];

export const RDM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Riyadh Airport (RUH) to Dammam. My flight, terminal, landing time and address:",
  waLabel: "Prefer WhatsApp?",
  k: { numbers: "At a glance", planner: "Journey planner", clocks: "Prayer times", airport: "At the airport", road: "The road", weather: "Live weather", drops: "Drop-offs", compare: "Your options", notes: "Travel notes", back: "Return", related: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Riyadh Airport to Dammam questions",
  kmUnit: "km",
  mUnit: "m",
  minUnit: (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`,
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  form: { serviceType: "Airport Transfer", route: "Riyadh Airport to Dammam", pickup: "King Khalid International Airport (RUH)", dropoff: "Dammam", message: "Flight number, terminal and landing time, address in Dammam/Khobar, passengers, bags, child seats" },
};

/* ── Live UI strings (passed to the client component, plain data only) ──────────────────────────── */

export const RDM_LIVE = {
  en: {
    landing: "Landing date and time",
    landDate: "Date",
    landTime: "Landing time",
    exit: "Terminal time",
    exits: [
      { v: 30, l: "Hand luggage (30 min)" },
      { v: 60, l: "Checked bags (1 h)" },
      { v: 90, l: "Long queues (1½ h)" },
    ],
    dest: "Going to",
    stops: "Stops",
    stopOpts: [
      { v: 0, l: "No stop" },
      { v: 20, l: "Short stop (20 min)" },
      { v: 45, l: "Long break (45 min)" },
    ],
    drops: {
      centre: "Central Dammam", corniche: "Dammam Corniche", station: "Dammam railway station", saihat: "Saihat", qatif: "Qatif",
      ithra: "Ithra, Dhahran", kfupm: "KFUPM, Dhahran", tower: "Khobar Water Tower", khobar: "Khobar Corniche (south)",
      dmm: "Dammam Airport (DMM)", rastanura: "Ras Tanura", jubail: "Jubail (Al Fanateer)",
    },
    steps: { land: "Land at RUH", leave: "Leave the airport", hw: "Highway 40", dIn: "Into the dunes", dOut: "Out of the dunes", metro: "Dammam area", arrive: "Your door" },
    km: "km",
    summary: "Land {land} · at your door around {arrive}",
    total: "{h} from landing to your door",
    onTheWay: "On the way",
    prayerAt: "{p} around {t}",
    prayerWhere: { airport: "while you're still at the airport", road: "near km {km} on Highway 40", city: "as you reach the coast" },
    sunset: "Sunset around {t}. Heading east, the sun sets behind the car.",
    rush: "You reach the coast in the weekday rush. Allow a little extra for the last few kilometres.",
    friday: "It's Friday: Jumu'ah is at midday. Tell the driver if you'd like to stop for it.",
    ramadan: "It's Ramadan: Maghrib is iftar. Roads are busy in the hour before it.",
    night: "You arrive in the small hours. We run 24/7; let your hotel know you're checking in late.",
    nothing: "No prayer times fall during the drive.",
    nextDay: "next day",
    disclaimer: "Estimates for light traffic, from times measured on this route. Prayer times use the Umm al-Qura method and are worked out for where the car is at the time.",
    prayers: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha", jumuah: "Jumu'ah" },
    clocks: { today: "Today", riyadh: "Riyadh", dammam: "Dammam", diff: "earlier in Dammam", min: "min", note: "Umm al-Qura method, calculated in your browser for today's date in Saudi Arabia." },
    wx: {
      points: { ruh: "Riyadh Airport", dahna: "Ad-Dahna (km 155)", dammam: "Dammam" },
      feels: "Feels like", gusts: "Gusts", vis: "Visibility", hum: "Humidity", today: "Today", elev: "Elevation",
      loading: "Loading the live weather…",
      failed: "The live weather couldn't load right now. The seasonal notes below still apply.",
      ok: "Good conditions for the drive.",
      dust: "Strong gusts over the open desert. Dust can lower visibility; the driver will slow down.",
      haze: "Visibility is reduced somewhere on the road. Expect a slower drive.",
      heat: "Very hot. Keep water with you, and limit time outside at stops.",
      rain: "Rain on the road. Desert roads can be slippery and flood in low spots.",
      fog: "Fog on the coast. It usually lifts after sunrise.",
      cold: "A cold night in the desert. Bring a jacket for the stops.",
      source: "Live data: Open-Meteo.",
      kmh: "km/h",
      m: "m",
      dry: "Dry",
      humid: "Humid",
      codes: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", showers: "Showers", storm: "Thunderstorm", other: "Mixed" },
      days: ["Today", "Tomorrow", "Day after"],
    },
  },
  ar: {
    landing: "تاريخ الهبوط ووقته",
    landDate: "التاريخ",
    landTime: "وقت الهبوط",
    exit: "الوقت في الصالة",
    exits: [
      { v: 30, l: "حقيبة يد (30 د)" },
      { v: 60, l: "حقائب مشحونة (ساعة)" },
      { v: 90, l: "طوابير طويلة (ساعة ونصف)" },
    ],
    dest: "الوجهة",
    stops: "التوقف",
    stopOpts: [
      { v: 0, l: "بدون توقف" },
      { v: 20, l: "توقف قصير (20 د)" },
      { v: 45, l: "استراحة (45 د)" },
    ],
    drops: {
      centre: "وسط الدمام", corniche: "كورنيش الدمام", station: "محطة قطار الدمام", saihat: "سيهات", qatif: "القطيف",
      ithra: "إثراء، الظهران", kfupm: "جامعة الملك فهد للبترول والمعادن", tower: "برج مياه الخبر", khobar: "كورنيش الخبر (الجنوبي)",
      dmm: "مطار الدمام (DMM)", rastanura: "رأس تنورة", jubail: "الجبيل (الفناتير)",
    },
    steps: { land: "تهبط في مطار الرياض", leave: "مغادرة المطار", hw: "الطريق 40", dIn: "دخول الرمال", dOut: "الخروج من الرمال", metro: "منطقة الدمام", arrive: "عند بابك" },
    km: "كم",
    summary: "تهبط {land} · وتصل إلى بابك نحو {arrive}",
    total: "{h} من الهبوط إلى بابك",
    onTheWay: "في الطريق",
    prayerAt: "{p} نحو {t}",
    prayerWhere: { airport: "وأنت ما زلت في المطار", road: "قرب الكيلومتر {km} على الطريق 40", city: "عند وصولك إلى الساحل" },
    sunset: "الغروب نحو {t}. وأنت متجه شرقًا تغرب الشمس خلف السيارة.",
    rush: "تصل إلى الساحل في ذروة زحام يوم العمل. احسب وقتًا إضافيًا للكيلومترات الأخيرة.",
    friday: "اليوم الجمعة: صلاة الجمعة وقت الظهر. أخبر السائق إن أردت التوقف لها.",
    ramadan: "نحن في رمضان: المغرب موعد الإفطار، والطرق مزدحمة في الساعة التي تسبقه.",
    night: "تصل في ساعات الفجر الأولى. نعمل على مدار الساعة؛ أخبر فندقك بأنك ستصل متأخرًا.",
    nothing: "لا يحين وقت أي صلاة أثناء الرحلة.",
    nextDay: "اليوم التالي",
    disclaimer: "تقديرات في حركة سير خفيفة، مبنية على أوقات قسناها لهذا الطريق. أوقات الصلاة بطريقة أم القرى، ومحسوبة لموقع السيارة في ذلك الوقت.",
    prayers: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء", jumuah: "الجمعة" },
    clocks: { today: "اليوم", riyadh: "الرياض", dammam: "الدمام", diff: "أبكر في الدمام", min: "د", note: "بطريقة أم القرى، محسوبة في متصفحك لتاريخ اليوم في السعودية." },
    wx: {
      points: { ruh: "مطار الرياض", dahna: "الدهناء (الكيلومتر 155)", dammam: "الدمام" },
      feels: "المحسوسة", gusts: "الهبات", vis: "مدى الرؤية", hum: "الرطوبة", today: "اليوم", elev: "الارتفاع",
      loading: "جارٍ تحميل الطقس المباشر…",
      failed: "تعذر تحميل الطقس المباشر الآن. الملاحظات الموسمية أدناه تبقى صالحة.",
      ok: "أجواء مناسبة للرحلة.",
      dust: "هبات قوية فوق الصحراء المفتوحة. قد يقلل الغبار مدى الرؤية، وسيخفف السائق السرعة.",
      haze: "مدى الرؤية منخفض في جزء من الطريق. توقع رحلة أبطأ.",
      heat: "حرارة شديدة. احمل الماء معك، وقلل وقتك خارج السيارة في التوقفات.",
      rain: "أمطار على الطريق. قد تكون الطرق الصحراوية زلقة وتتجمع المياه في المنخفضات.",
      fog: "ضباب على الساحل، وعادة ما ينقشع بعد الشروق.",
      cold: "ليلة باردة في الصحراء. أحضر سترة للتوقفات.",
      source: "بيانات مباشرة: Open-Meteo.",
      kmh: "كم/س",
      m: "م",
      dry: "جاف",
      humid: "رطب",
      codes: { clear: "صافٍ", partly: "غائم جزئيًا", cloudy: "غائم", fog: "ضباب", drizzle: "رذاذ", rain: "مطر", showers: "زخات", storm: "عاصفة رعدية", other: "متقلب" },
      days: ["اليوم", "غدًا", "بعد غد"],
    },
  },
};
export type RdmLiveText = (typeof RDM_LIVE)["en"];

export const RDM_UI_AR: typeof RDM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الرياض إلى الدمام. رقم رحلتي والصالة وموعد الهبوط والعنوان:",
  waLabel: "تفضّل واتساب؟",
  k: { numbers: "لمحة سريعة", planner: "مخطط الرحلة", clocks: "أوقات الصلاة", airport: "في المطار", road: "الطريق", weather: "الطقس المباشر", drops: "نقاط الوصول", compare: "خياراتك", notes: "ملاحظات السفر", back: "العودة", related: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مطار الرياض إلى الدمام",
  kmUnit: "كم",
  mUnit: "م",
  minUnit: (m: number) => `${Math.floor(m / 60)} س ${String(m % 60).padStart(2, "0")} د`,
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  form: { serviceType: "نقل من المطار", route: "Riyadh Airport to Dammam", pickup: "King Khalid International Airport (RUH)", dropoff: "Dammam", message: "رقم الرحلة والصالة وموعد الهبوط، عنوانك في الدمام أو الخبر، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const RDM_AR: typeof RDM = {
  h1: "من مطار الرياض إلى الدمام بسيارة خاصة",
  kicker: "مطار الملك خالد الدولي (RUH) ← الدمام",
  intro:
    "هبطت في الرياض ووجهتك ساحل الخليج؟ سيارة خاصة مع سائق تنقلك من مطار الملك خالد الدولي مباشرة إلى بابك في الدمام أو الخبر أو الظهران: نحو 418 كم شرقًا على الطريق 40، وقرابة أربع ساعات، دون رحلة جوية ثانية. من 550 ريالًا للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مطار الرياض إلى الدمام نحو 418 كم بالطريق من مطار الملك خالد الدولي (RUH) إلى وسط الدمام، و407 إلى 442 كم إلى معظم العناوين في الدمام والظهران والخبر. تستغرق القيادة نحو 4 ساعات في حركة سير خفيفة (3 ساعات و55 دقيقة إلى وسط الدمام، و4 ساعات و10 دقائق إلى كورنيش الخبر). تخرج السيارة من المطار على طريق المطار، وتدخل الطريق 40 شرق الرياض بعد نحو 23 كم دون أن تعبر المدينة، وتمر برمال الدهناء الحمراء، ثم تنخفض من 686 مترًا إلى مستوى البحر على ساحل الخليج. سعر السيدان الخاصة (حتى 3 ركاب) من 550 ريالًا، وتويوتا فورتشنر (حتى 5 ركاب) من 700 ريال، والفان (حتى 7 ركاب) من 750 ريالًا، وجي إم سي يوكن (حتى 7 ركاب) من 1,000 ريال، للاتجاه الواحد وللسيارة كاملة. نعمل على مدار الساعة، ونتوقف متى طلبت، والسائقون يتحدثون العربية والأردية.",
  pass: {
    label: "تذكرة الطريق",
    from: { code: "RUH", name: "مطار الملك خالد الدولي" },
    to: { code: "DAMMAM", name: "بابك على ساحل الخليج" },
    cells: [
      { k: "المسافة", v: "نحو 418 كم" },
      { k: "القيادة", v: "نحو 4 ساعات" },
      { k: "الطريق", v: "الطريق 40" },
      { k: "المقاعد", v: "السيارة كاملة" },
    ],
    stub: { k: "من", v: "550 ريالًا", note: "فورتشنر 700 · فان 750 · يوكن 1,000" },
  },
  formTitle: "اعرف سعر رحلتك من مطار الرياض إلى الدمام",
  status: {
    k: "حالة مطار الرياض · آخر مراجعة 30 نوفمبر 2026",
    text: "استأنفت الصالة 1 (الرحلات الداخلية) والصالة 2 (الرحلات الدولية للناقلات الوطنية السعودية) العمل في 25 أكتوبر 2026 بعد تعليق العمليات في 10 أكتوبر. لم يُعلن موعد لبقية الصالات، وبعض شركات الطيران لم تستأنف رحلاتها إلى الرياض. تحقق من رحلتك وصالتك مع شركة الطيران، وأرسلهما عند الحجز: كل استلام من مطار الرياض يُؤكد على حدة.",
  },
  numbers: {
    heading: "الرحلة في ستة أرقام",
    items: [
      { n: "418", u: "كم", t: "من مطار الرياض إلى وسط الدمام بالطريق. وكورنيش الخبر 442 كم." },
      { n: "4", u: "ساعات تقريبًا", t: "من القيادة في حركة سير خفيفة، قبل أي توقف." },
      { n: "23", u: "كم", t: "من الصالة إلى الطريق 40. لا تمر بوسط الرياض." },
      { n: "65", u: "كم", t: "من كثبان الدهناء الحمراء، في نحو ثلث الطريق." },
      { n: "675", u: "م", t: "أخفض في النهاية: من 686 مترًا على الهضبة إلى 11 مترًا في الدمام." },
      { n: "550", u: "ريالًا", t: "سعر البداية للسيدان، للسيارة كاملة وللاتجاه الواحد." },
    ],
  },
  planner: {
    heading: "تهبط في مطار الرياض، فمتى تصل إلى الساحل؟",
    intro:
      "أدخل موعد هبوطك ووجهتك. يُظهر المسار متى تكون على الطريق 40، ومتى تعبر الرمال، ومتى تصل إلى بابك، وأي الصلوات والغروب تصادفك في الطريق. يعمل في متصفحك ولا يُرسل شيئًا.",
  },
  clocks: {
    heading: "مدينتان وتوقيتان",
    intro:
      "تقع الدمام شرق الرياض بنحو 3.4 درجة، فتصلها الشمس أولًا. لذلك تحين كل صلاة على الساحل قبل العاصمة بنحو 10 إلى 17 دقيقة بحسب الصلاة والموسم: وأنت متجه شرقًا تدركها أبكر قليلًا مما يقوله تطبيقك المضبوط على الرياض. أوقات اليوم، محسوبة مباشرة.",
  },
  airport: {
    heading: "من مطار الملك خالد الدولي مباشرة إلى الطريق السريع",
    intro: "ما كنت سأود معرفته وأنا أخرج من مطار الرياض وأمامي أربع ساعات من الطريق.",
    facts: [
      { k: "الافتتاح", v: "1983" },
      { k: "الموقع", v: "نحو 35 كم شمال وسط الرياض" },
      { k: "الصالات", v: "خمس: من 1 إلى 4 في مجمع واحد طويل، والخامسة إلى الجنوب" },
      { k: "الرمز", v: "RUH" },
    ],
    noCity:
      "لن تمر عبر الرياض. تتجه السيارة جنوبًا على طريق المطار ثم شرقًا إلى الطريق 40 على بعد نحو 23 كم من الصالة، عند الطرف الشرقي للمدينة. والانطلاق من المطار لا يزيد إلا نحو 4 كم مقارنة بالانطلاق من وسط الرياض.",
    tips: [
      { title: "أرسل الصالة ورقم الرحلة", text: "تغير استخدام الصالات في مطار الرياض منذ أكتوبر 2026. أخبرنا بهما عند الحجز، ونؤكد معك نقطة اللقاء كتابيًا." },
      { title: "شغّل هاتفك عند سير الحقائب", text: "راسلنا عبر واتساب عندما تستلم حقائبك. رابط موقعك أو صورة للوحة فوقك يغنيان عن مكالمة." },
      { title: "تأخرت في الجوازات؟", text: "تكفي رسالة قصيرة إن طال الطابور أو تأخرت الحقائب، لننسق الاستلام معك." },
      { title: "60,000 ريال أو أكثر؟ أفصح عنها", text: "النقد والذهب والمقتنيات الثمينة بقيمة 60,000 ريال أو أكثر يجب الإفصاح عنها للجمارك عند الوصول." },
      { title: "الأدوية مع وصفاتها", text: "احتفظ بالوصفات الطبية مع أدويتك الشخصية في حقيبة اليد. بعض الأدوية مقيدة في السعودية، فتحقق قبل السفر." },
      { title: "الماء ودورة المياه أولًا", text: "أربع ساعات جلسة طويلة. اشترِ الماء في الصالة؛ أول الاستراحات على الطريق 40." },
    ],
  },
  road: {
    heading: "نزول متواصل حتى الخليج",
    intro:
      "يقع المطار على هضبة نجد على ارتفاع 628 مترًا، والدمام على ارتفاع 11 مترًا فوق سطح البحر. يصعد الطريق قليلًا إلى أعلى نقطة فيه، ثم يعبر الكثبان، ثم ينخفض دون أن تشعر تقريبًا حتى الجزء الأخير، حين تستوي الأرض في السهل الساحلي.",
    stops: [
      { km: 0, name: "مطار الملك خالد الدولي", text: "الخروج من منطقة الصالات ثم جنوبًا على طريق المطار." },
      { km: 22.9, name: "الطريق 40 باتجاه الشرق", text: "طريق الرياض الدمام السريع، من الطرف الشرقي للمدينة." },
      { km: 60, name: "أعلى نقطة، 686 مترًا", text: "قمة الطريق، ومن هنا يغلب النزول." },
      { km: 122, name: "دخول الدهناء", text: "حزام طويل من الكثبان الحمراء يمتد عبر وسط المملكة. نحو 65 كم منه." },
      { km: 340, name: "النزول إلى السهل الساحلي", text: "ينخفض الطريق دون 100 متر، ويبدأ الهواء يشبه هواء الخليج." },
      { km: 418, name: "وسط الدمام", text: "ثم الخبر أو الظهران أو أينما كان عنوانك." },
    ],
    facts: [
      "كان قسم الرياض الدمام أول جزء يُبنى من الطريق 40، واكتمل عام 1961.",
      "توجد استراحات على طول الطريق، ومعظمها فيها مسجد. ويتوقف السائق متى طلبت.",
      "آخر 70 كم تقريبًا أقل من 50 مترًا ارتفاعًا: تكون في السهل الساحلي قبل أن ترى البحر بكثير.",
      "لا توجد رسوم عبور.",
    ],
  },
  weather: {
    heading: "من جفاف الرياض إلى رطوبة الساحل، الآن",
    intro: "قد يكون العصر نفسه جافًا معتدل الريح في المطار، وحارًا في الكثبان، ورطبًا في الدمام. قراءات مباشرة في ثلاث نقاط على طريقك، تتحدث في كل مرة تفتح فيها الصفحة.",
    seasons: [
      { t: "الصيف (يونيو–سبتمبر)", d: "الرياض حارة جافة، والدمام حارة رطبة. قد يتكثف البخار على النظارات وعدسات الكاميرا عند النزول من السيارة." },
      { t: "الشتاء (ديسمبر–فبراير)", d: "نهار معتدل وليالٍ باردة، وأحيانًا ليلة شديدة البرودة في الصحراء. أحضر سترة للتوقفات." },
      { t: "الغبار والضباب", d: "قد تثير الرياح القوية الغبار فوق الصحراء المفتوحة. وفي بعض الصباحات يتكون ضباب قرب الساحل وينقشع بعد الشروق." },
    ],
  },
  drops: {
    heading: "إلى أين على الساحل؟",
    intro: "المسافة بالطريق ووقت القيادة من الصالة 2 في مطار الرياض، قسناها لهذه الصفحة في حركة سير خفيفة. الأسعار في هذه الصفحة إلى الدمام؛ ولأي وجهة أخرى أرسل العنوان ونؤكد لك السعر.",
    board: { dest: "الوجهة", km: "بالطريق", time: "القيادة" },
    names: {
      centre: "وسط الدمام", corniche: "كورنيش الدمام", station: "محطة قطار الدمام", saihat: "سيهات", qatif: "القطيف",
      ithra: "إثراء، الظهران", kfupm: "جامعة الملك فهد للبترول والمعادن", tower: "برج مياه الخبر", khobar: "كورنيش الخبر (الجنوبي)",
      dmm: "مطار الملك فهد الدولي (DMM)", rastanura: "رأس تنورة", jubail: "الجبيل (الفناتير)",
    },
    mosaic: [
      { photo: "marjan", label: "كورنيش الدمام" },
      { photo: "waterTower", label: "برج مياه الخبر" },
      { photo: "ithra", label: "إثراء، الظهران" },
      { photo: "fanateer", label: "الفناتير، الجبيل" },
      { photo: "dmm", label: "مطار الملك فهد الدولي" },
    ],
    note: "مطار الدمام (DMM) هو الأقرب لأنه يقع بجانب مدخل الطريق 40. والخبر والجبيل أبعد من وسط الدمام بـ25 إلى 60 كم.",
  },
  compare: {
    heading: "سيارة أم رحلة جوية أم قطار؟",
    intro: "من لحظة خروجك من صالة الوصول في مطار الرياض إلى عنوان في وسط الدمام. أرقام تقريبية من الباب إلى الباب، جنبًا إلى جنب.",
    cols: [
      {
        mode: "سيارة خاصة",
        total: "نحو 4 ساعات",
        rows: ["من الصالة إلى بابك، نحو 3 س 55 د", "سعر واحد للسيارة كاملة", "حقائبك معك", "تنطلق متى كنت جاهزًا، على مدار الساعة"],
        best: true,
      },
      {
        mode: "رحلة جوية ثانية",
        total: "غالبًا 4 ساعات ونصف إلى 5",
        rows: ["إنهاء الإجراءات من جديد والانتظار، غالبًا ساعتان", "نحو ساعة و10 دقائق في الجو", "الحقائب، ثم نحو 35 كم من مطار الدمام إلى المدينة", "تذكرة لكل شخص"],
        best: false,
      },
      {
        mode: "القطار",
        total: "نحو 6 ساعات",
        rows: ["44 كم عبر الرياض إلى المحطة", "انتظار موعد الرحلة", "نحو 4 س 10 د إلى 4 س 25 د بالقطار", "من المحطة إلى بابك، وتذكرة لكل شخص"],
        best: false,
      },
    ],
    footnote: "تختلف مواعيد الطيران والقطار: تحقق منها مع شركة الطيران أو مشغل القطار. وأوقات الانتظار تعتمد على الجدول.",
  },
  notes: {
    heading: "ملاحظات مسافر، مرحلة بمرحلة",
    intro: "تفاصيل صغيرة تجعل أربع ساعات على الطريق أسهل.",
    stages: [
      {
        t: "قبل الهبوط",
        items: [
          { title: "عنوانك بالعربية", text: "السائقون يتحدثون العربية والأردية. رابط الموقع أو اسم فندقك بالعربية أسرع طريقة للاتفاق على الوجهة." },
          { title: "الهوية في حقيبة اليد", text: "الجواز أو الإقامة في متناول يدك لا في صندوق السيارة، فقد توجد نقاط تفتيش على الطرق السريعة." },
          { title: "هاتف مشحون", text: "أربع ساعات من الخرائط والرسائل تستنزف البطارية. أبقِ شاحنًا متنقلًا وسلكًا في متناولك." },
        ],
      },
      {
        t: "على الطريق",
        items: [
          { title: "الشمس أمامك صباحًا", text: "وأنت متجه شرقًا تكون شمس الصباح أمام السيارة، وبعد الظهر خلفك. النظارة الشمسية مفيدة إن انطلقت مبكرًا." },
          { title: "التوقف متى أردت", text: "صلاة أو قهوة أو استراحة: أخبر السائق، فيقف في أقرب استراحة." },
          { title: "في رمضان", text: "تزدحم الطرق في الساعة التي تسبق الإفطار. إن أردت الإفطار في الطريق فأخبرنا، وسيتوقف السائق." },
        ],
      },
      {
        t: "عند الوصول إلى الساحل",
        items: [
          { title: "الرطوبة", text: "في الأشهر الحارة يكون الساحل أرطب بكثير من الرياض، وهي أول ما تلاحظه عند فتح الباب." },
          { title: "زحام المساء", text: "تزدحم الدمام والخبر مساء أيام العمل. احسب وقتًا إضافيًا قليلًا للكيلومترات الأخيرة." },
          { title: "الأطفال", text: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
        ],
      },
    ],
  },
  askCars: "أكثر من 7 أشخاص، أو حقائب كثيرة؟ أرسل لنا التفاصيل عبر واتساب ونقترح عليك السيارة المناسبة.",
  back: {
    heading: "عائد إلى الرياض؟",
    text: "احجز من الدمام إلى الرياض لرحلة العودة غربًا، نحو 414 كم من وسط الدمام إلى وسط الرياض. وإن كنت ستطير من الساحل، فصفحة من مطار الدمام إلى الرياض تغطي الطريق نفسه من مطار الملك فهد الدولي.",
    link: { href: "/routes/dammam-to-riyadh", label: "من الدمام إلى الرياض" },
    link2: { href: "/routes/dammam-airport-to-riyadh", label: "من مطار الدمام إلى الرياض" },
  },
  related: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/riyadh-to-dammam", label: "من الرياض إلى الدمام", text: "انطلاقًا من عنوان في العاصمة", photo: "station" },
      { href: "/routes/riyadh-to-khobar", label: "من الرياض إلى الخبر", text: "إلى الكورنيش والظهران وجهة الجسر", photo: "lawns" },
      { href: "/routes/riyadh-to-jubail", label: "من الرياض إلى الجبيل", text: "شمالًا على الساحل إلى المدينة الصناعية", photo: "minaret" },
      { href: "/airport-transfer/riyadh-airport", label: "التوصيل من وإلى مطار الرياض", text: "كل الرحلات من مطار الملك خالد الدولي", photo: "departures" },
    ],
    chips: [
      { href: "/routes/riyadh-airport-to-riyadh", label: "من مطار الرياض إلى الرياض" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
      { href: "/routes/dammam-airport-to-riyadh", label: "من مطار الدمام إلى الرياض" },
      { href: "/intercity-transfers", label: "كل الرحلات بين المدن" },
    ],
  },
  steps: [
    { title: "أرسل رحلتك", text: "رقم الرحلة والصالة وتاريخ الهبوط ووقته، وعنوانك على الساحل." },
    { title: "من المسافرون", text: "عدد الركاب والحقائب، ومقاعد الأطفال مع أعمارهم." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ونقطة اللقاء والسعر، من 550 ريالًا إلى الدمام." },
    { title: "اهبط وانطلق", text: "من الصالة إلى بابك، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  cta: { heading: "احجز سيارتك من مطار الرياض إلى الدمام", text: "أرسل رقم رحلتك والصالة وموعد الهبوط وعنوانك في الدمام أو الخبر وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const RDM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الرياض إلى الدمام؟", answer: "السيدان الخاصة (حتى 3 ركاب) من 550 ريالًا، وتويوتا فورتشنر (حتى 5) من 700 ريال، والفان (حتى 7) من 750 ريالًا، وجي إم سي يوكن (حتى 7) من 1,000 ريال، للاتجاه الواحد وللسيارة كاملة. ونؤكد لك السعر النهائي قبل السفر." },
  { question: "كم تبعد الدمام عن مطار الرياض؟", answer: "نحو 418 كم بالطريق من مطار الملك خالد الدولي إلى وسط الدمام. والظهران على بعد نحو 422 إلى 427 كم، والخبر 435 إلى 442 كم، والجبيل نحو 477 كم." },
  { question: "كم تستغرق الرحلة من مطار الرياض إلى الدمام؟", answer: "نحو 4 ساعات من القيادة في حركة سير خفيفة: قرابة 3 ساعات و55 دقيقة إلى وسط الدمام، و4 ساعات و10 دقائق إلى كورنيش الخبر. والتوقفات وزحام المساء على الساحل تزيد ذلك." },
  { question: "هل السعر نفسه من الرياض إلى الدمام؟", answer: "نعم. الانطلاق من المطار بالسعر نفسه للانطلاق من الرياض: من 550 ريالًا للسيدان." },
  { question: "هل نمر عبر الرياض؟", answer: "لا. تتجه السيارة جنوبًا على طريق المطار وتدخل الطريق 40 عند الطرف الشرقي للمدينة، على بعد نحو 23 كم من الصالة. ولا يزيد ذلك إلا نحو 4 كم مقارنة بالانطلاق من وسط الرياض." },
  { question: "هل السعر للشخص؟", answer: "لا. السعر للسيارة، فيدفع المسافرون معًا سعرًا واحدًا ما دام الركاب والحقائب يتسعون في السيارة." },
  { question: "من أي صالات مطار الرياض تستلمون الركاب؟", answer: "عند آخر مراجعة لنا (30 نوفمبر 2026) كانت الصالتان 1 و2 قد استأنفتا العمل، ولم يُعلن موعد لبقية الصالات. أرسل رقم رحلتك والصالة عند الحجز؛ كل استلام من مطار الرياض يُؤكد على حدة." },
  { question: "هل توصلونني إلى الخبر أو الظهران أو الجبيل بدلًا من الدمام؟", answer: "نعم. الأسعار في هذه الصفحة إلى الدمام؛ أرسل عنوانك في الخبر أو الظهران أو القطيف أو الجبيل أو رأس تنورة ونؤكد لك السعر." },
  { question: "هل السيارة أفضل من رحلة جوية إلى الدمام؟", answer: "من الباب إلى الباب كثيرًا ما يتقاربان. الرحلة الجوية نحو ساعة و10 دقائق في الجو، لكنك تنهي الإجراءات من جديد وتنتظر، ثم تقطع نحو 35 كم من مطار الملك فهد الدولي إلى الدمام. أما السيارة فتستغرق نحو 4 ساعات من الصالة إلى بابك، بسعر واحد للمجموعة كلها." },
  { question: "وماذا عن القطار؟", answer: "تبعد محطة قطار الرياض نحو 44 كم عن المطار عبر المدينة. ويستغرق القطار نحو 4 ساعات و10 دقائق إلى 4 ساعات و25 دقيقة إلى الدمام، فيصل المجموع مع التنقل في الطرفين عادة إلى نحو ست ساعات." },
  { question: "رحلتي تهبط في وقت متأخر من الليل. هل هذه مشكلة؟", answer: "لا. نعمل على مدار الساعة. أرسل موعد الهبوط عند الحجز." },
  { question: "هل يتوقف السائق في الطريق؟", answer: "نعم، متى طلبت، للصلاة أو الطعام أو الراحة. توجد استراحات على الطريق 40، ومعظمها فيها مسجد." },
  { question: "هل تختلف أوقات الصلاة في الدمام؟", answer: "نعم، تكون أبكر قليلًا. تقع الدمام شرق الرياض بنحو 3.4 درجة، فتحين كل صلاة قبل توقيت الرياض بنحو 10 إلى 17 دقيقة، بحسب الصلاة والموسم." },
  { question: "هل توجد رسوم عبور بين الرياض والدمام؟", answer: "لا. لا توجد رسوم عبور على الطريق 40." },
  { question: "هل يمكنني طلب مقاعد الأطفال؟", answer: "نعم. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها." },
  { question: "ما اللغات التي يتحدثها السائقون؟", answer: "العربية والأردية. ويساعد أن يكون عنوانك رابط موقع أو مكتوبًا بالعربية." },
];

const W = "https://en.wikipedia.org/wiki/";
export const RDM_MENTIONS = [
  { "@type": "Airport", name: "King Khalid International Airport", iataCode: "RUH", sameAs: `${W}King_Khalid_International_Airport` },
  { "@type": "City", name: "Dammam", sameAs: `${W}Dammam` },
  { "@type": "City", name: "Riyadh", sameAs: `${W}Riyadh` },
  { "@type": "City", name: "Khobar", sameAs: `${W}Khobar` },
  { "@type": "City", name: "Dhahran", sameAs: `${W}Dhahran` },
  { "@type": "Place", name: "Highway 40 (Saudi Arabia)", sameAs: `${W}Highway_40_(Saudi_Arabia)` },
  { "@type": "Place", name: "Ad-Dahna desert", sameAs: `${W}Ad-Dahna_desert` },
  { "@type": "Place", name: "Eastern Province", sameAs: `${W}Eastern_Province,_Saudi_Arabia` },
  { "@type": "Country", name: "Saudi Arabia", sameAs: `${W}Saudi_Arabia` },
];
