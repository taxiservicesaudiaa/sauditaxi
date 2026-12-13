import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";

/**
 * /routes/dammam-to-riyadh — copy for components/routes/DammamRiyadhRouteView.tsx (report 108).
 *
 * Intent: "Dammam to Riyadh taxi / private car: how long, how far, from the airport, to my address in Riyadh."
 * Angle: "start where you are". Most bookings start at King Fahd International Airport or an address on the coast
 * (Dammam, Al Khobar, Dhahran), so the page is organised around the three kinds of starting point, then the drive
 * west and the arrival in Riyadh. Distinct from /routes/riyadh-to-dammam (report 107: fares, car/train/plane
 * ledger, day-trip schedule) and /routes/bahrain-to-riyadh (border first).
 *
 * PRICE: quote only until 13 Dec 2026; then from SAR 550 sedan / 700 Toyota Fortuner / 750 van / 1,000 GMC Yukon (partner
 * sheet "Dammam → Riyadh", confirmed by the user 13 Dec 2026), shown on the page and in the schema as starting prices.
 * OWNER-CONFIRMED: DMM flight tracking (earlier owner rule); 24/7 and the contact statement "Chat with us on WhatsApp
 * 24/7, call us any time, and email us about anything" (3 Dec 2026); stops on request, no overnight stays
 * (30 Nov 2026); drivers speak Arabic and Urdu (1 Dec 2026); child-seat sentence.
 * Bahrain travellers are pointed to /routes/bahrain-to-riyadh (pickup in Bahrain, same car; owner 1 Dec 2026)
 * rather than offering a Saudi-side causeway pickup, which has not been confirmed.
 * NOT published: name boards, free waiting, fuel or other inclusions, English-speaking drivers, licensing.
 *
 * Routing (OSRM, 3 Dec 2026), driving only, light traffic, to central Riyadh (24.7136, 46.6753):
 *   central Dammam 412.7 km 238 min · DMM airport 398.5 km 230 min · Saihat 417.9 km 242 min
 *   Dhahran (KFUPM) 420.4 km 244 min · Al Khobar Corniche 426.1 km 246 min · Qatif 425.8 km 251 min
 *   Ras Tanura 453.5 km 293 min · Jubail Industrial City 457.9 km 276 min
 *   from central Dammam to RUH T2 406.8 km 238 min · KAFD 408.7 km 236 min · Riyadh railway station 409.1 km 240 min
 *   Olaya (Kingdom Centre) 413.1 km 239 min · Boulevard City 413.4 km 241 min · Diriyah (At-Turaif) 415.0 km 241 min
 *   Diplomatic Quarter 422.8 km 245 min.
 */

export const D2R_PATH = "/routes/dammam-to-riyadh";
export const D2R_REVIEWED = "2026-12-03";

export const D2R_PHOTOS = {
  hero: RIYADH_PHOTOS.skyline,
  dmm: BATHA_PHOTOS.airport,
  coast: KHOBAR_PHOTOS.skyline,
  olaya: RIYADH_PHOTOS.kingdom,
};

