import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /cities/riyadh — Riyadh city hub, copy for components/city-hub/RiyadhCityHubView.tsx.
 *
 * Distinct from /taxi-service/riyadh (city transfer service) and
 * /airport-transfer/riyadh-airport (airport arrivals): this page is the guide
 * and navigation hub — districts, landmarks, hotel areas (with the existing
 * hotel directory), intercity and cross-border connections.
 *
 * Facts (checked 26 Nov 2026):
 * - Riyadh: capital of Saudi Arabia, in the Riyadh Region.
 * - At-Turaif in Diriyah: UNESCO World Heritage Site (2010); Diriyah was the first
 *   capital of the Saudi state (report 64).
 * - Masmak Fort (Al Masmak Palace), ad-Dirah, old centre: built c. 1865; the 1902
 *   recapture of Riyadh by King Abdulaziz is tied to it; opened as a museum 1995
 *   (Wikipedia; Arab News).
 * - National Museum of Saudi Arabia: established 1999 within the King Abdulaziz
 *   Historical Center in Al-Murabba (Wikipedia; Arab News).
 * - Kingdom Centre in Olaya beside King Fahd Road; Olaya is described as the
 *   city's business centre (report 64; Wikipedia).
 * - KAFD: King Abdullah Financial District, north of Olaya (report 64).
 * - Diplomatic Quarter (as-Safarat): diplomatic enclave and residential district in
 *   north-western Riyadh, established 1978, home to many embassies (Wikipedia).
 * - Boulevard City: entertainment district in Hittin, opened 2019, operates mainly
 *   during the Riyadh Season festival (October–March) (Wikipedia; Saudipedia).
 * - Riyadh Front: exhibition and events area towards the airport (report 64).
 * - King Khalid International Airport (RUH), north of the city.
 * - Routing (report 64; OSRM / Valhalla, free-flow): RUH → Kingdom Centre 37 km,
 *   27–30 min; → KAFD 32–33 km; → Diplomatic Quarter 46–49 km; → At-Turaif 38–39 km;
 *   → Riyadh Front 22 km; → Masmak 45–47 km. Olaya → At-Turaif 16–18 km;
 *   → KAFD 9–10 km; → Diplomatic Quarter 10–13 km.
 * - Hotel directory distances/durations come from data/hotels.ts (approximate,
 *   unchanged in this task).
 * - Intercity and border cards show no figures (each route page holds its own).
 * - Not claimed: fixed prices or day rates, toll-free travel, 24/7, flight tracking,
 *   name boards, free waiting, waiting between meetings, luggage help, hotel
 *   partnerships, guided tours, tickets.
 */

export const RYH_PATH = "/cities/riyadh";
export const RYH_REVIEWED = "2026-11-26";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type RyhPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BY2 = "https://creativecommons.org/licenses/by/2.0/";

export const RYH_PHOTOS = {
  skyline: RIYADH_PHOTOS.skyline,
  kingdom: RIYADH_PHOTOS.kingdom,
  kafd: RIYADH_PHOTOS.kafd,
  dq: RIYADH_PHOTOS.dq,
  turaif: RIYADH_PHOTOS.turaif,
  diriyah: RIYADH_PHOTOS.diriyah,
  airport: RIYADH_PHOTOS.airport,
  masmak: {
    src: "/images/riyadh/masmak-fort.webp",
    alt: "The mud-brick walls and round watchtowers of Masmak Fort in Riyadh's old centre under a blue sky, with a Saudi flag",
    caption: "Masmak Fort in the old centre of Riyadh",
    w: 1600, h: 1064,
    credit: { title: "Masmak Fort (12753717253)", author: "Francisco Anzola", licence: "CC BY 2.0", licenceUrl: BY2, source: commons("Masmak Fort (12753717253).jpg") },
  },
  museum: {
    src: "/images/riyadh/national-museum-riyadh.webp",
    alt: "The illuminated glass entrance and sandstone walls of the National Museum of Saudi Arabia in Riyadh at night",
    caption: "The National Museum of Saudi Arabia",
    w: 1600, h: 1067,
    credit: { title: "National Museum Riyadh (6781666263)", author: "Sammy Six", licence: "CC BY 2.0", licenceUrl: BY2, source: commons("National Museum Riyadh (6781666263).jpg") },
  },
  boulevard: {
    src: "/images/riyadh/boulevard-city-globe.webp",
    alt: "Visitors beside a giant illuminated rotating globe at Boulevard City in Riyadh at night",
    caption: "Boulevard City during Riyadh Season",
    w: 1600, h: 1600,
    credit: { title: "Boulevard Riyadh rotating globe", author: "Derivator2017", licence: "CC0", source: "https://en.wikipedia.org/wiki/File:Boulevard_Riyadh_rotating_globe.jpg" },
  },
} satisfies Record<string, RyhPhoto>;

