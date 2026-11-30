import type { Faq } from "@/data/faqs";

/**
 * /border-transfers/uae-border — copy for components/border-hub/UaeBorderView.tsx (report 87).
 *
 * Facts:
 * - Al Batha (Saudi side) / Al Ghuwaifat (UAE side, Al Dhafra Region, Abu Dhabi) is the land crossing
 *   between Saudi Arabia and the UAE (Saudipedia; Wikipedia "Ghuwaifat"). The Saudi facility is on
 *   Route 95 in Al-Udeid, Eastern Province (OpenStreetMap / Nominatim "منفذ البطحاء الحدودي", 24.1269, 51.5784).
 * - Status: third-party reports from October 2026 (Khaleej Cargo; Border Crossing Hub) describe the
 *   crossing as open; an undated crisis page reported a March closure. No official current statement was
 *   found, so the page states no status and points to official sources. OWNER TO CONFIRM.
 * - Entry and exit rules depend on nationality and residence; the page links to official portals
 *   (ICP icp.gov.ae, UAE government portal u.ae, Absher absher.sa) and makes no eligibility statement.
 * Routing (OSRM / Valhalla, 30 Nov 2026, to the Saudi side of Al Batha 24.1269, 51.5784):
 *   central Dammam 349.7 / 353.0 km, 241 / 244 min · Al Khobar 346.5 / 348.4 km, 239 / 242 min
 *   Hofuf 282.0 / 281.4 km, 187 / 219 min · central Riyadh 541.6 / 549.4 km, 397 / 405 min
 *   King Fahd International Airport 364.9 / 366.9 km, 252 / 251 min.
 *   Corridor (report 74 sampling): Dhahran → Abqaiq governorate → near Salwa → Al-Udeid → Al Batha;
 *   from Riyadh, Route 10 then Route 65.
 * Owner rules (30 Nov 2026): 24/7; stops wherever the client needs; no overnight stays.
 * Not claimed: fixed prices, border wait times, UAE entry, our vehicle crossing the border, UAE-side
 * transport, visa or clearance help, handovers at the border.
 */

export const UAE_REVIEWED = "2026-11-30";

