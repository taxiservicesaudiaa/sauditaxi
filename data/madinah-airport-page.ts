import type { Faq } from "@/data/faqs";

/**
 * /airport-transfer/madinah-airport — copy for components/airport-transfer/MadinahAirportView.tsx (report 98).
 *
 * Airport facts (Wikipedia, "Prince Mohammad bin Abdulaziz International Airport", 1 Dec 2026):
 *   IATA MED / ICAO OEMA, also called Medina Airport; elevation 656 m; operated by TAV Airports (Tibah
 *   Airports concession with GACA, 2011). New terminal opened 2015 (test operations 12 April, inaugurated
 *   2 July 2015); first LEED Gold airport terminal in the Middle East and North Africa. 10.9 million
 *   passengers in 2024, fourth-busiest airport in Saudi Arabia. Pilgrims may enter Saudi Arabia through MED
 *   or through Jeddah. No terminal layout or pickup-point detail is published here.
 *
 * Routing (OSRM / Valhalla, 1 Dec 2026; MED terminal 24.5555, 39.7061):
 *   Mount Uhud (Sayyid al-Shuhada) 13.6 km, 17–27 min · Prophet's Mosque 18.8–22.7 km, 23–38 min
 *   Haramain station 15.4–21.0 km, 24–35 min · Quba Mosque 24.6 km, 24–34 min
 *   Dhul Hulaifah miqat 29.4–30.2 km, 30–42 min · Yanbu 255.3–259.9 km, 175–183 min
 *   AlUla 350.7–353.0 km, 302–314 min · Jeddah Airport 415.9–418.3 km, 256–292 min
 *   Al-Masjid al-Haram 456.5–461.3 km, 275–309 min (via Route 15, past Dhul Hulaifah) · Riyadh 827.9–828.5 km, 466 min
 *   The /cities/madinah hub (20 Nov) measured 17.7–18.7 km to the Haram area; shown here as ≈18–19 km.
 *
 * Owner rules: MED flight tracking offered; free waiting offered (no allowance stated, so none is given);
 * no name boards — the meeting point is confirmed individually. 24/7; no "subject to availability"; stops
 * wherever the client needs; no overnight stays; child-seat wording verbatim. Not claimed: arrivals-hall
 * meeting, luggage help, fixed or all-inclusive prices, no-prepayment, punctuality guarantees.
 */

export const MED_REVIEWED = "2026-12-01";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type MedPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";

