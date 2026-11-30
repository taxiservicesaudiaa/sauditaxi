import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-airport-to-jeddah — copy for components/routes/RuhJeddahRouteView.tsx (report 85).
 *
 * Routing (OSRM / Valhalla, 30 Nov 2026), King Khalid International Airport (24.9576, 46.6988) to:
 *   Tahlia Street 985.7 / 999.1 km, 10.8 / 9.3 h free-flow · Al-Balad 980.5 / 993.7 km, 10.7 / 9.2 h
 *   North Corniche 999.1 / 991.7 km, 11.0 / 9.5 h.
 *   Published: about 980–1,000 km, roughly 9½–11 hours of driving before stops (distance: high
 *   confidence, the two engines agree within 2%; time: medium, the engines differ by about 1½ h).
 * Corridor (OSRM steps and Nominatim reverse geocoding of route points): Highway 40 (the Makkah road)
 * west from Riyadh across the Tuwaiq escarpment (~100 km), past Al-Quway'iyah (~200 km) and through
 * Afif governorate (~500 km), into Makkah Province near Taif (~800 km), then down to Jeddah past the
 * Makkah area on the Jeddah–Makkah expressway. Entry to Makkah is for Muslims only; the route is planned
 * for the passengers in the car.
 * RUH (owner policy): each airport pickup is confirmed individually; no
 * flight tracking, name-board or arrivals-hall promises. RUH status (Oct 2026 reports: Terminals 1 and 2
 * reopened on 25 Oct; other terminals not dated) is not repeated; travellers are told to check with their airline.
 * Owner (30 Nov 2026): available 24/7; the driver stops wherever the client needs; no overnight stays.
 * Not claimed: fixed or all-inclusive prices, waiting, luggage help, overnight
 * arrangements, arrival times.
 */

export const RUH_JED_PATH = "/routes/riyadh-airport-to-jeddah";
export const RUH_JED_REVIEWED = "2026-11-30";

