import type { Faq } from "@/data/faqs";

/**
 * /cities/madinah — Madinah city hub, copy for components/city-hub/MadinahCityHubView.tsx.
 * Replaces the airport-transfer layout (data/madinah-airport-hub.ts, kept in the repo)
 * with a city guide that links out to the airport, taxi, Ziyarat, Umrah and route pages.
 *
 * Facts (checked 27 Nov 2026):
 * - Al-Masjid an-Nabawi (the Prophet's Mosque) is at the centre of Madinah; the
 *   Central Area around it holds most pilgrim hotels (data/hotels.ts: 10 hotels,
 *   all in the Central Area).
 * - Quba Mosque: described by VisitSaudi as the first mosque in Islam; south of the
 *   Haram, about 5 km (existing /madinah/madinah-to-quba-mosque page).
 * - Masjid al-Qiblatain: associated with the change of the qibla from Jerusalem to
 *   Makkah; north-west of the Haram (Wikipedia; Saudipedia).
 * - Mount Uhud: north of the city, site of the Battle of Uhud (3 AH).
 * - The Seven Mosques: small mosques associated with the Battle of the Trench, north-west
 *   of the Haram (Wikipedia "The Seven Mosques"; Saudipedia).
 * - Masjid al-Ghamamah: a short distance from Al-Masjid an-Nabawi, associated with the
 *   prayer for rain (Saudipedia; Arab News).
 * - Al-Baqi: the historic cemetery beside the Prophet's Mosque (Wikipedia).
 * - Dhul Hulaifah (Abyar Ali): the miqat for those travelling from Madinah towards
 *   Makkah, about 14 km from the Haram (existing hub copy; miqat guide).
 * - Prince Mohammad bin Abdulaziz International Airport (MED): hotels near the Haram
 *   17–18 km by road, about 20–25 min in free-flowing traffic (routing 20 Nov 2026).
 *   Owner-confirmed service rules at MED: flight tracking offered; name boards not
 *   offered. Only flight tracking is mentioned here.
 * - Intercity cards show no figures (each route page holds its own).
 * - Not claimed: fixed prices, 24/7, name boards, luggage help, free waiting, hotel
 *   partnerships, guides, tours, admission, access to restricted areas or specific gates.
 */

