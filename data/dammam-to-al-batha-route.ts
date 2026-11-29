import type { Faq } from "@/data/faqs";

/**
 * /routes/dammam-to-al-batha-border — copy for components/routes/DammamBathaRouteView.tsx.
 *
 * Facts (checked 26 Nov 2026):
 * - Al Batha (Saudi side) / Al Ghuwaifat (UAE side, Al Dhafra Region, Abu Dhabi):
 *   the land crossing between Saudi Arabia and the UAE (Saudipedia "What is the
 *   land border crossing between Saudi Arabia and the UAE"; Wikipedia "Ghuwaifat").
 *   The Saudi facility is on Route 95 in Al-Udeid Governorate, Eastern Province
 *   (OpenStreetMap / Nominatim: "منفذ البطحاء الحدودي", 24.1269, 51.5784).
 * - Status: reports conflict (one crisis page reported a closure to civilian
 *   traffic on 20 March; October 2026 sources describe it as open). The page
 *   tells travellers to check the current status; the owner must confirm.
 * - UAE entry: depends on nationality and residence. GCC citizens enter with a
 *   GCC passport or national ID (u.ae, as quoted in search results; the u.ae
 *   pages now return 404, so confirm). Other travellers may need a visa or an
 *   entry permit arranged in advance. Official portals: icp.gov.ae, u.ae.
 * - Saudi exit: non-Saudi residents generally need a valid exit and re-entry visa,
 *   issued through Absher / Muqeem (Saudi Gazette; Gulf News). Portal: absher.sa.
 * - Vehicles entering the UAE at Al Ghuwaifat need valid UAE insurance (ICP rule
 *   from 26 June 2023, as reported by Khaleej Times / Gulf News). Only mentioned
 *   for travellers continuing in their own vehicle; our vehicle does not cross.
 * - Routing (OSRM / Valhalla; central Dammam 26.4367, 50.1039 → Al Batha 24.1269, 51.5784):
 *   Dammam → Al Batha 350 / 353 km, 241 / 244 min (Route 95 most of the way);
 *   Al Batha → Dammam 348 / 356 km, 240 / 236 min;
 *   Al Khobar → 347 / 348 km, 239 / 242 min; King Fahd Int. Airport → 365 / 367 km,
 *   249 / 248 min; Jubail → 418 / 427 km, 286 / 294 min;
 *   central Riyadh → 543 / 551 km, 396 / 396 min (Route 10 then Route 65).
 *   Sampled route points: Dhahran → Abqaiq Governorate → near Salwa → Al-Udeid → Al Batha.
 *   Published: ≈350–355 km, about 4 hours of driving from central Dammam.
 * - Vehicles: data/vehicles.ts.
 * - Not claimed: fixed / all-inclusive prices, 24/7, night availability,
 *   guaranteed rest stops, border processing times, UAE entry, onward UAE
 *   transport, a vehicle crossing the border, visa or clearance services.
 */

export const BATHA_PATH = "/routes/dammam-to-al-batha-border";
export const BATHA_REVIEWED = "2026-11-26";

export const BATHA_POINTS = {
  dammam: { name: "Dammam", lat: 26.4367, lon: 50.1039 },
  batha: { name: "Al Batha border crossing (Saudi side)", lat: 24.1269, lon: 51.5784 },
};

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type BathaPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const BATHA_PHOTOS = {
  dammam: {
    src: "/images/dammam/central-dammam-street.webp",
    alt: "A tree-lined pavement and shopfronts on a street in central Dammam on a clear morning",
    caption: "A street in central Dammam, where the journey begins",
    w: 1600, h: 1200,
    credit: { title: "وسط الدمام", author: "علي عدنان الرمضان", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("وسط الدمام.jpg") },
  },
  airport: {
    src: "/images/dammam/dammam-airport-terminal.webp",
    alt: "The large atrium of the passenger terminal at King Fahd International Airport, Dammam, with escalators and a flower bed",
    caption: "The terminal at King Fahd International Airport (DMM)",
    w: 1600, h: 1200,
    credit: { title: "Dammam0136", author: "Ciacho5", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("Dammam0136.jpg") },
  },
} satisfies Record<string, BathaPhoto>;

