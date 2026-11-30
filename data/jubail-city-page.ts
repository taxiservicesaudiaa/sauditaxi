import type { Faq } from "@/data/faqs";
import { BATHA_PHOTOS } from "@/data/dammam-to-al-batha-route";

/**
 * /taxi-service/jubail — copy for components/city-hub/JubailCityView.tsx (report 82).
 *
 * Facts (Wikipedia, checked 29 Nov 2026): Old Jubail (Jubail Balad) was a small fishing
 * town until 1975, when the government chose Jubail for a new industrial city. Jubail
 * Industrial City (est. 1975, about 1,016 km², industrial complexes and port facilities)
 * is run by the Royal Commission for Jubail and Yanbu (RCJY, est. 21 Sep 1975).
 * Dammam Airport is King Fahd International Airport (IATA DMM, ICAO OEDF).
 *
 * Routing (OSRM / Valhalla, 29 Nov 2026; Nominatim points): Old Jubail (27.005, 49.658);
 * Jubail Industrial City centre (27.0651, 49.4813); Al-Fanateer (27.074, 49.565);
 * Corniche (27.048, 49.633); King Fahd Industrial Port (27.081, 49.689); DMM terminal (26.4688, 49.7968).
 *   Old Jubail ↔ Industrial City 29.8 km, 24–26 min · Industrial City → Al-Fanateer 16.9 km, 14–16 min
 *   Old Jubail → Corniche 6.5–6.7 km · Old Jubail → Al-Fanateer 16.4–16.5 km
 *   Industrial City → King Fahd Industrial Port 26.5 km, 41–58 min
 *   DMM → Old Jubail 79.2–79.4 km, 59–64 min · DMM → Industrial City 103.8–104.0 km, 66–72 min
 *   Old Jubail → Khobar 101.0–101.4 km, 68–79 min · Industrial City → Khobar 124.0–129.9 km, 85 min
 *   Old Jubail → Dhahran 97.9–98.3 km · Jubail → Dammam 84–113 km (data/jubail-to-dammam-route.ts)
 *   Jubail → Riyadh 455–468 km, ≈4.6 h (data/jubail-to-riyadh-route.ts)
 * Owner rule: flight tracking at DMM is confirmed. Not claimed: name boards, arrivals-hall
 * meeting, free waiting, luggage help, fixed prices, 24/7, punctuality guarantees, site access,
 * corporate accounts, contracts or staff-shuttle programmes.
 */

export const JUBAIL_REVIEWED = "2026-11-29";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type JubailPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";

