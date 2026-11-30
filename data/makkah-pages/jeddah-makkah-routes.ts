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

/**
 * /routes/makkah-to-jeddah (rebuilt, report 90). Routing from Al-Masjid al-Haram (21.4246, 39.8249),
 * OSRM / Valhalla, 30 Nov 2026, free-flow:
 *   Al-Balad (21.4860, 39.1877) 80.3 / 80.2 km, 55 / 59 min · Tahlia St (21.5527, 39.1628) 85.5 / 85.6 km, 59 / 67 min
 *   King Fahd's Fountain, Corniche Rd (21.5157, 39.1450) 89.1 / 89.2 km, 75 / 86 min
 *   Jeddah Waterfront (21.5989, 39.1064) 100.8 / 106.0 km, 74 / 82 min
 *   Main road: Highway 40, the Makkah–Jeddah Expressway (≈61 km of the Al-Balad route).
 *   JED Terminal 1 (report 81): 92.1–93.1 km, 71–72 min.
 * Owner-confirmed (30 Nov 2026): 24/7; stops on request; child seats on request (verbatim wording).
 * Not claimed: fixed prices, free waiting, luggage help, guaranteed arrival times, vehicle access to every
 * central Makkah hotel (pickup point confirmed individually).
 */
export const MJ_REVIEWED = "2026-11-30";

export const MJ_PHOTOS = {
  tahlia: {
    src: "/images/jeddah/tahlia-street-aerial.webp",
    alt: "A wide, palm-lined avenue in central Jeddah seen from above, with traffic, office buildings and low-rise districts stretching to the horizon",
    caption: "Tahlia Street in central Jeddah",
    w: 1600,
    h: 1200,
    credit: { title: "Tahlia Street Jeddah Saudi Arabia", author: "Ammar shaker", licence: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Tahlia_Street_Jeddah_Saudi_Arabia.JPG" },
  },
};

export const MAKKAH_TO_JEDDAH = {
  path: "/routes/makkah-to-jeddah",
  h1: "Private Transfer from Makkah to Jeddah",
  kicker: "Makkah hotel → your Jeddah address",
  intro:
    "Your Umrah is complete and the next part of the trip is Jeddah. A private car collects you from your Makkah hotel and takes you, your family, your suitcases and your Zamzam to the exact hotel, home or place in Jeddah that you choose.",
  summary:
    "Makkah to Jeddah is about 80–90 km by road from the Haram to central Jeddah, usually around 1–1¼ hours of driving on the Makkah–Jeddah Expressway. A private transfer takes you from your Makkah hotel to your exact address in Jeddah and is arranged by quotation.",
  facts: [
    { k: "Haram to central Jeddah", v: "≈80–90 km" },
    { k: "Driving time", v: "About 1–1¼ hours" },
    { k: "Main road", v: "Makkah–Jeddah Expressway" },
    { k: "We work", v: "24/7" },
  ],
  journey: {
    heading: "Understanding the journey",
    paragraphs: [
      "The car collects you at your hotel or at a pickup point agreed with you. Near the Haram, vehicle access depends on the exact street and the time of day, so if a car can't reach your hotel entrance we confirm a nearby point with you in advance.",
      "From there the road leaves the valley of Makkah, passes under the great arch of the Makkah Gate and runs west on the Makkah–Jeddah Expressway. In about an hour the city of Jeddah begins, and the driver takes you through it to the address in your quotation: a hotel lobby, a relative's front door or the edge of the old town.",
      "The exact time depends on where you start, where you're going and the traffic. Leaving the central area at prayer times or in Ramadan, and crossing Jeddah at rush hour, both add to it.",
    ],
    legs: [
      { k: "Makkah city to Jeddah city", v: "≈80–90 km, about 1–1¼ hours" },
      { k: "Makkah hotel to Jeddah Airport", v: "≈90–100 km, a separate transfer planned around your flight" },
      { k: "Makkah hotel to a specific address", v: "Quoted for your exact pickup and drop-off" },
    ],
  },
  destinations: {
    heading: "Where travellers go in Jeddah",
    intro: "Distances are measured from the Haram in free-flowing traffic. Each transfer is quoted to the place you choose.",
    items: [
      { name: "Al-Balad, historic Jeddah", km: "≈80 km", time: "about 1 hour", text: "The old town of coral-stone houses, carved wooden balconies and covered souqs, a UNESCO World Heritage Site.", why: "For an afternoon among the old merchant houses, or a hotel close to the souqs.", photo: "balad" as const },
      { name: "The Corniche and Jeddah Waterfront", km: "≈100–105 km", time: "1¼–1½ hours", text: "The long Red Sea seafront in the north of the city, with promenades, beaches and seafront hotels.", why: "For a few relaxed days by the sea before the flight home.", photo: "rahmah" as const },
      { name: "King Fahd's Fountain area", km: "≈89 km", time: "1¼–1½ hours", text: "The seafront around the fountain that shoots water high above the Red Sea, best seen in the evening.", why: "For evening walks on the water and hotels along the Corniche.", photo: "fountain" as const },
      { name: "Hotels and residential districts", km: "≈85 km to central Jeddah", time: "1–1¼ hours", text: "Central streets such as Tahlia, business hotels and the residential districts where many families stay with relatives.", why: "For a hotel near shopping and restaurants, or a family home.", photo: "tahlia" as const },
    ],
  },
  luggage: {
    heading: "Travelling with Zamzam and luggage",
    intro: "At the end of an Umrah trip most families carry more than they arrived with. Tell us exactly what you're bringing, and the vehicle in your quotation is chosen to fit it.",
    items: [
      { title: "Suitcases and cabin bags", text: "Count every bag, including small ones, and tell us how many are large suitcases." },
      { title: "Zamzam containers", text: "Tell us how many containers you have. They are heavy and take up luggage space." },
      { title: "Larger items", text: "Wheelchairs, pushchairs or extra boxes: mention them so there is room." },
      { title: "Families and groups", text: "Tell us how many adults and children are travelling, so everyone has a seat." },
    ],
    note: "If you are flying later, check your airline's own rules for carrying Zamzam.",
  },
  checklist: {
    heading: "Before leaving your Makkah hotel",
    items: [
      "Confirm the pickup location and time with us.",
      "Leave enough time to check out of the hotel.",
      "Share the exact hotel name or address in Jeddah.",
      "Tell us how many passengers and bags there are.",
      "Mention Zamzam containers and any child seats you need.",
    ],
  },
  vehicles: {
    heading: "Choosing the right vehicle",
    intro: "Pick a vehicle by the number of people and, at the end of Umrah, by the luggage and Zamzam you're carrying. A family with several large suitcases is usually more comfortable in an SUV or van than a saloon. The vehicle category is confirmed in your quotation; models are examples.",
  },
  airport: {
    heading: "Flying home from Jeddah?",
    text: "If you're going straight from Makkah to King Abdulaziz International Airport, book the Makkah to Jeddah Airport transfer instead. It is quoted from your hotel, your terminal and your flight details, so the pickup time is planned around your departure.",
    href: "/routes/makkah-to-jeddah-airport",
    label: "Makkah to Jeddah Airport transfer",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Makkah pickup", text: "Your hotel or pickup location in Makkah." },
      { title: "Jeddah destination", text: "The hotel, address or place in Jeddah." },
      { title: "Your details", text: "Date, time, passengers, bags and Zamzam." },
      { title: "Your quotation", text: "Receive it and review the price and vehicle." },
      { title: "Confirm", text: "Your transfer is booked once you confirm." },
    ],
  },
  cta: {
    heading: "Ready to Travel from Makkah to Jeddah?",
    text: "Share your Makkah pickup, your Jeddah destination, the date and how many passengers and bags there are. We'll reply with a quotation.",
  },
};

