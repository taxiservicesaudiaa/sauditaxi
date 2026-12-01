import type { Faq } from "@/data/faqs";

/**
 * /routes/jeddah-to-madinah — copy for components/routes/JeddahMadinahRouteView.tsx (report 92).
 *
 * Routing (OSRM / Valhalla, 1 Dec 2026) to Al-Masjid an-Nabawi (24.4672, 39.6112), free-flow:
 *   Central Jeddah, Tahlia St (21.5527, 39.1628): 403.4 / 404.8 km, 272 / 234 min
 *   Al-Balad (21.4860, 39.1877): 410.2 / 411.6 km, 279 / 243 min
 *   King Abdulaziz International Airport, Terminal 1 (21.6673, 39.1712): 397.4 / 398.8 km, 275 / 238 min
 *   Roads (OSRM steps): Highway 5 north out of Jeddah (57–75 km), then Highway 15 for ≈300 km into Madinah.
 *   Valhalla has_toll: false. The old "420 km, 4.5–5 hours" is replaced.
 * Haramain High Speed Railway: official portal sar.hhr.sa (loaded 1 Dec 2026) lists stations
 *   Al-Sulimaniyah – Jeddah, Airport – Jeddah, KAEC and Madinah (plus Makkah). Wikipedia: 3.75 km branch
 *   line to King Abdulaziz International Airport. Madinah station (OSM 24.4723, 39.6996) is ≈9 km in a
 *   straight line east of the Prophet's Mosque.
 * JED operating rules (owner, Nov 2026): no flight tracking, name board, arrivals-hall meeting, free
 *   waiting or luggage help; the airport meeting point is confirmed individually. 24/7 confirmed.
 * Removed: driver waits at any terminal, flight tracking, arrivals meeting, luggage help, planned or
 *   halfway rest stops, "no tolls on any Saudi highway", fixed price, guaranteed late-night pickups.
 * MAP_* points: OSRM route geometry sampled to 90 points (lon, lat).
 */

export const JMD_PATH = "/routes/jeddah-to-madinah";
export const JMD_REVIEWED = "2026-12-01";