export const JUBAIL_PHOTOS = {
  marina: {
    src: "/images/jubail/jubail-industrial-city-marina.webp",
    alt: "The boat marina in Jubail Industrial City from above, with breakwaters, moored boats and residential districts behind",
    caption: "The marina in Jubail Industrial City",
    w: 1400, h: 976,
    credit: { title: "مرسى القوارب بالجبيل الصناعية", author: "Aaiq2005", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("مرسى القوارب بالجبيل الصناعية.jpg") },
  },
  plants: {
    src: "/images/jubail/jubail-petrochemical-plants.webp",
    alt: "Chimneys and towers of petrochemical plants in Jubail seen from a passing road",
    caption: "Petrochemical plants in Jubail Industrial City",
    w: 1400, h: 1050,
    credit: { title: "Jubail petrochem-industrial plants", author: "J RAWLS", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Jubail petrochem-industrial plants.jpg") },
  },
  port: {
    src: "/images/jubail/jubail-commercial-port.webp",
    alt: "The administration building of Jubail Commercial Port with its name in English and Arabic, palms and parked cars in front",
    caption: "Jubail Commercial Port",
    w: 1400, h: 878,
    credit: { title: "ميناء الجبيل التجاري", author: "saudipics", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("ميناء الجبيل التجاري.jpg") },
  },
  aerial: {
    src: "/images/jubail/jubail-coast-aerial.webp",
    alt: "The Jubail coastline and its islands seen from an aircraft window above the Gulf",
    caption: "The Jubail coast from the air",
    w: 1400, h: 1050,
    credit: { title: "Jubail Aerial", author: "Geographer", licence: "CC BY-SA 3.0", licenceUrl: BYSA3, source: commons("Jubail Aerial.jpg") },
  },
  evening: {
    src: "/images/jubail/jubail-palms-evening.webp",
    alt: "Two date palms silhouetted against the evening sun and scattered clouds in Jubail",
    caption: "Evening in Jubail",
    w: 1400, h: 1050,
    credit: { title: "ജുബൈലിലെ ഒരു സായാഹ്നം", author: "RajeshUnuppally at Malayalam Wikipedia", licence: "Public domain", source: commons("ജുബൈലിലെ ഒരു സായാഹ്നം.jpg") },
  },
  minaret: {
    src: "/images/jubail/jubail-old-town-minaret.webp",
    alt: "The white minaret of a mosque in the centre of old Jubail against a pale sky",
    caption: "A mosque minaret in old Jubail",
    w: 1400, h: 1722,
    credit: { title: "Minaret of a mosque in the center of jubail town proper. Saudi Arabia. 4-23-2010", author: "anemic silence", licence: "Public domain", source: commons("Minaret of a mosque in the center of jubail town proper. Saudi Arabia. 4-23-2010.jpg") },
  },
} satisfies Record<string, JubailPhoto>;

/** Photos already on the site (credited in their own groups). */
export const JUBAIL_SHARED_PHOTOS = {
  fanateer: {
    src: "/images/jubail/al-fanateer-corniche.webp",
    alt: "The Gulf at dusk seen between trees from the Al-Fanateer Corniche in Jubail Industrial City",
    caption: "The Al-Fanateer Corniche in Jubail Industrial City",
    w: 1200, h: 1600,
    credit: { title: "Al-Fanateer Corniche in Jubail Industrial City, Saudi Arabia", author: "إبراهيم الشعيبي", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: commons("Al-Fanateer Corniche in Jubail Industrial City, Saudi Arabia.jpg") },
  },
  dmm: BATHA_PHOTOS.airport,
};

export const JUBAIL = {
  h1: "Private Transfers in Jubail",
  h1Sub: "Industrial City, Airport & Business Travel",
  kicker: "Jubail · Eastern Province",
  intro:
    "Most people who come to Jubail come to work. They land at Dammam Airport, head north to a plant, a project office or a compound in Jubail Industrial City, and need to be at the right gate at the right time. We arrange private cars for those journeys, for travel around Jubail, and for the road back to Dammam, Khobar or Riyadh.",
  facts: [
    { k: "Dammam Airport → old Jubail", v: "≈79 km, about 1 hour" },
    { k: "Dammam Airport → Industrial City", v: "≈104 km, 1–1¼ hours" },
    { k: "Old Jubail ↔ Industrial City", v: "≈30 km, 25 minutes" },
  ],
  understand: {
    heading: "Two Jubails, and why it matters for your pickup",
    intro:
      "Until 1975 Jubail was a small fishing town on the Gulf. That year the government chose it for a new industrial city, now run by the Royal Commission for Jubail and Yanbu. Today the name covers two quite different places about 30 km apart.",
    zones: [
      { name: "Old Jubail (Jubail Balad)", text: "The original town by the sea: markets, older neighbourhoods, hotels and the Corniche. Closest to Dammam, about 79 km from the airport.", photo: "minaret" as const },
      { name: "Jubail Industrial City", text: "Planned by the Royal Commission: petrochemical plants and industrial estates, port facilities, and residential districts such as Al-Deffi and Al-Fanateer. About 104 km from the airport.", photo: "plants" as const },
      { name: "The ports", text: "Jubail Commercial Port near the old town and King Fahd Industrial Port in the Industrial City are separate sites with their own entrances.", photo: "port" as const },
    ],
    note: "\"Jubail\" alone is not enough for a driver. Tell us the district, compound, company or plant, and the gate if you have it.",
  },
  sites: {
    heading: "Industrial City and project-site transfers",
    intro:
      "Engineers, contractors, inspectors and visiting managers make up much of our Jubail work: airport to site, hotel to plant, site to site between meetings, and back at the end of the day. Colleagues can travel together in one vehicle.",
    send: {
      heading: "Send this with your request",
      items: [
        "The company and site name, and the gate number or approved meeting point.",
        "Whether your host has arranged a vehicle pass or a pickup outside the gate.",
        "Your start time or meeting time, and when you expect to finish.",
        "How many colleagues, and any tools, laptops or sample cases.",
        "A contact at the site, if your host prefers we call ahead.",
      ],
    },
    access:
      "Industrial plants and port areas control who can enter. A private car can only drive in where your host has arranged access; otherwise we collect you at the gate or the meeting point your host approves. We confirm this with you before the day.",
    repeat:
      "Need the same journey on several days? List the dates and times in one request and we will tell you what we can quote.",
  },
  airport: {
    heading: "Dammam Airport (DMM) to Jubail",
    intro:
      "There is no airport in Jubail. Flights land at King Fahd International Airport (DMM), north-west of Dammam, and the road north to Jubail is the usual first journey of a work trip.",
    rows: [
      { to: "Old Jubail and the Corniche", km: "≈79 km", time: "about 1 hour" },
      { to: "Jubail Industrial City", km: "≈104 km", time: "1–1¼ hours" },
      { to: "Plants, ports and compounds", km: "Depends on the site", time: "Send the exact address" },
    ],
    note: "We follow your flight at Dammam Airport, so a delay moves the pickup with it. Send the flight number, arrival time and your exact Jubail destination when you book.",
  },
  local: {
    heading: "Getting around Jubail",
    intro: "Distances inside Jubail are bigger than they look on a map. These are the journeys people ask for most.",
    rows: [
      { from: "Old Jubail", to: "Jubail Industrial City", km: "≈30 km", time: "about 25 min" },
      { from: "Jubail Industrial City", to: "Al-Fanateer beach and corniche", km: "≈17 km", time: "about 15 min" },
      { from: "Old Jubail", to: "Jubail Corniche", km: "≈7 km", time: "10–15 min" },
      { from: "Jubail Industrial City", to: "King Fahd Industrial Port area", km: "≈27 km", time: "40–60 min" },
    ],
    note: "Road distances from routing services, outside rush hour. Shift changes around the industrial areas slow the roads in the morning and late afternoon.",
  },
  intercity: {
    heading: "From Jubail to the rest of the country",
    rows: [
      { to: "Dammam", km: "≈85–110 km", time: "1–1½ hours", href: "/routes/jubail-to-dammam", label: "Jubail to Dammam" },
      { to: "Dammam Airport (DMM)", km: "≈79–104 km", time: "1–1¼ hours", href: "/routes/jubail-to-dammam-airport", label: "Jubail to Dammam Airport" },
      { to: "Khobar", km: "≈100–130 km", time: "1¼–1½ hours", href: "/taxi-service/khobar", label: "Transfers in Khobar" },
      { to: "Dhahran", km: "≈98 km from old Jubail", time: "1¼–1½ hours", href: null, label: null },
      { to: "Riyadh", km: "≈455–470 km", time: "about 4½–5 hours", href: "/routes/jubail-to-riyadh", label: "Jubail to Riyadh" },
    ],
    note: "The lower figure is from old Jubail, the higher from Jubail Industrial City.",
  },
  visitors: {
    heading: "Hotels, the Corniche and Al-Fanateer",
    text:
      "Between work days, or on a family visit, people go to the sea. The Corniche runs along the old town, and Al-Fanateer beach and corniche in the Industrial City is a long, quiet stretch of seafront with walkways along the water. We can take you between your hotel and either, or out to a restaurant or a mall, and back again.",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Share the journey", text: "Your pickup and destination, with the site, gate or hotel name." },
      { title: "Add the details", text: "Date, time, passengers and luggage, and your flight number for airport pickups." },
      { title: "Receive a quotation", text: "We reply with the price and the proposed vehicle and arrangements." },
      { title: "Confirm", text: "Once you confirm, the booking is set. The quotation is agreed before you travel." },
    ],
  },
  cta: {
    heading: "Arrange Your Private Jubail Transfer",
    text: "Send your pickup, destination, date, passengers and any site-access details, and we will reply with a quotation.",
  },
};