export const RYH = {
  meta: {
    title: "Riyadh City Guide | Districts, Landmarks, Hotels & Private Transfers",
    description:
      "A practical guide to Riyadh: its districts, landmarks, hotel areas and airport, with private transfers across the city and on to Jeddah, Dammam, AlUla and beyond. Request a quotation.",
  },
  breadcrumbName: "Riyadh City Guide",
  hero: {
    kicker: "Capital of Saudi Arabia · Riyadh Region",
    h1: "Riyadh City Guide: Districts, Landmarks and Private Transfers",
    intro:
      "Riyadh is Saudi Arabia's capital: a city of business districts and embassies, heritage sites and museums, malls and seasonal entertainment. Use this guide to understand where things are, then request a private transfer around the city or on to destinations across the Kingdom.",
  },
  facts: [
    { k: "Status", v: "Capital of Saudi Arabia" },
    { k: "Airport", v: "King Khalid International (RUH)" },
    { k: "World Heritage", v: "At-Turaif, Diriyah (UNESCO, 2010)" },
    { k: "Business heart", v: "Olaya, King Fahd Road, KAFD" },
  ],

  story: {
    heading: "Understanding Riyadh",
    paragraphs: [
      "Riyadh grew from a walled oasis town in the heart of the Najd into one of the largest cities in the Arab world. Its story is still visible: Masmak Fort stands in the old centre, the National Museum tells the history of the peninsula, and on the north-western edge the mud-brick citadel of At-Turaif in Diriyah, the first capital of the Saudi state, is a UNESCO World Heritage Site.",
      "Modern Riyadh is spread out and built around its roads. King Fahd Road runs through the business heart of Olaya, past the Kingdom Centre; the towers of the King Abdullah Financial District rise to the north; the Diplomatic Quarter, with its embassies, sits to the west; and the airport lies far to the north. Distances between them are long enough that most visitors travel by car.",
    ],
  },

  districts: {
    heading: "Riyadh's important areas and districts",
    intro: "Where visitors most often need to go, and why.",
    items: [
      { name: "Olaya and King Fahd Road", photo: "kingdom" as const, text: "The business centre of the city: offices, hotels, malls and the Kingdom Centre, along Riyadh's main north–south road.", why: "Meetings, hotels and shopping." },
      { name: "King Abdullah Financial District (KAFD)", photo: "kafd" as const, text: "A cluster of modern towers north of Olaya, about 9–10 km from Olaya by road.", why: "Business meetings and offices.", link: { href: "/riyadh/king-khalid-airport-to-kafd", label: "Airport to KAFD" } },
      { name: "Diplomatic Quarter", photo: "dq" as const, text: "As-Safarat, the embassy district in north-western Riyadh, established in 1978, with residences and parks; about 10–13 km from Olaya.", why: "Embassies, residences and some hotels." },
      { name: "Diriyah", photo: "turaif" as const, text: "On the north-western edge of the city, about 16–18 km from Olaya: At-Turaif's restored citadel and the gardens and restaurants around it.", why: "Heritage, dining and walks.", link: { href: "/routes/riyadh-to-diriyah", label: "Riyadh to Diriyah" } },
      { name: "Historic centre: ad-Dirah and Al-Murabba", photo: "masmak" as const, text: "The old heart of the city, with Masmak Fort, the souqs and, a short distance north, the National Museum in the King Abdulaziz Historical Center.", why: "History and culture." },
      { name: "Riyadh Front and the airport road", photo: "airport" as const, text: "The exhibition and events area towards King Khalid International Airport, about 22 km from the airport by road.", why: "Exhibitions, conferences and events." },
    ],
  },

  landmarks: {
    heading: "Riyadh landmarks and attractions",
    intro: "Visitors' favourites, with where they are. Transfers take you there; tickets, tours and opening hours are arranged with each site.",
    items: [
      { name: "At-Turaif, Diriyah", area: "North-western edge", photo: "diriyah" as const, text: "The mud-brick citadel of the first Saudi state, listed by UNESCO in 2010." },
      { name: "Masmak Fort", area: "Ad-Dirah, old centre", photo: "masmak" as const, text: "A 19th-century fort at the centre of the 1902 recapture of Riyadh, now a museum." },
      { name: "National Museum of Saudi Arabia", area: "Al-Murabba", photo: "museum" as const, text: "The history of the Arabian Peninsula, from early times to the modern Kingdom, opened in 1999." },
      { name: "Kingdom Centre", area: "Olaya, King Fahd Road", photo: "kingdom" as const, text: "The tower with the arched sky bridge, with shopping and a hotel, and a landmark of Olaya." },
      { name: "King Abdullah Financial District", area: "North of Olaya", photo: "kafd" as const, text: "Riyadh's newest business skyline of glass towers." },
      { name: "Boulevard City", area: "Hittin, northern Riyadh", photo: "boulevard" as const, text: "An entertainment district that opens mainly during the Riyadh Season festival, from autumn to spring." },
    ],
  },

  airport: {
    heading: "Arriving in Riyadh",
    text:
      "King Khalid International Airport (RUH) lies north of the city. By road it is about 37 km to the Kingdom Centre in Olaya, 32–33 km to KAFD and 46–49 km to the Diplomatic Quarter. Share your flight and destination when you request a quotation; pickup arrangements are confirmed with you individually.",
    links: [
      { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport (RUH) transfers" },
      { href: "/riyadh/king-khalid-airport-to-ricec-exhibition-center", label: "Airport to the Riyadh exhibition centre" },
    ],
  },

  hotels: {
    heading: "Hotels and accommodation areas",
    intro:
      "Most visitors stay in one of a few areas. Olaya and King Fahd Road have the largest choice of hotels, close to offices and malls; the Diplomatic Quarter suits embassy visits; and there are hotels along the northern ring roads and the airport road for exhibitions and early flights.",
    areas: [
      { name: "Olaya and King Fahd Road", text: "Central business hotels near the Kingdom Centre and Al Faisaliah." },
      { name: "Diplomatic Quarter", text: "Quieter hotels near the embassies in the north-west." },
      { name: "Northern ring roads and airport road", text: "Business parks, exhibitions and quicker access to the airport." },
    ],
    directoryHeading: "Riyadh hotel directory",
    directoryIntro:
      "Hotels people often ask us about, with approximate distance and driving time from King Khalid International Airport. Any hotel or address in Riyadh can be requested.",
  },

  within: {
    heading: "Private transfers within Riyadh",
    intro: "Typical journeys visitors request around the city. Each is arranged by quotation.",
    items: [
      { title: "Airport to hotel", text: "From RUH to your hotel or address." },
      { title: "Hotel to business district", text: "Olaya, KAFD or the Diplomatic Quarter." },
      { title: "Meetings across the city", text: "Several addresses on the same day, each journey quoted." },
      { title: "Hotel to landmark", text: "Diriyah, Masmak Fort or the National Museum." },
      { title: "Shopping and entertainment", text: "Malls, Boulevard City and events." },
      { title: "Families and groups", text: "One vehicle for everyone and the luggage." },
    ],
    link: { href: "/taxi-service/riyadh", label: "Riyadh private transfer service" },
  },

  intercity: {
    heading: "Intercity journeys from Riyadh",
    intro: "Riyadh sits near the centre of the country, so most long journeys start here. Each route has its own page with distance and timing.",
    groups: [
      { dir: "East", links: [
        { href: "/routes/riyadh-to-dammam", label: "Dammam" },
        { href: "/routes/riyadh-to-khobar", label: "Al Khobar" },
        { href: "/routes/riyadh-to-jubail", label: "Jubail" },
        { href: "/routes/riyadh-to-hofuf", label: "Hofuf" },
      ] },
      { dir: "West", links: [
        { href: "/routes/riyadh-to-jeddah", label: "Jeddah" },
        { href: "/routes/riyadh-to-makkah", label: "Makkah" },
        { href: "/routes/riyadh-to-taif", label: "Taif" },
      ] },
      { dir: "North and north-west", links: [
        { href: "/routes/riyadh-to-qassim", label: "Qassim" },
        { href: "/routes/riyadh-to-hail", label: "Hail" },
        { href: "/routes/riyadh-to-madinah", label: "Madinah" },
        { href: "/routes/riyadh-to-alula", label: "AlUla" },
        { href: "/routes/riyadh-to-tabuk", label: "Tabuk" },
        { href: "/routes/riyadh-to-yanbu", label: "Yanbu" },
        { href: "/routes/riyadh-to-neom", label: "NEOM" },
      ] },
      { dir: "South", links: [
        { href: "/routes/riyadh-to-al-kharj", label: "Al Kharj" },
        { href: "/routes/riyadh-to-abha", label: "Abha" },
        { href: "/routes/riyadh-to-jizan", label: "Jazan" },
      ] },
    ],
  },

  border: {
    heading: "Border and international connections",
    intro:
      "Riyadh is also a starting point for road journeys towards neighbouring countries. Some pages cover the Saudi-side journey to the border only; others continue to a destination across the border. Check each page for its scope, and the documents and entry rules that apply to you.",
    saudiSide: {
      title: "To the Saudi side of the border",
      links: [
        { href: "/routes/riyadh-to-al-batha-border", label: "Al Batha border (UAE)" },
        { href: "/routes/riyadh-to-qatar-border", label: "Salwa border (Qatar)" },
      ],
    },
    across: {
      title: "Across the border to a city",
      links: [
        { href: "/routes/riyadh-to-bahrain", label: "Bahrain" },
        { href: "/routes/riyadh-to-doha", label: "Doha" },
        { href: "/routes/riyadh-to-dubai", label: "Dubai" },
        { href: "/routes/riyadh-to-abu-dhabi", label: "Abu Dhabi" },
        { href: "/routes/riyadh-to-kuwait-city", label: "Kuwait City" },
      ],
    },
    hub: { href: "/border-transfers", label: "All border transfers" },
  },

  vehicles: {
    heading: "Choosing a vehicle",
    intro: "Tell us how many passengers and bags you have, and a suitable vehicle is agreed in your quotation, subject to availability.",
    fit: {
      economy: "One or two travellers with light luggage around the city.",
      comfort: "A comfortable choice for most city and airport journeys.",
      business: "Business meetings and executive travel.",
      suv: "Families or small groups with more luggage, and long drives.",
      van: "Larger families and groups travelling together.",
      minibus: "Delegations and groups attending events.",
    } as Record<string, string>,
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  booking: {
    heading: "How booking works",
    steps: [
      { title: "Share your journey", text: "Pickup, destination, date and passengers." },
      { title: "Receive a quotation", text: "With the suggested vehicle." },
      { title: "Review and confirm", text: "Confirm the quotation if you are happy." },
      { title: "Confirmation", text: "Receive confirmation of your transfer arrangements." },
    ],
    form: {
      dropoffPlaceholder: "e.g. hotel in Olaya, KAFD, Diriyah, or Jeddah",
      messagePlaceholder: "Anything else? e.g. flight number, several stops, luggage, child seats",
    },
  },

  guides: [
    { href: "/blog/first-time-in-riyadh-guide", label: "First time in Riyadh" },
    { href: "/blog/riyadh-season-transport-guide", label: "Getting around during Riyadh Season" },
    { href: "/blog/riyadh-metro-vs-taxi", label: "Riyadh Metro or a private car?" },
    { href: "/blog/best-day-trips-from-riyadh-private-driver", label: "Day trips from Riyadh" },
  ],

  final: {
    heading: "Explore Riyadh with a Private Transfer",
    text: "Send your pickup location, destination, date, passengers and luggage, and we will reply with a quotation.",
  },
};

export const RYH_FAQS: Faq[] = [
  { question: "Which areas of Riyadh are most popular with visitors?", answer: "Olaya and King Fahd Road for business, hotels and shopping; KAFD for offices; the Diplomatic Quarter for embassies; the historic centre for Masmak Fort and the National Museum; and Diriyah for At-Turaif." },
  { question: "Where should visitors stay in Riyadh?", answer: "Olaya and King Fahd Road have the widest choice of hotels near offices and malls. The Diplomatic Quarter suits embassy visits, and the northern ring roads and airport road suit exhibitions and early flights." },
  { question: "How can I travel between Riyadh's main districts?", answer: "Distances are long, so most visitors travel by car. For example, Olaya to KAFD is about 9–10 km and Olaya to Diriyah about 16–18 km. Request a transfer for each journey you need." },
  { question: "Can I arrange a transfer to Diriyah?", answer: "Yes. Diriyah is on the north-western edge of Riyadh. Give your pickup and preferred time, and mention a return journey if you need one." },
  { question: "Can I travel from Riyadh to Jeddah or Madinah?", answer: "Yes. Both have their own route pages with distance and timing, and each journey is arranged by quotation." },
  { question: "Can I arrange an airport pickup and hotel transfer?", answer: "Yes. Share your flight and hotel or address. Pickup arrangements at King Khalid International Airport are confirmed with you individually." },
  { question: "Can families request larger vehicles?", answer: "Yes. Tell us your passengers and bags, and a suitable vehicle such as an SUV, van or minibus can be agreed in your quotation, subject to availability." },
  { question: "Can I request a child seat?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I request several stops in Riyadh?", answer: "Yes. List the addresses and timings in your request, and the journeys you need are quoted." },
  { question: "How do I receive a quotation?", answer: "Send your pickup, destination, date, time, passengers and luggage through the form on this page or on WhatsApp, and we will reply with a quotation." },
];
