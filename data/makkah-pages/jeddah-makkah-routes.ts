import type { Faq } from "@/data/faqs";

/**
 * Jeddah ⇄ Makkah route pages (report 81). Intents are kept apart:
 *  - /routes/jeddah-to-makkah: from Jeddah city (homes, hotels) to Makkah;
 *    airport arrivals belong to /makkah/jeddah-airport-to-makkah-umrah.
 *  - /routes/makkah-to-jeddah: from Makkah to Jeddah city (hotels, Corniche, Al-Balad).
 *  - /routes/makkah-to-jeddah-airport: departures to King Abdulaziz International Airport.
 * Routing (OSRM / Valhalla, 27 Nov 2026; Al-Masjid al-Haram 21.4246, 39.8249):
 *   Al-Balad (21.4860, 39.1877) ↔ Haram 79.8–80.3 km, 55–59 min free-flow;
 *   Tahlia St (21.5527, 39.1628) ↔ Haram 85.4–85.6 km, 59–68 min;
 *   Haram → JED Terminal 1 92.1–93.1 km, 71–72 min.
 * Not claimed: fixed prices, 24/7, flight tracking, luggage help, guaranteed arrival times.
 */

export const JM_REVIEWED = "2026-11-29";

export const JEDDAH_TO_MAKKAH = {
  path: "/routes/jeddah-to-makkah",
  h1: "Private Transfer from Jeddah to Makkah",
  kicker: "From your Jeddah address to Makkah",
  intro:
    "Living in Jeddah or staying in a hotel there, and heading to Makkah for Umrah or prayers? A private car collects you from your door and takes you to your hotel or the nearest point to the Haram, about 80–90 km away.",
  summary:
    "Jeddah to Makkah is about 80–90 km by road from central Jeddah to the Haram, usually around an hour to an hour and a quarter. A private transfer collects you from your Jeddah address and is arranged by quotation.",
  strip: [
    { place: "Your Jeddah address", note: "Home, hotel or office" },
    { place: "Makkah road", note: "East out of the city" },
    { place: "The Makkah gate", note: "The arch over the road" },
    { place: "Makkah", note: "Your hotel or the Haram area" },
  ],
  table: {
    heading: "Distance from your part of Jeddah",
    rows: [
      { from: "Al-Balad, the historic centre", km: "≈80 km", time: "about 1 hour" },
      { from: "Tahlia Street and central Jeddah", km: "≈85 km", time: "1–1¼ hours" },
      { from: "North Jeddah and the Corniche", km: "Ask us", time: "Depends on the address" },
    ],
    note: "Free-flowing estimates from two routing services. Traffic leaving Jeddah and around the Haram changes the time.",
  },
  ways: {
    heading: "How people use this transfer",
    items: [
      { title: "Umrah from Jeddah", text: "Out in the morning, back the same evening. Ask for both journeys in one quotation." },
      { title: "A few nights in Makkah", text: "To your hotel with your bags, and the return on another day." },
      { title: "Visitors staying in Jeddah", text: "Collected from your Jeddah hotel instead of finding a taxi." },
    ],
  },
  arrivalNote: "Landing at Jeddah Airport? That is a different transfer: Jeddah Airport to Makkah.",
};

export const JEDDAH_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Jeddah?", answer: "About 80–90 km by road from central Jeddah to the Haram, depending on where in Jeddah you start." },
  { question: "How long does the drive take?", answer: "Usually around an hour to an hour and a quarter. Traffic leaving Jeddah and around the Haram, especially at prayer times and in Ramadan, adds time." },
  { question: "Can I go and come back the same day?", answer: "Yes. Tell us when you want to leave Jeddah and when you want to be collected in Makkah, and both journeys are quoted together." },
  { question: "Can you take me to the Haram?", answer: "We take you to the nearest point open to vehicles that day, or to your hotel if you are staying in Makkah." },
  { question: "I am arriving at Jeddah Airport, not the city. Is this the right page?", answer: "For flights, see the Jeddah Airport to Makkah transfer, which is planned around your arrival." },
  { question: "How do I get a price?", answer: "Send your Jeddah address, your destination in Makkah, the date, time and number of passengers, and we will reply with a quotation." },
];