export const JUBAIL_FAQS: Faq[] = [
  { question: "Can you pick me up from a specific location inside Jubail Industrial City?", answer: "Yes, from an address, hotel, compound or gate. For plants and port areas, we collect you where your host allows vehicles, usually the gate or an approved meeting point." },
  { question: "Can I book a transfer from Dammam Airport to Jubail?", answer: "Yes. King Fahd International Airport (DMM) is about 79 km from old Jubail and about 104 km from Jubail Industrial City. Send your flight and exact destination; we follow your flight." },
  { question: "How do I give you my site gate or entrance details?", answer: "Add them in the message box of the quote form or on WhatsApp: company, site name, gate number or meeting point, and a site contact if you have one." },
  { question: "Can your car drive inside an industrial plant?", answer: "Only where your host has arranged access for the vehicle. Otherwise we collect you at the gate or the approved meeting point." },
  { question: "Can several engineers or contractors travel together?", answer: "Yes. Tell us how many people and how much equipment, and we suggest a larger car, a van or a minibus, subject to availability." },
  { question: "Do you go between Jubail and Khobar?", answer: "Yes. Khobar is about 100–130 km away depending on where in Jubail you start, usually 1¼–1½ hours." },
  { question: "Can I book a private transfer from Jubail to Riyadh?", answer: "Yes. Riyadh is about 455–470 km by road, usually 4½–5 hours with a short stop." },
  { question: "Can you take us from our hotel to Al-Fanateer beach?", answer: "Yes. Al-Fanateer is about 15–17 km from old Jubail and from the centre of the Industrial City. We can collect you again later." },
  { question: "Can I request a quotation for a journey I make regularly?", answer: "Send the dates, times and route in one request, and we will tell you what we can quote for it." },
];
