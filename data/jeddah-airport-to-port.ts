import type { Faq } from "@/data/faqs";
import { JPORT_PHOTOS, JPORT_POINTS } from "@/data/jeddah-port-to-airport";

/**
 * /jeddah/jeddah-airport-to-jeddah-islamic-port — copy for
 * components/point-transfer-v2/JeddahAirportPortView.tsx.
 * Companion to /jeddah/jeddah-islamic-port-to-jeddah-airport (report 75); facts
 * and photos are shared, the copy is written for the airport-to-port intent.
 *
 * Routing (OSRM / Valhalla, 26 Nov 2026; Terminal 1 21.6673, 39.1712; port
 * 21.4692, 39.1680; OSM "Cruise Pirs Jeddah" 21.4808, 39.1626; North Terminal
 * 21.6876, 39.1437):
 *   T1 → port 29.3 / 43.1 km, 34 / 49 min; T1 → cruise pier 28.6 / 42.7 km, 33 / 48 min;
 *   North Terminal → port 28.6 / 50.3 km, 39 / 86 min.
 *   Published: about 30–45 km, roughly 35–50 minutes from Terminal 1 in normal traffic.
 * Not claimed: free or included waiting, flight tracking, meet-and-greet or name
 * boards, luggage help, terminal access, fixed prices, 24/7, on-time guarantees,
 * embarkation deadlines (set by the cruise operator).
 */

export const JAP_PATH = "/jeddah/jeddah-airport-to-jeddah-islamic-port";
export const JAP_REVIEWED = "2026-11-26";
export const JAP_POINTS = { t1: JPORT_POINTS.t1, port: JPORT_POINTS.port };
export const JAP_PHOTOS = { t1: JPORT_PHOTOS.t1, port: JPORT_PHOTOS.port, road: JPORT_PHOTOS.road };

