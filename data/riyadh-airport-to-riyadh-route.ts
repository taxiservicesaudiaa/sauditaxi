import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-airport-to-riyadh — copy for components/routes/RiyadhAirportCityView.tsx (report 103).
 *
 * Scope: arriving at King Khalid International Airport (RUH) and getting into Riyadh. Kept distinct from the
 * RUH hub (/airport-transfer/riyadh-airport), which covers every RUH transfer (to and from, intercity).
 *
 * VERIFIED
 *  - Wikipedia "King Khalid International Airport" (2 Dec 2026): IATA RUH / ICAO OERK, about 35 km north of
 *    Riyadh; opened 1983; five passenger terminals (T5 opened 2016). Published use: T1 international flynas
 *    and flyadeal; T2 international Saudia and Riyadh Air; T3 domestic flynas, flyadeal, Riyadh Air; T4 domestic
 *    Saudia; T5 international foreign carriers. (Airline allocations change — the traveller's booking rules.)
 *    The article also reports strikes on the airport in Oct 2026 and a suspension 10–25 Oct; NOT published here,
 *    the page only tells travellers to confirm flight and terminal with their airline.
 *  - Wikipedia "Line 4 (Riyadh Metro)": the Yellow Line runs from KKIA to KAFD, 29.6 km; "Riyadh Metro": network
 *    opened 1 Dec 2024; KAFD station connects Lines 1, 4 and 6. OpenStreetMap (Overpass, 2 Dec 2026) maps metro
 *    stations "Airport T1-2", "Airport T3-4" and "Airport T5".
 *  - Routing (OSRM / Valhalla, 2 Dec 2026) from Terminal 2 (24.9610, 46.7024) and Terminal 5 (24.9426, 46.7122),
 *    light traffic: Roshn Front (formerly Riyadh Front; Wikipedia) 21.6–23.0 km, 19–24 min · KAFD 31.8–33.2 km, 25–33 min · Boulevard City
 *    33.5–39.2 km, 30–46 min · Kingdom Centre (Olaya) 36.8–38.2 km, 29–37 min · At-Turaif, Diriyah 38.1–39.6 km,
 *    29–39 min · Al Malaz 40.0–41.5 km, 30–45 min · Diplomatic Quarter 45.2–46.6 km, 34–45 min ·
 *    Masmak / Al-Dirah 44.6–47.4 km, 34–44 min.
 * NOT VERIFIED (official sites riyadhairports.com, rcrc.gov.sa and riyadhmetro.sa were unreachable): metro fares
 *  and hours, taxi fares, ride-hailing pickup zones — so none are published; travellers are pointed to check.
 *
 * OWNER RULES (RUH): pickups and meeting points confirmed individually in the quotation; quotation-based price.
 *  Not claimed: flight tracking, name boards, arrivals-hall meeting, free waiting, luggage help, 24/7 guarantee,
 *  fixed or all-inclusive price. Child-seat sentence verbatim. Drivers speak Arabic and Urdu (owner, 1 Dec 2026).
 */

export const RAR_PATH = "/routes/riyadh-airport-to-riyadh";
export const RAR_REVIEWED = "2026-12-02";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const RAR_PHOTOS = {
  hall: {
    src: "/images/riyadh/king-khalid-airport-arrivals-atrium.webp",
    alt: "Inside King Khalid International Airport: a planted atrium with a fountain below, and passport-control lanes marked First Entry behind it",
    caption: "Inside the terminal complex at King Khalid International Airport",
    w: 1200, h: 900,
    credit: { title: "Flughafen Riyadh, Innenaufnahmen 03", author: "Kritzolina", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Flughafen Riyadh, Innenaufnahmen 03.jpg") },
  },
  kafdMetro: {
    src: "/images/riyadh/kafd-metro-station.webp",
    alt: "The curved white interior of the KAFD metro station in Riyadh, with escalators leading down to the platforms",
    caption: "KAFD station, where the Yellow Line from the airport ends",
    w: 1080, h: 810,
    credit: { title: "KAFD Station 2025", author: "Ali Lajami", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("KAFD Station 2025.jpg") },
  },
};

export const RAR = {
  h1: "Riyadh Airport to Riyadh Private Transfer",
  kicker: "King Khalid International Airport (RUH) → Riyadh",
  summary:
    "A private, pre-arranged car from King Khalid International Airport (RUH) to your hotel, home or office in Riyadh. The airport is about 35 km north of the city; most central districts are 30–47 km away by road, roughly 25–45 minutes in light traffic. The meeting point and price are confirmed in your quotation.",
  intro:
    "You've landed at King Khalid International Airport, north of the capital. This page explains the ways into the city, how long the drive takes to each district, and how to arrange a private car that takes you, your family and your luggage straight to your door.",
  board: {
    title: "From RUH, by road",
    note: "Light traffic. Rush hours and events add time.",
    rows: [
      { to: "Roshn Front", km: "22–23 km", min: "20–25 min" },
      { to: "KAFD", km: "32–33 km", min: "25–35 min" },
      { to: "Olaya · Kingdom Centre", km: "37–38 km", min: "30–35 min" },
      { to: "Diriyah · At-Turaif", km: "38–40 km", min: "30–40 min" },
      { to: "Diplomatic Quarter", km: "45–47 km", min: "35–45 min" },
    ],
  },
  heroFacts: [
    { k: "Airport", v: "King Khalid International (RUH)" },
    { k: "Location", v: "About 35 km north of Riyadh" },
    { k: "Price", v: "By quotation" },
  ],
  arrival: {
    heading: "Your arrival at King Khalid International Airport",
    paragraphs: [
      "King Khalid International Airport opened in 1983 and is Riyadh's main airport, about 35 km north of the city. It has five passenger terminals. Terminals 1 to 4 sit side by side in one long complex; Terminal 5, opened in 2016, stands a little to the south.",
      "Which terminal you arrive at depends on your airline and whether the flight is international or domestic. Schedules and terminal allocations at RUH do change, so check your flight and terminal with your airline before you travel, and include them in your transfer request.",
    ],
    terminals: [
      { t: "T1", use: "International flights of flynas and flyadeal" },
      { t: "T2", use: "International flights of Saudia and Riyadh Air" },
      { t: "T3", use: "Domestic flights of flynas, flyadeal and Riyadh Air" },
      { t: "T4", use: "Domestic flights of Saudia" },
      { t: "T5", use: "International flights of foreign airlines" },
    ],
    terminalsNote: "Published terminal use, December 2026. Your booking confirmation is the authority.",
  },
  options: {
    heading: "Four ways from the airport into the city",
    intro: "Each option has its place. Here's how they compare when you step out of the terminal.",
    cols: ["Airport taxi", "Ride-hailing app", "Riyadh Metro", "Private transfer"],
    rows: [
      { k: "Where it starts", v: ["The taxi rank at your terminal", "The app's pickup point at the terminal", "The airport metro station", "The meeting point confirmed in your quotation"] },
      { k: "Arranged before you fly?", v: ["No", "No, you book on arrival", "No", "Yes"] },
      { k: "Door to door?", v: ["Yes", "Yes", "No: the Yellow Line runs to KAFD", "Yes"] },
      { k: "Lots of luggage or a family", v: ["Depends on the car at the rank", "Choose a larger car in the app", "Harder with many bags", "Vehicle chosen for your group and bags"] },
      { k: "Changes on the way", v: ["None", "None", "Often: at KAFD for Lines 1 or 6", "None"] },
      { k: "How the price is set", v: ["The meter or the fare shown", "Shown in the app; can vary with demand", "Per ticket; check current fares", "A quotation you confirm before booking"] },
    ],
    when: [
      { title: "A taxi or an app", text: "Quick if you're travelling light and happy to arrange your ride on the spot." },
      { title: "The metro", text: "Good value if your hotel is near a station, especially near KAFD or on Lines 1 or 6, and you can manage your bags on trains and escalators." },
      { title: "A private transfer", text: "Easiest when you're a family or group, have a lot of luggage, land late, or want the car, the meeting point and the price settled before you fly." },
    ],
    metroNote: "The Yellow Line (Line 4) runs 29.6 km from the airport to King Abdullah Financial District (KAFD), with stations at Terminals 1–2, Terminals 3–4 and Terminal 5. At KAFD it connects with Lines 1 and 6. Check current fares and operating hours with Riyadh Metro before you rely on it.",
  },
  districts: {
    heading: "How far is it to your part of Riyadh?",
    intro: "Road distance from the airport terminals and driving time in light traffic, measured for this page. The airport is “35 km from Riyadh” in a straight line to the city's northern districts; most hotels are a little further by road.",
    items: [
      { name: "Roshn Front (formerly Riyadh Front)", km: "22–23 km", min: "20–25 min", n: 22, text: "A business and shopping development on the airport road. The closest of the city's main destinations." },
      { name: "King Abdullah Financial District (KAFD)", km: "32–33 km", min: "25–35 min", n: 32, text: "Riyadh's financial district, with towers, offices and serviced apartments. The Yellow Line from the airport ends here." },
      { name: "Boulevard City", km: "34–39 km", min: "30–45 min", n: 34, text: "The entertainment district in Hittin, busiest in the evenings and during Riyadh Season." },
      { name: "Olaya and King Fahd Road", km: "37–38 km", min: "30–35 min", n: 37, text: "The Kingdom Centre and many business hotels line King Fahd Road and Olaya Street." },
      { name: "Diriyah (At-Turaif)", km: "38–40 km", min: "30–40 min", n: 38, text: "The UNESCO-listed At-Turaif district and Bujairi Terrace, on the city's north-western edge." },
      { name: "Al Malaz", km: "40–42 km", min: "30–45 min", n: 40, text: "An established residential district east of the city centre." },
      { name: "Historic centre (Masmak, Qasr Al Hokm)", km: "45–47 km", min: "35–45 min", n: 45, text: "The old heart of Riyadh around Masmak Fortress and the souqs of Al-Dirah." },
      { name: "Diplomatic Quarter", km: "45–47 km", min: "35–45 min", n: 45, text: "Embassies, residences and their guests, in the west of the city." },
    ],
    traffic: "Driving times are for light traffic. Weekday rush hours, prayer times, events and roadworks can make the same drive much longer, so we never promise an arrival time. Your exact hotel, building or map pin decides the real distance, so include it in your request.",
  },
  pickup: {
    heading: "Your pickup, step by step",
    steps: [
      { title: "Send your arrival details", text: "Airline and flight number, arrival date and time, and your terminal if you know it." },
      { title: "Tell us where you're going", text: "The hotel name, building or a map pin, and how many people and bags are travelling." },
      { title: "Receive your quotation", text: "It shows the price, the vehicle and the meeting point at the airport." },
      { title: "Confirm", text: "Your pickup is booked only once you confirm the quotation." },
      { title: "Land and collect your bags", text: "Clear passport control if you're arriving from abroad, then collect your luggage." },
      { title: "Meet your driver", text: "At the meeting point confirmed in your quotation. Our drivers speak Arabic and Urdu." },
    ],
    send: [
      "Airline and flight number",
      "Arrival date and time",
      "Terminal, if known",
      "Hotel or address in Riyadh",
      "Passengers and children's ages",
      "Number of bags and large items",
      "A phone or WhatsApp number",
      "Any special requirements",
    ],
  },
  delay: {
    heading: "If your flight is late or changes",
    text: "Message us on the contact in your confirmation as soon as you know about a new flight number, a new time or a change of terminal. We don't automatically track flights at RUH, so your message is what updates the pickup. We then confirm the revised arrangement with you.",
  },
  travellers: {
    heading: "Who's travelling?",
    items: [
      { title: "Families", text: "One vehicle for everyone. Give the number of adults and children, and the children's ages if you need child seats." },
      { title: "Business travellers", text: "Straight to KAFD, Olaya or your hotel. Add the company or building name if the address is hard to find." },
      { title: "Lots of luggage", text: "Count every bag, including pushchairs and large cases, so the vehicle is big enough." },
      { title: "Small groups", text: "A van for up to nine people or a minibus for 10–18 keeps everyone together." },
      { title: "First time in Riyadh", text: "Send the hotel name exactly as booked; many hotel chains have more than one hotel in Riyadh." },
      { title: "Older passengers", text: "Mention anyone who needs extra time or a wheelchair, so it can be planned." },
    ],
    childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  },
  vehicles: {
    heading: "Choose the right vehicle",
    intro: "Pick by passengers and luggage. Models are examples; the vehicle is confirmed in your quotation.",
  },
  checklist: {
    heading: "Your Riyadh Airport arrival checklist",
    items: [
      "Check your flight status and terminal with your airline",
      "Keep your passport and travel documents to hand",
      "Collect all your luggage before you leave the hall",
      "Have your hotel name or map pin ready",
      "Keep your phone on and charged",
      "Follow the meeting instructions in your quotation",
      "Check the vehicle suits your group and bags",
    ],
  },
  booking: {
    heading: "Booking your airport transfer",
    steps: [
      "Share your arrival and destination details",
      "Add passengers and luggage",
      "Receive a quotation",
      "Review the price and arrangements",
      "Confirm the booking",
      "Follow your confirmed pickup instructions",
    ],
    note: "The confirmed quotation sets the price and explains the arrangements.",
  },
  ret: {
    heading: "Flying out again?",
    text: "For the journey back, from your hotel or address in Riyadh to King Khalid International Airport, see our return transfer.",
    href: "/routes/riyadh-to-riyadh-airport",
    label: "Riyadh to Riyadh Airport",
  },
  onward: {
    heading: "Going further than Riyadh?",
    links: [
      { href: "/airport-transfer/riyadh-airport", label: "All Riyadh Airport transfers" },
      { href: "/routes/riyadh-airport-to-jeddah", label: "Riyadh Airport to Jeddah" },
      { href: "/routes/riyadh-airport-to-makkah", label: "Riyadh Airport to Makkah" },
      { href: "/routes/riyadh-to-madinah", label: "Riyadh to Madinah" },
      { href: "/routes/riyadh-to-qassim", label: "Riyadh to Qassim" },
      { href: "/routes/riyadh-to-tabuk", label: "Riyadh to Tabuk" },
    ],
    city: [
      { href: "/taxi-service/riyadh", label: "Getting around Riyadh by private car" },
      { href: "/cities/riyadh", label: "Riyadh districts and hotels" },
    ],
  },
  cta: {
    heading: "Arriving at Riyadh Airport?",
    text: "Arrange your private transfer to your destination in Riyadh. Request a quotation and confirm your journey details before booking.",
  },
};

export const RAR_FAQS: Faq[] = [
  { question: "How far is Riyadh Airport from central Riyadh?", answer: "King Khalid International Airport is about 35 km north of Riyadh. By road it is about 32–33 km to KAFD, 37–38 km to Olaya and the Kingdom Centre, and 45–47 km to the historic centre and the Diplomatic Quarter." },
  { question: "How long does it take to get from Riyadh Airport to the city?", answer: "About 25–45 minutes by car in light traffic, depending on the district. Rush hours, events and roadworks can make it much longer." },
  { question: "What is the best way to get from Riyadh Airport to Riyadh?", answer: "It depends on your trip. A taxi or ride-hailing app suits someone travelling light; the metro suits a hotel near a Yellow Line, Line 1 or Line 6 station; a pre-arranged private transfer suits families, groups, late arrivals and travellers with a lot of luggage." },
  { question: "How much does a taxi from Riyadh Airport to Riyadh cost?", answer: "Airport taxi and app fares depend on the time of day, demand and your destination, so check the meter or the app. A private transfer is priced in a quotation that you confirm before you book." },
  { question: "Is there a metro from Riyadh Airport?", answer: "Yes. The Riyadh Metro Yellow Line (Line 4) runs from the airport to King Abdullah Financial District, with stations for Terminals 1–2, Terminals 3–4 and Terminal 5. At KAFD you can change to Lines 1 and 6. Check current fares and hours with Riyadh Metro." },
  { question: "Which terminal will I arrive at?", answer: "It depends on your airline and whether your flight is domestic or international; for example, foreign airlines use Terminal 5 for international flights. Allocations change, so check your booking and include the terminal in your request." },
  { question: "Can I book a private transfer from King Khalid International Airport?", answer: "Yes. Send your flight, your destination in Riyadh and your group size, and we reply with a quotation. The pickup is booked once you confirm it." },
  { question: "Where will I meet my driver?", answer: "At the meeting point set out in your quotation. It is confirmed individually for each booking, so follow those instructions rather than assuming a particular spot." },
  { question: "What details do I need to book an airport transfer?", answer: "Your airline and flight number, arrival date and time, terminal if known, destination address or hotel, number of passengers and bags, a phone number and any special requirements." },
  { question: "Can I travel from Riyadh Airport directly to KAFD, Olaya or the Diplomatic Quarter?", answer: "Yes. The transfer goes door to door: about 32–33 km to KAFD, 37–38 km to Olaya and 45–47 km to the Diplomatic Quarter. Give the building or hotel name in your request." },
  { question: "What happens if my flight is delayed?", answer: "Message us on the contact in your confirmation with the new flight details as soon as you know. We don't automatically track flights at RUH, so your message updates the pickup, and we confirm the new arrangement." },
  { question: "Can I arrange a transfer for a late-night arrival?", answer: "Yes. Late-night and early-morning arrivals can be requested; the pickup time is confirmed in your quotation." },
  { question: "Can I book an airport transfer for my family?", answer: "Yes. Tell us how many adults and children are travelling and how many bags you have, and we suggest a vehicle that fits everyone." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Which vehicle is best for several suitcases?", answer: "An SUV takes up to five people with more room for bags; a van takes up to nine people and their luggage. Count every case when you request a quotation." },
  { question: "Can I book a return transfer to Riyadh Airport?", answer: "Yes. The Riyadh to Riyadh Airport transfer takes you from your hotel or address back to King Khalid International Airport." },
];
