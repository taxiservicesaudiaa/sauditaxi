import type { Faq } from "@/data/faqs";

/**
 * /routes/dammam-to-bahrain — copy for components/routes/DammamBahrainRouteView.tsx (rebuilt 10 Dec 2026).
 *
 * OWNER-CONFIRMED: Eastern Province → Bahrain is one car and one driver to the Bahrain address (1 Dec 2026);
 * toll wording verbatim: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your
 * quotation." 24/7, stops wherever the client asks, no overnight stays (owner operations). Prices (owner price
 * list, 10 Dec 2026): sedan from 500 SAR, full-size SUV from 600 SAR; S-Class from 950 SAR (approved 8 Dec 2026).
 * All prices are starting prices. NOT stated: fixed / all-in price, crossing times, peak-time claims, flight
 * tracking or meeting arrangements at Bahrain International Airport.
 *
 * Routing (OSRM, 10 Dec 2026) from central Dammam (26.4344, 50.1033):
 *   Seef 68.4 km 55 min · Riffa 70.3 km 58 min · central Manama (Bab Al Bahrain) 72.8 km 57 min ·
 *   Juffair 73.0 km 58 min · Bahrain Bay 73.6 km 60 min · Bahrain International Airport 80.1 km 66 min ·
 *   Amwaj Islands 85.2 km 68 min. Dammam Corniche gives the same figures ±0.3 km.
 *   Along the line to Manama: Passport Island ≈43 km, Umm an Nasan ≈50 km, Bahrain shore at Al Jasra ≈55 km,
 *   so the 25 km causeway starts ≈30 km from central Dammam (King Fahd Rd / Prince Mohammed bin Fahd Rd →
 *   King Khalid Rd → King Fahd Causeway → Shaikh Isa bin Salman / Shaikh Khalifa bin Salman highways).
 * Facts: Wikipedia "King Fahd Causeway" (25 km, opened 1986, border checks on the artificial island in the
 *   middle). Official sources (checked 1 Dec 2026): evisa.gov.bh, kfca.sa/en, zatca.gov.sa.
 * Photos: Wikimedia Commons, credits in data/photo-credits.ts.
 */