export const D2R = {
  h1: "Dammam to Riyadh Private Transfer",
  kicker: "Intercity private transfer · Dammam → Riyadh",
  intro:
    "Wherever you are in the Eastern Province, a private car and driver can take you to your door in Riyadh: from King Fahd International Airport, a hotel on the Khobar Corniche, an office in Dhahran or a home in Dammam. About four hours west on Highway 40, with nobody else in the car.",
  tag: { label: "Westbound", rows: ["≈413 km", "About 4 hours", "Highway 40"] },
  summary:
    "Dammam to Riyadh is about 413 km by road from central Dammam to central Riyadh, and about 4 hours of driving in normal traffic. From King Fahd International Airport it is a little shorter, about 399 km; from Al Khobar or Dhahran, about 420–426 km. Almost the whole journey is on Highway 40, the Riyadh–Dammam expressway. A private car collects you at your address or the airport and drops you at your door in Riyadh, at any hour. It costs from SAR 550 for a sedan, SAR 700 for a Toyota Fortuner, SAR 750 for a van and SAR 1,000 for a GMC Yukon, one way for the whole car.",
  glance: [
    { q: "How far is it?", a: "About 413 km from central Dammam to central Riyadh; 399 km from the airport, 420–426 km from Al Khobar or Dhahran." },
    { q: "How long does it take?", a: "About 4 hours of driving. Allow more if you reach Riyadh at rush hour or want stops." },
    { q: "What road?", a: "Highway 40, west from the coast, then Riyadh's ring roads to your address." },
    { q: "What does it cost?", a: "From SAR 550 for a sedan, up to SAR 1,000 for a GMC Yukon, for the whole car. We confirm your exact price when you book." },
  ],
  starts: {
    heading: "Where are you starting from?",
    intro: "Three kinds of pickup cover nearly every booking on this route. Each one works a little differently.",
    items: [
      {
        id: "airport",
        title: "King Fahd International Airport (DMM)",
        dist: "≈399 km · about 3¾–4 h to central Riyadh",
        points: [
          "We track your flight, so a delay moves the pickup with it.",
          "The meeting point at the terminal is confirmed with you when you book.",
          "Straight from arrivals to Riyadh, without going into Dammam first.",
        ],
      },
      {
        id: "coast",
        title: "Dammam, Al Khobar, Dhahran or Saihat",
        dist: "≈413–426 km · about 4 h",
        points: [
          "Collected from your hotel, home, office or compound gate.",
          "A good choice after meetings in Dhahran or a stay on the Corniche.",
          "Tell us the exact address and the time you want to leave.",
        ],
      },
      {
        id: "north",
        title: "Qatif, Ras Tanura or Jubail",
        dist: "≈426–458 km · about 4¼–5 h",
        points: [
          "The car comes to you, further up the coast.",
          "Jubail and Ras Tanura add about half an hour to an hour of driving.",
          "Ask for a quote from your exact address.",
        ],
      },
    ],
    bahrain: "Starting in Bahrain? The same car can collect you there and cross the King Fahd Causeway with you.",
  },
  drive: {
    heading: "The drive west, stage by stage",
    intro: "Leaving the coast, the land and the traffic change several times before Riyadh's towers appear.",
    stages: [
      { title: "Leaving the coast", text: "From Dammam, Khobar or the airport, the car heads inland and joins Highway 40. The first stretch is the busiest, with commuter traffic around the Dammam metropolitan area." },
      { title: "The open plain", text: "Then comes a long, straight run west across flat, open desert. This is where most people sleep, read or work, and where it's easiest to ask for a stop at a service area." },
      { title: "The red sands of Ad-Dahna", text: "Closer to Riyadh than to the coast, the highway crosses the Ad-Dahna, a band of red dunes. Once you're through them, Riyadh is not far." },
      { title: "Into Riyadh", text: "The highway reaches the east side of the city and the driver takes the ring roads to your hotel, home, office or the airport." },
    ],
    note: "Stops are wherever you ask: prayer, food or a rest. There are no road tolls on Highway 40.",
  },
  arrive: {
    heading: "Arriving in Riyadh",
    intro: "Road distance and driving time from central Dammam to common destinations, measured for this page.",
    rows: [
      { name: "King Khalid International Airport (RUH)", km: "≈407 km", time: "about 4 h" },
      { name: "King Abdullah Financial District (KAFD)", km: "≈409 km", time: "about 4 h" },
      { name: "Riyadh railway station", km: "≈409 km", time: "about 4 h" },
      { name: "Olaya and the Kingdom Centre", km: "≈413 km", time: "about 4 h" },
      { name: "Boulevard City", km: "≈413 km", time: "about 4 h" },
      { name: "Diriyah and At-Turaif", km: "≈415 km", time: "about 4 h" },
      { name: "Diplomatic Quarter", km: "≈423 km", time: "about 4 h" },
    ],
    flight: {
      title: "Catching a flight from Riyadh?",
      text: "Allow the 4-hour drive, time for traffic and your airline's check-in deadline. Riyadh airport is running Terminals 1 and 2 since its October 2026 reopening, so check your terminal with the airline before you set off.",
    },
  },
  quote: {
    heading: "How your fare is worked out",
    intro: "Fares start from SAR 550 for a sedan, SAR 700 for a Toyota Fortuner, SAR 750 for a van and SAR 1,000 for a GMC Yukon, for the whole car, not per person. These are what moves your exact price:",
    factors: [
      { title: "The car", text: "A sedan, an SUV, a van or a minibus, depending on how many people and bags." },
      { title: "Where you start", text: "The airport, an address in Dammam, Khobar or Dhahran, or further north in Jubail or Ras Tanura." },
      { title: "Where you finish", text: "Your hotel, home or office in Riyadh, or the airport." },
      { title: "Anything extra", text: "Extra stops, a second pickup or child seats. Tell us up front so the quote covers them." },
    ],
    note: "Nothing is charged for asking. Message us on WhatsApp or send the form below and we confirm your exact price in writing.",
  },
  travellers: {
    heading: "Who takes this road",
    items: [
      { title: "Arriving at DMM", text: "Landed in Dammam but staying or working in Riyadh? Go straight from the airport, without a connecting flight." },
      { title: "After work on the coast", text: "Engineers, consultants and visitors heading back to the capital after a project in Dhahran, Jubail or Ras Tanura." },
      { title: "Families", text: "One car for everyone and the luggage. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Students and movers", text: "Moving to Riyadh for study or work, with more bags than a train or plane allows." },
    ],
  },
  vehicles: {
    heading: "Pick a car for the group",
    intro: "Count the people and the bags, then choose a category with room for both. Starting fares are shown above; the models are typical examples.",
  },
  contact: {
    heading: "We're here around the clock",
    text: "Chat with us on WhatsApp 24/7, and email us about anything: a quote, a change of flight or a question before you travel.",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Send the trip", text: "Pickup address or flight number, Riyadh address, date and time." },
      { title: "Say who's going", text: "Number of people and bags, plus any child seats with ages." },
      { title: "Get your quote", text: "A written fare for the whole car." },
      { title: "Confirm", text: "You receive the car, the fare and the pickup details in writing." },
      { title: "Travel", text: "The driver collects you and takes you to the door. Drivers speak Arabic and Urdu." },
    ],
  },
  cta: {
    heading: "Get a Dammam to Riyadh Quote",
    text: "Send your pickup in the Eastern Province (or your flight number), your Riyadh address, the travel day and the number of travellers and bags. We reply with a written quote for the whole car.",
  },
};

