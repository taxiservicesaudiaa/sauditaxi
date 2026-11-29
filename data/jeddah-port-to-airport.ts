import type { Faq } from "@/data/faqs";

/**
 * /jeddah/jeddah-islamic-port-to-jeddah-airport — copy for
 * components/point-transfer-v2/JeddahPortAirportView.tsx.
 *
 * Facts (checked 26 Nov 2026):
 * - Jeddah Islamic Port, on the Red Sea in Jeddah, run by the Saudi Ports
 *   Authority (Mawani). A cruise terminal at the port was inaugurated by Mawani
 *   and Cruise Saudi in 2021, with capacity for more than 2,500 passengers
 *   (Saudi Gazette; Asharq Al-Awsat; Zawya). Its exact berth/terminal position
 *   could not be verified, so no gate or terminal is named.
 * - Port access is controlled; the pickup point is confirmed per booking. No
 *   driver access to restricted areas is claimed.
 * - King Abdulaziz International Airport (JED), north of the city. Terminals
 *   are changing: Terminal 1, the new Terminal 4 and the Hajj and Umrah
 *   terminals, with North Terminal flights moving from October 2026 (Khaleej
 *   Times; Wego). Travellers are told to confirm their terminal with the airline.
 * - Routing (OSRM / Valhalla; port 21.4692, 39.1680 — Nominatim "ميناء جدة الإسلامي";
 *   Terminal 1 21.6673, 39.1712; North Terminal 21.6876, 39.1437):
 *   port → T1: OSRM 28.8 km / 33 min via King Fahd Road and Prince Majid Road;
 *   Valhalla 42.8 km / 47 min via the Route 5 corridor.
 *   port → North Terminal 34.2 / 50.0 km, 55 / 84 min; T1 → port 29.3 / 43.1 km, 34 / 49 min.
 *   Published: about 30–45 km and roughly 35–50 minutes to Terminal 1 in normal
 *   traffic; longer at busy times and to other terminals.
 * - Vehicles: data/vehicles.ts.
 * - Not claimed: included or free waiting, waiting inside the port, terminal or
 *   name-board meetings, luggage help, fixed prices, guaranteed pickup or airport
 *   arrival times, confirmation within minutes, 24/7.
 */

export const JPORT_PATH = "/jeddah/jeddah-islamic-port-to-jeddah-airport";
export const JPORT_REVIEWED = "2026-11-26";

export const JPORT_POINTS = {
  port: { lat: 21.4692, lon: 39.168 },
  t1: { lat: 21.6673, lon: 39.1712 },
};

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type JportPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const JPORT_PHOTOS = {
  port: {
    src: "/images/jeddah/jeddah-islamic-port-panorama.webp",
    alt: "Jeddah Islamic Port seen across the blue water of the Red Sea, with cranes and quays along the shoreline",
    caption: "Jeddah Islamic Port from the water",
    w: 1600, h: 547,
    credit: { title: "2002 Jeddah Islamic Port KSA", author: "Mateusz War.", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("2002 Jeddah Islamic Port KSA.jpg") },
  },
  road: {
    src: "/images/jeddah/medina-road-traffic.webp",
    alt: "Heavy traffic in both directions on Medina Road, a main road through Jeddah towards the airport",
    caption: "Traffic on Medina Road, Jeddah",
    w: 1600, h: 541,
    credit: { title: "Medina Road - Jeddah - Saudi Arabia", author: "Ammar shaker", licence: "Public domain", source: commons("Medina Road - Jeddah - Saudi Arabia.jpg") },
  },
  t1: {
    src: "/images/jeddah/kaia-terminal-1-entrance.webp",
    alt: "The curved roof and entrance canopies of Terminal 1 at King Abdulaziz International Airport, Jeddah",
    caption: "Terminal 1 at King Abdulaziz International Airport",
    w: 1600, h: 684,
    credit: { title: "JED-Outside-Terminal1", author: "Tweenet", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("JED-Outside-Terminal1.jpg") },
  },
} satisfies Record<string, JportPhoto>;

