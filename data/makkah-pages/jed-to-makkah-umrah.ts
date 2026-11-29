import type { Faq } from "@/data/faqs";

/**
 * /makkah/jeddah-airport-to-makkah-umrah — arriving at JED for Umrah (report 81).
 * Routing (OSRM / Valhalla, 27 Nov 2026): JED Terminal 1 (21.6673, 39.1712) → Al-Masjid
 * al-Haram 92.7 / 95.9 km, 71 / 75 min free-flow. Hotel table (data/hotels.ts): 94–95 km,
 * 84–86 min. JED terminals change in 2026 (T1, T4, Hajj and Umrah terminals; North
 * Terminal flights moving from October 2026 — report 75).
 * JED meeting arrangements are not owner-confirmed: no flight tracking, name boards or
 * arrivals-hall promises. No miqat stop is offered on this route (pilgrims flying in
 * usually enter ihram before landing); a stop can be requested.
 */

export const JEDU_PATH = "/makkah/jeddah-airport-to-makkah-umrah";
export const JEDU_REVIEWED = "2026-11-29";

export const JEDU = {
  h1: "Jeddah Airport to Makkah Umrah Transfer",
  kicker: "Arriving for Umrah · JED → Makkah",
  intro:
    "You land at King Abdulaziz International Airport tired, in ihram, with bags and family to manage. We take you from the airport straight to your hotel near the Haram, about 90–100 km away, in a private car arranged before you fly.",
  facts: [
    { k: "Airport", v: "King Abdulaziz Int. (JED)" },
    { k: "Distance", v: "≈90–100 km to the Haram" },
    { k: "Drive", v: "Usually 1¼–1½ hours" },
    { k: "Drop-off", v: "Your hotel, or the nearest point cars can reach" },
  ],
  timeline: {
    heading: "From the aircraft to your hotel",
    steps: [
      { title: "Land and clear arrivals", text: "Immigration and baggage take as long as they take; at peak Umrah times it can be a while." },
      { title: "Meet your driver", text: "At the pickup point we confirm with you before you travel, based on your terminal." },
      { title: "The road to Makkah", text: "East on the Makkah road, through the Makkah gate, usually 1¼–1½ hours." },
      { title: "Into the city", text: "Traffic near the Haram is slowest around prayer times." },
      { title: "Your hotel", text: "To the door where cars are allowed, or the nearest point open that day." },
    ],
  },
  terminal: {
    heading: "Which terminal?",
    text: "Jeddah Airport's terminals are changing in 2026, with some airlines moving to Terminal 4 and the Hajj and Umrah terminals. Check your terminal with your airline and include it with your flight number, so the pickup point is planned for the right place.",
  },
  ihram: {
    heading: "Ihram and this journey",
    text: "Most pilgrims flying in enter ihram before they land, so this transfer usually goes straight to Makkah. If you need a stop on the way, tell us when you book. For questions about the rites, follow your group leader or a trusted religious source.",
  },
  checklist: {
    heading: "What to send us",
    items: ["Flight number and arrival time", "Your terminal, if known", "Hotel name in Makkah", "Number of passengers", "Number of suitcases and any large items", "Child seats, with the children's ages", "A WhatsApp number for the day"],
  },
  related: [
    { href: "/airport-transfer/jeddah-airport", label: "All Jeddah Airport transfers" },
    { href: "/routes/makkah-to-jeddah-airport", label: "Makkah to Jeddah Airport (departures)" },
    { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to the Haram" },
    { href: "/makkah/makkah-ziyarat-tour", label: "Makkah Ziyarat" },
    { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" },
    { href: "/umrah-taxi-service", label: "Umrah transfers" },
  ],
};

export const JEDU_FAQS: Faq[] = [
  { question: "How long is the drive from Jeddah Airport to Makkah?", answer: "About 90–100 km, usually 1¼–1½ hours. Traffic near the Haram, especially around prayers and in Ramadan, can add time." },
  { question: "Where will I meet the driver?", answer: "The pickup point depends on your terminal and is confirmed with you before you travel. Send your flight number and terminal when you book." },
  { question: "Can you drop us at the hotel door?", answer: "Where cars are allowed, yes. Some hotels sit inside the pedestrian area around the Haram; then we stop at the nearest point open to vehicles." },
  { question: "Will you stop at a miqat?", answer: "Pilgrims flying in usually enter ihram before landing, so the transfer goes straight to Makkah. If you need a stop, tell us when you book." },
  { question: "Our flight lands late at night. Is that a problem?", answer: "Late arrivals are common on this route. Tell us the arrival time and we will confirm the arrangements in your quotation." },
  { question: "We are seven adults with lots of luggage. Which vehicle?", answer: "A van carries up to nine people and around eight bags; tell us your exact numbers and the vehicle is confirmed in your quotation." },
  { question: "Can I book the return to the airport now?", answer: "Yes. Send your departure flight as well and both journeys can be quoted together." },
  { question: "How do I get a price?", answer: "Send your flight, hotel, passengers and bags through the form or on WhatsApp, and we will reply with a quotation." },
];