export const D2B_PATH = "/routes/dammam-to-bahrain";
export const D2B_REVIEWED = "2026-12-10";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const D2B_PHOTOS = {
  hero: {
    src: "/images/dammam/marjan-island-dammam-corniche.webp",
    alt: "Marjan Island on the Dammam Corniche seen across calm blue water, with its white spiral tower, palm trees and colourful shade domes along the shore",
    caption: "Marjan Island on the Dammam Corniche",
    w: 1280,
    h: 853,
    credit: { title: "جزيرة المرجان - panoramio (1)", author: "AAlsaiad", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("جزيرة المرجان - panoramio (1).jpg") },
  },
  tower: {
    src: "/images/bahrain/causeway-from-border-tower.webp",
    alt: "The causeway running across blue water towards the Saudi coast, seen from the viewing tower at the Saudi–Bahrain border on Passport Island",
    caption: "The causeway from the tower on Passport Island, looking back to Saudi Arabia",
    w: 1200,
    h: 720,
    credit: { title: "King Fahd Causeway (3206595761)", author: "Peter Dowley", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("King Fahd Causeway (3206595761).jpg") },
  },
  bab: {
    src: "/images/bahrain/bab-al-bahrain.webp",
    alt: "The white arched gateway of Bab Al Bahrain in Manama under a clear blue sky, with the Bahraini flag flying above",
    caption: "Bab Al Bahrain in central Manama, about 73 km from central Dammam",
    w: 1400,
    h: 1035,
    credit: { title: "Bab Al Bahrain, Manama, Baréin, 2024-08-18, DD 72", author: "Diego Delso", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Bab Al Bahrain, Manama, Baréin, 2024-08-18, DD 72.jpg") },
  },
};

export const D2B = {
  h1: "Dammam to Bahrain Private Transfer",
  kicker: "Cross-border private transfer · Dammam → Bahrain",
  summary:
    "A private car from anywhere in Dammam across the King Fahd Causeway to your address in Bahrain, with the same driver the whole way: about 73 km to central Manama, roughly an hour of driving plus time at the border. Sedan from 500 SAR, SUV from 600 SAR, for the whole car.",
  intro:
    "One driver collects you in Dammam, crosses the King Fahd Causeway with you and drops you at your hotel, home or office in Bahrain. No change of car at the border, and we run day and night.",
  answer: {
    title: "The short answer",
    points: [
      { k: "Distance", v: "≈73 km to central Manama" },
      { k: "Driving", v: "about 1 hour + the border" },
      { k: "Price", v: "sedan from 500 SAR, SUV from 600 SAR" },
      { k: "Car", v: "the same one, door to door" },
    ],
  },
  strip: {
    heading: "What the 73 km looks like",
    intro: "Distances from central Dammam along the usual route to central Manama.",
    stops: [
      { km: "0", name: "Dammam", text: "Your pickup anywhere in the city", zone: "sa" as const },
      { km: "≈30", name: "Causeway starts", text: "After the run south past Khobar", zone: "sa" as const },
      { km: "≈43", name: "Passport Island", text: "Saudi exit, then Bahrain entry", zone: "border" as const },
      { km: "≈50", name: "Umm an Nasan", text: "A Bahraini island on the causeway", zone: "bh" as const },
      { km: "≈55", name: "Al Jasra", text: "Onto the main island", zone: "bh" as const },
      { km: "≈68–85", name: "Your address", text: "Seef, Manama, Juffair, Amwaj", zone: "bh" as const },
    ],
  },
  destinations: {
    heading: "Where are you going in Bahrain?",
    intro: "Road distance from central Dammam and normal driving time. Add your time at the border.",
    items: [
      { name: "Seef", km: 68, time: "about 55 min", note: "Malls and hotels" },
      { name: "Riffa", km: 70, time: "about 1 hr", note: "Residential, the south" },
      { name: "Central Manama", km: 73, time: "about 1 hr", note: "Bab Al Bahrain, the souq" },
      { name: "Juffair", km: 73, time: "about 1 hr", note: "Hotels and apartments" },
      { name: "Bahrain Bay", km: 74, time: "about 1 hr", note: "Waterfront towers" },
      { name: "Bahrain International Airport", km: 80, time: "about 1 hr 5 min", note: "Muharraq" },
      { name: "Amwaj Islands", km: 85, time: "about 1 hr 10 min", note: "Furthest common drop" },
    ],
    max: 85,
  },
  why: {
    heading: "Why people book a car for this crossing",
    points: [
      { title: "No change at the border", text: "Your driver and car stay with you through Passport Island. Bags stay in the boot." },
      { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { title: "Any hour", text: "We work 24/7, so a dawn start or a late-night run back is fine." },
      { title: "Stops on request", text: "Prayer, coffee, a pickup on the way: tell the driver." },
    ],
  },
  trips: {
    heading: "Typical Dammam to Bahrain trips",
    items: [
      { title: "A weekend in Bahrain", text: "Families and friends heading to a Manama, Seef or Juffair hotel. Tell us the number of bags so we send a car that fits them." },
      { title: "A meeting in Manama", text: "Out in the morning, back the same evening. Book the return with us too and the same service brings you home." },
      { title: "A flight from Bahrain", text: "Bahrain International Airport is about 80 km from central Dammam. Leave plenty of extra time for the border before check-in." },
      { title: "Visiting family", text: "Give us the exact address or a map pin in Bahrain, and any second pickup in Dammam or Khobar on the way." },
    ],
  },
  border: {
    heading: "At Passport Island",
    paragraphs: [
      "Halfway across the causeway, both countries check you on the same island: Saudi passport control first, then Bahraini entry and customs. The car and driver go through with you and carry on once you're cleared.",
      "How long it takes depends on traffic and on the officers on duty, so we don't promise a crossing time. The King Fahd Causeway Authority publishes average crossing times on its website.",
    ],
  },
  documents: {
    heading: "Documents to carry",
    items: [
      "Valid travel documents for everyone, children included: a passport for most visitors",
      "Bahrain entry permission if your nationality needs it (many visitors can use the eVisa)",
      "Your Iqama and valid exit and re-entry permission, if you live in Saudi Arabia",
      "Anything you need to declare at customs",
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Bahraini authorities. Check the rules for your nationality before you travel.",
  },
  pickup: {
    heading: "Pickup anywhere in Dammam",
    text: "Homes, hotels and offices across Dammam, from the Corniche and Al Faisaliyah to Al Shati and the industrial areas. Starting from King Fahd International Airport instead? That trip is longer, about 103 km to Manama, and has its own page.",
    airport: { href: "/routes/dammam-airport-to-bahrain", label: "Dammam Airport to Bahrain" },
  },
  ret: {
    heading: "Coming back",
    text: "The return is the same one-car service: we collect you in Bahrain and drive you back across the causeway to your door in Dammam.",
    links: [
      { href: "/routes/manama-to-dammam", label: "Manama to Dammam" },
      { href: "/routes/bahrain-airport-to-dammam", label: "Bahrain Airport to Dammam" },
    ],
  },
  steps: [
    { title: "Send the trip", text: "Dammam pickup, Bahrain address, date, time, passengers and bags." },
    { title: "Get the price", text: "We reply with the vehicle and your price, starting from 500 SAR for a sedan." },
    { title: "Confirm", text: "Check the details and pickup time, and you're booked." },
    { title: "Ride across", text: "One driver, one car, from your door to your Bahrain address." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Dammam to Bahrain Car",
    text: "Send your Dammam pickup, Bahrain destination, date and number of passengers. We reply with your price and the car.",
  },
};

export const D2B_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Bahrain?", answer: "A private sedan from Dammam to Bahrain starts from 500 SAR and a full-size SUV from 600 SAR, one way for the whole car, not per person. A Mercedes S-Class starts from 950 SAR. Send your addresses and we confirm the exact price." },
  { question: "How far is Dammam from Bahrain?", answer: "About 73 km by road from central Dammam to central Manama, roughly an hour of driving plus time at the border. Seef is about 68 km and Amwaj Islands about 85 km." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from your pickup in Dammam across the King Fahd Causeway to your address in Bahrain." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "How long does the border take?", answer: "It depends on traffic and the officers on duty at Passport Island, so we can't promise a time. The King Fahd Causeway Authority website shows average crossing times." },
  { question: "What documents do I need to go from Dammam to Bahrain?", answer: "Valid travel documents (a passport for most visitors) and any Bahrain entry permission your nationality needs; many visitors can use Bahrain's eVisa. Saudi residents should carry their Iqama and valid exit and re-entry permission." },
  { question: "Can I travel at night?", answer: "Yes. We work 24/7, so early-morning and late-night crossings are fine." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes. It's about 80 km from central Dammam, around 1 hour 5 minutes of driving plus the border. Allow plenty of time for the crossing before your flight." },
  { question: "Is the price per person?", answer: "No. The price is for the whole car, so it stays the same whether one person travels or the car is full, as long as everyone and the bags fit." },
  { question: "Can you collect me in Bahrain for the return?", answer: "Yes. We collect you in Bahrain and drive you back across the causeway to your door in Dammam, in the same kind of one-car service." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
];
