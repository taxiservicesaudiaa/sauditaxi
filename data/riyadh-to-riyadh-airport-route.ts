import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /routes/riyadh-to-riyadh-airport — copy for components/routes/RiyadhCityAirportView.tsx (report 105).
 * Departure direction of /routes/riyadh-airport-to-riyadh (report 103, the reference page).
 *
 * Scope: leaving a Riyadh hotel, home or office for a flight from King Khalid International Airport (RUH).
 * The arrivals page owns "getting into the city"; this page owns "when to leave", the drive from each district,
 * the airport's current status and the departure checklist.
 *
 * VERIFIED (2 Dec 2026)
 *  - Routing, OSRM / Valhalla, district → Terminal 2 (24.9610, 46.7024; T1–T4 complex), light traffic:
 *      Roshn Front 15.9 / 15.9 km · 13 / 16 min       An Narjis 19.4 / 19.3 km · 15 / 20 min
 *      Al Yasmin 22.7 / 25.3 km · 18 / 28 min          Qurtubah 24.3 / 24.3 km · 19 / 23 min
 *      Al Malqa 26.1 / 26.2 km · 20 / 31 min           Ar Rawdah 30.6 / 30.7 km · 23 / 27 min
 *      KAFD 31.7 / 36.8 km · 26 / 41 min               Al Nakheel 32.8 / 33.3 km · 26 / 32 min
 *      Boulevard City 32.7 / 39.9 km · 26 / 41 min     Hittin 35.2 / 40.9 km · 26 / 40 min
 *      As Sulimaniyah 34.4 / 35.5 km · 26 / 35 min     Kingdom Centre (Olaya) 36.5 / 36.6 km · 28 / 32 min
 *      Diriyah At-Turaif 36.7 / 39.9 km · 26 / 36 min  Al Malaz 39.8 / 40.2 km · 30 / 41 min
 *      Al Murabba 40.4 / 41.2 km · 29 / 37 min         An Nasim 40.3 / 40.4 km · 31 / 42 min
 *      Masmak (Al-Dirah) 43.9 / 46.2 km · 34 / 40 min Diplomatic Quarter 45.2 / 45.8 km · 32 / 41 min
 *      Al Aziziyah 49.0 / 50.7 km · 39 / 47 min        Dhahrat Laban 50.6 / 51.5 km · 35 / 46 min
 *  - Airport status: data/airport-status.ts RUH_STATUS_NOTICE (last checked 30 Nov 2026): T1 (domestic) and T2
 *    (international flights of Saudi national carriers) resumed on 25 Oct 2026 after the 10 Oct suspension; no date
 *    for the other terminals. Re-checked 2 Dec 2026 (Time Out Riyadh, Kuwait Times, Korea Times): no further reopening
 *    reported. So this page does NOT publish a T1–T5 airline allocation.
 *  - Airline cutoffs from airline pages: flyadeal help centre: counters close 1 hour before departure, gates 30 min;
 *    Saudia customer service plan: gates close 20 min before departure; flynas FAQ: gates close 15 min before
 *    departure. Arrival advice (about 2 h domestic, 3 h international) is common guidance, not an airline rule,
 *    and is presented as adjustable in the planner.
 *  - Line 4 (Yellow Line) runs from KAFD to the airport, with a station for Terminals 1–2 (report 103).
 * OWNER RULES (RUH): pickup time and drop-off confirmed individually in the quotation; no flight tracking; no
 *  luggage help, free waiting or guaranteed arrival time; quotation-based price; child-seat sentence verbatim;
 *  drivers speak Arabic and Urdu.
 */

