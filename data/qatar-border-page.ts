import type { Faq } from "@/data/faqs";

/**
 * /border-transfers/qatar-border — copy for components/border-hub/QatarBorderView.tsx (report 88).
 *
 * Facts:
 * - Salwa (سلوى) is the Saudi side of the land crossing to Qatar, in Al-Udeid Governorate, Eastern
 *   Province (Nominatim: village 24.7408, 50.7583). Abu Samra (أبو سمرة) is the Qatar side, in Al Rayyan
 *   municipality, about 90 km from Doha (Wikipedia "Abu Samra"; Nominatim border post 24.7416, 50.8461).
 * - Status: no current official statement found. The page states no status and points to official
 *   sources. OWNER TO CONFIRM.
 * - Entry rules depend on nationality and residence; links to Qatar MOI, Hayya (Qatar's visa and entry
 *   portal) and Visit Qatar's visa check (Qatar Tourism), plus KSA Visa and ZATCA on the Saudi side.
 *   Absher (absher.sa) was replaced: it resolves in public DNS but timed out in Chrome and curl from our
 *   test machine (30 Nov 2026), so it could not be verified. ksavisa.sa loaded with the official
 *   Saudi government banner.
 * - Return pickups from the Saudi side of Salwa are owner-confirmed (30 Nov 2026), by quotation.
 *   No eligibility or visa-on-arrival statement is made.
 * Routing (OSRM / Valhalla, 30 Nov 2026) to a fixed point on the Saudi side of the crossing on the
 * Highway 615 approach (24.7197, 50.8039, about 2 km before the frontier):
 *   central Dammam 233.0 / 232.4 km, 167 / 151 min · Al Khobar 231.2 / 233.8 km, 167 / 151 min
 *   Hofuf 161.7 / 161.9 km, 111 / 124 min · central Riyadh 481.3 / 481.6 km, 323 / 320 min
 *   King Fahd International Airport 249.7 / 250.5 km, 178 / 159 min.
 *   Roads (OSRM steps): Dammam: Highway 95 south (~170 km), then the Salwa road. Hofuf: the Hofuf–Salwa
 *   road (615) almost all the way. Riyadh: east out of the capital, across the desert towards Al-Ahsa,
 *   then the Hofuf–Salwa road.
 * The old page showed Dammam ≈300 km / 3 h and Riyadh 460–500 km / 5–6 h; both replaced.
 * Owner rules (30 Nov 2026): 24/7; stops wherever the client asks; no overnight stays.
 * Not claimed: fixed prices, planned rest stops, border wait times, Qatar entry, our vehicle crossing
 * into Qatar, Qatar-side transport or pickups, visa or clearance help.
 */