export const JAP = {
  hero: {
    kicker: "Airport to port private transfer · Jeddah",
    h1: "Jeddah Airport to Jeddah Islamic Port Transfer",
    intro:
      "Flying into Jeddah to join a cruise or a ship? Request a private transfer from King Abdulaziz International Airport to Jeddah Islamic Port. Share your flight, your ship and your passengers, and we will reply with a quotation before you confirm.",
  },
  facts: [
    { k: "From", v: "King Abdulaziz Int. Airport (JED)" },
    { k: "To", v: "Jeddah Islamic Port" },
    { k: "Distance", v: "≈30–45 km" },
    { k: "Driving time", v: "≈35–50 min" },
  ],

  answer:
    "From Terminal 1 at King Abdulaziz International Airport (JED) to Jeddah Islamic Port is about 30–45 km by road, roughly 35–50 minutes of driving in normal traffic. Allow extra time for landing, immigration and baggage before the drive, and for your cruise operator's check-in at the port.",

  journey: {
    heading: "From your flight to your ship",
    steps: [
      { title: "Land at Jeddah Airport", text: "Arrive at King Abdulaziz International Airport and collect your bags." },
      { title: "Share your details", text: "Your flight, passengers and luggage, when you request a quotation." },
      { title: "Confirm the port terminal", text: "Your ship and any terminal or pickup information from your cruise line." },
      { title: "Receive a quotation", text: "With the suggested vehicle and the arrangements for the day." },
      { title: "Confirm the transfer", text: "Once you are happy with the details." },
      { title: "Travel to the port", text: "Arriving with time for your cruise operator's check-in." },
    ],
  },

  timing: {
    heading: "Allowing enough time for embarkation",
    paragraphs: [
      "Your cruise line or ship's agent sets the check-in and boarding times at the port, so confirm them with them before you book your flight and your transfer.",
      "Then work back: the time to leave the aircraft, pass through immigration and collect your bags, roughly 35–50 minutes of driving to the port, and a margin for traffic. Share your flight and your check-in time with us, and the pickup is planned in your quotation.",
    ],
    checklist: ["Flight number and arrival time", "Ship name", "Check-in or reporting time at the port", "Terminal or berth, if you have it", "Passengers and bags"],
  },

  arrival: {
    heading: "Arriving at Jeddah Islamic Port",
    paragraphs: [
      "Access to the port is controlled by the port authorities, so where you are dropped off depends on your ship and the arrangements on the day.",
      "Give us your ship and any terminal, berth or pickup information from your cruise line or ship's agent, and the drop-off point is confirmed with you before you travel.",
    ],
    airport: "Pickup arrangements at the airport are also confirmed with you individually, based on your flight and terminal.",
    link: { href: "/blog/jeddah-islamic-port-passenger-guide", label: "Jeddah Islamic Port passenger guide" },
  },

  road: {
    heading: "The drive from the airport to the port",
    text:
      "The airport lies north of the city and the port is on the Red Sea south-west of Al-Balad, so the drive crosses Jeddah from north to south, on the main north–south roads such as King Fahd Road or the wider corridor to the east. Routing services give about 30–45 km and 35–50 minutes from Terminal 1; it can take longer at busy times or from another terminal.",
    mapNote: "Indicative map from Terminal 1 to Jeddah Islamic Port. Not live navigation.",
  },

  who: [
    { title: "Cruise passengers", text: "Arriving by air for a cruise from Jeddah, with your party and luggage together in one private vehicle." },
    { title: "Crew joining a ship", text: "Share your reporting time, the number of crew travelling and your bags, and the transfer is discussed in your quotation." },
  ],

  vehicles: {
    heading: "Vehicles for passengers and luggage",
    intro: "The vehicle depends on your passengers and bags and is agreed in your quotation, subject to availability.",
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  related: [
    { href: "/jeddah/jeddah-islamic-port-to-jeddah-airport", name: "Jeddah Islamic Port to Jeddah Airport", text: "Leaving the ship for your flight home." },
    { href: "/jeddah/hotels-to-jeddah-islamic-port", name: "Hotels to Jeddah Islamic Port", text: "Staying in Jeddah before you board." },
    { href: "/airport-transfer/jeddah-airport", name: "Jeddah Airport transfers", text: "All transfers to and from JED." },
    { href: "/taxi-service/jeddah", name: "Private transfers in Jeddah", text: "Journeys across the city." },
  ],

  form: {
    dropoffPlaceholder: "Jeddah Islamic Port — your ship or terminal, if known",
    messagePlaceholder: "Ship name, port check-in or reporting time, terminal or berth, luggage. Please don't include passport details.",
  },

  final: {
    heading: "Flying in to join a ship in Jeddah?",
    text: "Send your flight, ship, check-in time and passengers, and we will reply with a quotation for your transfer to Jeddah Islamic Port.",
  },
};

export const JAP_FAQS: Faq[] = [
  { question: "How far is Jeddah Airport from Jeddah Islamic Port?", answer: "About 30–45 km by road from Terminal 1 to the port, depending on the route taken." },
  { question: "How long does the drive take?", answer: "Roughly 35–50 minutes in normal traffic, and longer at busy times or from another terminal. Allow extra time for immigration and baggage before the drive." },
  { question: "How much time should I allow before my cruise check-in?", answer: "Your cruise line or ship's agent sets the check-in and boarding times. Confirm them first, then allow for your arrival at the airport, the drive and a margin for traffic." },
  { question: "What should I tell you when I request a quotation?", answer: "Your flight number and arrival time, your ship, the port check-in or reporting time, any terminal or berth details, and your passengers and bags." },
  { question: "Where will I be dropped off at the port?", answer: "Port access is controlled, so the drop-off point depends on your ship and terminal. It is confirmed with you before you travel." },
  { question: "Can crew members joining a ship book this transfer?", answer: "Yes. Share your reporting time, how many crew are travelling and your bags, and the transfer is discussed in your quotation." },
  { question: "What if my flight is delayed?", answer: "Let us know as soon as you can so the pickup can be reviewed. Including your flight number in your request helps." },
  { question: "Can I request a child seat?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
];
