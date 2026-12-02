import type { Faq } from "@/data/faqs";

/**
 * /border-transfers/bahrain-causeway — copy for components/border-hub/BahrainCausewayView.tsx (report 99).
 *
 * Causeway facts (Wikipedia, "King Fahd Causeway", 1 Dec 2026): 25 km of bridges and causeways between
 * Khobar and Al Jasra; five bridges on 536 concrete pylons and seven embankments; customs and immigration
 * on Middle Island, known as Passport Island; Umm an Nasan island towards the Bahrain end belongs to
 * Bahrain; officially inaugurated 26 November 1986; about 25,100 vehicles a day in 2010.
 * KFCA (kfca.sa/en) publishes current average crossing times.
 *
 * Routing to central Manama (Bab Al Bahrain 26.2340, 50.5755), OSRM / Valhalla, 1 Dec 2026:
 *   Al Khobar Corniche 49.3–49.4 km, 40 min · Dhahran 62.7–69.9 km, 53 min · Dammam centre 71.8–73.5 km, 56 min
 *   DMM airport 102.3–102.4 km, 73 min · Jubail 154.2–161.7 km, 106 min · Hofuf 192.3–192.9 km, 137 min
 *   Riyadh 467.9–470.9 km, 275 min (report 97). Bahrain Airport → Dammam 77.2–80.9 km (report 96).
 *
 * Owner-confirmed (1 Dec 2026): Riyadh → Bahrain is one continuous transfer (same driver and vehicle to the
 * confirmed destination in Bahrain); Bahrain Airport → Dammam keeps the same vehicle across the causeway.
 * Later the same day ("yes to all", after report 99): Eastern Province → Bahrain uses the same car to the Bahrain
 * destination; pickups inside Bahrain and Bahrain → Saudi are the same one-car service; 24/7; toll sentence
 * "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation."
 * Applied 2 Dec 2026 (Riyadh cluster quick fixes). The "NOT stated" list below is superseded for toll and 24/7.
 * Stops wherever the client asks; no overnight stays; child-seat wording verbatim; the confirmed quotation
 * sets the price. NOT stated (unconfirmed): toll / insurance / vehicle paperwork handled or included, fixed
 * price, crossing times, the causeway's opening hours, 24/7, flight tracking / name boards / free waiting
 * at BAH, other pickup or drop-off points as standard services (they are "confirmed in your quotation").
 */

export const KFC_REVIEWED = "2026-12-01";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type KfcPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

/** New photos for this page (credited on /image-credits). */
export const KFC_PHOTOS = {
  satellite: {
    src: "/images/bahrain/king-fahd-causeway-satellite.webp",
    alt: "Satellite view of the King Fahd Causeway crossing the Gulf of Bahrain from the Saudi coast at Al Khobar, via Passport Island, to Bahrain",
    caption: "The King Fahd Causeway from space: Saudi Arabia on the left, Bahrain on the right",
    w: 992, h: 654,
    credit: { title: "King Fahd causeway satellite", author: "Roke (original uploader)", licence: "Public domain", source: commons("King Fahd causeway satellite.png") },
  },
  tower: {
    src: "/images/bahrain/causeway-from-border-tower.webp",
    alt: "The causeway running across blue water towards the Saudi coast, seen from the viewing tower at the Saudi–Bahrain border on Passport Island",
    caption: "Looking back towards the Saudi coast from the tower on Passport Island",
    w: 1200, h: 720,
    credit: { title: "King Fahd Causeway (3206595761)", author: "Peter Dowley", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("King Fahd Causeway (3206595761).jpg") },
  },
} satisfies Record<string, KfcPhoto>;

/** Label positions on the satellite image, as percentages of its width and height. */
export const KFC_MAP_LABELS = [
  { n: 1, x: 12, y: 33, name: "Al Khobar", sub: "Saudi Arabia" },
  { n: 2, x: 46, y: 54, name: "Passport Island", sub: "Border formalities" },
  { n: 3, x: 66, y: 72, name: "Umm an Nasan", sub: "Bahrain" },
  { n: 4, x: 79, y: 60, name: "Al Jasra", sub: "Bahrain" },
];

