import type { Faq } from "@/data/faqs";

/**
 * /airport-transfer/taif-airport — copy for components/airport-transfer/TaifAirportView.tsx (report 86).
 *
 * Airport facts: Taif International Airport, IATA TIF / ICAO OETF, formerly Taif Regional Airport;
 * about 30 km east of Taif (Wikipedia). Elevation 1,478 m / 4,848 ft (Wikipedia infobox). Taif city
 * stands at about 1,879 m (Wikipedia). A new Taif International Airport is being procured about 21 km
 * south-east of the current one (MEED; Zawya) — not open yet, so the page describes only the current airport.
 * The current terminal is being expanded (Travel and Tour World) — no terminal detail is published.
 *
 * Routing (OSRM / Valhalla, 30 Nov 2026; TIF 21.4855, 40.5394):
 *   Taif centre (Shubra Palace) 33.5–33.6 km, 34–49 min · Al-Hada 49.2–49.3 km, 47–60 min
 *   Al-Masjid al-Haram 111.4–111.6 km, 89–93 min (via As-Sail al-Kabir; Qarn al-Manazil ≈29 km from TIF)
 *   via the Al-Hada road and Wadi Muharram ≈118 km, 105 min
 *   Jeddah: Al-Balad 188.6–200.8 km, Tahlia St 193.8–206.2 km, 139–149 min; JED T1 192.2–201.4 km
 *   Riyadh (Kingdom Centre) 769.3–770.2 km, 7.3–8.6 h · Prophet's Mosque 533.5–535.0 km, 5.3–6.0 h
 *
 * Owner rules (30 Nov 2026): available 24/7 (no "subject to availability"); stops wherever the client
 * needs; no overnight stays; child-seat wording as given. Not claimed for TIF: flight tracking, name
 * boards, arrivals-hall meeting, waiting, luggage help, fixed prices, no-prepayment, punctuality.
 */

export const TIF_REVIEWED = "2026-11-30";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type TifPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