/** New photos for this page (credited on /image-credits). */
export const MED_AIRPORT_PHOTOS = {
  terminal: {
    src: "/images/madinah/madinah-airport-terminal.webp",
    alt: "The front of Prince Mohammad bin Abdulaziz International Airport in Madinah, with its white palm-shaped steel canopy over a glass facade",
    caption: "The terminal at Prince Mohammad bin Abdulaziz International Airport (MED)",
    w: 1600, h: 960,
    credit: { title: "Prince Mohammed bin Abdulaziz Airport at Noon", author: "Chaosone21", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Prince Mohammed bin Abdulaziz Airport at Noon.jpg") },
  },
  dusk: {
    src: "/images/madinah/madinah-airport-at-dusk.webp",
    alt: "Madinah Airport at dusk: the lit terminal canopy, the airport mosque with its tall lattice minaret, buses and cars on the forecourt road",
    caption: "The terminal forecourt and airport mosque at dusk",
    w: 1024, h: 533,
    credit: { title: "Pano1-1", author: "Ahmedelyas", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Pano1-1.jpg") },
  },
} satisfies Record<string, MedPhoto>;

export const MED = {
  h1: "Private Madinah Airport Transfers (MED)",
  kicker: "Prince Mohammad bin Abdulaziz International Airport",
  intro:
    "Landing in Madinah? A private car takes you from MED to your hotel near the Prophet's Mosque, about 18 km away, or on to Makkah, Jeddah, AlUla and other cities. We track your flight, free waiting is included if you land late, and we work 24/7.",
  promises: ["We track your flight", "Free waiting if you land late", "Available 24/7"],
  facts: [
    { k: "Airport codes", v: "IATA MED · ICAO OEMA" },
    { k: "To the Prophet's Mosque", v: "≈18–19 km" },
    { k: "Usual drive", v: "20–30 minutes" },
    { k: "Hours", v: "24/7" },
  ],
  confirmed: {
    heading: "What happens if your flight is early or late",
    intro: "Flights into Madinah, especially in the Umrah and Hajj seasons, don't always land on time. This is how a MED pickup works with us.",
    items: [
      { title: "We track your flight", text: "Give us your flight number when you book. We follow the flight, so an early or delayed landing is already known before you arrive." },
      { title: "Free waiting if you land late", text: "If your flight is delayed, free waiting time is included." },
      { title: "A meeting point agreed in advance", text: "We don't use name boards at MED. Where you meet your driver, and how to reach them, is confirmed with you before you travel." },
    ],
  },
  ladder: {
    heading: "How far is it from Madinah Airport?",
    intro: "Road distances from the MED terminal and normal driving times, measured for this page. Traffic, prayer times and the season change them.",
    city: {
      title: "Inside Madinah",
      unit: "minutes",
      rows: [
        { to: "Mount Uhud", km: "≈14 km", time: "15–25 min", href: "/madinah/madinah-to-mount-uhud", label: "Madinah to Mount Uhud" },
        { to: "Prophet's Mosque and Central Area hotels", km: "≈18–19 km", time: "20–30 min", href: "/routes/madinah-airport-to-madinah", label: "Airport to Madinah hotels" },
        { to: "Haramain railway station", km: "≈15–21 km", time: "25–35 min", href: "/madinah/madinah-train-station-to-prophets-mosque", label: "Station to the Prophet's Mosque" },
        { to: "Quba Mosque", km: "≈25 km", time: "25–35 min", href: "/madinah/madinah-to-quba-mosque", label: "Madinah to Quba Mosque" },
        { to: "Dhul Hulaifah miqat (Abyar Ali)", km: "≈30 km", time: "30–40 min", href: "/routes/madinah-to-makkah", label: "Madinah to Makkah" },
      ],
    },
    onward: {
      title: "Beyond Madinah",
      unit: "hours of driving",
      rows: [
        { to: "Yanbu", km: "≈255–260 km", time: "about 3 hours", href: "/routes/madinah-to-yanbu", label: "Madinah to Yanbu" },
        { to: "AlUla", km: "≈350 km", time: "about 5–5¼ hours", href: "/routes/madinah-to-alula", label: "Madinah to AlUla" },
        { to: "Jeddah Airport", km: "≈416–418 km", time: "4¼–5 hours", href: "/routes/madinah-to-jeddah-airport", label: "Madinah to Jeddah Airport" },
        { to: "Makkah (Al-Masjid al-Haram)", km: "≈457–461 km", time: "4½–5¼ hours", href: "/routes/madinah-to-makkah", label: "Madinah to Makkah" },
        { to: "Riyadh", km: "≈828 km", time: "about 7¾ hours", href: "/routes/madinah-airport-to-riyadh", label: "Madinah Airport to Riyadh" },
      ],
    },
    note: "The airport is on the north-eastern edge of the city, so route pages that start from the Prophet's Mosque show slightly different figures. Long journeys add time for stops: the driver stops wherever you need.",
  },
  arrival: {
    heading: "From the aircraft to your car",
    paragraphs: [
      "Prince Mohammad bin Abdulaziz International Airport, often just called Madinah Airport, opened its current terminal in 2015. It handled about 10.9 million passengers in 2024, making it the fourth-busiest airport in Saudi Arabia, and many pilgrims begin their journey to Saudi Arabia here rather than in Jeddah.",
      "Arriving from abroad, you clear passport control and customs and collect your bags; domestic arrivals go straight to baggage claim. Then head to the meeting point we confirmed with you before you flew.",
    ],
    steps: [
      { title: "Before you fly", text: "Send your flight number, arrival date, hotel or destination, passengers and bags." },
      { title: "While you're in the air", text: "We track the flight, so the pickup follows your actual landing time." },
      { title: "After landing", text: "Passport control if you're arriving from abroad, then baggage claim." },
      { title: "Meet your driver", text: "At the meeting point confirmed with you in advance, then on to your hotel." },
    ],
  },
  haram: {
    heading: "To your hotel near the Prophet's Mosque",
    paragraphs: [
      "Most people landing at MED are heading for one of the hotels around Al-Masjid an-Nabawi. The airport road runs south-west into the city, usually 20–30 minutes in normal traffic.",
      "Around the Central Area some streets close to traffic at busy prayer times and in peak season. The driver takes you to your hotel entrance, or to the nearest point open to cars that day. Give us your hotel's exact name when you book.",
    ],
    links: [
      { href: "/cities/madinah", label: "Madinah hotels and city transfers" },
      { href: "/ziyarat-taxi-service", label: "Ziyarat in Madinah" },
    ],
  },
  umrah: {
    heading: "Going on to Makkah for Umrah",
    paragraphs: [
      "Many pilgrims fly into Madinah, spend a few days at the Prophet's Mosque, then travel to Makkah. Others go straight from the airport. Either way, the road south passes Dhul Hulaifah (Abyar Ali), the miqat for those travelling from Madinah, about 30 km from the airport.",
      "Tell us if you'd like to stop at the miqat mosque to enter ihram. Makkah is about 457–461 km from the airport, 4½–5¼ hours of driving before stops. Entry to Makkah is for Muslims only.",
    ],
    links: [
      { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah transfer" },
      { href: "/umrah-taxi-service", label: "Umrah transport" },
      { href: "/blog/jeddah-vs-madinah-airport-for-umrah", label: "Jeddah or Madinah Airport for Umrah?" },
    ],
  },
  groups: {
    heading: "Families, pilgrim groups and older travellers",
    items: [
      { title: "Couples and solo travellers", text: "A Comfort or Business car for the short drive into the city." },
      { title: "Families", text: "An SUV or van, so everyone and every bag fits in one vehicle." },
      { title: "Pilgrim groups", text: "A van for up to nine or a minibus for 10–18, with room for luggage." },
      { title: "Older travellers", text: "Tell us about wheelchairs or walking aids so we can plan the right vehicle." },
    ],
    childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Send your details", text: "Flight number, arrival date, destination, passengers and bags, by the form or WhatsApp." },
      { title: "Receive a quotation", text: "With the price and a recommended vehicle." },
      { title: "Confirm", text: "Check the quotation and the meeting point, then confirm." },
      { title: "Land and go", text: "We track your flight and your driver meets you at the agreed point." },
    ],
    note: "The confirmed quotation sets the price and explains what the service covers.",
  },
  cta: {
    heading: "Arrange Your Madinah Airport Transfer",
    text: "Send your flight number, destination, travel date and number of passengers, and we will reply with a quotation.",
  },
};

export const MED_FAQS: Faq[] = [
  { question: "How far is Madinah Airport from the Prophet's Mosque?", answer: "About 18–19 km by road, usually 20–30 minutes to hotels in the Central Area, depending on traffic and prayer times." },
  { question: "Do you track my flight into Madinah?", answer: "Yes. Send your flight number when you book and we track the flight, so the pickup follows your actual landing time." },
  { question: "What happens if my flight is delayed?", answer: "Free waiting time is included if your flight lands late. Because we track the flight, the pickup is adjusted to the new arrival time." },
  { question: "Where will I meet my driver at Madinah Airport?", answer: "At the meeting point confirmed with you before you travel. We don't use name boards at MED, so the meeting arrangement is agreed with you in advance." },
  { question: "Can I book a pickup for a late-night arrival?", answer: "Yes. We work 24/7, including early-morning and late-night flights." },
  { question: "How long is the drive from Madinah Airport to Makkah?", answer: "About 457–461 km, usually 4½–5¼ hours of driving before stops. The road passes the Dhul Hulaifah miqat about 30 km from the airport." },
  { question: "Can we stop at the miqat on the way to Makkah?", answer: "Yes. Tell us when you book and the driver will stop at Dhul Hulaifah (Abyar Ali) so you can enter ihram. The driver can also stop for prayer, food or rest." },
  { question: "Can you take us from Madinah Airport to AlUla or Yanbu?", answer: "Yes. AlUla is about 350 km from the airport (around 5–5¼ hours of driving) and Yanbu about 255–260 km (around 3 hours)." },
  { question: "Can families and groups book larger vehicles?", answer: "Yes. SUVs, vans for up to nine and minibuses for 10–18 can be requested. Tell us your numbers and bags." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How is the price set?", answer: "Send your flight, destination and group size and we reply with a quotation. The confirmed quotation sets the price and explains what the service covers." },
];