export const KFC = {
  h1: "King Fahd Causeway Transfers Between Saudi Arabia and Bahrain",
  kicker: "Bahrain border · King Fahd Causeway",
  intro:
    "The King Fahd Causeway is the only road between Saudi Arabia and Bahrain: 25 km of bridges and embankments from Al Khobar to Al Jasra. On our causeway transfers the same driver and car take you the whole way, in either direction, with no change of vehicle at the border. We work 24/7, and the price comes from a quotation you confirm before you travel.",
  facts: [
    { k: "Length", v: "25 km" },
    { k: "Opened", v: "1986" },
    { k: "Border checks", v: "Passport Island" },
    { k: "Al Khobar → Manama", v: "≈49 km" },
  ],
  map: {
    heading: "The causeway, from Al Khobar to Al Jasra",
    paragraphs: [
      "The causeway leaves the Saudi coast at Al Khobar and crosses the Gulf of Bahrain on five bridges and seven embankments. It was officially opened on 26 November 1986.",
      "Halfway across, one embankment has become Passport Island, also called Middle Island, where both countries carry out customs and immigration. Further east, the road passes Umm an Nasan, a Bahraini island, before reaching Al Jasra on the main island of Bahrain.",
    ],
  },
  services: {
    heading: "One car across the border",
    intro: "Every causeway transfer runs with the same driver and vehicle from start to finish, in either direction. Three of the most requested:",
    items: [
      {
        title: "Khobar to Bahrain",
        route: "Al Khobar → King Fahd Causeway → your address in Bahrain",
        figures: "≈49 km to central Manama · about 40 min of driving + border",
        text: "Al Khobar is the closest Saudi city to the causeway. Pickup anywhere in Khobar, drop-off at your hotel, home or office in Bahrain.",
        href: "/routes/khobar-to-bahrain",
        label: "Khobar to Bahrain transfer",
      },
      {
        title: "Riyadh to Bahrain",
        route: "Riyadh → King Fahd Causeway → your destination in Bahrain",
        figures: "≈468–471 km to central Manama · 4½–5 hours of driving + border",
        text: "Pickup at your Riyadh address. The same driver and car take you along Highway 40, across the causeway and on to the destination in Bahrain confirmed in your quotation.",
        href: "/routes/riyadh-to-bahrain",
        label: "Riyadh to Bahrain transfer",
      },
      {
        title: "Bahrain Airport to Dammam",
        route: "Bahrain International Airport → King Fahd Causeway → Dammam",
        figures: "≈77–81 km to central Dammam · 1–1¼ hours of driving + border",
        text: "Collected at Bahrain International Airport in Muharraq and driven in the same vehicle across the causeway to your address in Dammam, or to King Fahd International Airport (≈109–112 km).",
        href: "/routes/bahrain-airport-to-dammam",
        label: "Bahrain Airport to Dammam transfer",
      },
    ],
    other:
      "Starting elsewhere in the Eastern Province, such as Dammam, Dhahran, Jubail or Hofuf, or travelling from a hotel or home in Bahrain into Saudi Arabia? It's the same one-car service. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation.",
  },
  distances: {
    heading: "How far is Manama?",
    intro: "Road distances to central Manama (Bab Al Bahrain), measured for this page. Times are driving only: time at the border is extra and varies.",
    rows: [
      { from: "Al Khobar (Corniche)", km: "≈49 km", time: "about 40 min" },
      { from: "Dhahran", km: "≈63–70 km", time: "about 55 min" },
      { from: "Dammam (centre)", km: "≈72–74 km", time: "about 1 hour" },
      { from: "King Fahd International Airport (DMM)", km: "≈102 km", time: "about 1¼ hours" },
      { from: "Jubail", km: "≈154–162 km", time: "about 1¾ hours" },
      { from: "Hofuf", km: "≈192–193 km", time: "about 2¼ hours" },
      { from: "Riyadh", km: "≈468–471 km", time: "4½–5 hours" },
    ],
  },
  border: {
    heading: "Crossing at Passport Island",
    paragraphs: [
      "Both countries' checks happen on the same island. You leave one country's passport control, then pass the other's entry checks and customs, all without leaving the causeway.",
      "On our transfers the driver and car stay with you through the checks and carry on once the authorities have cleared you. How long that takes depends on traffic and the officers on duty, so we don't promise a crossing time. The King Fahd Causeway Authority publishes current average crossing times.",
    ],
    authorities: ["Passport and visa checks", "The decision to allow entry", "Customs and any vehicle inspection", "Waiting times at the checks"],
  },
  documents: {
    heading: "Passports, visas and customs",
    items: [
      { title: "Travel documents", text: "Every traveller, including children, needs valid travel documents: for most visitors that means a passport." },
      { title: "Entering Bahrain", text: "Bahrain's entry rules depend on nationality. Many visitors can apply for an eVisa in advance; check before you travel." },
      { title: "Entering Saudi Arabia", text: "Heading to Dammam or elsewhere in the Kingdom, check the Saudi visa rules for your nationality before you fly into Bahrain." },
      { title: "Saudi residents", text: "Carry your Iqama, and make sure your exit and re-entry permission is valid before you leave the Kingdom." },
      { title: "Customs", text: "Both countries restrict some goods. Declare anything you are unsure about." },
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa (evisa.gov.bh)" },
      { href: "https://ksavisa.sa/", label: "Saudi visa platform (ksavisa.sa)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
    ],
    note: "Rules change, and the border authorities make every decision. Check the official sources before you travel.",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Send your journey", text: "Pickup, destination, date, passengers, bags and nationality mix if you're unsure about documents." },
      { title: "Receive a quotation", text: "With the price, a recommended vehicle and how the journey works." },
      { title: "Confirm", text: "Check the quotation and the pickup arrangement, then confirm." },
      { title: "Travel", text: "One driver and one car to your destination. The driver stops whenever you ask." },
    ],
    note: "The confirmed quotation sets the price and explains what the service covers. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation.",
    childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  },
  cta: {
    heading: "Plan Your Causeway Transfer",
    text: "Tell us where you're starting, where you're going and when, and we'll reply with a quotation.",
  },
};