export const JPORT = {
  hero: {
    kicker: "Port to airport private transfer · Jeddah",
    h1: "Jeddah Islamic Port to Jeddah Airport Transfer",
    intro:
      "Leaving a cruise ship or signing off at Jeddah Islamic Port? Request a private transfer to King Abdulaziz International Airport. Share your expected clearance time, flight details and passenger information so we can review your journey and provide a quotation.",
  },
  facts: [
    { k: "From", v: "Jeddah Islamic Port" },
    { k: "To", v: "King Abdulaziz Int. Airport (JED)" },
    { k: "Distance", v: "≈30–45 km" },
    { k: "Driving time", v: "≈35–50 min" },
  ],

  glance: {
    heading: "The journey at a glance",
    answer:
      "Jeddah Islamic Port to King Abdulaziz International Airport (JED) is about 30–45 km by road, roughly 35–50 minutes of driving to Terminal 1 in normal traffic. The drive starts once you have left the ship and cleared the port, and the exact time depends on your pickup point, your terminal and traffic.",
    steps: [
      { title: "Leave the ship", text: "Disembarkation or crew sign-off, on the ship's schedule." },
      { title: "Port clearance and pickup", text: "Clear the port, then meet at the pickup point confirmed with you." },
      { title: "Private road transfer", text: "North through Jeddah to the airport, about 35–50 minutes." },
      { title: "Jeddah Airport", text: "Drop-off at your departure terminal for check-in." },
    ],
    note: "The driving time starts when you are ready to be collected. It does not include disembarkation, port clearance or airport check-in.",
  },

  timing: {
    heading: "Timing your airport transfer",
    intro:
      "The hard part of this journey is not the road. It is knowing when you will be ready. Ships disembark passengers in groups, crew sign-off runs to its own timetable, and port clearance can take longer on a busy turnaround day.",
    ask: {
      title: "Share these details when you request a quotation",
      items: ["Ship name", "Expected disembarkation or sign-off time", "Terminal or pickup information, if you have it", "Flight number and departure time", "Number of passengers and bags"],
    },
    how: "With these details we review the pickup time you need and reply with a quotation. If your schedule changes before the day, tell us as early as you can.",
    flights:
      "International and domestic flights have different check-in times, and each airline sets its own check-in and bag-drop deadlines. Check them with your airline, and allow for both port clearance and the drive when you plan.",
    terminal: "Jeddah Airport's terminals are changing in 2026. Confirm your departure terminal with your airline and include it in your request.",
  },

  meeting: {
    heading: "Meeting at Jeddah Islamic Port",
    paragraphs: [
      "Access to the port is controlled by the port authorities, so where you are collected depends on your ship and the arrangements on the day.",
      "Tell us your ship, the terminal or berth if you know it, and any pickup information from your cruise line or ship's agent. The meeting point is then discussed and confirmed with you before you travel.",
    ],
    link: { href: "/blog/jeddah-islamic-port-passenger-guide", label: "Jeddah Islamic Port passenger guide" },
  },

  road: {
    heading: "The road to Jeddah Airport",
    paragraphs: [
      "Jeddah Islamic Port sits on the Red Sea just south-west of Al-Balad, the historic centre, and King Abdulaziz International Airport lies to the north of the city, so the transfer crosses Jeddah from south to north.",
      "Depending on where you leave the port and on traffic, the route uses the city's main north–south roads, such as King Fahd Road, or the wider corridor to the east. Routing services give about 30–45 km and around 35–50 minutes to Terminal 1. Traffic in Jeddah can be heavy at busy times, so the time on the day may be longer.",
    ],
    map: {
      heading: "Indicative route",
      note: "Indicative map from Jeddah Islamic Port to Terminal 1. Not live navigation; the route on the day depends on your pickup point, terminal and traffic.",
    },
  },

  who: {
    heading: "Who this transfer is for",
    cards: [
      {
        title: "Cruise passengers flying home",
        text: "The last leg of the voyage: from the ship to your flight in one private vehicle, with your party and your luggage together. Share your disembarkation time and flight, and the pickup is planned around both.",
      },
      {
        title: "Crew members signing off",
        text: "Sign-off can follow a different timetable from passenger disembarkation, and crews often travel with more luggage. Tell us how many of you are travelling, your sign-off time and your flights, and the pickup is discussed in your quotation.",
      },
    ],
  },

  vehicles: {
    heading: "Group and luggage planning",
    intro:
      "The vehicle depends on how many are travelling, how many bags you have and their size, whether your group travels together, and any special requirements. It is agreed in your quotation, subject to availability.",
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  related: {
    heading: "Related port and airport transfers",
    items: [
      { href: "/jeddah/jeddah-airport-to-jeddah-islamic-port", name: "Jeddah Airport to Jeddah Islamic Port", text: "Flying in to board a ship." },
      { href: "/jeddah/jeddah-islamic-port-to-hotels", name: "Jeddah Islamic Port to hotels", text: "Staying in Jeddah after your cruise." },
      { href: "/airport-transfer/jeddah-airport", name: "Jeddah Airport transfers", text: "All transfers to and from JED." },
      { href: "/taxi-service/jeddah", name: "Private transfers in Jeddah", text: "Journeys across the city." },
    ],
  },

  booking: {
    heading: "How to request your transfer",
    steps: [
      { title: "Ship and port", text: "Your ship and any port or terminal details." },
      { title: "Clearance time", text: "Expected disembarkation or sign-off time." },
      { title: "Flight", text: "Your flight and its departure time." },
      { title: "Passengers and bags", text: "How many people and how much luggage." },
      { title: "Quotation", text: "Receive and review your quotation." },
      { title: "Confirm", text: "Confirm the transfer." },
    ],
    form: {
      dropoffPlaceholder: "Jeddah Airport — your terminal, if known",
      messagePlaceholder: "Ship name, expected disembarkation or sign-off time, flight departure time, terminal or pickup details. Please don't include passport details.",
    },
  },

  final: {
    heading: "Leaving Jeddah by air after your voyage?",
    text: "Send your ship, expected clearance time, flight and passenger details, and we will reply with a quotation for your transfer to Jeddah Airport.",
  },
};

export const JPORT_FAQS: Faq[] = [
  { question: "How far is Jeddah Islamic Port from Jeddah Airport?", answer: "About 30–45 km by road to Terminal 1 at King Abdulaziz International Airport, depending on where you leave the port and the route taken." },
  { question: "How long does the drive take?", answer: "Roughly 35–50 minutes of driving to Terminal 1 in normal traffic, and longer at busy times or to other terminals. This does not include disembarkation, port clearance or check-in." },
  { question: "Can I book a transfer after leaving a cruise ship?", answer: "Yes. Request a quotation with your ship, expected disembarkation time and flight details, and confirm when you are happy with the arrangements." },
  { question: "What information should I provide about my cruise ship?", answer: "The ship name, your expected disembarkation time, and the terminal, berth or pickup information from your cruise line if you have it, plus your flight details." },
  { question: "What if my disembarkation is delayed?", answer: "Let us know as soon as you can. Tell us your expected clearance time when you book, and any change before the day, so the pickup can be reviewed." },
  { question: "Can crew members book a transfer after signing off?", answer: "Yes. Share your sign-off time, how many crew are travelling, your luggage and your flights, and the pickup is discussed in your quotation." },
  { question: "Where will I meet the driver at Jeddah Islamic Port?", answer: "Port access is controlled, so the meeting point depends on your ship and terminal. Share your ship and any pickup information, and the meeting point is confirmed with you before you travel." },
  { question: "Can a group travel together with luggage?", answer: "Yes. Tell us how many people and bags there are, and a suitable vehicle is agreed in your quotation." },
  { question: "Can I request a child seat?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I book a transfer from the port to a Jeddah hotel instead?", answer: "Yes. See the Jeddah Islamic Port to hotels transfer, or give your hotel as the destination in your request." },
];
