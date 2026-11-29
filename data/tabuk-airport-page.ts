import type { Faq } from "@/data/faqs";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /airport-transfer/tabuk-airport — copy for components/airport-transfer/TabukAirportView.tsx.
 *
 * Facts (checked 26 Nov 2026):
 * - Tabuk Regional Airport, also named Prince Sultan bin Abdulaziz Airport;
 *   IATA TUU, ICAO OETB; about 5–6 km north-east of central Tabuk, on King
 *   Abdulaziz Road (Wikipedia; Saudipedia; GACA news). No terminal facilities
 *   or arrival procedures are described.
 * - NEOM: a region in Tabuk Province, not one place. Areas include the NEOM
 *   Bay / Sharma coast, Trojena in the mountains around Jabal al-Lawz, Magna on
 *   the Gulf of Aqaba, Oxagon and The Line (neom.com; Saudipedia; Dezeen).
 * - Winter: snow has fallen on Jabal al-Lawz and the Trojena highlands in
 *   several recent winters (Saudi Gazette; The National; Gulf News). Only a
 *   qualified "can be cold, with occasional snow on the highest mountains" is said.
 * - Routing from TUU (OSRM / Valhalla; endpoints from Nominatim / OurAirports;
 *   TUU 28.3711, 36.6249):
 *   → central Tabuk (28.4013, 36.5670) 12 / 14 km, 18 / 31 min;
 *   → Sharma, NEOM coast (28.0307, 35.2420) 185 / 196 km, 177 / 194 min;
 *   → NEOM Bay Airport (27.9276, 35.2915) 185 / 185 km, 147 / 163 min;
 *   → Trojena (28.7204, 35.3147) 200 / 197 km, 184 / 227 min;
 *   → AlUla town (26.5589, 37.9597) 462 / 309 km, 363 / 359 min (the engines
 *     take different roads; alternatives 347–366 km, all ≈6 h);
 *   → central Riyadh 1,355 / 1,363 km, 839 / 769 min;
 *   → Al-Masjid an-Nabawi, Madinah 692 / 699 km, 495 / 489 min.
 * - Vehicles: data/vehicles.ts (classes, example models, passengers, bags).
 * - Not claimed: flight tracking, name boards, arrivals-hall meetings, waiting,
 *   luggage help, delay handling, fixed prices, no-prepayment, a driver assigned
 *   to a flight, NEOM site access or permits, sightseeing or guides, 24/7.
 */

export const TUU_REVIEWED = "2026-11-26";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type TabukPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const L = {
  by2: ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
  bysa4: ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
} as const;
const cr = (author: string, lic: readonly [string, string], file: string): Credit => ({
  title: file.replace(/\.(jpe?g|png)$/i, ""),
  author,
  licence: lic[0],
  licenceUrl: lic[1],
  source: commons(file),
});

export const TUU_PHOTOS = {
  castle: {
    src: "/images/tabuk/tabuk-castle.webp",
    alt: "The stone walls and arched wooden gateway of Tabuk Castle in central Tabuk under a clear sky",
    caption: "Tabuk Castle, in the centre of Tabuk",
    w: 1600, h: 1200,
    credit: cr("amanderson2", L.by2, "Tabuk Fortress 2022.jpg"),
  },
  lawz: {
    src: "/images/tabuk/jabal-al-lawz-snow.webp",
    alt: "Snow-covered peaks of Jabal al-Lawz rising above a sea of cloud in the mountains of the Tabuk region",
    caption: "Snow on Jabal al-Lawz, the mountain around NEOM's Trojena, in 2022",
    w: 1600, h: 899,
    credit: cr("Saudi Press Agency", L.bysa4, "الثلوج تغطي جبل اللوز في تبوك 2022.jpg"),
  },
  hegra: {
    src: "/images/tabuk/hegra-qasr-al-farid.webp",
    alt: "The carved Nabataean tomb of Qasr al-Farid standing alone on rippled sand at Hegra, near AlUla",
    caption: "Qasr al-Farid at Hegra, near AlUla",
    w: 1600, h: 1068,
    credit: cr("Ahmad AlHasanat", L.bysa4, "Mada'in Saleh 2017.jpg"),
  },
  riyadh: RIYADH_PHOTOS.skyline,
} satisfies Record<string, TabukPhoto>;

