import type { Faq } from "@/data/faqs";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";

/**
 * /jeddah/jeddah-airport-to-red-sea-mall — copy for
 * components/point-transfer-v2/JeddahAirportRedSeaMallView.tsx.
 *
 * Facts (checked 26 Nov 2026):
 * - Red Sea Mall: shopping mall on King Abdulaziz Road in the Ash Shati district of
 *   northern Jeddah, developed by SEDCO, opened 2008; shops, restaurants and cafés,
 *   a supermarket, family entertainment and a VOX cinema (Wikipedia "Red Sea Mall";
 *   SEDCO; Bayut). Store and screen counts and the attached hotel's name conflict
 *   across sources, so none is stated. No opening hours are stated.
 * - OSM / Nominatim: "Red Sea Mall", طريق الملك عبد العزيز, الشاطئ — 21.6278, 39.1113.
 * - King Abdulaziz International Airport (JED); terminals changing in 2026 (see
 *   data/jeddah-port-to-airport.ts).
 * - Routing (OSRM / Valhalla; Terminal 1 21.6673, 39.1712):
 *   T1 → mall 19.6 / 21.9 km, 25 / 36 min; mall → T1 19.2 / 20.7 km, 25 / 36 min;
 *   North Terminal → mall 17.1 / 29.1 km, 29 / 72 min.
 *   Published: about 20–22 km, roughly 25–35 minutes from Terminal 1 in normal traffic.
 * - Not claimed: flight tracking, meet-and-greet, name boards, luggage help,
 *   free / included / fixed-rate waiting, a driver waiting while you shop, fixed
 *   prices, no night premium, 24/7.
 */

export const RSM_PATH = "/jeddah/jeddah-airport-to-red-sea-mall";
export const RSM_REVIEWED = "2026-11-26";
export const RSM_POINTS = { t1: { lat: 21.6673, lon: 39.1712 }, mall: { lat: 21.6278, lon: 39.1113 } };

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type RsmPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const RSM_PHOTOS = {
  entrance: {
    src: "/images/jeddah/red-sea-mall-entrance-dusk.webp",
    alt: "The long curved glass facade and main entrance of Red Sea Mall in Jeddah lit up at dusk",
    caption: "Red Sea Mall at dusk",
    w: 1600, h: 957,
    credit: { title: "Red Sea Mall dusk", author: "Arbitrarily0", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("Red Sea Mall dusk.jpg") },
  },
  interior: {
    src: "/images/jeddah/red-sea-mall-interior.webp",
    alt: "The bright multi-storey atrium inside Red Sea Mall, with palm trees, cafés and shopping galleries",
    caption: "Inside Red Sea Mall",
    w: 1600, h: 1200,
    credit: { title: "Red Sea Mall2", author: "Ammar shaker", licence: "Public domain", source: commons("Red Sea Mall2.JPG") },
  },
  t1: JPORT_PHOTOS.t1,
} satisfies Record<string, RsmPhoto>;