export const MAP_CITY: [number, number][] = [[39.163,21.553],[39.174,21.556],[39.17,21.569],[39.161,21.594],[39.154,21.621],[39.149,21.638],[39.131,21.666],[39.121,21.717],[39.15,21.762],[39.134,21.787],[39.117,21.809],[39.125,21.863],[39.122,21.913],[39.13,21.938],[39.124,21.971],[39.117,22.078],[39.116,22.22],[39.126,22.273],[39.162,22.284],[39.2,22.28],[39.229,22.281],[39.236,22.298],[39.271,22.317],[39.302,22.333],[39.324,22.356],[39.33,22.378],[39.348,22.408],[39.37,22.433],[39.418,22.437],[39.496,22.484],[39.543,22.488],[39.571,22.496],[39.596,22.523],[39.621,22.562],[39.634,22.593],[39.646,22.627],[39.681,22.681],[39.728,22.709],[39.786,22.777],[39.819,22.82],[39.862,22.856],[39.887,22.893],[39.901,22.93],[39.91,22.953],[39.919,22.999],[39.943,23.052],[39.956,23.085],[39.95,23.126],[39.953,23.177],[39.951,23.228],[39.942,23.261],[39.926,23.3],[39.925,23.321],[39.918,23.339],[39.894,23.38],[39.865,23.427],[39.864,23.466],[39.868,23.503],[39.871,23.534],[39.861,23.557],[39.835,23.586],[39.807,23.645],[39.794,23.699],[39.753,23.746],[39.705,23.769],[39.648,23.811],[39.621,23.861],[39.576,23.92],[39.563,23.948],[39.565,23.969],[39.556,24.001],[39.552,24.031],[39.571,24.044],[39.601,24.06],[39.597,24.092],[39.57,24.137],[39.566,24.187],[39.56,24.242],[39.563,24.292],[39.557,24.333],[39.554,24.363],[39.543,24.394],[39.553,24.418],[39.576,24.43],[39.603,24.436],[39.593,24.449],[39.594,24.455],[39.601,24.461],[39.609,24.463],[39.611,24.467]];
export const MAP_AIRPORT: [number, number][] = [[39.172,21.667],[39.18,21.663],[39.182,21.656],[39.2,21.657],[39.205,21.653],[39.202,21.702],[39.171,21.78],[39.14,21.786],[39.121,21.798],[39.12,21.841],[39.123,21.899],[39.129,21.929],[39.124,21.955],[39.121,22.033],[39.114,22.16],[39.119,22.257],[39.138,22.286],[39.183,22.281],[39.219,22.276],[39.23,22.285],[39.245,22.303],[39.287,22.324],[39.313,22.339],[39.331,22.363],[39.333,22.389],[39.354,22.421],[39.388,22.434],[39.455,22.453],[39.512,22.482],[39.548,22.49],[39.578,22.5],[39.601,22.532],[39.624,22.57],[39.636,22.599],[39.647,22.631],[39.687,22.688],[39.735,22.714],[39.792,22.786],[39.821,22.823],[39.864,22.857],[39.891,22.897],[39.901,22.93],[39.91,22.953],[39.918,22.998],[39.943,23.05],[39.956,23.083],[39.952,23.12],[39.95,23.172],[39.953,23.224],[39.946,23.254],[39.932,23.294],[39.925,23.317],[39.92,23.331],[39.901,23.368],[39.872,23.414],[39.864,23.457],[39.866,23.493],[39.869,23.525],[39.867,23.546],[39.844,23.574],[39.818,23.616],[39.802,23.667],[39.775,23.73],[39.728,23.762],[39.669,23.79],[39.633,23.831],[39.604,23.879],[39.567,23.934],[39.565,23.957],[39.563,23.978],[39.551,24.016],[39.559,24.041],[39.582,24.043],[39.604,24.069],[39.593,24.098],[39.572,24.155],[39.561,24.201],[39.561,24.258],[39.561,24.302],[39.552,24.344],[39.554,24.367],[39.544,24.402],[39.556,24.419],[39.578,24.431],[39.603,24.436],[39.592,24.452],[39.594,24.455],[39.602,24.461],[39.609,24.463],[39.611,24.467]];
export const MAP_POINTS = {
  jeddah: { name: "Central Jeddah", lon: 39.1628, lat: 21.5527 },
  airport: { name: "King Abdulaziz Intl Airport (JED)", lon: 39.1712, lat: 21.6673 },
  madinah: { name: "Madinah · Prophet's Mosque", lon: 39.6112, lat: 24.4672 },
};