export const TUU_PAGE = {
  hero: {
    kicker: "Tabuk Regional Airport · TUU · Tabuk Province",
    h1: "Private Tabuk Airport Transfers (TUU)",
    intro:
      "Arriving at Tabuk Regional Airport? Request a private transfer to your hotel, a destination in Tabuk, NEOM, AlUla or another location across north-western Saudi Arabia. Share your journey details and receive a quotation before confirming.",
  },
  facts: [
    { k: "Airport", v: "Tabuk Regional (Prince Sultan bin Abdulaziz)" },
    { k: "Codes", v: "IATA TUU · ICAO OETB" },
    { k: "Tabuk city centre", v: "≈12–14 km, 20–30 min" },
    { k: "NEOM", v: "≈185–200 km, by destination" },
  ],

  arriving: {
    heading: "Arriving at Tabuk Regional Airport",
    paragraphs: [
      "Tabuk Regional Airport, also named Prince Sultan bin Abdulaziz Airport, lies a few kilometres north-east of central Tabuk. It is the main airport for the city and for travellers heading on across the north-west: to NEOM on the Red Sea and Gulf of Aqaba coast, to AlUla in the south, or on long road journeys to Madinah and Riyadh.",
      "Most people arriving here need one of a few things: a short ride to a hotel, home or office in Tabuk; a transfer towards a NEOM destination; or a longer onward journey. Tell us your flight, where you are going and how many of you there are, and we will reply with a quotation.",
    ],
    needs: ["Hotels in Tabuk", "Homes and offices", "NEOM destinations", "Onward to AlUla", "Long-distance journeys"],
    cityLink: { href: "/taxi-service/tabuk", label: "Private transfers around Tabuk" },
    climate:
      "Tabuk sits on a high plateau, and winter nights can be cold; the highest mountains of the region, around Jabal al-Lawz, have seen snow in several recent winters.",
  },

  routes: {
    heading: "Popular transfers from Tabuk Airport",
    intro: "Distances and times are measured by road from the airport and vary with the exact address, the road taken and traffic.",
    cards: [
      { name: "Tabuk city", href: "/taxi-service/tabuk", fig: "≈12–14 km · 20–30 min", text: "Hotels, homes and offices across the city.", photo: "castle" as const, to: "central Tabuk" },
      { name: "NEOM", href: "/routes/tabuk-to-neom", fig: "≈185–200 km · 2½–3¾ h", text: "Depends on the NEOM destination; see below.", photo: "lawz" as const, to: "the NEOM Bay coast and Trojena" },
      { name: "AlUla", href: "/routes/tabuk-to-alula", fig: "About 6 hours", text: "To AlUla town; 310–460 km depending on the road taken.", photo: "hegra" as const, to: "AlUla town" },
      { name: "Riyadh", href: "/routes/tabuk-to-riyadh", fig: "≈1,355–1,365 km · 13–14 h", text: "A full day's drive east to the capital.", photo: "riyadh" as const, to: "central Riyadh" },
    ],
    more: [
      { href: "/routes/tabuk-to-madinah", label: "Tabuk to Madinah", fig: "≈690–700 km, about 8 h" },
      { href: "/routes/tabuk-to-amman", label: "Tabuk to Amman", fig: "Cross-border, by quotation" },
    ],
  },

  neom: {
    heading: "From Tabuk Airport to NEOM",
    paragraphs: [
      "NEOM is not one place but a large region of Tabuk Province, stretching from the mountains to the Red Sea and the Gulf of Aqaba. Its areas include the NEOM Bay coast around Sharma, Trojena in the mountains around Jabal al-Lawz, and developments along the Gulf of Aqaba, and each is reached by a different road.",
      "That is why the exact drop-off point matters. When you request a quotation, give the name of the site, camp, hotel or office you are going to, and a map pin if you have one, so the journey can be quoted for the right place.",
    ],
    examples: [
      { name: "NEOM Bay coast (Sharma)", fig: "≈185–195 km · about 2½–3¼ h" },
      { name: "Trojena, in the mountains", fig: "≈200 km · about 3–3¾ h" },
    ],
    access:
      "Access to some NEOM sites is controlled. Please confirm entry arrangements with your host or employer before you travel; the transfer covers the road journey.",
    links: [
      { href: "/routes/tabuk-to-neom", label: "Tabuk to NEOM" },
      { href: "/airport-transfer/neom-bay-airport", label: "NEOM Bay Airport transfers" },
    ],
    bayNote: "Flying in to NEOM Bay Airport instead? It is a separate airport on the coast; see its own page.",
  },

  alula: {
    heading: "From Tabuk Airport to AlUla",
    paragraphs: [
      "AlUla lies south of Tabuk, in Madinah Province, and is known for the Nabataean tombs of Hegra and its sandstone landscapes. By road from the airport to AlUla town it is usually about 6 hours; the distance is roughly 310–460 km depending on which road is taken.",
      "Tell us where in AlUla you are staying or going, and your travel date and time, and we will quote for the journey. It is a road transfer only, not a guided tour.",
    ],
    links: [
      { href: "/routes/tabuk-to-alula", label: "Tabuk to AlUla" },
      { href: "/taxi-service/alula", label: "Private transfers in AlUla" },
    ],
  },

  local: {
    heading: "Airport to hotels and addresses in Tabuk",
    text:
      "Central Tabuk is about 12–14 km from the airport, usually around 20–30 minutes. Give us the name of your hotel, a residential address, an office or any other place in the city, and the transfer will be quoted for that address.",
    link: { href: "/taxi-service/tabuk", label: "Tabuk city transfers" },
  },

  families: {
    heading: "Families and groups",
    text:
      "Tell us how many passengers are travelling, how many bags you have and anything else we should know, and a suitable vehicle will be suggested in your quotation.",
    childSeats:
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be checked.",
  },

  vehicles: {
    heading: "Choosing a vehicle",
    intro:
      "These are the vehicle classes on the site, with typical passenger and luggage guides. The vehicle for your journey is confirmed in the quotation and depends on availability in Tabuk.",
    fit: {
      economy: "One or two travellers with light bags into Tabuk.",
      comfort: "A comfortable choice for most city and NEOM journeys.",
      business: "Business arrivals and meetings.",
      suv: "Families or small teams with more luggage, and long drives.",
      van: "Larger families and groups travelling together.",
      minibus: "Groups arriving together for a project or event.",
    } as Record<string, string>,
  },

  booking: {
    heading: "How to request a transfer",
    steps: [
      { title: "Share your details", text: "Your flight, pickup and destination, with passengers and luggage." },
      { title: "Receive a quotation", text: "With the suggested vehicle for your journey." },
      { title: "Review and confirm", text: "Check the arrangements and confirm if you are happy." },
      { title: "Travel", text: "According to the pickup details confirmed with you." },
    ],
    form: {
      dropoffPlaceholder: "e.g. hotel in Tabuk, a NEOM site, AlUla or Riyadh",
      messagePlaceholder: "Exact NEOM destination or map pin, luggage, child seats",
    },
  },

  final: {
    heading: "Plan Your Journey from Tabuk Airport",
    text: "Send your flight details, destination, travel date and passengers, and we will reply with a quotation.",
  },
};

