import type { Faq } from "@/data/faqs";

/**
 * /airport-transfer/jeddah-airport — copy for components/airport-transfer/JeddahAirportView.tsx (report 83).
 *
 * Airport facts: King Abdulaziz International Airport, IATA JED / ICAO OEJN, north of central Jeddah
 * (Wikipedia). Terminals (Saudi Gazette; Wego; Rus Tourism News, Sep–Oct 2026): Terminal 4, the former
 * South Terminal, began operations on 27 Sep 2026 and foreign airlines are moving to it in phases;
 * seven airlines moved from the North Terminal to the Hajj and Umrah Terminal between 1 and 15 Oct 2026;
 * passengers are told to confirm their terminal with the airline. No meeting point is named on the page.
 *
 * Routing (OSRM / Valhalla, 29 Nov 2026; Terminal 1 at 21.6673, 39.1712):
 *   Tahlia St 19.9–23.7 km, 26–38 min · Al-Balad 24.5–28.5 km, 30–42 min · North Corniche 19.3–23.9 km, 26–40 min
 *   Al-Masjid al-Haram 92.7–101.3 km, 71–85 min (published 90–100 km, as on the Makkah pages)
 *   Prophet's Mosque 397.4–398.8 km, 238–275 min · Taif (Shubra) 180.9–185.4 km, 133–139 min
 *   Yanbu 323.6–324.8 km, 205–222 min
 *
 * Owner confirmed (30 Nov 2026): private bookings are accepted during the Hajj weeks, subject to availability.
 * JED is not owner-confirmed for flight tracking, name boards, arrivals-hall meeting, waiting,
 * luggage help or rest stops; none of these is stated. Child-seat wording is the owner's.
 */

export const JED_REVIEWED = "2026-11-29";

/** Terminal list for the English Jeddah hotel hub (/cities/jeddah). Verified Nov 2026 (Saudi Gazette; Wego);
 * no airline-to-terminal mapping is published. */
export const JED_TERMINALS = [
  "Terminal 1",
  "Terminal 4, the former South Terminal (opened September 2026)",
  "Hajj and Umrah Terminal",
  "North Terminal, with airlines moving to other terminals during 2026",
  "Check your terminal with your airline and include it when you book",
];

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type JedPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";

/** New photos for this page (credited on /image-credits). */
export const JED_PHOTOS = {
  aerial: {
    src: "/images/jeddah/kaia-south-terminal-aerial.webp",
    alt: "King Abdulaziz International Airport seen from an aircraft window, with terminals, aprons and car parks below",
    caption: "King Abdulaziz International Airport from the air",
    w: 1400, h: 1050,
    credit: { title: "King Abdul Aziz International Airport - South Terminal (2020-02-16)", author: "Amineshaker", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("King Abdul Aziz International Airport - South Terminal (2020-02-16) 09 16 33 041000.jpeg") },
  },
  aquarium: {
    src: "/images/jeddah/kaia-terminal-1-aquarium.webp",
    alt: "The tall cylindrical aquarium inside Terminal 1 at Jeddah Airport, with escalators and travellers around it",
    caption: "The aquarium in Terminal 1",
    w: 1400, h: 2489,
    credit: { title: "JEDairport aquarium", author: "Tweenet", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("JEDairport aquarium.jpg") },
  },
  station: {
    src: "/images/jeddah/kaia-haramain-station-interior.webp",
    alt: "The white ribbed roof and concourse of the Haramain railway station at Jeddah Airport",
    caption: "The Haramain railway station at Jeddah Airport",
    w: 1400, h: 788,
    credit: { title: "JEDHHSRStationInside", author: "Tweenet", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("JEDHHSRStationInside.jpg") },
  },
} satisfies Record<string, JedPhoto>;