export const MED_HUB_PATH = "/cities/madinah";
export const MED_HUB_REVIEWED = "2026-11-27";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type MedPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const MED_PHOTOS = {
  plaza: {
    src: "/images/madinah/prophets-mosque-plaza.webp",
    alt: "The courtyard of Al-Masjid an-Nabawi in Madinah at dusk, with its minarets and the green dome reflected in the marble",
    caption: "Al-Masjid an-Nabawi, the Prophet's Mosque",
    w: 1600, h: 1200,
    credit: { title: "MasjidNabawi", author: "Wurzelgnohm", licence: "CC0", source: commons("MasjidNabawi.jpg") },
  },
  aerial: {
    src: "/images/madinah/prophets-mosque-aerial.webp",
    alt: "A raised view over the Prophet's Mosque and the surrounding Central Area of Madinah, with hotels and mountains beyond",
    caption: "The Prophet's Mosque and the Central Area",
    w: 1600, h: 1067,
    credit: { title: "Al-Masjid An-Nabawi (Bird's Eye View)", author: "Konevi", licence: "CC0", source: commons("Al-Masjid An-Nabawi (Bird's Eye View).jpg") },
  },
  quba: {
    src: "/images/madinah/quba-mosque.webp",
    alt: "The white walls, domes and tall minarets of Quba Mosque in Madinah against a blue sky",
    caption: "Quba Mosque",
    w: 1600, h: 1067,
    credit: { title: "Quba Mosque - panoramio", author: "Tevfik Teker", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("Quba Mosque - panoramio.jpg") },
  },
  uhud: {
    src: "/images/madinah/mount-uhud.webp",
    alt: "The red-brown slopes of Mount Uhud rising above a paved square where visitors walk in Madinah",
    caption: "Mount Uhud",
    w: 1280, h: 960,
    credit: { title: "Jabal-e-Uhud", author: "Bintladen", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Jabal-e-Uhud.jpg") },
  },
  qiblatain: {
    src: "/images/madinah/masjid-al-qiblatain.webp",
    alt: "The white facade and minarets of Masjid al-Qiblatain in Madinah, with visitors at the entrance",
    caption: "Masjid al-Qiblatain",
    w: 1600, h: 1198,
    credit: { title: "Main entrance of Masjid al-Qiblatayn", author: "CR Guru PK", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Main entrance of Masjid al-Qiblatayn.jpg") },
  },
} satisfies Record<string, MedPhoto>;

export const MED_HUB = {
  meta: {
    title: "Private Transfers in Madinah | Prophet's Mosque, Ziyarat & Hotels",
    description:
      "Private transfers in Madinah for pilgrims and visitors: the Prophet's Mosque and Central Area, Quba, Uhud and Qiblatain, hotels near the Haram, and journeys to Makkah, Jeddah and beyond. Get a quotation.",
  },
  breadcrumbName: "Madinah",
  hero: {
    kicker: "Al-Madinah al-Munawwarah · Saudi Arabia",
    h1: "Private Transfers in Madinah | Explore the City and Beyond",
    intro:
      "Madinah, home of the Prophet's Mosque, welcomes pilgrims, families and visitors from around the world throughout the year. This page explains the city, its important places and how to move between them, and helps you arrange private transport for your stay and your onward journey.",
  },
  facts: [
    { k: "Heart of the city", v: "Al-Masjid an-Nabawi" },
    { k: "Airport", v: "Prince Mohammad bin Abdulaziz (MED)" },
    { k: "Airport to the Haram", v: "≈17–18 km, 20–25 min" },
    { k: "Miqat", v: "Dhul Hulaifah (Abyar Ali)" },
  ],

  story: {
    heading: "The story of Madinah",
    paragraphs: [
      "Madinah is the city to which the Prophet Muhammad (peace be upon him) migrated from Makkah, and where the first Muslim community took shape. At its heart stands Al-Masjid an-Nabawi, the Prophet's Mosque, one of the most important places in Islam.",
      "Around the mosque lies the Central Area, where most pilgrims stay within walking distance of prayers. Beyond it, the city's history is written across its landscape: Quba Mosque to the south, Masjid al-Qiblatain and the Seven Mosques to the north-west, and Mount Uhud to the north.",
      "Modern Madinah has grown to receive millions of visitors, with an international airport, a station on the Haramain high-speed railway and wide roads connecting the Central Area to the rest of the city and to Makkah, Jeddah and the north.",
    ],
  },

  central: {
    heading: "Al-Masjid an-Nabawi and the Central Area",
    paragraphs: [
      "For most visitors, the stay revolves around the Prophet's Mosque. Hotels in the Central Area surround the mosque on several sides, so many pilgrims can walk to every prayer.",
      "The roads closest to the Haram are busy at prayer times and access can be restricted, so the exact pickup and drop-off point for your hotel is confirmed with you individually. If your hotel is near a particular gate, mention it in your request.",
    ],
  },

  places: {
    heading: "Important places to visit in Madinah",
    intro: "Visitors often ask to see these places during their stay. Transfers take you there; visiting times and any rules are set by each site.",
    items: [
      { name: "Al-Masjid an-Nabawi", where: "Centre of Madinah", photo: "plaza" as const, text: "The Prophet's Mosque, the heart of the city and the focus of every visit." },
      { name: "Quba Mosque", where: "South of the Haram, about 5 km", photo: "quba" as const, text: "Described as the first mosque in Islam, and one of the places visitors most often ask for.", link: { href: "/madinah/madinah-to-quba-mosque", label: "Transfer to Quba Mosque" } },
      { name: "Mount Uhud", where: "North of the city", photo: "uhud" as const, text: "The mountain where the Battle of Uhud took place, with the graves of the martyrs at its foot.", link: { href: "/madinah/madinah-to-mount-uhud", label: "Transfer to Mount Uhud" } },
      { name: "Masjid al-Qiblatain", where: "North-west of the Haram", photo: "qiblatain" as const, text: "The mosque associated with the change of the qibla from Jerusalem to Makkah.", link: { href: "/madinah/madinah-to-qiblatain-mosque", label: "Transfer to Masjid al-Qiblatain" } },
    ],
    more: [
      { name: "The Seven Mosques", text: "A group of small mosques in the north-west, associated with the Battle of the Trench.", link: { href: "/madinah/madinah-to-seven-mosques", label: "Transfer to the Seven Mosques" } },
      { name: "Masjid al-Ghamamah", text: "A historic mosque a short walk from the Prophet's Mosque, associated with the prayer for rain." },
      { name: "Al-Baqi", text: "The historic cemetery beside the Prophet's Mosque, where many of the Prophet's family and companions are buried." },
    ],
  },

  ziyarat: {
    heading: "Madinah Ziyarat: visiting the important sites",
    paragraphs: [
      "Ziyarat means visiting. In Madinah it usually refers to visiting the historic mosques and places linked to the early history of Islam, such as Quba, Uhud and Qiblatain, as well as the Prophet's Mosque itself.",
      "Tell us which places you would like to visit, the time you have and how many are travelling, and the journeys are quoted for you. Arrangements, including any waiting between places, are confirmed in your quotation; no guide or admission is included.",
    ],
    link: { href: "/ziyarat-taxi-service", label: "Ziyarat transfer service" },
  },

  arrival: {
    heading: "Arriving in Madinah",
    text:
      "Prince Mohammad bin Abdulaziz International Airport (MED) serves Madinah. Hotels around the Prophet's Mosque are about 17–18 km away by road, usually 20–25 minutes in free-flowing traffic. Transfers can be arranged to hotels near the Haram, other hotels and addresses in the city, or onward destinations. For arrivals at MED we track your flight; the meeting point is confirmed with you before you travel.",
    links: [
      { href: "/airport-transfer/madinah-airport", label: "Madinah Airport (MED) transfers" },
      { href: "/routes/madinah-airport-to-madinah", label: "Madinah Airport to the city" },
      { href: "/madinah/madinah-train-station-to-prophets-mosque", label: "Madinah train station to the Prophet's Mosque" },
    ],
  },

  hotels: {
    heading: "Hotels and accommodation in Madinah",
    intro:
      "Where you stay shapes how you travel. In the Central Area you can walk to the Haram, but vehicles may not be able to stop right at your hotel at busy times. Hotels further out, including along Quba Road and in the outer districts, are usually quieter and need a short drive to the mosque.",
    areas: [
      { name: "Central Area", text: "Hotels around the Prophet's Mosque, within walking distance of prayers." },
      { name: "Edge of the Central Area", text: "A short walk or ride from the Haram, often with easier vehicle access." },
      { name: "Quba Road and outer districts", text: "Quieter areas that need a drive to the Haram and to other sites." },
    ],
    directoryHeading: "Hotels near the Haram",
    directoryIntro: "Hotels people often ask us about, with approximate distance and driving time from MED. Any hotel or address in Madinah can be requested.",
  },

  around: {
    heading: "Getting around Madinah",
    intro: "Most journeys within the city are short, but distances add up between the Central Area, the sites and the outer districts.",
    items: [
      { title: "Hotel to a historic site", text: "Quba, Uhud, Qiblatain or the Seven Mosques." },
      { title: "Across the city", text: "Between the Central Area and other districts." },
      { title: "Airport and station", text: "To and from MED or the Haramain railway station." },
      { title: "Families and groups", text: "One vehicle for everyone, with room for luggage." },
      { title: "Older or less mobile travellers", text: "Tell us about any needs and we will advise what can be arranged." },
    ],
    link: { href: "/taxi-service/madinah", label: "Madinah private transfer service" },
  },

  pilgrims: {
    heading: "Madinah for Umrah and Hajj visitors",
    intro: "For many visitors, Madinah is one part of a journey that also includes Makkah.",
    items: [
      { title: "Arriving", text: "From MED, or by road from Jeddah, to your hotel near the Haram." },
      { title: "Visiting the sites", text: "Ziyarat journeys to Quba, Uhud and Qiblatain during your stay." },
      { title: "Madinah to Makkah", text: "The road journey south to Makkah when you continue your Umrah." },
      { title: "Dhul Hulaifah (Abyar Ali)", text: "The miqat for those travelling from Madinah to Makkah, about 14 km from the Haram. A stop there can be requested on the way." },
      { title: "Groups and families", text: "Larger vehicles can be requested for groups travelling together." },
    ],
    links: [
      { href: "/umrah-taxi-service", label: "Umrah transfer service" },
      { href: "/hajj-transport-service", label: "Hajj transport service" },
      { href: "/blog/miqat-locations-for-umrah", label: "Miqat locations guide" },
    ],
  },

  intercity: {
    heading: "Madinah to other Saudi cities",
    intro: "Each route has its own page with distance and timing, and each journey is arranged by quotation.",
    routes: [
      { href: "/routes/madinah-to-makkah", name: "Makkah", text: "South to Makkah, for Umrah or onward travel." },
      { href: "/routes/madinah-to-jeddah", name: "Jeddah", text: "To the city of Jeddah on the Red Sea." },
      { href: "/routes/madinah-to-jeddah-airport", name: "Jeddah Airport", text: "For departures from King Abdulaziz International Airport." },
      { href: "/routes/madinah-to-riyadh", name: "Riyadh", text: "East to the capital." },
      { href: "/routes/madinah-to-alula", name: "AlUla", text: "North to AlUla and Hegra." },
      { href: "/routes/madinah-to-yanbu", name: "Yanbu", text: "West to the Red Sea coast." },
      { href: "/routes/madinah-to-tabuk", name: "Tabuk", text: "North to Tabuk." },
      { href: "/routes/madinah-to-hail", name: "Hail", text: "North-east to Hail." },
      { href: "/routes/madinah-to-taif", name: "Taif", text: "South to the highlands of Taif." },
    ],
    arriving: { href: "/routes/jeddah-airport-to-madinah", label: "Arriving via Jeddah Airport? Jeddah Airport to Madinah" },
  },

  vehicles: {
    heading: "Vehicle options for different groups",
    intro: "Tell us your passengers and luggage, and a suitable vehicle is agreed in your quotation, subject to availability.",
    fit: {
      economy: "One or two travellers with light luggage.",
      comfort: "A comfortable choice for most city and airport journeys.",
      business: "Executive travel and business visits.",
      suv: "Families with more luggage.",
      van: "Larger families and Umrah groups.",
      minibus: "Groups travelling together.",
    } as Record<string, string>,
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  booking: {
    heading: "How to arrange a Madinah transfer",
    steps: [
      { title: "Share your journey", text: "Pickup, destination, date and passengers." },
      { title: "Receive a quotation", text: "With a vehicle recommendation." },
      { title: "Review and confirm", text: "Confirm the quotation if you are happy." },
      { title: "Arrangements confirmed", text: "Your transfer arrangements are confirmed with you." },
    ],
    form: {
      dropoffPlaceholder: "e.g. hotel near the Haram, Quba Mosque, or Makkah",
      messagePlaceholder: "Anything else? e.g. flight number, Ziyarat places, a stop at Dhul Hulaifah, luggage, child seats",
    },
  },

  guides: {
    heading: "Guides for visiting Madinah",
    // Owner-curated list from the previous hub (madinah-airport-driver-pickup-guide excluded).
    slugs: [
      "first-time-visiting-madinah-guide",
      "madinah-ziyarat-historic-sites-guide",
      "jeddah-vs-madinah-airport-for-umrah",
      "umrah-transport-makkah-madinah-guide",
      "makkah-to-madinah-private-taxi-guide",
      "makkah-madinah-train-vs-taxi",
    ],
  },

  final: {
    heading: "Plan Your Visit to Madinah",
    text: "Send your pickup, destination, date, passengers and luggage, and we will reply with a quotation for your private transfer.",
  },
};

export const MED_HUB_FAQS: Faq[] = [
  { question: "What is the best area to stay in Madinah?", answer: "Most pilgrims stay in the Central Area around the Prophet's Mosque so they can walk to prayers. Hotels further out are quieter but need a short drive to the Haram." },
  { question: "How far is the airport from the Prophet's Mosque?", answer: "Hotels around the Prophet's Mosque are about 17–18 km from Prince Mohammad bin Abdulaziz International Airport (MED), usually 20–25 minutes in free-flowing traffic." },
  { question: "Can I arrange a transfer from Madinah Airport to my hotel?", answer: "Yes. Share your flight, hotel, passengers and luggage, and we reply with a quotation. See the Madinah Airport transfers page for details." },
  { question: "What are the main Ziyarat places in Madinah?", answer: "Visitors most often ask for Quba Mosque, Mount Uhud, Masjid al-Qiblatain and the Seven Mosques, alongside the Prophet's Mosque itself." },
  { question: "Can I visit Quba Mosque and Mount Uhud during my stay?", answer: "Yes. Quba is about 5 km south of the Haram and Mount Uhud is to the north. Both can be requested as transfers from your hotel." },
  { question: "Can I arrange a private Ziyarat transfer?", answer: "Yes. Tell us the places you would like to visit and your timings, and the journeys are quoted. Arrangements are confirmed in your quotation." },
  { question: "Can I travel from Madinah to Makkah?", answer: "Yes. The Madinah to Makkah route page has the distance and timing, and the journey is arranged by quotation." },
  { question: "Where is Dhul Hulaifah (Abyar Ali)?", answer: "It is the miqat for those travelling from Madinah to Makkah, about 14 km from the Haram. A stop there can be requested on the way to Makkah." },
  { question: "Can families and Umrah groups request larger vehicles?", answer: "Yes. Tell us your passengers and bags, and an SUV, van or minibus can be agreed in your quotation, subject to availability." },
  { question: "Can I request child seats?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I arrange transportation for several destinations?", answer: "Yes. List the places and timings in your request, and the journeys you need are quoted." },
  { question: "How do I receive a quotation?", answer: "Send your pickup, destination, date, time, passengers and luggage through the form on this page or on WhatsApp, and we will reply with a quotation." },
];
