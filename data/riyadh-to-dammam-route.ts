import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";
import { MAKKAH_EXTRA_PHOTOS } from "@/data/makkah-photos";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";

/**
 * /routes/riyadh-to-dammam — copy for components/routes/RiyadhDammamRouteView.tsx (report 107).
 *
 * Intent: "Riyadh to Dammam taxi: how much, how long, road or train or plane, can I do it in a day?"
 * Angle: the capital-to-Gulf-coast working corridor. A "timetable" design built around a departure-board
 * hero, a door-to-door time ledger (car vs train vs plane), an example same-day schedule, the Highway 40 story,
 * and an Eastern Province drop-off board. Kept distinct from /routes/riyadh-to-khobar, /routes/riyadh-to-jubail
 * and /routes/riyadh-to-bahrain, which cover their own destinations.
 *
 * PRICES (updated 16 Dec 2026, same as Dammam to Riyadh): sedan 550 SAR, Toyota Fortuner 700 SAR, van 750 SAR,
 * GMC Yukon 1,000 SAR, Riyadh to Dammam. Shown as one way, for the whole car. Other vehicles and other Eastern Province drop-offs are quoted.
 * OWNER-CONFIRMED: 24/7 (WhatsApp chat, calls and email: "Chat with us on WhatsApp 24/7, call us any time, and email
 * us about anything", 3 Dec 2026); stops anywhere on request; no overnight stays (30 Nov 2026); drivers speak Arabic
 * and Urdu (1 Dec 2026); RUH pickups for long-distance transfers (1 Dec 2026); child-seat sentence.
 * NOT published (unconfirmed): free waiting, a waiting/return-the-same-day rate, flight tracking at RUH, name boards,
 * fuel or other inclusions, English-speaking drivers, licensing, competitor vehicle capacities and luxury models.
 *
 * Routing (OSRM, 3 Dec 2026), driving only, light traffic, from central Riyadh (24.7136, 46.6753):
 *   central Dammam 413.9 km 236 min · Dammam Corniche 417.0 km 237 min · King Fahd Intl Airport (DMM) 399.0 km 229 min
 *   Dhahran (KFUPM) 419.4 km 241 min · Al Khobar Corniche 425.5 km 245 min · Qatif 424.8 km 246 min
 *   Jubail Industrial City 458.3 km 275 min · Ras Tanura 460.4 km 290 min · King Fahd Causeway (Saudi side) 466.2 km 275 min
 *   to central Dammam from KAFD 413.7 km 238 min · Olaya (Kingdom Centre) 414.1 km 237 min · RUH T2 422.5 km 241 min
 *   Diplomatic Quarter 423.7 km 242 min · north Riyadh (Al Malqa) 416.4 km 238 min · east Riyadh (Al Naseem) 397.8 km 230 min
 *   Road sequence: Riyadh streets → Highway 40 ≈397 km → King Khalid Street into Dammam.
 * Train: SAR East Train, Riyadh–Dammam with stops at Abqaiq and Hofuf; booking-site timetables show about
 *   4 h 10 min–4 h 25 min station to station (seat61, 12go, almosafer; Dec 2026). Not tied to a timetable.
 * Flights: RUH–DMM nonstop about 1 h 10 min in the air (flightsfrom, airportoverview, directflights; Dec 2026).
 *   Riyadh airport is running Terminals 1 and 2 since the October 2026 reopening (RUH_STATUS_NOTICE).
 */

export const R2D_PATH = "/routes/riyadh-to-dammam";
export const R2D_REVIEWED = "2026-12-03";

export const R2D_PHOTOS = {
  hero: RIYADH_PHOTOS.kafd,
  road: MAKKAH_EXTRA_PHOTOS.fuelStop,
  dammam: BATHA_PHOTOS.dammam,
  coast: KHOBAR_PHOTOS.waterTower,
};