export const RSM = {
  hero: {
    kicker: "Airport to mall private transfer · Jeddah",
    h1: "Jeddah Airport to Red Sea Mall Private Transfer",
    intro:
      "Landing in Jeddah and want to head straight to Red Sea Mall? Request a private transfer from King Abdulaziz International Airport to the mall on King Abdulaziz Road. Tell us your flight, your passengers and where you go next, and we will reply with a quotation.",
  },
  facts: [
    { k: "From", v: "King Abdulaziz Int. Airport (JED)" },
    { k: "To", v: "Red Sea Mall, Ash Shati" },
    { k: "Distance", v: "≈20–22 km" },
    { k: "Driving time", v: "≈25–35 min" },
  ],
  answer:
    "From Terminal 1 at King Abdulaziz International Airport (JED) to Red Sea Mall is about 20–22 km by road, roughly 25–35 minutes of driving in normal traffic. Traffic in Jeddah can make it longer, and your terminal affects the time.",

  why: {
    heading: "Why travellers go straight to the mall",
    items: [
      { title: "A shopping stop after landing", text: "Essentials or a meal before the rest of your trip." },
      { title: "Before hotel check-in", text: "Arriving before your room is ready? Spend the time at the mall first." },
      { title: "A long layover", text: "If your connection allows it, a break outside the airport." },
      { title: "Families and groups", text: "Everyone and the luggage together in one private vehicle." },
    ],
    layover:
      "Only plan a layover visit if your connection really allows it. Allow for immigration and baggage on arrival, the drive both ways, and your airline's check-in and security times for the onward flight, and check whether you can leave the airport on your ticket and visa.",
  },

  landing: {
    heading: "What to expect after landing",
    steps: [
      { title: "Arrival procedures", text: "Immigration, customs and baggage at your terminal." },
      { title: "Pickup", text: "At the pickup point confirmed with you for your flight and terminal." },
      { title: "The drive", text: "About 25–35 minutes to the mall in normal traffic." },
    ],
    note: "Pickup arrangements are confirmed with you individually, based on your flight and terminal. Jeddah Airport's terminals are changing in 2026, so confirm yours with your airline.",
  },

  road: {
    heading: "The road from the airport to the mall",
    text:
      "The airport lies on the northern edge of Jeddah, and Red Sea Mall stands on King Abdulaziz Road in the Ash Shati district, closer to the coast in the north of the city. The drive heads south-west across northern Jeddah; routing services give about 20–22 km and 25–35 minutes from Terminal 1.",
    mapNote: "Indicative map from Terminal 1 to Red Sea Mall. Not live navigation.",
  },

  mall: {
    heading: "What you will find at Red Sea Mall",
    text:
      "Red Sea Mall opened in 2008 and is one of the established shopping malls of northern Jeddah, close to the Corniche. It brings together shops, restaurants and cafés, a supermarket, family entertainment and a cinema under one roof. Check the mall's own channels for opening hours, especially during Ramadan and public holidays.",
  },

  onward: {
    heading: "Shopping stop and onward journey",
    paragraphs: [
      "If you want to go on somewhere after the mall, such as your hotel, another address in Jeddah or back to the airport, include it in your request.",
      "You can ask for the onward journey to be quoted, or ask whether the vehicle can remain available while you shop. Any waiting, return or onward arrangements are confirmed in your quotation; they are not included automatically.",
    ],
  },

  families: {
    heading: "Families, groups and luggage",
    text:
      "Arriving with suitcases and heading to a mall is easier when the vehicle has room for both your party and your bags. Tell us your passengers and luggage, and a suitable vehicle is agreed in your quotation, subject to availability.",
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  related: [
    { href: "/jeddah/hotels-to-red-sea-mall", name: "Hotels to Red Sea Mall", text: "From your Jeddah hotel to the mall." },
    { href: "/jeddah/jeddah-airport-to-mall-of-arabia", name: "Jeddah Airport to Mall of Arabia", text: "A different mall, also in northern Jeddah." },
    { href: "/jeddah/jeddah-airport-to-jeddah-corniche", name: "Jeddah Airport to Jeddah Corniche", text: "Straight to the seafront." },
    { href: "/airport-transfer/jeddah-airport", name: "Jeddah Airport transfers", text: "All transfers to and from JED." },
    { href: "/taxi-service/jeddah", name: "Private transfers in Jeddah", text: "Journeys across the city." },
  ],

  booking: {
    heading: "How to request your transfer",
    steps: [
      { title: "Flight", text: "Your flight number and arrival time." },
      { title: "Passengers and bags", text: "How many people and how much luggage." },
      { title: "After the mall", text: "Your onward destination, if any." },
      { title: "Quotation", text: "Receive and review your quotation." },
      { title: "Confirm", text: "Confirm the arrangements." },
    ],
    form: {
      dropoffPlaceholder: "Red Sea Mall",
      messagePlaceholder: "Flight details, passengers and luggage, and where you go after the mall (hotel, address or back to the airport).",
    },
  },

  final: {
    heading: "Heading to Red Sea Mall from the airport?",
    text: "Send your flight, passengers and any onward plans, and we will reply with a quotation for your transfer.",
  },
};

export const RSM_FAQS: Faq[] = [
  { question: "How far is Red Sea Mall from Jeddah Airport?", answer: "About 20–22 km by road from Terminal 1 at King Abdulaziz International Airport." },
  { question: "How long is the drive?", answer: "Roughly 25–35 minutes in normal traffic. It can take longer at busy times or from another terminal." },
  { question: "Where is Red Sea Mall?", answer: "On King Abdulaziz Road in the Ash Shati district of northern Jeddah, near the Corniche." },
  { question: "Can I visit the mall during a layover?", answer: "Only if your connection allows it. Allow for arrival procedures, the drive both ways and your airline's check-in time, and check that you can leave the airport on your ticket and visa." },
  { question: "Can the vehicle wait while I shop?", answer: "You can ask for this in your request. Any waiting or return arrangement is confirmed in your quotation; it is not included automatically." },
  { question: "Can I continue to my hotel after the mall?", answer: "Yes. Include your hotel or onward destination in your request, and the onward journey is quoted." },
  { question: "Where will the driver meet me at the airport?", answer: "Pickup arrangements are confirmed with you individually, based on your flight and terminal." },
  { question: "Can families travel with luggage and child seats?", answer: "Yes. Tell us your passengers and bags, and a suitable vehicle is agreed. Child seats can be requested; tell us how many and the children's ages so availability can be confirmed." },
];