export const JMD = {
  h1: "Private Transfer from Jeddah to Madinah",
  kicker: "Pilgrimage journey · Jeddah → Madinah",
  intro:
    "Landed in Jeddah and heading for the city of the Prophet ﷺ first? A private car takes you, your family and your luggage north from Jeddah Airport or your Jeddah address to your hotel in Madinah, about 400 km and around four hours of driving away.",
  summary:
    "Jeddah to Madinah is about 400–405 km by road from central Jeddah to the Prophet's Mosque, and about 400 km from King Abdulaziz International Airport, usually 4–4½ hours of driving on Highway 15. A private transfer takes you to your hotel or address in Madinah and is arranged by quotation.",
  facts: [
    { k: "Road distance", v: "≈400–405 km" },
    { k: "Driving time", v: "About 4–4½ hours" },
    { k: "Pickup", v: "Jeddah city or airport" },
    { k: "Destination", v: "Madinah" },
  ],
  starts: [
    { title: "From central Jeddah", km: "≈403–405 km", time: "4–4½ hours", text: "Measured from Tahlia Street. Pickup at your hotel or home in Jeddah." },
    { title: "From Jeddah Airport", km: "≈397–399 km", time: "4–4½ hours", text: "Measured from Terminal 1 of King Abdulaziz International Airport. The meeting point is confirmed with you individually." },
  ],
  stages: {
    heading: "How the journey unfolds",
    items: [
      { title: "Pickup in Jeddah", text: "At the airport or your Jeddah address. The exact pickup arrangement is confirmed with you individually." },
      { title: "North on the highway", text: "A private car north from Jeddah towards Madinah." },
      { title: "Arrival in Madinah", text: "At the hotel or destination confirmed in your quotation." },
    ],
  },
  benefits: {
    heading: "Why travel privately",
    items: [
      "A car for your travelling party only.",
      "One direct journey from Jeddah to Madinah.",
      "A vehicle chosen for your passengers and luggage.",
      "Suitable for pilgrims, families and individual travellers.",
      "A quotation you confirm before you travel.",
    ],
  },
  audience: {
    heading: "Who this route suits",
    items: [
      { title: "Pilgrims visiting Madinah first", text: "Some visitors begin their trip in Madinah and travel to Makkah later. The drive north is a straight run to the city.", photo: "plaza" as const },
      { title: "Families after a long flight", text: "Everyone and every bag in one vehicle from Jeddah, at the time you choose.", photo: "airport" as const },
      { title: "Visitors to the Prophet's Mosque", text: "Straight to a hotel in the central area around Al-Masjid an-Nabawi.", photo: "aerial" as const },
      { title: "Travellers continuing to Makkah", text: "Madinah first, then a separate onward transfer to Makkah when you're ready.", photo: "quba" as const },
    ],
  },
  goodToKnow: {
    heading: "Good to know before travelling",
    items: [
      { title: "Exact pickup location", text: "Your Jeddah address, or your terminal and arrival time if you're landing." },
      { title: "Your Madinah hotel", text: "The hotel name or address, not only the city." },
      { title: "Passengers and luggage", text: "How many people, suitcases and cabin bags." },
      { title: "Departure time", text: "When you'd like to leave. We work 24/7." },
      { title: "Child seats", text: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Stops on the way", text: "Mention any stops you'd like when you request your quotation." },
    ],
  },
  overview: {
    heading: "Jeddah to Madinah: route overview",
    paragraphs: [
      "The road leaves Jeddah heading north, then joins Highway 15 for about 300 km of open, empty country before the black lava hills around Madinah appear and the city gathers around the Prophet's Mosque.",
      "From central Jeddah it is about 403–405 km to the Prophet's Mosque, and from Terminal 1 of the airport about 397–399 km. Both take around 4–4½ hours of pure driving in normal traffic.",
      "Your total journey time is longer than the driving time. Traffic leaving Jeddah, any stops you take and the final streets of central Madinah all add to it.",
      "After a long international flight, many travellers find a four-hour drive tiring. It helps to tell us your landing time, how many people are travelling and whether you'd like to stop on the way, so the plan in your quotation fits your arrival.",
    ],
    tolls: "The routing data we checked shows no toll sections on this road. Your confirmed quotation sets the price of the transfer.",
  },
  madinah: {
    heading: "Arriving in Madinah",
    intro: "Share the exact hotel or address when you request a quotation. A transfer takes you to that destination; visits to other places are separate requests.",
    items: [
      { name: "Al-Masjid an-Nabawi and the central hotels", text: "Most pilgrims stay in the hotel district around the Prophet's Mosque. If a car can't reach the entrance, the nearest drop-off point is agreed with you.", photo: "aerial" as const },
      { name: "Hotels elsewhere in Madinah", text: "Hotels and homes in the wider city, quoted to the exact address.", photo: "plaza" as const },
      { name: "Quba Mosque and Mount Uhud", text: "Two places many visitors go to during their stay, each as a separate journey from your hotel.", photo: "uhud" as const },
    ],
  },
  vehicles: {
    heading: "Vehicle options and pilgrim travel advice",
    intro: "Choose by the number of passengers and the suitcases and cabin bags you carry. Families with luggage from a long trip are often more comfortable in an SUV or van; groups can request a minibus. The vehicle category is confirmed in your quotation; models are examples, not guarantees.",
  },
  train: {
    heading: "Private car or the Haramain train?",
    intro: "The Haramain High Speed Railway links Jeddah and Madinah, with a station at King Abdulaziz International Airport as well as Al-Sulimaniyah station in the city. Both options can work well; it depends on your plans.",
    train: [
      "Stations at Jeddah Airport and Al-Sulimaniyah in Jeddah.",
      "Madinah station is about 9 km east of the Prophet's Mosque, so you'll need onward transport to your hotel.",
      "Suits travellers whose timetable, tickets and station access fit their plans.",
    ],
    car: [
      "A road journey from your pickup point to your agreed destination in Madinah.",
      "No station transfers at either end; your bags stay in one vehicle.",
      "You choose the departure time.",
    ],
    note: "Check current timetables, fares and luggage rules with the official Haramain railway.",
    source: { href: "https://sar.hhr.sa", label: "Haramain High Speed Railway (official site)" },
  },
  makkah: {
    heading: "Continuing to Makkah",
    text: "Visiting Madinah first and Makkah later? Request the onward Madinah to Makkah journey as a separate transfer, quoted for your dates and hotels.",
    href: "/routes/madinah-to-makkah",
    label: "Madinah to Makkah transfer",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Pickup", text: "Your Jeddah address, or the airport and your arrival details." },
      { title: "Destination", text: "Your hotel or address in Madinah." },
      { title: "Details", text: "Date, preferred time, passengers and luggage." },
      { title: "Quotation", text: "We reply with your quotation." },
      { title: "Confirm", text: "Review it and confirm your transfer." },
    ],
  },
  cta: {
    heading: "Planning Your Journey from Jeddah to Madinah?",
    text: "Share your pickup location, travel date, Madinah destination and the number of passengers and bags. We'll reply with a quotation.",
  },
};