export const R2D = {
  h1: "Riyadh to Dammam Taxi and Private Transfer",
  kicker: "Intercity private transfer · Riyadh → Dammam",
  intro:
    "A private car and driver from your door in Riyadh to your address in Dammam, about four hours away along Highway 40. Fares start from 550 SAR for a sedan, 700 SAR for a Toyota Fortuner, 750 SAR for a van and 1,000 SAR for a GMC Yukon, for the whole car. Nobody else rides with you, and you leave when it suits you.",
  summary:
    "Riyadh to Dammam is about 414 km by road from central Riyadh to central Dammam, almost all of it on Highway 40, the Riyadh–Dammam expressway. Driving takes about 4 hours in normal traffic. A private sedan costs from 550 SAR, a Toyota Fortuner from 700 SAR, a van from 750 SAR and a GMC Yukon from 1,000 SAR, one way for the whole car. The car can leave at any hour, collects you from your address and drops you at your door in Dammam, Al Khobar, Dhahran or King Fahd International Airport.",
  board: {
    label: "Riyadh → Dammam · one way",
    fares: [
      { vehicle: "Sedan", eg: "Toyota Camry or similar", price: "550 SAR" },
      { vehicle: "SUV", eg: "Toyota Fortuner", price: "700 SAR" },
      { vehicle: "Van", eg: "Hyundai Staria or H1", price: "750 SAR" },
      { vehicle: "Large SUV", eg: "GMC Yukon", price: "1,000 SAR" },
    ],
    per: "Per car, not per person",
    rows: [
      { k: "By road", v: "≈414 km" },
      { k: "Driving", v: "About 4 hours" },
      { k: "Main road", v: "Highway 40" },
      { k: "Leaves", v: "Any hour, 24/7" },
    ],
  },
  answer: {
    heading: "Riyadh to Dammam in four answers",
    items: [
      { q: "How far?", a: "About 414 km from central Riyadh to central Dammam; 400–425 km to most addresses in the Dammam, Khobar and Dhahran area." },
      { q: "How long?", a: "About 4 hours of driving in normal traffic. Leaving Riyadh at rush hour can add time." },
      { q: "Which road?", a: "Highway 40, the Riyadh–Dammam expressway, almost the whole way." },
      { q: "How much?", a: "Sedan from 550 SAR, Fortuner from 700, van from 750, Yukon from 1,000, one way for the car." },
    ],
  },
  ledger: {
    heading: "Car, train or plane: the door-to-door count",
    intro:
      "On paper the plane wins. Count from your front door in Riyadh to the address you actually need in Dammam, and the three options are much closer than they look.",
    columns: [
      {
        mode: "Private car",
        total: "About 4 hours",
        lines: [
          { k: "Wait for the car", v: "It comes to your door" },
          { k: "On the road", v: "About 4 h, Riyadh door to Dammam door" },
          { k: "At the other end", v: "Already at your address" },
        ],
        verdict: "One price for the car, any number of bags that fit, and you leave when you choose.",
        highlight: true,
      },
      {
        mode: "Train (SAR East Train)",
        total: "About 5–6 hours",
        lines: [
          { k: "To the station", v: "Across Riyadh to the station, then boarding" },
          { k: "On the train", v: "About 4 h 10 min–4 h 25 min, stopping at Abqaiq and Hofuf" },
          { k: "At the other end", v: "From Dammam station to your address" },
        ],
        verdict: "A comfortable seat if a departure time and seats suit you. You pay per passenger.",
        highlight: false,
      },
      {
        mode: "Plane (RUH → DMM)",
        total: "About 4–5 hours",
        lines: [
          { k: "To the airport", v: "Out to King Khalid International, check-in and security" },
          { k: "In the air", v: "About 1 h 10 min" },
          { k: "At the other end", v: "King Fahd International is about 40 km from central Dammam" },
        ],
        verdict: "Quickest in the air, but every passenger needs a ticket, and the bags go by your airline's rules.",
        highlight: false,
      },
    ],
    note: "Rough door-to-door totals for a trip that starts and ends in the city centres. Check train and flight times with the operator: Riyadh airport is running Terminals 1 and 2 since its October 2026 reopening.",
  },
  day: {
    heading: "A day trip to the Eastern Province, hour by hour",
    intro:
      "Four hours each way makes a same-day visit possible. This is how one might look for a meeting in Dhahran. The times are an example; you pick yours.",
    steps: [
      { time: "05:30", title: "Collected at home", text: "The driver is outside your door in Riyadh. Early starts are fine: we work 24/7." },
      { time: "06:00", title: "Out of the city", text: "Riyadh is quiet at this hour, so the car is on Highway 40 heading east before the morning traffic." },
      { time: "07:45", title: "A break, if you want one", text: "Coffee, prayer or a stretch at a service area. The driver stops wherever you ask." },
      { time: "09:45", title: "At your meeting", text: "Dropped at the door in Dhahran, Al Khobar or Dammam, with time to spare." },
      { time: "15:00", title: "Heading home", text: "Booked the trip back as well? You're collected for the drive west to Riyadh." },
      { time: "19:00", title: "Back in Riyadh", text: "Home for the evening. No airport, no station." },
    ],
    note: "Want the same car to wait during your meeting and bring you back? Say so when you book and we'll quote it. We don't arrange overnight stays.",
  },
  road: {
    heading: "The road east: Highway 40",
    paragraphs: [
      "Out of Riyadh, the car joins Highway 40, the Riyadh–Dammam expressway, and stays on it for nearly 400 km. It is one of the busiest intercity roads in the Kingdom: a wide, divided motorway carrying commuters, families and lorries between the capital and the Gulf coast.",
      "East of Riyadh the road crosses the Ad-Dahna, a long, narrow belt of red sand dunes that curves through the middle of the country. After the dunes, the land flattens out across the Eastern Province until the road reaches the Gulf coast at Dammam.",
      "Service areas with fuel, food and prayer rooms are spaced along the highway. Tell the driver when you want to stop. There are no road tolls on the way.",
    ],
  },
  dropoffs: {
    heading: "Where in the Eastern Province?",
    intro: "Road distance and driving time from central Riyadh, measured for this page. The fares above are for Dammam; for anywhere else on this list, ask and we'll send the fare.",
    rows: [
      { name: "Central Dammam", km: "≈414 km", time: "about 4 h" },
      { name: "Dammam Corniche", km: "≈417 km", time: "about 4 h" },
      { name: "King Fahd International Airport (DMM)", km: "≈399 km", time: "about 3¾–4 h" },
      { name: "Dhahran", km: "≈419 km", time: "about 4 h" },
      { name: "Al Khobar Corniche", km: "≈426 km", time: "about 4–4¼ h" },
      { name: "Qatif", km: "≈425 km", time: "about 4–4¼ h" },
      { name: "Jubail Industrial City", km: "≈458 km", time: "about 4½ h" },
      { name: "Ras Tanura", km: "≈460 km", time: "about 4¾ h" },
    ],
  },
  pickups: {
    heading: "Collected anywhere in Riyadh",
    intro: "From any address, hotel or office in the city, or King Khalid International Airport. Distances to central Dammam:",
    rows: [
      { name: "East Riyadh (Al Naseem)", km: "≈398 km", time: "about 3¾–4 h" },
      { name: "King Abdullah Financial District (KAFD)", km: "≈414 km", time: "about 4 h" },
      { name: "Olaya and the Kingdom Centre", km: "≈414 km", time: "about 4 h" },
      { name: "North Riyadh (Al Malqa)", km: "≈416 km", time: "about 4 h" },
      { name: "King Khalid International Airport (RUH)", km: "≈423 km", time: "about 4 h" },
      { name: "Diplomatic Quarter", km: "≈424 km", time: "about 4 h" },
    ],
    note: "East Riyadh is the closest start because Highway 40 leaves the city on that side.",
  },
  price: {
    heading: "Riyadh to Dammam price",
    intro: "You pay for the car, not the seats. Three colleagues in a sedan or seven family members in the van pay the same as one traveller, as long as everyone and the bags fit.",
    fares: [
      { vehicle: "Private sedan", price: "550 SAR", eg: "A Toyota Camry, Hyundai Sonata or similar", fits: "Up to 3 passengers" },
      { vehicle: "Toyota Fortuner", price: "700 SAR", eg: "A mid-size SUV", fits: "Up to 5 passengers" },
      { vehicle: "Van", price: "750 SAR", eg: "A Hyundai Staria or H1", fits: "Up to 7 passengers" },
      { vehicle: "GMC Yukon", price: "1,000 SAR", eg: "A full-size SUV", fits: "Up to 7 passengers" },
    ],
    per: "Riyadh to Dammam, one way, for the whole car",
    covers: [
      "Collection from your address, hotel, office or Riyadh airport",
      "A private car and driver all the way to your Dammam address",
      "Stops on the way whenever you ask",
    ],
    others: "Need a minibus or a drop-off outside Dammam, such as Jubail or Ras Tanura? Ask and we'll send the fare before you book.",
  },
  travellers: {
    heading: "Who makes this trip",
    items: [
      { title: "Business travellers", text: "From an office in KAFD or Olaya to a meeting in Dhahran or Dammam, working or resting on the way." },
      { title: "Families", text: "Everyone and the luggage in one car, with stops when the children need them. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Moving or visiting family", text: "Relocating to the Eastern Province or visiting relatives, with more bags than a plane allows." },
      { title: "Flying from Dammam", text: "Dropped straight at King Fahd International Airport. Allow for traffic leaving Riyadh and check your terminal with the airline." },
    ],
  },
  vehicles: {
    heading: "Choose the car",
    intro: "Count the people and the bags, then pick the category with room for both. The fares below are starting prices for Riyadh to Dammam; other cars are sent on request. Models are typical examples.",
  },
  contact: {
    heading: "Talk to us any time",
    text: "Chat with us on WhatsApp 24/7, and email us about anything: a fare, a change of plan or a question before you book.",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Tell us the trip", text: "Your Riyadh pickup, the Dammam address, the day and the time you want to leave." },
      { title: "Who's travelling", text: "How many people and bags, and any child seats with the children's ages." },
      { title: "Get the fare", text: "Sedan from 550 SAR, Fortuner from 700, van from 750 or Yukon from 1,000 SAR to Dammam; we confirm your exact fare, and other cars and places are quoted." },
      { title: "Confirm", text: "You get the car, the fare and the pickup time in writing." },
      { title: "Travel", text: "The driver collects you and takes you to the door. Drivers speak Arabic and Urdu." },
    ],
  },
  cta: {
    heading: "Book Your Riyadh to Dammam Transfer",
    text: "Send the Riyadh pickup, the Dammam address, your travel day and the number of travellers and bags. A sedan starts from 550 SAR, a Fortuner from 700, a van from 750 and a Yukon from 1,000 SAR, and the exact fare is confirmed with you before the day.",
  },
};