export const R2A_PATH = "/routes/riyadh-to-riyadh-airport";
export const R2A_REVIEWED = "2026-12-02";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const R2A_PHOTOS = {
  departures: {
    src: "/images/riyadh/king-khalid-airport-departures-entrance.webp",
    alt: "Glass doors under a blue Departures sign in English and Arabic at a terminal entrance of King Khalid International Airport",
    caption: "A departures entrance at King Khalid International Airport (2019)",
    w: 1600, h: 1200,
    credit: { title: "Domestic Departures Riyadh Airport", author: "Kskhh", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("Domestic Departures Riyadh Airport.jpg") },
  },
  gate: {
    src: "/images/riyadh/saudia-a320-at-riyadh-airport-gate.webp",
    alt: "A Saudia Airbus A320 parked at an air bridge at Riyadh airport, with the arched terminal roofs behind",
    caption: "A Saudia A320 at the gate in Riyadh (2013)",
    w: 1400, h: 1050,
    credit: { title: "Saudi Arabia (152) (8886427334)", author: "Stefan Krasowski", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Saudi Arabia (152) (8886427334).jpg") },
  },
  skyline: RIYADH_PHOTOS.skyline,
};

/** Districts → Terminals 1–2. `max` (minutes, light traffic) feeds the leave-time planner. */
export const R2A_ZONES = [
  {
    zone: "North",
    note: "Closest to the airport, along the airport road and King Salman Road.",
    items: [
      { name: "Roshn Front", km: "≈16 km", min: "15–20 min", max: 20 },
      { name: "An Narjis", km: "≈19 km", min: "15–20 min", max: 20 },
      { name: "Al Yasmin", km: "23–25 km", min: "20–30 min", max: 30 },
      { name: "Qurtubah", km: "≈24 km", min: "20–25 min", max: 25 },
      { name: "Al Malqa", km: "≈26 km", min: "20–30 min", max: 30 },
    ],
  },
  {
    zone: "Central",
    note: "The business districts and most of the city's hotels.",
    items: [
      { name: "KAFD", km: "32–37 km", min: "25–40 min", max: 40 },
      { name: "Al Nakheel", km: "≈33 km", min: "25–35 min", max: 35 },
      { name: "Boulevard City and Hittin", km: "33–41 km", min: "25–40 min", max: 40 },
      { name: "Olaya and As Sulimaniyah", km: "34–37 km", min: "25–35 min", max: 35 },
      { name: "Al Malaz and Al Murabba", km: "40–41 km", min: "30–40 min", max: 40 },
    ],
  },
  {
    zone: "East",
    note: "Reached by the eastern ring road.",
    items: [
      { name: "Ar Rawdah", km: "≈31 km", min: "25–30 min", max: 30 },
      { name: "An Nasim", km: "≈40 km", min: "30–40 min", max: 40 },
    ],
  },
  {
    zone: "West and south",
    note: "The furthest from the airport; allow the most time.",
    items: [
      { name: "Diriyah (At-Turaif)", km: "37–40 km", min: "25–35 min", max: 35 },
      { name: "Historic centre (Masmak)", km: "44–46 km", min: "35–40 min", max: 40 },
      { name: "Diplomatic Quarter", km: "≈45 km", min: "30–40 min", max: 40 },
      { name: "Al Aziziyah", km: "49–51 km", min: "40–50 min", max: 50 },
      { name: "Dhahrat Laban", km: "≈51 km", min: "35–45 min", max: 45 },
    ],
  },
];

export const R2A = {
  h1: "Riyadh to Riyadh Airport Private Transfer",
  kicker: "Riyadh → King Khalid International Airport (RUH)",
  summary:
    "A private, pre-arranged car from your hotel, home or office in Riyadh to King Khalid International Airport (RUH). The airport is about 35 km north of the city: 16–26 km from the northern districts, 32–41 km from Olaya and KAFD, and up to about 51 km from the south and west, roughly 15–50 minutes in light traffic. The pickup time and price are confirmed in your quotation.",
  intro:
    "You have a flight to catch from King Khalid International Airport. The drive itself is not long, but in Riyadh traffic decides whether you arrive calm or rushed. Work out when to leave, check the airport's latest status, and book a private car that collects you at your door.",
  heroFacts: [
    { k: "Distance", v: "16–51 km", sub: "from your district" },
    { k: "Driving", v: "15–50 min", sub: "in light traffic" },
    { k: "Price", v: "By quotation", sub: "confirmed before you book" },
  ],
  planner: {
    heading: "When should you leave?",
    intro: "Enter your flight time and district. The planner works backwards to a pickup time you can send us.",
    note: "A planning aid, not a promise. Your airline's check-in closing time is what counts, so check your booking. We confirm your pickup time in your quotation.",
    buffers: [
      { label: "1½ hours", min: 90 },
      { label: "2 hours", min: 120 },
      { label: "2½ hours", min: 150 },
      { label: "3 hours", min: 180 },
      { label: "3½ hours", min: 210 },
    ],
    margins: [
      { label: "No extra time", min: 0 },
      { label: "15 minutes", min: 15 },
      { label: "30 minutes", min: 30 },
      { label: "45 minutes", min: 45 },
      { label: "1 hour", min: 60 },
    ],
  },
  backwards: {
    heading: "Work back from your flight",
    intro: "Every departure has the same chain. Your airline sets the first two links; you choose the rest.",
    links: [
      { t: "Departure", text: "The time on your ticket." },
      { t: "Gate closes", text: "Set by your airline. Saudia closes gates 20 minutes before departure, flyadeal 30 and flynas 15." },
      { t: "Check-in and bag drop close", text: "Also set by your airline. flyadeal's counters, for example, close one hour before departure." },
      { t: "You arrive at the terminal", text: "Many travellers aim for about 2 hours before a domestic flight and 3 hours before an international one." },
      { t: "The drive", text: "15–50 minutes from your district in light traffic, plus a margin for busy roads." },
      { t: "Pickup at your door", text: "Bags packed, everyone ready, documents in hand." },
    ],
    example: "Example: a domestic flight at 14:00 from a hotel in Olaya. Aim to be at the terminal at 12:00; the drive is 25–35 minutes, plus a 30-minute traffic margin, so pickup at about 10:55.",
  },
  status: {
    heading: "The airport right now",
  },
  ways: {
    heading: "Four ways to get to the airport",
    items: [
      { title: "Private transfer", text: "Booked ahead, collected at your door at an agreed time, with a vehicle chosen for your group and bags.", best: "Families, groups, early flights, lots of luggage." },
      { title: "Taxi or ride-hailing app", text: "Ordered when you are ready. The price is shown in the app or on the meter and can vary with demand.", best: "Travelling light with time to spare." },
      { title: "Riyadh Metro", text: "The Yellow Line (Line 4) runs from KAFD to the airport, with a station for Terminals 1–2. Change at KAFD from Lines 1 or 6. Check fares and hours with Riyadh Metro.", best: "Light bags, staying near a metro station." },
      { title: "Drive and park", text: "Possible if you have a car in Riyadh, but you pay for parking for the length of your trip.", best: "Short trips with your own car." },
    ],
  },
  onTheDay: {
    heading: "How the day works",
    steps: [
      { title: "Send your flight and address", text: "Flight number, departure date and time, and the hotel, building or map pin." },
      { title: "Get your quotation", text: "With the price, the vehicle and the pickup time, which we plan with you around your flight." },
      { title: "Confirm", text: "Nothing is booked until you say yes." },
      { title: "Be ready at pickup time", text: "The driver collects you at your door. Our drivers speak Arabic and Urdu." },
      { title: "Drop-off at the airport", text: "At your terminal; the drop-off is confirmed individually in your quotation." },
    ],
    send: [
      "Airline and flight number",
      "Departure date and time",
      "Terminal, if your airline has told you",
      "Pickup address, hotel name or map pin",
      "Passengers, and children's ages for child seats",
      "Number of bags and large items",
      "A phone or WhatsApp number",
    ],
  },
  change: {
    heading: "If your flight changes",
    text: "Airlines sometimes move flights or terminals. Message us with the new details as soon as you know. We don't track flights automatically, so your message is what changes the pickup, and we confirm the new time with you.",
  },
  travellers: [
    { title: "Families", text: "One vehicle for everyone and every bag. Count pushchairs and car seats as luggage." },
    { title: "Children", text: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
    { title: "Business travellers", text: "Collected from the office or hotel lobby at the time you set, straight to the terminal." },
    { title: "Older passengers", text: "Tell us if anyone needs extra time or uses a wheelchair, so it can be planned." },
  ],
  vehicles: [
    { who: "1–3 people", pick: "Sedan" },
    { who: "Up to 5 people", pick: "SUV" },
    { who: "Up to 9 people", pick: "Van" },
    { who: "10–18 people", pick: "Minibus" },
  ],
  checklist: {
    heading: "Before you leave for the airport",
    items: [
      "Check your flight status and terminal with your airline on the day",
      "Passport or ID, and visa or exit documents if you need them",
      "Boarding pass on your phone, if you checked in online",
      "Bags weighed against your airline's allowance",
      "Power banks and liquids packed by your airline's rules",
      "Hotel checked out and nothing left in the room safe",
      "Phone charged and the driver's number saved",
    ],
  },
  links: {
    arrival: { href: "/routes/riyadh-airport-to-riyadh", label: "Riyadh Airport to Riyadh", text: "Coming back? The same private car, from the terminal to your door." },
    hub: { href: "/airport-transfer/riyadh-airport", label: "All Riyadh Airport transfers" },
    more: [
      { href: "/taxi-service/riyadh", label: "Getting around Riyadh by private car" },
      { href: "/cities/riyadh", label: "Riyadh districts and hotels" },
      { href: "/riyadh/king-khalid-airport-to-kafd", label: "King Khalid Airport and KAFD" },
      { href: "/routes/riyadh-to-makkah", label: "Going by road instead? Riyadh to Makkah" },
    ],
  },
};

export const R2A_FAQS: Faq[] = [
  { question: "How far is Riyadh Airport from the city?", answer: "King Khalid International Airport is about 35 km north of Riyadh. By road it is about 16–26 km from the northern districts, 32–41 km from KAFD and Olaya, and up to about 51 km from Al Aziziyah and Dhahrat Laban." },
  { question: "How long does it take to drive to Riyadh Airport?", answer: "About 15–50 minutes in light traffic, depending on your district. Weekday rush hours, events and roadworks can make it much longer, so add a margin." },
  { question: "How early should I leave for Riyadh Airport?", answer: "Work back from your flight: the time you want to be at the terminal, then the drive from your district, then a margin for traffic. Many travellers aim to arrive about 2 hours before a domestic flight and 3 hours before an international one, but your airline's check-in closing time is what counts." },
  { question: "Which terminals are open at Riyadh Airport?", answer: "Since 25 October 2026, Terminal 1 has handled domestic flights and Terminal 2 international flights of Saudi airlines; no date has been announced for the other terminals. Check your flight and terminal with your airline on the day." },
  { question: "When does check-in close?", answer: "Each airline sets its own times. flyadeal's counters close one hour before departure; Saudia closes boarding gates 20 minutes before departure and flynas 15 minutes. Check your booking for your flight." },
  { question: "Can you collect me from my hotel or office?", answer: "Yes. We collect from any hotel, home or office in Riyadh. Send the hotel name, building or a map pin." },
  { question: "Can I book a transfer for an early-morning flight?", answer: "Yes. Early-morning and late-night pickups can be requested; the pickup time is confirmed in your quotation." },
  { question: "Will you drop me at my terminal?", answer: "The drop-off at King Khalid International Airport is confirmed individually in your quotation. Tell us your airline and terminal when you book." },
  { question: "What if my flight is moved or delayed?", answer: "Message us with the new details as soon as you know. We don't track flights automatically, so your message updates the pickup, and we confirm the new time with you." },
  { question: "Is there a metro to Riyadh Airport?", answer: "Yes. The Yellow Line (Line 4) runs from KAFD to the airport, with a station for Terminals 1–2. Check fares and operating hours with Riyadh Metro." },
  { question: "Which vehicle do I need for my family and luggage?", answer: "A sedan suits up to 3 people, an SUV up to 5, a van up to 9 and a minibus 10–18. Count every bag, and the vehicle is confirmed in your quotation." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How much does a transfer to Riyadh Airport cost?", answer: "The price depends on your pickup address, the vehicle and the time. Send your details and we reply with a quotation that you confirm before booking." },
  { question: "Is the transfer private?", answer: "Yes. The car is for you and your group only, with no other passengers." },
];