export const JED = {
  h1: "Private Jeddah Airport Transfers",
  h1Sub: "JED to Makkah, Madinah & Beyond",
  kicker: "King Abdulaziz International Airport · JED",
  intro:
    "For most visitors to western Saudi Arabia, the trip starts at King Abdulaziz International Airport. From here a private car takes you to your hotel in Jeddah, to Makkah for Umrah, or on to Madinah, Taif or Yanbu. Send your flight and destination, and we reply with a quotation before you fly.",
  facts: [
    { k: "Airport", v: "King Abdulaziz Int. · JED" },
    { k: "To central Jeddah", v: "≈20–29 km" },
    { k: "To Makkah", v: "≈90–100 km" },
    { k: "To Madinah", v: "≈400 km" },
  ],
  arrival: {
    heading: "Understanding your arrival at Jeddah Airport",
    intro:
      "Jeddah's airport is where international visitors, pilgrims and Saudi travellers all arrive, often on the same day. Who you are and where you are going decides the transfer you need.",
    who: [
      { title: "International arrivals", text: "After immigration and baggage claim, most people head for a Jeddah hotel or straight to Makkah." },
      { title: "Domestic arrivals", text: "Flights from Riyadh, Dammam and other cities, often for business or family visits in Jeddah." },
      { title: "Umrah travellers", text: "Usually going directly to a hotel near the Haram in Makkah, about 90–100 km away." },
      { title: "Hajj season", text: "Arrivals rise sharply in the weeks before Hajj, and roads to Makkah get busier." },
      { title: "Families and groups", text: "More passengers and more bags, so the vehicle matters more than the distance." },
      { title: "Onward travellers", text: "Continuing to Madinah, Taif or Yanbu without stopping in Jeddah." },
    ],
  },
  terminals: {
    heading: "Which terminal? Check with your airline",
    text:
      "Jeddah Airport's terminals are changing. Terminal 4, the former South Terminal, opened in September 2026 and foreign airlines are moving to it in stages, and several airlines moved from the North Terminal to the Hajj and Umrah Terminal in October 2026. Older airline pages may still show the old terminal. Check yours with the airline and include it with your flight number; the pickup point is then confirmed with you individually.",
    send: ["Airline and flight number", "Arrival date and time", "Your terminal, if known", "Your destination", "Passengers and bags"],
  },
  destinations: {
    heading: "Popular transfers from Jeddah Airport",
    intro: "Road distances from Terminal 1 and normal driving times. Traffic, prayer times and the season change them.",
    rows: [
      { to: "Jeddah hotels and city", km: "≈20–29 km", time: "25–40 min", who: "Business visitors, families and anyone staying in Jeddah first.", href: "/routes/jeddah-airport-to-jeddah", label: "Jeddah Airport to Jeddah" },
      { to: "Makkah", km: "≈90–100 km", time: "1¼–1½ hours", who: "Umrah travellers heading to a hotel near the Haram.", href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Jeddah Airport to Makkah" },
      { to: "Madinah", km: "≈400 km", time: "4–4½ hours", who: "Pilgrims visiting the Prophet's Mosque first.", href: "/routes/jeddah-airport-to-madinah", label: "Jeddah Airport to Madinah" },
      { to: "Taif", km: "≈180–185 km", time: "about 2¼ hours", who: "Families heading for the cool mountain city.", href: "/routes/jeddah-airport-to-taif", label: "Jeddah Airport to Taif" },
      { to: "Yanbu", km: "≈325 km", time: "3½–4 hours", who: "Industrial staff and Red Sea visitors.", href: "/routes/jeddah-airport-to-yanbu", label: "Jeddah Airport to Yanbu" },
    ],
  },
  makkah: {
    heading: "Jeddah Airport to Makkah for Umrah",
    text:
      "This is the journey most of our airport passengers take. The road runs east from the airport to Makkah, about 90–100 km to the Haram and usually 1¼–1½ hours. We take you to your hotel, or to the nearest point open to vehicles that day if your hotel is in the central area.",
    items: [
      "Your hotel name in Makkah, not just \"the Haram\"",
      "How many passengers, including children and older relatives",
      "How many suitcases and any large or extra bags",
      "Whether you need a larger car, a van or a minibus for the group",
    ],
  },
  madinah: {
    heading: "Jeddah Airport to Madinah",
    text:
      "If you are visiting Madinah first, the car goes north from the airport to your hotel near the Prophet's Mosque, about 400 km and usually 4–4½ hours. For a drive this long, the right vehicle matters: tell us the number of passengers and bags so everyone has room. Stops on the way can be discussed when you book.",
  },
  city: {
    heading: "Jeddah Airport to your hotel in the city",
    text:
      "The airport sits north of the city. Hotels on the north Corniche and in the business districts around Tahlia Street are about 20–24 km away; the old town of Al-Balad is about 25–29 km. Usually 25–40 minutes, longer in the evening rush.",
    links: [
      { href: "/jeddah/jeddah-airport-to-jeddah-corniche", label: "Airport to the Corniche" },
      { href: "/jeddah/jeddah-airport-to-al-balad", label: "Airport to Al-Balad" },
      { href: "/jeddah/jeddah-airport-to-red-sea-mall", label: "Airport to Red Sea Mall" },
      { href: "/taxi-service/jeddah", label: "Jeddah taxi service" },
    ],
  },
  season: {
    heading: "Hajj and Umrah arrivals",
    umrah:
      "Umrah travel runs all year and peaks in Ramadan. Book as early as you can, give us your exact flight and hotel, and tell us if anything changes.",
    hajj:
      "Yes, we take private transfer bookings during the Hajj weeks, subject to availability. Arrivals and roads are at their busiest then, and travel follows the Hajj access rules and official restrictions in place at the time. Please make sure you have the permits and documents you need; we don't issue Hajj permits, can't guarantee access to restricted areas and aren't an official Hajj transport provider.",
    points: [
      "Accurate flight and arrival details help us plan the pickup for the right terminal and time.",
      "Exact passenger and bag numbers decide the vehicle; guesses lead to a car that is too small.",
      "Busy weeks fill early, so ask for your quotation in good time.",
      "Confirm the pickup arrangements with us before you fly.",
    ],
  },
  families: {
    heading: "Families and pilgrim groups",
    items: [
      { title: "Passengers", text: "Count everyone, including babies and children." },
      { title: "Suitcases", text: "Large and medium cases, counted separately from hand luggage." },
      { title: "Hand luggage", text: "Backpacks and cabin bags still need space." },
      { title: "Zamzam", text: "Going home? Zamzam containers count as luggage on the way back to the airport." },
      { title: "Children", text: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Older travellers", text: "Mention a wheelchair or walker so there is room for it." },
    ],
  },
  steps: {
    heading: "How to book a Jeddah Airport transfer",
    items: [
      { title: "Share your flight", text: "Airline, flight number, arrival date and time, and terminal if you know it." },
      { title: "Add the details", text: "Your destination, passengers and luggage." },
      { title: "Receive a quotation", text: "With the price and a recommended vehicle." },
      { title: "Review and confirm", text: "Your transfer is booked once you confirm the quotation." },
    ],
  },
  cta: {
    heading: "Book Your Private Jeddah Airport Transfer",
    text: "Send your flight, destination, date, passengers and luggage, and we will reply with a quotation.",
  },
};

export const JED_FAQS: Faq[] = [
  { question: "How far is Jeddah Airport from Makkah?", answer: "About 90–100 km by road to the Haram, usually 1¼–1½ hours depending on traffic." },
  { question: "Can I book a private transfer from Jeddah Airport to Madinah?", answer: "Yes. Madinah is about 400 km from the airport, usually 4–4½ hours. Send your flight, hotel, passengers and bags for a quotation." },
  { question: "Can you take me from Jeddah Airport to my hotel?", answer: "Yes, to hotels anywhere in Jeddah. Most are 20–29 km from the airport, usually 25–40 minutes." },
  { question: "Which terminal should I give when I request a transfer?", answer: "The one your airline shows for your flight. Terminals at Jeddah changed in 2026, so check with the airline and include it with your flight number." },
  { question: "How do I arrange transportation for Umrah?", answer: "Send your flight, your hotel in Makkah, the number of passengers and bags. For the whole trip, including Madinah and the return to the airport, see our Umrah transport page." },
  { question: "Can families and pilgrim groups travel together?", answer: "Yes. Vans seat up to 9 and minibuses 10–18, subject to availability. Tell us your numbers and bags." },
  { question: "Which vehicle do I need for Zamzam water and luggage?", answer: "Count Zamzam containers as luggage. A van carries up to 8 bags; for more, ask about a minibus or two vehicles." },
  { question: "How do I request a transfer during Hajj or Ramadan?", answer: "As early as possible, with exact flight and accommodation details. In the Hajj season, transfers depend on the roads open to private cars." },
  { question: "Can I travel directly from Jeddah Airport to Taif?", answer: "Yes. Taif is about 180–185 km from the airport, usually around 2¼ hours." },
  { question: "How do I receive a quotation?", answer: "Use the form on this page or WhatsApp. We reply with a price and a recommended vehicle, and the booking is made when you confirm." },
];