export const R2D_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Dammam?", answer: "A private sedan from Riyadh to Dammam starts from 550 SAR, a Toyota Fortuner from 700 SAR, a van from 750 SAR and a GMC Yukon from 1,000 SAR, one way for the whole car. We confirm the exact fare for your trip before you travel. Minibuses are quoted on request." },
  { question: "Is the fare per person?", answer: "No. The fare is for the car, so everyone travelling together pays one price, as long as all the passengers and bags fit in the vehicle you choose." },
  { question: "How far is Dammam from Riyadh by road?", answer: "About 414 km from central Riyadh to central Dammam. Most addresses in Dammam, Al Khobar and Dhahran are 400–425 km away." },
  { question: "How long is the drive from Riyadh to Dammam?", answer: "About 4 hours of driving in normal traffic. Leaving Riyadh during the morning or evening rush can add time, and so can any stops you ask for." },
  { question: "Which road does the driver take?", answer: "Highway 40, the Riyadh–Dammam expressway, for almost the whole trip. It crosses the Ad-Dahna sand belt east of Riyadh and reaches Dammam from the west." },
  { question: "Is it better to take the car, the train or a flight?", answer: "The flight is about 1 hour 10 minutes in the air and the SAR East Train a little over 4 hours station to station, but both need time to reach the airport or station and to get to your address at the other end. A private car takes about 4 hours door to door, costs one price for the whole group and leaves when you want." },
  { question: "Can I go to Riyadh and Dammam and back in one day?", answer: "Yes. With about 4 hours each way, an early start lets you spend several hours in the Eastern Province and be back in Riyadh in the evening. Book both legs, and if you want the same car to wait, tell us when you book so we can quote it." },
  { question: "Can you drop me in Al Khobar or Dhahran instead?", answer: "Yes. Al Khobar and Dhahran are 419–426 km from central Riyadh, a few minutes beyond Dammam. Ask for the fare to your exact address." },
  { question: "Can you take me to Dammam airport?", answer: "Yes. King Fahd International Airport is about 399 km from central Riyadh, roughly 3¾–4 hours by road. Allow extra time for traffic leaving Riyadh." },
  { question: "Can I be picked up at Riyadh airport?", answer: "Yes. King Khalid International Airport is one of our pickup points for long-distance transfers. The meeting point is confirmed with you individually when you book." },
  { question: "Can I leave Riyadh at night?", answer: "Yes. We work 24/7, so late-night and early-morning departures are fine." },
  { question: "Will the driver stop on the way?", answer: "Yes, whenever you ask, for prayer, food or rest. There are service areas with fuel and food along Highway 40." },
  { question: "Are there tolls between Riyadh and Dammam?", answer: "No. There are no road tolls on Highway 40." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "What languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
  { question: "How do I contact you?", answer: "Chat with us on WhatsApp 24/7 on +966 53 901 3457, and email us about anything. You can also send the quote form on this page." },
];