export const TUU_PAGE_FAQS: Faq[] = [
  { question: "Where is Tabuk Regional Airport located?", answer: "A few kilometres north-east of central Tabuk. By road the city centre is about 12–14 km away, usually around 20–30 minutes. The airport is also named Prince Sultan bin Abdulaziz Airport (TUU)." },
  { question: "Can I book a private transfer from Tabuk Airport to NEOM?", answer: "Yes. NEOM destinations are roughly 185–200 km by road from the airport, about 2½–3¾ hours depending on where you are going. Give us your exact destination for a quotation." },
  { question: "How far is AlUla from Tabuk Airport?", answer: "Usually about 6 hours by road to AlUla town. The distance is roughly 310–460 km depending on the road taken." },
  { question: "Can I arrange a transfer from Tabuk Airport to Tabuk city?", answer: "Yes. Central Tabuk is about 12–14 km from the airport. Share your hotel or address and your flight details for a quotation." },
  { question: "Can I request a transfer to a specific NEOM destination?", answer: "Yes, and please do. NEOM covers a large area, so name the site, hotel or office and send a map pin if you can. Access to some sites is controlled, so confirm entry arrangements with your host before you travel." },
  { question: "Can families request child seats?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be checked." },
  { question: "Which vehicle should I request for my group and luggage?", answer: "Tell us the number of passengers and bags. As a guide, sedans suit up to three people, an SUV up to five, a van up to nine and a minibus larger groups; the vehicle is confirmed in your quotation." },
  { question: "How do I arrange a transfer from Tabuk Airport?", answer: "Send your flight, pickup, destination, date, passengers and luggage through the form on this page or on WhatsApp. We reply with a quotation for you to review and confirm." },
  { question: "Can I request a long-distance transfer from Tabuk to Riyadh?", answer: "Yes. Riyadh is about 1,355–1,365 km by road from the airport, roughly 13–14 hours of driving, so it is a full day's journey. Request a quotation with your travel date." },
  { question: "How is the quotation confirmed?", answer: "You receive a quotation with the suggested vehicle. Once you review the arrangements and confirm, the pickup details are confirmed with you." },
];