export const RUH_JED = {
  h1: "Private Transfer from Riyadh Airport to Jeddah",
  kicker: "King Khalid International Airport → Jeddah",
  intro:
    "You've landed in Riyadh, but your week is in Jeddah, on the other side of the country. Instead of a second flight, a private car can take you straight from King Khalid International Airport to your hotel or home on the Red Sea, about 1,000 km away, at a pace agreed with you.",
  summary:
    "Riyadh Airport to Jeddah is about 980–1,000 km by road from King Khalid International Airport (RUH) to central Jeddah, roughly 9½–11 hours of driving before stops. We are available 24/7, the driver stops wherever you need, the airport pickup point is confirmed individually, and the transfer is arranged by quotation.",
  facts: [
    { k: "Road distance", v: "≈980–1,000 km" },
    { k: "Driving time", v: "≈9½–11 hours before stops" },
    { k: "Main road", v: "Highway 40, the Makkah road" },
    { k: "Availability", v: "24/7, any arrival time" },
  ],
  why: {
    heading: "Landing in Riyadh, heading for Jeddah",
    text:
      "Some people land at King Khalid International Airport with Jeddah as their real destination: a family visiting relatives on the coast, a project team starting work in Jeddah, someone moving house with a car-load of bags, or a traveller who has had enough of airports for one day. For them, one car from the airport to the door can be simpler than a connection, even though the road is long.",
  },
  journey: {
    heading: "The journey from Riyadh to Jeddah",
    intro: "Almost the whole way is one road, Highway 40, crossing the middle of the country from the Najd plateau to the Red Sea.",
    legs: [
      { km: "0 km", place: "King Khalid International Airport", text: "North of Riyadh. Pickup at the point confirmed with you." },
      { km: "≈100 km", place: "The Tuwaiq escarpment", text: "The road cuts down through the cliffs west of Riyadh." },
      { km: "≈200 km", place: "Al-Quway'iyah", text: "Open Najd plateau, long and straight." },
      { km: "≈500 km", place: "Afif governorate", text: "About halfway, with fuel stations along the road." },
      { km: "≈800 km", place: "Makkah Province, near Taif", text: "The road reaches the Hejaz highlands." },
      { km: "≈980–1,000 km", place: "Jeddah", text: "Down to the coast and into the city to your address." },
    ],
    note: "Indicative route from routing services, not live navigation. Distances are approximate road kilometres from the airport. Entry to Makkah is for Muslims only, and the road is planned for everyone in the car.",
    arrival: "Jeddah stretches a long way along the coast, from Al-Balad in the south to the north Corniche. Give us the exact hotel or address so the end of a long day isn't spent looking for it.",
  },
  pickup: {
    heading: "How the airport pickup is arranged",
    steps: [
      { title: "Share your flight and travel details", text: "Airline, flight number, arrival date and time, and your Jeddah address." },
      { title: "Request a quotation", text: "Through the form or WhatsApp." },
      { title: "Confirm the pickup and price", text: "The pickup point at King Khalid International Airport is confirmed with you individually. We work 24/7, so any arrival time is fine." },
      { title: "Meet your driver", text: "At the pickup point confirmed with you." },
      { title: "On to Jeddah", text: "Directly to your destination." },
    ],
    note: "Airline schedules and terminal arrangements at King Khalid International Airport can change. Check your flight and terminal with your airline before you travel, and tell us if anything changes.",
  },
  suits: {
    heading: "Who this transfer suits",
    items: [
      { title: "Business and project travellers", text: "Starting work in Jeddah straight after an international arrival, with laptops or equipment." },
      { title: "Families travelling together", text: "Everyone and everything in one vehicle, at a pace that suits the children and older relatives." },
      { title: "Travellers with a lot of luggage", text: "More bags than an airline allowance comfortably covers." },
      { title: "People who'd rather not fly again", text: "One journey on the ground instead of a second check-in on the same day." },
    ],
  },
  compare: {
    heading: "Road transfer or domestic flight?",
    intro: "Neither is always better. It depends on your time, your group and your luggage.",
    rows: [
      { item: "Time", road: "A full day: roughly 9½–11 hours of driving, plus stops", flight: "Much shorter in the air, plus check-in and the airport at both ends" },
      { item: "From and to", road: "From the airport pickup point to your Jeddah address", flight: "Airport to airport; you still need a car in Jeddah" },
      { item: "Luggage", road: "As much as the vehicle holds", flight: "Airline allowance and fees" },
      { item: "Pace", road: "Leave when you land, day or night; stop wherever you need", flight: "The airline timetable" },
      { item: "Price", road: "Set by your confirmed quotation", flight: "Set by the airline" },
    ],
  },
  plan: {
    heading: "What to send when you ask for a quotation",
    items: [
      "Flight number, arrival date and time",
      "The exact pickup and drop-off: airport, and hotel or address in Jeddah",
      "How many passengers",
      "How many suitcases and any equipment",
      "Any stops you already know you'd like on the way",
      "Anything else: a wheelchair, or child seats (tell us how many and the children's ages so availability can be confirmed)",
    ],
  },
  related: ["riyadh-to-jeddah", "jeddah-airport-to-riyadh", "riyadh-airport-to-makkah", "riyadh-airport-to-madinah"],
  cta: {
    heading: "Get a Riyadh Airport to Jeddah Quote",
    text: "Send your flight, your Jeddah address, passengers and luggage. The confirmed quotation sets the price and explains what it covers.",
  },
};

export const RUH_JED_FAQS: Faq[] = [
  { question: "How far is Jeddah from Riyadh Airport?", answer: "About 980–1,000 km by road from King Khalid International Airport to central Jeddah, depending on where in Jeddah you are going." },
  { question: "How long does the drive take?", answer: "Roughly 9½–11 hours of driving before stops. With stops, it is a full day on the road." },
  { question: "Can we stop on the way?", answer: "Yes. The driver can stop wherever you need, for prayer, food or rest. The journey is one continuous transfer; we don't provide overnight stays." },
  { question: "Can I travel directly from Riyadh Airport to Jeddah?", answer: "Yes. We are available 24/7, so a private car can take you from the airport straight to your Jeddah address whenever you land." },
  { question: "How do I arrange the airport pickup?", answer: "Send your flight number, arrival time and Jeddah address when you request a quotation. The pickup at King Khalid International Airport is confirmed with you individually." },
  { question: "Can families book this transfer?", answer: "Yes. Tell us how many people and bags, and we suggest a vehicle with room for everyone." },
  { question: "Which vehicle should I choose?", answer: "It depends on passengers and luggage. For a drive this long, many people choose an SUV or van for the extra space." },
  { question: "Can I get a quotation for a specific address in Jeddah?", answer: "Yes. Give us the hotel name or exact address, from Al-Balad to the north Corniche, and the quotation is for that address." },
];