export const KFC_FAQS: Faq[] = [
  { question: "Does your car cross the King Fahd Causeway into Bahrain?", answer: "Yes. On every causeway transfer the same driver and car go the whole way, in either direction, with no change of vehicle at the border." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "Can you pick me up in Bahrain?", answer: "Yes. We collect from hotels, homes and offices in Bahrain and drive you across the causeway to your destination in Saudi Arabia." },
  { question: "Do you operate at night?", answer: "Yes. We work 24/7, so you can cross at the time that suits you." },
  { question: "How long is the King Fahd Causeway?", answer: "About 25 km, from Al Khobar in Saudi Arabia to Al Jasra in Bahrain, on five bridges and seven embankments." },
  { question: "Where are the border checks on the causeway?", answer: "On Passport Island (Middle Island), roughly halfway across. Both Saudi and Bahraini passport control and customs are there." },
  { question: "How long does the border crossing take?", answer: "It varies with traffic and is decided by the border authorities, so we can't promise a time. The King Fahd Causeway Authority website shows current average crossing times." },
  { question: "What documents do I need to cross to Bahrain?", answer: "Valid travel documents (a passport for most visitors), plus whatever Bahrain requires for your nationality; many visitors can use Bahrain's eVisa. Saudi residents should carry their Iqama and a valid exit and re-entry permission. Check official sources before you travel." },
  { question: "How far is Al Khobar from Manama?", answer: "About 49 km by road from the Khobar Corniche to central Manama, roughly 40 minutes of driving plus time at the border." },
  { question: "How far is Riyadh from Bahrain?", answer: "About 468–471 km to central Manama, 4½–5 hours of driving plus time at the border." },
  { question: "Can you collect me at Bahrain International Airport?", answer: "Yes. The meeting arrangement at the airport is confirmed with you individually before you travel." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need, for prayer, food or rest. We don't provide overnight stays." },
  { question: "How is the price set?", answer: "Send your journey details and we reply with a quotation. The confirmed quotation sets the price and explains what the service covers." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
];