export const MAKKAH_TO_JEDDAH_FAQS: Faq[] = [
  { question: "How far is Jeddah from Makkah?", answer: "About 80–90 km by road from the Haram to central Jeddah. The seafront in the north of the city is further, around 100 km." },
  { question: "How long does the drive take?", answer: "Usually around 1–1¼ hours to central Jeddah in normal traffic. Leaving the Haram area at busy times, and traffic inside Jeddah, can add to it." },
  { question: "Can you take us to a hotel or private address in Jeddah?", answer: "Yes. Give us the hotel name or the address, and the transfer is quoted to that exact place." },
  { question: "Can you take us to Al-Balad or the Corniche?", answer: "Yes. Al-Balad is about 80 km from the Haram and the northern seafront around 100 km. Tell us where you want to go and it is included in your quotation." },
  { question: "Can I travel directly from Makkah to Jeddah Airport?", answer: "Yes. Book the Makkah to Jeddah Airport transfer, which is quoted from your hotel, terminal and flight details." },
  { question: "Can we travel with Zamzam water and luggage?", answer: "Yes. Tell us how many bags and Zamzam containers you have, and a vehicle with enough space is agreed in your quotation." },
  { question: "Which vehicle is suitable for a family?", answer: "It depends on how many people and bags there are. Families with several suitcases and Zamzam often choose an SUV or a van; larger groups can request a minibus." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How do I get a quotation?", answer: "Send your Makkah pickup, Jeddah destination, date, time, passengers and bags through the form or WhatsApp, and we'll reply with a quotation." },
  { question: "Can I request a particular pickup time?", answer: "Yes. Tell us the time you'd like to leave your hotel, and it is confirmed with your quotation. We work 24/7, including early-morning and late-night departures." },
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
  { question: "We are a group of 12 with luggage. Is that possible?", answer: "A minibus seats 10–18. Tell us your numbers and bags." },
  { question: "How do I get a price?", answer: "Send your hotel, flight number and departure time, passengers and bags, and we will reply with a quotation." },
];