export const JMD_FAQS: Faq[] = [
  { question: "How far is Madinah from Jeddah?", answer: "About 403–405 km by road from central Jeddah to the Prophet's Mosque, and about 397–399 km from Terminal 1 of King Abdulaziz International Airport." },
  { question: "How long does the Jeddah to Madinah drive take?", answer: "Usually 4–4½ hours of driving in normal traffic. Your total journey time is longer once you add stops and traffic leaving Jeddah or in central Madinah." },
  { question: "Can I book pickup from Jeddah Airport?", answer: "Yes. Tell us your terminal, flight number and arrival time, and the meeting point is confirmed with you individually." },
  { question: "Can I travel directly to a hotel near the Prophet's Mosque?", answer: "Yes. Give us the hotel name and the transfer is quoted to it. If a car can't reach the entrance, the nearest drop-off point is agreed with you." },
  { question: "Should I take the Haramain train or a private transfer?", answer: "It depends on your plans. The train has stations at Jeddah Airport and in Jeddah city, and its Madinah station is about 9 km from the Prophet's Mosque. A private car takes you by road from your pickup to your hotel with your bags in one vehicle." },
  { question: "Can I request a rest stop?", answer: "Yes. Mention any stops you'd like when you request your quotation." },
  { question: "Can families and groups book a private transfer?", answer: "Yes. Tell us how many adults and children are travelling and how much luggage you have, and we suggest a vehicle with room for everyone, up to a minibus for larger groups." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I book a return Madinah to Jeddah transfer?", answer: "You can request the return journey from Madinah to Jeddah as a separate transfer, quoted for your date and pickup." },
  { question: "Can I continue from Madinah to Makkah?", answer: "Yes. The Madinah to Makkah journey is a separate transfer; request it with your dates and hotels." },
  { question: "What luggage information should I provide?", answer: "The number of large suitcases, cabin bags and any extra items such as pushchairs, wheelchairs or Zamzam containers, so the vehicle in your quotation has room for everything." },
  { question: "How do I receive a quotation?", answer: "Send your pickup location, Madinah destination, date, preferred time, passengers and luggage through the form or WhatsApp, and we reply with a quotation." },
];