/** New photos for this page (credited on /image-credits). No licensed photo of the airport itself was found. */
export const TIF_PHOTOS = {
  city: {
    src: "/images/taif/taif-from-al-hada-dusk.webp",
    alt: "Taif's houses and streets lit up at dusk, seen from Jabal al-Hada, with dark mountains behind",
    caption: "Taif at dusk from Jabal al-Hada",
    w: 1600, h: 677,
    credit: { title: "الطائف من جبل الهدى1", author: "عباد ديرانية", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("الطائف من جبل الهدى1.jpg") },
  },
  shafa: {
    src: "/images/taif/al-shafa-jabal-dakka.webp",
    alt: "Green, tree-covered mountain ridges seen from the top of Jabal Dakka at Al-Shafa near Taif",
    caption: "The mountains of Al-Shafa from Jabal Dakka",
    w: 1600, h: 1200,
    credit: { title: "Jabal Dakka, Al Shafa", author: "Saanina", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Jabal Dakka, Al Shafa.jpg") },
  },
  space: {
    src: "/images/taif/taif-makkah-jeddah-from-space.webp",
    alt: "The lights of Taif, Makkah and Jeddah at night, photographed from the International Space Station",
    caption: "Taif, Makkah and Jeddah at night, seen from the International Space Station",
    w: 1600, h: 1065,
    credit: { title: "ISS-42 Taif, Mecca and Jeddah at night", author: "NASA", licence: "Public domain", source: commons("ISS-42 Taif, Mecca and Jeddah at night.jpg") },
  },
} satisfies Record<string, TifPhoto>;

export const TIF = {
  h1: "Private Taif Airport Transfers (TIF)",
  kicker: "Taif International Airport · TIF",
  intro:
    "Arriving at Taif International Airport? A private car takes you to your hotel in Taif, down the mountains to Makkah, or on to Jeddah and other cities. We work 24/7, including early-morning and late-night arrivals: send your flight and destination, and we reply with a quotation.",
  facts: [
    { k: "Airport", v: "Taif International · TIF" },
    { k: "Elevation", v: "≈1,480 m (≈4,850 ft)" },
    { k: "To Taif centre", v: "≈34 km" },
    { k: "To Makkah", v: "≈111 km" },
  ],
  service: {
    heading: "Private transfers from Taif Airport",
    text:
      "The airport sits on the plateau about 30 km from the city, formerly known as Taif Regional Airport. From here we drive you to hotels and homes in Taif and Al-Hada, to Makkah for Umrah, to Jeddah, and on longer journeys to Riyadh or Madinah. One private car for you, your family or your group, with the quotation agreed before you travel.",
  },
  popular: {
    heading: "Popular transfers from Taif Airport",
    intro: "Road distances from the airport and normal driving times. Traffic, prayer times and the season change them.",
    cards: [
      { to: "Taif city", km: "≈34 km", time: "35–50 min", text: "Hotels in the city centre, Al-Hada or Al-Shafa.", href: "/taxi-service/taif", label: "Taif taxi service" },
      { to: "Makkah", km: "≈111 km", time: "about 1½ hours", text: "Straight to your hotel near the Haram for Umrah.", href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah" },
      { to: "Jeddah", km: "≈190–205 km", time: "2¼–2½ hours", text: "Hotels, homes and Jeddah Airport on the Red Sea coast.", href: "/routes/taif-to-jeddah", label: "Taif to Jeddah route" },
      { to: "Riyadh", km: "≈770 km", time: "7¼–8½ hours of driving", text: "A long day east across the Najd to the capital.", href: "/routes/taif-to-riyadh", label: "Taif to Riyadh route" },
      { to: "Madinah", km: "≈535 km", time: "5¼–6 hours of driving", text: "North to the Prophet's Mosque.", href: "/routes/taif-airport-to-madinah", label: "Taif Airport to Madinah" },
    ],
    note: "The Jeddah and Riyadh route pages measure from Taif city, so their figures are a little different.",
  },
  arrival: {
    heading: "Arriving at Taif International Airport",
    steps: [
      { title: "Land and collect your bags", text: "Clear passport control if you are arriving from abroad, and collect your bags from baggage claim." },
      { title: "Check your exit and pickup", text: "Head out of the terminal to the pickup arrangement we confirmed with you before you flew." },
      { title: "Share details beforehand", text: "Send your flight number, arrival time and destination when you request a quotation." },
      { title: "Pickup confirmed individually", text: "The pickup point and time are confirmed with you individually. We work 24/7, including late-night arrivals." },
    ],
  },
  setting: {
    heading: "Travelling from Taif",
    paragraphs: [
      "Taif sits high in the Hejaz mountains, around 1,900 metres up, and stays noticeably cooler than Makkah and Jeddah. The airport is on the plateau north-east of the city.",
      "Heading for Makkah, the usual road from the airport runs west through As-Sail al-Kabir, where the Qarn al-Manazil miqat stands on the road, about 29 km from the airport, then down to Makkah. From Taif city, the Al-Hada road winds down the escarpment past the Wadi Muharram miqat.",
      "Jeddah is about two and a quarter hours further on, down on the coast. Entry to Makkah is for Muslims only, and the road to Jeddah is planned for everyone in the car. Longer journeys to Riyadh or Madinah take most of a day; the driver stops wherever you need on the way.",
    ],
  },
  major: {
    heading: "Makkah and Jeddah from Taif Airport",
    items: [
      { title: "Taif Airport to Makkah", km: "≈111 km · about 1½ hours", text: "For Umrah, the road passes the Qarn al-Manazil miqat at As-Sail al-Kabir, about 29 km from the airport. Tell us if you'd like to stop there to enter ihram, and give us your hotel name in Makkah.", href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah", photo: "qarn" as const },
      { title: "Taif Airport to Jeddah", km: "≈190–205 km · 2¼–2½ hours", text: "Down from the mountains to the Red Sea, to your hotel, home, or Jeddah Airport for an onward flight.", href: "/routes/taif-to-jeddah", label: "Taif to Jeddah route", photo: "jeddah" as const },
    ],
  },
  groups: {
    heading: "Families and groups",
    items: [
      { title: "Solo travellers", text: "An Economy or Comfort car is plenty for one person and a couple of bags." },
      { title: "Couples", text: "A Comfort or Business car with room for the luggage." },
      { title: "Families", text: "An SUV or van, so everyone and everything fits in one vehicle." },
      { title: "Pilgrim groups", text: "A van for up to nine, or a minibus for 10–18, with room for bags." },
      { title: "Business travellers", text: "A Business car for meetings in Taif, or a quiet ride to Makkah or Jeddah." },
    ],
    childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Share your details", text: "Your airport, destination, date and flight details." },
      { title: "Receive a quotation", text: "With the price and a recommended vehicle." },
      { title: "Review and confirm", text: "Check the quotation and pickup arrangements, then confirm." },
      { title: "Travel", text: "Your confirmed transfer takes you to your destination." },
    ],
    note: "The confirmed quotation sets the price and explains what the service covers.",
  },
  cta: {
    heading: "Arrange Your Taif Airport Transfer",
    text: "Send your flight details, destination, travel date and number of passengers, and we will reply with a quotation.",
  },
};

export const TIF_FAQS: Faq[] = [
  { question: "How far is Taif Airport from Makkah?", answer: "About 111 km by road to the Haram, usually around 1½ hours, via As-Sail al-Kabir." },
  { question: "How long does the transfer from Taif Airport to Jeddah take?", answer: "Usually 2¼–2½ hours for about 190–205 km, depending on where in Jeddah you are going." },
  { question: "Can I book a transfer from Taif Airport to my hotel?", answer: "Yes. Hotels in central Taif are about 34 km from the airport, usually 35–50 minutes. Al-Hada and Al-Shafa are further." },
  { question: "Can I travel from Taif Airport to Makkah for Umrah?", answer: "Yes. The road passes the Qarn al-Manazil miqat at As-Sail al-Kabir, and the driver can stop there so you can enter ihram. Give us your Makkah hotel when you book." },
  { question: "How do I confirm my airport pickup location?", answer: "Send your flight number and arrival time when you request a quotation. The pickup point is confirmed with you individually before you travel." },
  { question: "Can families book larger vehicles?", answer: "Yes. SUVs, vans for up to nine and minibuses for 10–18 can be requested. Tell us your numbers and bags." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I arrange a transfer from Taif Airport to Riyadh?", answer: "Yes. Riyadh is about 770 km from the airport, roughly 7¼–8½ hours of driving before stops." },
  { question: "What details should I provide when requesting a quotation?", answer: "Your flight number and arrival time, your destination, the date, and how many passengers and bags." },
  { question: "Can I request a stop during the journey?", answer: "Yes. The driver can stop wherever you need, for prayer, food or rest. We don't provide overnight stays." },
];