export const UAE_PHOTO = {
  src: "/images/dammam/rub-al-khali-sunset.webp",
  alt: "Sand dunes of the Rub' al Khali desert in Saudi Arabia at sunset, with low scrub on the slopes",
  caption: "The Rub' al Khali desert in Saudi Arabia at sunset",
  w: 1600,
  h: 1200,
  credit: { title: "Rub al khali sunset Nov 2007", author: "Javierblas", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Rub_al_khali_sunset_Nov_2007.jpg" },
};

export const UAE = {
  h1: "Saudi Arabia to UAE Private Border Transfer",
  kicker: "To Al Batha Border Crossing · Saudi side",
  intro:
    "Heading to the Emirates by road? A private car takes you from Dammam, Khobar, Hofuf or Riyadh across the Eastern Province desert to the Saudi side of Al Batha Border Crossing. From there you complete the border formalities and continue into the UAE with your own onward arrangements.",
  boundary:
    "Our transfer takes you to the Saudi side of Al Batha Border Crossing. Border formalities and onward transportation in the UAE are separate arrangements.",
  facts: [
    { k: "Drop-off", v: "Al Batha, Saudi side" },
    { k: "UAE side", v: "Al Ghuwaifat" },
    { k: "From Dammam", v: "≈350 km, about 4 hours" },
    { k: "We work", v: "24/7" },
  ],
  journey: {
    heading: "Understanding your journey",
    intro: "Six steps, and three different people are responsible for them.",
    steps: [
      { who: "You", title: "Share your pickup", text: "Your city and exact pickup address in Saudi Arabia." },
      { who: "Us", title: "Receive a quotation", text: "For the Saudi-side journey to Al Batha." },
      { who: "You", title: "Confirm the booking", text: "The confirmed quotation sets the price and what it covers." },
      { who: "Us", title: "Drive to Al Batha", text: "A private car to the agreed drop-off on the Saudi side." },
      { who: "Authorities", title: "Border procedures", text: "Saudi exit and UAE entry with the border authorities." },
      { who: "Separate", title: "Onward in the UAE", text: "Your own transport from Al Ghuwaifat into the Emirates." },
    ],
  },
  pickups: {
    heading: "Pickup cities",
    intro: "Request a pickup from any of these cities and give us your exact address. Road distances to the Saudi side of Al Batha, in normal traffic; they are estimates, not guaranteed journey times.",
    cards: [
      { city: "Dammam", km: "≈350 km", time: "about 4 hours", text: "The most common starting point, through Dhahran and Abqaiq governorate.", links: [{ href: "/routes/dammam-to-al-batha-border", label: "Dammam to Al Batha" }, { href: "/taxi-service/dammam", label: "Transfers in Dammam" }], photo: "dammam" as const },
      { city: "Khobar", km: "≈347 km", time: "about 4 hours", text: "From Khobar or Dhahran, joining the same road south.", links: [{ href: "/taxi-service/khobar", label: "Transfers in Khobar" }], photo: "khobar" as const },
      { city: "Hofuf", km: "≈282 km", time: "3–3½ hours", text: "From the Al-Ahsa oasis, the closest of the four.", links: [{ href: "/taxi-service/hofuf", label: "Transfers in Hofuf" }], photo: "hofuf" as const },
      { city: "Riyadh", km: "≈545 km", time: "6½–7 hours", text: "A long day east and south from the capital.", links: [{ href: "/routes/riyadh-to-al-batha-border", label: "Riyadh to Al Batha" }, { href: "/taxi-service/riyadh", label: "Transfers in Riyadh" }], photo: "riyadh" as const },
    ],
    airport: { text: "Landing at King Fahd International Airport (DMM)? Al Batha is about 365 km from the airport, roughly 4¼ hours.", href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
  },
  road: {
    heading: "The road to Al Batha",
    paragraphs: [
      "From Dammam and Khobar the drive heads south past Dhahran and the Abqaiq area, then follows Route 95 south-east, past Salwa near the Qatar border and on through Al-Udeid. The towns thin out and the sand of the Rub' al Khali, the Empty Quarter, comes closer to the road.",
      "From Hofuf you start among the palms of the Al-Ahsa oasis and join the same road. From Riyadh the journey runs east on Route 10 before turning south towards the border, making it the longest of the four.",
      "The driver can stop wherever you need on the way, for prayer, food or rest. The transfer ends on the Saudi side of the crossing.",
    ],
  },
  border: {
    heading: "What happens at the border?",
    items: [
      "Your passport and any entry documents are your responsibility.",
      "Saudi exit and UAE entry are handled by the border authorities on each side.",
      "Immigration and customs decisions are made by those authorities, not by the transfer provider.",
      "Your transfer ends at the agreed drop-off point on the Saudi side of Al Batha.",
    ],
    note: "Entry rules depend on your nationality and residence, and they can change. Check them with the official sources below before you travel.",
  },
  documents: {
    heading: "Documents and preparation",
    items: [
      "A passport valid for your journey, and any UAE visa or entry permission your nationality requires.",
      "If you live in Saudi Arabia, your residency documents and the exit and re-entry permission that applies to you.",
      "The current status of the crossing and the latest entry rules, checked before you leave.",
      "Your onward plan from Al Ghuwaifat into the UAE.",
    ],
    sources: [
      { href: "https://icp.gov.ae", label: "UAE Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)" },
      { href: "https://u.ae", label: "UAE Government portal (u.ae)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi Ministry of Interior services)" },
    ],
    privacy: "Please don't send passport copies or identity documents through our enquiry form; we only need your journey details.",
  },
  scope: {
    heading: "What's included, and what's separate",
    ours: ["Pickup at your confirmed Saudi location", "Private road journey to Al Batha", "Drop-off at the agreed Saudi-side point", "A quotation for the requested journey"],
    separate: ["Saudi exit and UAE entry approval", "Visa and immigration decisions", "Customs inspections", "Transport inside the UAE", "Ferries, onward flights or other services not in your confirmed quotation"],
  },
  steps: {
    heading: "How to book",
    items: [
      { title: "Share the journey", text: "Your pickup city and address, destination and travel date." },
      { title: "Add the details", text: "How many passengers and how much luggage." },
      { title: "Review your quotation", text: "The confirmed quotation sets the price and explains what is covered." },
      { title: "Confirm", text: "Your transfer is booked once you confirm." },
    ],
  },
  cta: {
    heading: "Planning a journey from Saudi Arabia to the UAE?",
    text: "Share your pickup city, travel date and passenger details. We'll reply with a quotation for your Saudi-side transfer to Al Batha.",
  },
};

export const UAE_FAQS: Faq[] = [
  { question: "Where is the Saudi–UAE land border?", answer: "The crossing is Al Batha on the Saudi side and Al Ghuwaifat on the UAE side, in the far south-east of the Eastern Province on Route 95." },
  { question: "Where does the private transfer end?", answer: "At the agreed drop-off point on the Saudi side of Al Batha Border Crossing." },
  { question: "Do you provide transportation inside the UAE?", answer: "No. Onward transport from Al Ghuwaifat into the UAE is arranged separately." },
  { question: "Can I book a transfer from Dammam?", answer: "Yes. Al Batha is about 350 km from central Dammam, roughly 4 hours of driving." },
  { question: "Can I book from Khobar or Hofuf?", answer: "Yes. Khobar is about 347 km from Al Batha, about 4 hours; Hofuf is about 282 km, 3–3½ hours." },
  { question: "Can I travel from Riyadh to Al Batha?", answer: "Yes. It is about 545 km, roughly 6½–7 hours of driving, a long day on the road." },
  { question: "What documents should I prepare?", answer: "A valid passport and any entry permission your nationality needs, plus Saudi residency and exit documents if you live in Saudi Arabia. Check the current rules with official sources before you travel." },
  { question: "Who handles immigration and customs?", answer: "The Saudi and UAE border authorities. Their decisions are not controlled by the transfer provider." },
  { question: "How long does the journey take?", answer: "About 4 hours from Dammam or Khobar, 3–3½ hours from Hofuf and 6½–7 hours from Riyadh, in normal traffic. Time at the border is separate and varies." },
  { question: "Can I request a return transfer?", answer: "Yes, on the Saudi side: a pickup from the Saudi side of Al Batha back to your city can be requested and is arranged by quotation." },
  { question: "How do I receive a quotation?", answer: "Send your pickup city and address, travel date, passengers and luggage through the form or WhatsApp, and we reply with a quotation." },
  { question: "Can families or groups book together?", answer: "Yes. Tell us how many people and bags, and we suggest a vehicle with room for everyone, from an SUV to a van or minibus." },
];