export const MAKKAH_TO_JEDDAH = {
  path: "/routes/makkah-to-jeddah",
  h1: "Private Transfer from Makkah to Jeddah",
  kicker: "From Makkah to the city of Jeddah",
  intro:
    "Finished in Makkah and spending time in Jeddah before you fly home? A private car takes you from your Makkah hotel to your Jeddah hotel, a relative's home, Al-Balad or the Corniche, about 80–90 km away.",
  summary:
    "Makkah to Jeddah is about 80–90 km by road from the Haram to central Jeddah, usually around an hour to an hour and a quarter. A private transfer takes you to your address in Jeddah and is arranged by quotation.",
  destinations: {
    heading: "Where people go in Jeddah",
    items: [
      { name: "Al-Balad", text: "The old town's coral-stone houses and souqs, about 80 km from the Haram.", photo: "alBalad" as const },
      { name: "The Corniche", text: "Hotels and the long seafront in the north of the city.", photo: "jeddahWaterfront" as const },
      { name: "King Fahd's Fountain area", text: "Seafront hotels and evening walks on the water.", photo: "fountain" as const },
    ],
  },
  checklist: {
    heading: "Before you leave your Makkah hotel",
    items: [
      "Check out with time to spare; cars may need to wait outside the central area.",
      "Count your bags, including any Zamzam containers, and tell us the total.",
      "Give us the exact Jeddah address or hotel name.",
      "Flying straight out? Book the Makkah to Jeddah Airport transfer instead.",
    ],
  },
};

export const MAKKAH_TO_JEDDAH_FAQS: Faq[] = [
  { question: "How far is Jeddah from Makkah?", answer: "About 80–90 km by road from the Haram to central Jeddah." },
  { question: "How long is the drive?", answer: "Usually around an hour to an hour and a quarter. Leaving the Haram area at busy times can add to it." },
  { question: "Can you take us to Al-Balad or the Corniche?", answer: "Yes. Give us the address or the place, and the transfer is quoted to it." },
  { question: "We are flying the same day. Which transfer do I need?", answer: "Book the Makkah to Jeddah Airport transfer, which is planned around your flight." },
  { question: "We have a lot of luggage and Zamzam. Is that a problem?", answer: "Tell us the number of bags and containers, and a vehicle with enough space is agreed in your quotation." },
  { question: "How do I get a price?", answer: "Send your Makkah pickup, your Jeddah destination, the date, time, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_JED = {
  path: "/routes/makkah-to-jeddah-airport",
  h1: "Private Transfer from Makkah to Jeddah Airport",
  kicker: "Departures · Makkah → JED",
  intro:
    "Your Umrah is over and the flight is booked. We collect you from your Makkah hotel and take you to King Abdulaziz International Airport, about 90–100 km away, with the pickup time planned back from your flight.",
  summary:
    "Makkah to Jeddah Airport is about 90–100 km by road from the Haram to Terminal 1, usually 1¼–1½ hours in normal traffic. The pickup is planned back from your flight and arranged by quotation.",
  plan: {
    heading: "What decides your pickup time",
    rows: [
      { factor: "Your airline's check-in close", detail: "Set by the airline and different for domestic and international flights. Check it on your booking." },
      { factor: "The drive", detail: "About 1¼–1½ hours in normal traffic from the Haram area to Terminal 1." },
      { factor: "Leaving the central area", detail: "Around prayer times and in Ramadan, getting out of the Haram area alone can take a while." },
      { factor: "Your terminal", detail: "Terminals are changing in 2026. Confirm yours with the airline." },
      { factor: "Bags and family", detail: "Loading a large group or a lot of luggage takes time too." },
    ],
    note: "Send your flight number and departure time, and we will suggest a pickup time with a sensible margin.",
  },
  checklist: {
    heading: "On the morning you leave",
    items: ["Passports and tickets in your hand luggage", "Zamzam packed as your airline allows", "Bags counted and ready in the lobby", "Our WhatsApp number saved", "Your terminal confirmed"],
  },
};

export const MAKKAH_TO_JED_FAQS: Faq[] = [
  { question: "How far is Jeddah Airport from Makkah?", answer: "About 90–100 km by road from the Haram to Terminal 1." },
  { question: "How long before my flight should I leave Makkah?", answer: "Work back from your airline's check-in close, add about 1¼–1½ hours for the drive and extra time for leaving the Haram area. Send your flight and we will suggest a pickup time." },
  { question: "Can you collect us from a hotel near the Haram?", answer: "Yes. If cars cannot reach the hotel, we agree a nearby pickup point with you." },
  { question: "Which terminal will you take us to?", answer: "The one your airline uses. Terminals are changing in 2026, so please confirm yours with the airline." },
  { question: "We are a group of 12 with luggage. Is that possible?", answer: "A minibus seats 10–18, subject to availability. Tell us your numbers and bags." },
  { question: "How do I get a price?", answer: "Send your hotel, flight number and departure time, passengers and bags, and we will reply with a quotation." },
];