export const D2R_FAQS: Faq[] = [
  { question: "How far is Riyadh from Dammam by road?", answer: "About 413 km from central Dammam to central Riyadh. From King Fahd International Airport it is about 399 km, and from Al Khobar or Dhahran about 420–426 km." },
  { question: "How long is the drive from Dammam to Riyadh?", answer: "About 4 hours of driving in normal traffic. Reaching Riyadh in the morning or evening rush, or stopping on the way, adds time." },
  { question: "How much is a taxi from Dammam to Riyadh?", answer: "From SAR 550 for a sedan, SAR 700 for a Toyota Fortuner, SAR 750 for a van and SAR 1,000 for a GMC Yukon, one way for the whole car, not per person. We confirm your exact price when you book." },
  { question: "Can you pick me up at Dammam airport?", answer: "Yes. We pick up at King Fahd International Airport and track your flight, so a delay moves the pickup with it. The meeting point is confirmed with you when you book." },
  { question: "Can you collect me in Al Khobar or Dhahran?", answer: "Yes. We collect from hotels, homes, offices and compounds in Al Khobar, Dhahran, Dammam, Saihat and Qatif, and further north in Jubail and Ras Tanura." },
  { question: "Which road does the driver take?", answer: "Highway 40, the Riyadh–Dammam expressway, for almost the whole trip. It crosses the Ad-Dahna sand belt before reaching the east side of Riyadh." },
  { question: "Can you take me to Riyadh airport for a flight?", answer: "Yes. King Khalid International Airport is about 407 km from central Dammam. Allow for the drive, traffic and your airline's check-in time, and check your terminal with the airline." },
  { question: "Is a private car better than the train from Dammam?", answer: "The SAR East Train runs between Dammam and Riyadh and suits people travelling light between the two stations. A private car collects you at your door or the airport, takes everyone and the luggage for one fare, and drops you at your exact address in Riyadh." },
  { question: "I'm in Bahrain. Can I travel to Riyadh in the same car?", answer: "Yes. Book our Bahrain to Riyadh transfer: the car collects you in Bahrain and the same driver crosses the King Fahd Causeway with you and continues to Riyadh." },
  { question: "Can I be collected late at night, for example after a night flight into Dammam?", answer: "Yes. We work 24/7, and for an airport pickup we follow your flight's actual arrival time." },
  { question: "Can we stop for prayer or a meal on the way to Riyadh?", answer: "Of course. Tell the driver when you'd like a break and they'll pull in at the next service area on Highway 40." },
  { question: "Do I pay any road tolls on the way?", answer: "No. Highway 40 between the Eastern Province and Riyadh is toll-free." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "What languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
  { question: "How do I contact you?", answer: "Chat with us on WhatsApp 24/7 on +966 53 901 3457, and email us about anything. You can also send the quote form on this page." },
];