export const QATAR_REVIEWED = "2026-11-30";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const QATAR_PHOTOS = {
  hero: {
    src: "/images/qatar-border/desert-highway-route-10.webp",
    alt: "An empty dual-carriageway highway running straight through flat sandy desert under a clear blue sky, with a green Route 10 marker post beside the road",
    caption: "Route 10 crossing open desert in eastern Saudi Arabia",
    w: 1600,
    h: 1000,
    credit: { title: "2 - Road 10 to Riyadh", author: "Slayym", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("2 - Road 10 to Riyadh.jpg") },
  },
  gulf: {
    src: "/images/qatar-border/gulf-of-salwa.webp",
    alt: "Calm, hazy water with low rocky outcrops and a flat desert shore beyond, where Qatar and Saudi Arabia meet",
    caption: "The water between Qatar and Saudi Arabia near the land border, seen from the Qatar side",
    w: 1600,
    h: 1067,
    credit: { title: "Water separating Qatar and Saudi Arabia", author: "Christine und Hagen Graf", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Water separating Qatar and Saudi Arabia.jpg") },
  },
};

export const QATAR = {
  h1: "Saudi Arabia to Qatar Private Border Transfer",
  kicker: "To Salwa Border Crossing · Saudi side",
  intro:
    "Travelling to Qatar by road? A private car collects you in Riyadh, Dammam, Khobar or Hofuf and drives you across the Eastern Province to the Saudi side of Salwa Border Crossing. From there you complete the border formalities yourself and continue into Qatar with your own onward arrangements.",
  boundary:
    "Our transfer takes you to the Saudi side of Salwa Border Crossing. Border procedures and onward transportation in Qatar are separate arrangements.",
  facts: [
    { k: "Drop-off", v: "Salwa, Saudi side" },
    { k: "Qatar side", v: "Abu Samra" },
    { k: "From Dammam", v: "≈233 km driving" },
    { k: "We work", v: "24/7" },
  ],
  diagram: {
    heading: "How the journey works",
    intro: "One private car on the Saudi side, then your own arrangements after the border.",
    nodes: [
      { title: "Saudi pickup", text: "Riyadh, Dammam, Khobar or Hofuf" },
      { title: "Private road journey", text: "Across the Eastern Province" },
      { title: "Salwa Border Crossing", text: "Drop-off on the Saudi side" },
    ],
    after: { title: "Qatar-side arrangements", text: "Border procedures, then your own onward transport from Abu Samra" },
  },
  steps: [
    { title: "Request a pickup", text: "Tell us your Saudi pickup city and exact address." },
    { title: "Receive a quotation", text: "For the Saudi-side journey to Salwa." },
    { title: "Review and confirm", text: "The confirmed quotation sets the price and what it covers." },
    { title: "Drive to Salwa", text: "A private vehicle to the agreed Saudi-side drop-off." },
    { title: "Border procedures", text: "You complete exit and entry formalities with the authorities." },
    { title: "Onward in Qatar", text: "Your Qatar-side transport, arranged separately." },
  ],
  control: {
    heading: "What we handle, and what the authorities control",
    ours: ["Pickup from your confirmed Saudi location", "The private road journey to Salwa", "Drop-off at the agreed Saudi-side point", "A quotation for the transfer you request"],
    authorities: ["Passport and visa checks", "Permission to enter Qatar", "Customs and vehicle inspections", "Border processing and waiting times"],
    note: "Border decisions are made by the Saudi and Qatari authorities, not by the transfer provider.",
  },
  routes: {
    heading: "Pickup cities and routes",
    intro: "Request a pickup from any of these cities and include your exact address, so the quotation reflects your actual start point.",
    cards: [
      { city: "Dammam", km: "≈233 km", time: "2½–3 hours", road: "South on Highway 95, then the road to Salwa", links: [{ href: "/routes/dammam-to-qatar-border", label: "Dammam to the Qatar border" }, { href: "/taxi-service/dammam", label: "Transfers in Dammam" }], photo: "dammam" as const },
      { city: "Khobar", km: "≈232 km", time: "2½–3 hours", road: "Past Dhahran to join the same road south", links: [{ href: "/taxi-service/khobar", label: "Transfers in Khobar" }], photo: "khobar" as const },
      { city: "Hofuf", km: "≈162 km", time: "about 2 hours", road: "The Hofuf–Salwa road, almost all the way", links: [{ href: "/taxi-service/hofuf", label: "Transfers in Hofuf" }], photo: "hofuf" as const },
      { city: "Riyadh", km: "≈480 km", time: "5½–6 hours", road: "East across the desert towards Al-Ahsa, then the Hofuf–Salwa road", links: [{ href: "/routes/riyadh-to-qatar-border", label: "Riyadh to the Qatar border" }, { href: "/taxi-service/riyadh", label: "Transfers in Riyadh" }], photo: "riyadh" as const },
    ],
    timing:
      "These are driving times in normal traffic, measured to the Saudi side of the crossing. Your total journey time also includes any stops you ask for and the time spent at the border, which varies and isn't something we can predict.",
    airport: { text: "Landing at King Fahd International Airport (DMM)? Salwa is about 250 km from the airport, roughly 3 hours of driving.", href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
  },
  road: {
    heading: "The road to Salwa",
    paragraphs: [
      "From Dammam and Khobar the drive leaves the Gulf coast behind and heads south on Highway 95, past the oil country around Abqaiq, before turning towards Salwa. Within an hour the city gives way to open sand, power lines and long, straight road.",
      "From Hofuf you start among the date palms of the Al-Ahsa oasis, one of the largest in the world, and take the Hofuf–Salwa road east through low dunes. It is the shortest of the four journeys. From Riyadh the road runs east across the desert towards Al-Ahsa before joining the same road, a long day of driving.",
      "Near the end the road reaches the small town of Salwa, close to the shallow waters that separate the Qatar peninsula from the Saudi coast. The driver can stop whenever you ask on the way, for prayer, food or a rest.",
    ],
  },
  salwa: {
    heading: "Understanding Salwa Border Crossing",
    items: [
      { k: "Saudi side", v: "Salwa, in Al-Udeid Governorate in the far east of the Eastern Province." },
      { k: "Qatar side", v: "Abu Samra, in Qatar's Al Rayyan municipality, about 90 km from Doha." },
      { k: "Who runs it", v: "Border procedures are handled by the Saudi and Qatari authorities." },
      { k: "Where we stop", v: "Your transfer ends at the agreed drop-off point on the Saudi side." },
      { k: "After that", v: "Transport on the Qatar side is a separate arrangement." },
    ],
  },
  documents: {
    heading: "Passports, visas and travel documents",
    items: [
      "A passport valid for your journey.",
      "Permission to enter Qatar, if your nationality needs it. Visa rules differ by nationality, so check yours.",
      "If you live in Saudi Arabia, your residency documents and the exit and re-entry permission that applies to you.",
      "The current status of the crossing and the latest rules, checked before you set off.",
    ],
    note: "This is general information, not legal or immigration advice. Requirements can change, so confirm them with the official sources.",
    sources: [
      { href: "https://portal.moi.gov.qa", label: "Qatar Ministry of Interior" },
      { href: "https://www.hayya.qa", label: "Hayya Portal (Qatar visas and entry)" },
      { href: "https://www.visitqatar.com/intl-en/plan-your-trip/visas", label: "Visit Qatar visa check (Qatar Tourism)" },
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa", label: "ZATCA (Saudi Zakat, Tax and Customs Authority)" },
    ],
    privacy: "Please don't send passport numbers, visa numbers or copies of identity documents through our enquiry form. We only need your journey details.",
  },
  scope: {
    heading: "What's included, and what's separate",
    included: ["Confirmed Saudi pickup", "Private road journey to Salwa", "Agreed Saudi-side drop-off", "Quotation for the requested journey"],
    separate: ["Immigration and customs decisions", "Qatar entry approval", "Qatar-side transportation", "Other services not in your confirmed quotation"],
  },
  vehicles: {
    heading: "Choosing your vehicle",
    intro: "Pick the vehicle by how many people are travelling and how much luggage you have. On a drive of two to six hours, a little extra room makes the journey easier, especially with suitcases. Models are examples, not guarantees.",
  },
  booking: {
    heading: "How to book",
    items: [
      { title: "Share pickup and date", text: "Your pickup city, exact address and travel date." },
      { title: "Add passengers and luggage", text: "How many people and how many bags." },
      { title: "Review your quotation", text: "The confirmed quotation sets the price and explains what it covers." },
      { title: "Confirm the transfer", text: "Your transfer is booked once you confirm." },
    ],
  },
  cta: {
    heading: "Planning a journey from Saudi Arabia to Qatar?",
    text: "Share your pickup city, travel date and passenger details. We'll reply with a quotation for your Saudi-side transfer to Salwa Border Crossing.",
  },
};

export const QATAR_FAQS: Faq[] = [
  { question: "Where is the Saudi–Qatar land border?", answer: "At the base of the Qatar peninsula, in the far east of Saudi Arabia's Eastern Province. The road crossing is at Salwa on the Saudi side and Abu Samra on the Qatar side." },
  { question: "What is the Salwa Border Crossing?", answer: "It is the Saudi side of the land crossing between Saudi Arabia and Qatar, near the town of Salwa in Al-Udeid Governorate." },
  { question: "What is Abu Samra?", answer: "Abu Samra is the Qatar side of the crossing, in Qatar's Al Rayyan municipality, about 90 km from Doha." },
  { question: "Where does the private transfer end?", answer: "At the agreed drop-off point on the Saudi side of Salwa Border Crossing." },
  { question: "Do you provide transportation inside Qatar?", answer: "No. Transport from Abu Samra into Qatar is arranged separately." },
  { question: "Can I book from Riyadh?", answer: "Yes. Salwa is about 480 km from central Riyadh, roughly 5½–6 hours of driving." },
  { question: "Can I book from Dammam or Khobar?", answer: "Yes. Both are about 232–233 km from Salwa, roughly 2½–3 hours of driving." },
  { question: "Can I book from Hofuf?", answer: "Yes. Hofuf is the closest of the four cities, about 162 km from Salwa and about 2 hours of driving." },
  { question: "What documents should I prepare?", answer: "A valid passport and any Qatar entry permission your nationality needs, plus Saudi residency and exit documents if you live in Saudi Arabia. Check the current rules with official sources before you travel." },
  { question: "Who handles immigration and customs?", answer: "The Saudi and Qatari border authorities. Their decisions are not controlled by the transfer provider." },
  { question: "How long does the drive to Salwa take?", answer: "About 2 hours from Hofuf, 2½–3 hours from Dammam or Khobar and 5½–6 hours from Riyadh, in normal traffic. Stops and time at the border are extra and vary." },
  { question: "Can I request a return transfer?", answer: "Yes. A return pickup can be arranged from the Saudi side of Salwa Border Crossing back to Dammam, Khobar, Hofuf or Riyadh, subject to quotation and confirmation. The pickup takes place on the Saudi side only: our vehicle does not enter Qatar or collect passengers from the Qatar side." },
  { question: "How do I receive a quotation?", answer: "Send your pickup city and address, travel date, passengers and luggage through the form or WhatsApp, and we reply with a quotation." },
  { question: "Can families and groups book together?", answer: "Yes. Tell us how many people and bags, and we suggest a vehicle with room for everyone, from an SUV to a van or minibus." },
];