export const BATHA = {
  hero: {
    kicker: "Eastern Province · Saudi–UAE border",
    h1: "Dammam to Al Batha Border Private Transfer",
    intro:
      "Travelling from Dammam towards the UAE? Request a private road transfer to the Saudi-side Al Batha border facility. Share your pickup point and travel details to receive a quotation before confirming your journey.",
  },
  facts: [
    { k: "Distance", v: "≈350–355 km" },
    { k: "Driving time", v: "About 4 hours" },
    { k: "Ends at", v: "Al Batha, Saudi side" },
    { k: "Service", v: "Saudi-side road transfer" },
  ],

  glance: {
    heading: "The journey at a glance",
    answer:
      "Dammam to the Al Batha border is about 350–355 km by road, roughly 4 hours of driving, mostly on Route 95. This private transfer takes you from your Dammam pickup to the Saudi-side border facility at Al Batha, and ends there.",
    stages: [
      { title: "Pickup in Dammam", text: "Your confirmed address in Dammam, Al Khobar or nearby." },
      { title: "South through the Eastern Province", text: "Route 95 past the Abqaiq area and Salwa, near the Qatar border." },
      { title: "Al Batha, Saudi side", text: "Drop-off at the Saudi border facility. Our transfer ends here." },
    ],
    uaeSide: { title: "Al Ghuwaifat, UAE side", text: "UAE entry and onward travel, arranged separately." },
    figures: [
      { k: "Pickup region", v: "Dammam, Al Khobar, Dhahran" },
      { k: "Destination", v: "Al Batha border facility (Saudi side)" },
      { k: "Main road", v: "Route 95" },
    ],
    note: "Estimates from two routing services, from central Dammam. Your exact pickup point, traffic and road conditions change the time, and border processing is not included.",
  },

  covers: {
    heading: "What this transfer covers",
    ours: {
      title: "Our Saudi-side transfer",
      items: [
        "Pickup at your confirmed address in Dammam or nearby",
        "A private road journey to Al Batha",
        "A vehicle agreed for your passengers and luggage",
        "Drop-off at the Saudi-side border facility",
        "A quotation you review and confirm before travel",
      ],
    },
    separate: {
      title: "Arranged separately",
      items: [
        "Saudi exit and UAE entry procedures",
        "Visas or entry permits",
        "Transport on the UAE side of the border",
        "Any separate vehicle or handover in the UAE",
        "Other requirements set by the border authorities",
      ],
    },
  },

  compare: {
    heading: "Why start from Dammam?",
    text:
      "Al Batha sits in the far south-east of the Eastern Province, so the Gulf coast is the closer starting point. Measured the same way, from the city centre to the Saudi border facility, the drive from Dammam is about 200 km shorter than from Riyadh, and roughly 2½ hours less behind the wheel.",
    cards: [
      { from: "From Dammam", fig: "≈350–355 km · about 4 h", road: "Route 95 south along the Gulf hinterland", href: null as string | null },
      { from: "From Riyadh", fig: "≈545–550 km · about 6½ h", road: "Route 10 east, then Route 65 to the border", href: "/routes/riyadh-to-al-batha-border" as string | null },
    ],
  },

  road: {
    heading: "The road from the Gulf coast to the Emirates",
    paragraphs: [
      "The journey starts on the Gulf coast. From Dammam the road runs south past Dhahran and joins Route 95, the highway that carries most of the drive. It heads inland through the Abqaiq area, the oil country of the Eastern Province, and on across a wide, flat landscape of gravel plain and sand.",
      "Further south the road passes close to Salwa, the town at the base of the Qatar peninsula where Saudi Arabia's crossing to Qatar lies. From there it runs south-east through Al-Udeid Governorate, the thinly populated corner of the Kingdom between Qatar and the UAE, until the border facility at Al Batha appears on Route 95.",
      "Al Batha is the land crossing between Saudi Arabia and the UAE. On the other side lies Al Ghuwaifat, in the Al Dhafra Region of Abu Dhabi.",
    ],
    map: {
      heading: "Indicative route",
      note: "Indicative map from central Dammam to the Saudi-side Al Batha facility. Not live navigation; the road used is confirmed with you.",
    },
  },

  border: {
    heading: "What happens when you reach Al Batha",
    steps: [
      { title: "Arrive at the Saudi facility", text: "Your driver takes you to the agreed drop-off point at the Saudi-side Al Batha border facility." },
      { title: "Saudi exit procedures", text: "You go through the exit procedures that apply to you, handled by the Saudi authorities." },
      { title: "UAE entry at Al Ghuwaifat", text: "UAE entry is handled by the UAE authorities, under the rules that apply to your nationality and residence." },
      { title: "Your onward journey", text: "Continue with the onward transport you have arranged on the UAE side." },
    ],
    note:
      "Our transfer ends at the agreed Saudi-side drop-off point. Processing times are set by the border authorities and vary, and our driver cannot influence immigration or customs decisions. Please make sure your onward UAE arrangements are in place before you travel.",
    status: "The crossing's hours and status are set by the authorities and can change. Check the current status before you travel.",
  },

  documents: {
    heading: "Documents and preparation",
    intro:
      "Requirements depend on your nationality, your residence status and how you are continuing your journey. Confirm the current rules with the official sources before you travel.",
    items: [
      { title: "Valid passport", text: "Or, for GCC citizens, the identity document accepted for entry. Check the validity required." },
      { title: "UAE visa or entry permit", text: "If your nationality or residence needs one. Some travellers must arrange it before arriving." },
      { title: "Saudi exit and re-entry", text: "Non-Saudi residents of the Kingdom generally need a valid exit and re-entry visa to leave and return." },
      { title: "Vehicle documents", text: "Only if you are continuing in your own vehicle: the UAE has its own rules for foreign vehicles, including insurance." },
    ],
    sources: [
      { href: "https://icp.gov.ae/en/", label: "UAE ICP (entry permits, visas and ports)" },
      { href: "https://u.ae/en", label: "UAE Government portal" },
      { href: "https://www.absher.sa/", label: "Absher (Saudi exit and re-entry)" },
    ],
    privacy: "Please don't send passport or visa documents through our website form.",
  },

  suits: {
    heading: "Who this transfer suits",
    items: [
      { title: "Onward travel already arranged", text: "Travellers with their own UAE-side transport waiting beyond the border." },
      { title: "From the Eastern Province", text: "Residents and visitors in Dammam, Al Khobar and Dhahran heading for the UAE." },
      { title: "Families and small groups", text: "One private vehicle for everyone and the luggage." },
      { title: "Business travellers", text: "With a confirmed onward arrangement on the UAE side." },
    ],
  },

  vehicles: {
    heading: "Vehicle and luggage considerations",
    intro:
      "The vehicle depends on how many are travelling, how much luggage you have, any group requirements, special equipment or child seats. It is agreed in your quotation, subject to availability.",
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  complete: {
    heading: "Need the complete journey into the UAE?",
    text:
      "If you want to travel all the way to your destination in the UAE rather than to the Saudi border facility, that is a different journey with its own page and arrangements. Please read its details before requesting a quotation.",
    options: [
      { href: "/routes/dammam-to-dubai", name: "Dammam to Dubai", text: "A separate journey from Dammam to your Dubai address. See its page for scope and border arrangements." },
    ],
    abuDhabi: "Travelling to Abu Dhabi? There is no separate Dammam to Abu Dhabi page. Tell us your destination in your request, and we will reply with what can be arranged.",
    more: [
      { href: "/border-transfers/uae-border", label: "UAE border guide" },
      { href: "/border-transfers", label: "All border transfers" },
    ],
  },

  related: {
    heading: "Related journeys",
    items: [
      { href: "/routes/al-batha-border-to-dammam", label: "Al Batha Border to Dammam" },
      { href: "/routes/riyadh-to-al-batha-border", label: "Riyadh to Al Batha Border" },
      { href: "/airport-transfer/dammam-airport", label: "Dammam Airport (DMM) transfers" },
      { href: "/taxi-service/dammam", label: "Private transfers in Dammam" },
    ],
  },

  booking: {
    heading: "How to request the transfer",
    steps: [
      { title: "Dammam pickup", text: "Share your pickup address in Dammam or nearby." },
      { title: "Date, time and passengers", text: "Your travel date, preferred time, passengers and luggage." },
      { title: "Onward plans", text: "Tell us about your UAE-side arrangements, if relevant." },
      { title: "Quotation", text: "Receive and review your quotation." },
      { title: "Confirm", text: "Confirm the transfer." },
    ],
    form: {
      dropoffPlaceholder: "Al Batha Border (Saudi side)",
      messagePlaceholder: "Your onward UAE arrangements, luggage, any stop you would like. Please don't include passport or visa details.",
    },
  },

  final: {
    heading: "Planning a road journey to the UAE border?",
    text: "Send your Dammam pickup, travel date, time and passengers, and we will reply with a quotation for the transfer to Al Batha.",
  },
};

export const BATHA_FAQS: Faq[] = [
  { question: "How far is Dammam from Al Batha Border?", answer: "About 350–355 km by road from central Dammam to the Saudi-side border facility. From Al Khobar it is similar; from Jubail it is about 420 km." },
  { question: "How long does the drive from Dammam to Al Batha take?", answer: "About 4 hours of driving from central Dammam, depending on your pickup point, traffic and road conditions. Border processing is not included." },
  { question: "Does the transfer continue into the UAE?", answer: "No. This transfer ends at the Saudi-side Al Batha border facility. For a journey to your address in Dubai, see the Dammam to Dubai page." },
  { question: "Where does the driver drop me off?", answer: "At the agreed drop-off point at the Saudi-side Al Batha border facility on Route 95." },
  { question: "Can I arrange my own UAE-side transportation?", answer: "Yes. Many travellers on this route have their own onward transport waiting beyond the border. Please have it arranged before you travel." },
  { question: "What documents should I prepare?", answer: "A valid passport or accepted identity document, any UAE visa or entry permit your nationality needs and, for non-Saudi residents of the Kingdom, a valid exit and re-entry visa. Requirements vary, so confirm them with the official sources." },
  { question: "Do I need a UAE visa to cross the border?", answer: "It depends on your nationality and residence. Some travellers can enter without a visa, others need a visa or entry permit arranged in advance. Check the current rules with the UAE authorities before you travel." },
  { question: "Can families and groups book this transfer?", answer: "Yes. Tell us how many passengers and bags you have, and a suitable vehicle is agreed in your quotation. Child seats can be requested." },
  { question: "Can I request a stop during the journey?", answer: "Yes. Mention it in your request, and it is discussed and confirmed in your quotation." },
  { question: "Can I arrange a complete transfer from Dammam to Dubai or Abu Dhabi?", answer: "For Dubai, see the separate Dammam to Dubai page. For Abu Dhabi, tell us your destination in your request and we will reply with what can be arranged." },
];
