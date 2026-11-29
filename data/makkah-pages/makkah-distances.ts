import type { Faq } from "@/data/faqs";
import { MP, type MPhoto } from "@/data/makkah-photos";

/**
 * Four Makkah distance pages (report 82), each with its own layout in
 * components/makkah/MakkahDistanceViews.tsx. They answer "how far / how long"
 * and send people who want to travel to the matching booking page, so they do
 * not compete with the route pages.
 * Routing (OSRM / Valhalla, 27–29 Nov 2026), Al-Masjid al-Haram as the Makkah point:
 *   JED Terminal 1 ↔ Haram 92–96 km, 71–75 min; Al-Balad 80 km, 55–59 min;
 *   Tahlia St 85 km, 59–68 min; North Corniche (21.615, 39.105) ≈101–102 km, ≈77 min.
 *   Haram ↔ Prophet's Mosque 436–443 km, 4.2–4.9 h; Prophet's Mosque → Dhul Hulaifah 13.7 km;
 *   Dhul Hulaifah → Haram 429 km. Makkah station ↔ Haram 8.7–12.5 km; Madinah station ↔ Prophet's Mosque ≈16 km.
 */

export const DIST_REVIEWED = "2026-11-29";

export type DistKey = "jeddah-to-makkah-distance" | "makkah-to-jeddah-distance" | "makkah-to-madinah-distance" | "madinah-to-makkah-distance";

export type DistPage = {
  slug: DistKey;
  from: string;
  to: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  big: string;
  bigNote: string;
  faqs: Faq[];
  book: { href: string; label: string; text: string }[];
  related: { href: string; label: string }[];
};

export const JED_MKK_DIST: DistPage & {
  scale: { label: string; km: number; text: string }[];
  modes: { mode: string; time: string; text: string }[];
} = {
  slug: "jeddah-to-makkah-distance",
  from: "Jeddah",
  to: "Makkah",
  h1: "How Far Is Makkah from Jeddah?",
  metaTitle: "Jeddah to Makkah Distance: 80–96 km by Road & Drive Time",
  metaDescription:
    "Makkah is about 80 km from Jeddah's Al-Balad and 92–96 km from Jeddah Airport, by road to the Haram. Drive times, the train option and what changes the journey.",
  answer:
    "Makkah is about 80–96 km from Jeddah by road, measured to Al-Masjid al-Haram. From Al-Balad in the old town it is about 80 km; from Jeddah Airport's Terminal 1 it is 92–96 km. The drive usually takes an hour to an hour and a half.",
  big: "80–96 km",
  bigNote: "by road to the Haram, depending on where in Jeddah you start",
  scale: [
    { label: "Al-Balad", km: 80, text: "about 1 hour" },
    { label: "Tahlia Street", km: 85, text: "1–1¼ hours" },
    { label: "Jeddah Airport T1", km: 94, text: "1¼–1½ hours" },
  ],
  modes: [
    { mode: "Private car", time: "1–1½ hours", text: "Door to door, from your Jeddah address or the airport to your hotel." },
    { mode: "Haramain train", time: "Short ride", text: "Fast between stations, but Makkah's station is 8–13 km from Haram hotels, so you still need a car at the end." },
  ],
  faqs: [
    { question: "How many km is Makkah from Jeddah?", answer: "About 80–96 km by road to the Haram. About 80 km from Al-Balad, about 85 km from Tahlia Street and 92–96 km from Jeddah Airport's Terminal 1." },
    { question: "How long is the drive from Jeddah to Makkah?", answer: "Usually an hour to an hour and a half. Traffic leaving Jeddah and around the Haram at prayer times, in Ramadan and in the Hajj season adds time." },
    { question: "How far is Jeddah Airport from the Haram?", answer: "92–96 km by road from Terminal 1, usually 1¼–1½ hours." },
    { question: "Is the train quicker?", answer: "The train itself is quick, but Makkah's station is in Al-Rusaifah, 8–13 km by road from the Haram hotels, so most people still need a car at the Makkah end." },
    { question: "Why do some websites say 65–70 km?", answer: "That is the straight-line distance. The roads are longer, so use the road figure when you plan." },
  ],
  book: [
    { href: "/routes/jeddah-to-makkah", label: "From a Jeddah address", text: "Home, hotel or office in Jeddah to Makkah." },
    { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "From Jeddah Airport", text: "Landing at JED and going straight to your Makkah hotel." },
  ],
  related: [
    { href: "/distance/makkah-to-jeddah-distance", label: "Makkah to Jeddah distance" },
    { href: "/distance/makkah-to-madinah-distance", label: "Makkah to Madinah distance" },
    { href: "/makkah/makkah-train-station-to-haram-hotels", label: "Makkah station to Haram hotels" },
  ],
};

export const MKK_JED_DIST: DistPage & {
  board: { to: string; km: string; time: string; tip: string }[];
} = {
  slug: "makkah-to-jeddah-distance",
  from: "Makkah",
  to: "Jeddah",
  h1: "How Far Is Jeddah from Makkah?",
  metaTitle: "Makkah to Jeddah Distance: Airport, Al-Balad & Corniche in km",
  metaDescription:
    "Jeddah is about 80 km from Makkah's Haram to Al-Balad, 92–96 km to Jeddah Airport and about 100 km to the north Corniche. Drive times for each, and when to leave.",
  answer:
    "Jeddah is about 80–100 km from Makkah by road, depending on where in Jeddah you are going. From the Haram it is about 80 km to Al-Balad, 92–96 km to the airport's Terminal 1 and about 100 km to the north Corniche. Allow 1–1½ hours, plus time to get out of the central area.",
  big: "80–100 km",
  bigNote: "from the Haram, depending on your Jeddah destination",
  board: [
    { to: "Jeddah Airport, Terminal 1", km: "92–96 km", time: "1¼–1½ hours", tip: "Plan back from your airline's check-in close." },
    { to: "Al-Balad, the old town", km: "≈80 km", time: "about 1 hour", tip: "The closest part of Jeddah to Makkah." },
    { to: "Tahlia Street, central Jeddah", km: "≈85 km", time: "1–1¼ hours", tip: "Shops, hotels and restaurants." },
    { to: "North Corniche", km: "≈100 km", time: "1¼–1½ hours", tip: "Seafront hotels in the north." },
  ],
  faqs: [
    { question: "How far is Jeddah Airport from Makkah?", answer: "92–96 km by road from the Haram to Terminal 1, usually 1¼–1½ hours." },
    { question: "How far is Jeddah city from Makkah?", answer: "About 80 km from the Haram to Al-Balad and about 85 km to Tahlia Street. The north Corniche is about 100 km." },
    { question: "How early should I leave Makkah for my flight?", answer: "Work back from your airline's check-in close, add 1¼–1½ hours for the drive, then add time for leaving the Haram area, which can be slow around prayers." },
    { question: "Is the road busy?", answer: "It is busiest leaving Makkah after prayers, in Ramadan and around Hajj. The highway itself usually moves well." },
    { question: "Can I take the train to Jeddah instead?", answer: "Yes. The Haramain train runs from Makkah's Al-Rusaifah station to Jeddah, including a station at the airport. You need a car from your hotel to Al-Rusaifah first." },
  ],
  book: [
    { href: "/routes/makkah-to-jeddah-airport", label: "To Jeddah Airport", text: "Pickup planned back from your flight time." },
    { href: "/routes/makkah-to-jeddah", label: "To Jeddah city", text: "Your hotel, a relative's home, Al-Balad or the Corniche." },
  ],
  related: [
    { href: "/distance/jeddah-to-makkah-distance", label: "Jeddah to Makkah distance" },
    { href: "/distance/makkah-to-madinah-distance", label: "Makkah to Madinah distance" },
    { href: "/airport-transfer/jeddah-airport", label: "Jeddah Airport transfers" },
  ],
};

export const MKK_MED_DIST: DistPage & {
  doors: { label: string; car: string; train: string }[];
} = {
  slug: "makkah-to-madinah-distance",
  from: "Makkah",
  to: "Madinah",
  h1: "How Far Is Madinah from Makkah?",
  metaTitle: "Makkah to Madinah Distance: About 440 km by Road, Car & Train Times",
  metaDescription:
    "Madinah is about 440 km from Makkah by road, mosque to mosque: 4½–5 hours by car with a stop. How that compares with the Haramain train once you add the station transfers.",
  answer:
    "Madinah is about 440 km from Makkah by road, measured from Al-Masjid al-Haram to the Prophet's Mosque. The drive takes 4½–5 hours with a short stop. The Haramain train covers the main stretch in a little over two hours, but both stations are outside the central areas.",
  big: "≈440 km",
  bigNote: "by road, Al-Masjid al-Haram to the Prophet's Mosque",
  doors: [
    { label: "Hotel to departure point", car: "Collected at your hotel", train: "8–13 km to Al-Rusaifah station" },
    { label: "Main journey", car: "4½–5 hours with a stop", train: "A little over 2 hours on direct services" },
    { label: "Arrival point to hotel", car: "Dropped at your hotel", train: "About 16 km from Madinah station" },
    { label: "Luggage", car: "Stays in the car", train: "Carried through both stations" },
  ],
  faqs: [
    { question: "How many km is Madinah from Makkah?", answer: "About 440 km by road from Al-Masjid al-Haram to the Prophet's Mosque. Routing services give 436–443 km depending on direction and exact route." },
    { question: "How long is the drive?", answer: "Usually 4½–5 hours with a short rest stop. Leaving central Makkah at prayer times, Ramadan and the Hajj season add time." },
    { question: "How long does the train take?", answer: "A little over two hours on direct services, longer on trains that stop on the way. Add the station transfers at both ends." },
    { question: "Is there a miqat stop going to Madinah?", answer: "No. The miqat applies when travelling towards Makkah for Umrah or Hajj, not when leaving it." },
    { question: "Can you fly from Makkah to Madinah?", answer: "No. Makkah has no airport. The journey is by road or by the Haramain train." },
  ],
  book: [
    { href: "/routes/makkah-to-madinah", label: "Book Makkah to Madinah", text: "Hotel to hotel, with stops when you want them." },
    { href: "/makkah/makkah-train-station-to-haram-hotels", label: "Taking the train?", text: "A car between Makkah station and your hotel." },
  ],
  related: [
    { href: "/distance/madinah-to-makkah-distance", label: "Madinah to Makkah distance" },
    { href: "/distance/jeddah-to-makkah-distance", label: "Jeddah to Makkah distance" },
    { href: "/cities/madinah", label: "Transfers in Madinah" },
  ],
};

export const MED_MKK_DIST: DistPage & {
  split: { label: string; km: string; time: string; text: string }[];
} = {
  slug: "madinah-to-makkah-distance",
  from: "Madinah",
  to: "Makkah",
  h1: "How Far Is Makkah from Madinah?",
  metaTitle: "Madinah to Makkah Distance: 440 km and the Dhul Hulaifah Miqat",
  metaDescription:
    "Makkah is about 440 km from Madinah by road. The Dhul Hulaifah miqat is the first 14 km; the remaining 430 km take about 4½ hours. Times by car and train.",
  answer:
    "Makkah is about 440 km from Madinah by road, from the Prophet's Mosque to Al-Masjid al-Haram. The first 14 km take you to Dhul Hulaifah (Abyar Ali), the miqat for pilgrims coming from Madinah; the remaining 430 km are the long drive south. Allow 4½–5 hours of driving plus your time at the miqat.",
  big: "≈440 km",
  bigNote: "by road, the Prophet's Mosque to Al-Masjid al-Haram",
  split: [
    { label: "Prophet's Mosque → Dhul Hulaifah", km: "≈14 km", time: "≈15 min", text: "The miqat mosque on Madinah's southern edge." },
    { label: "At the miqat", km: "—", time: "Your time", text: "Changing, praying and making intention; many families take around half an hour." },
    { label: "Dhul Hulaifah → Al-Masjid al-Haram", km: "≈430 km", time: "4¼–4¾ hours", text: "The highway south, with a rest stop on the way." },
  ],
  faqs: [
    { question: "How many km is Makkah from Madinah?", answer: "About 440 km by road from the Prophet's Mosque to Al-Masjid al-Haram." },
    { question: "How far is Dhul Hulaifah from the Prophet's Mosque?", answer: "About 14 km by road, around 15 minutes outside busy times." },
    { question: "How long is the full journey with the miqat stop?", answer: "Allow 4½–5 hours of driving plus your time at the miqat and any rest stops. Many groups arrive 5–6 hours after leaving." },
    { question: "Does the Haramain train stop at the miqat?", answer: "No. If you are taking the train, ask your scholar or group leader how to handle ihram before you board." },
    { question: "Is the distance the same in both directions?", answer: "Almost. Routing services give 436–443 km, depending on direction and the exact roads." },
  ],
  book: [
    { href: "/routes/madinah-to-makkah", label: "Book Madinah to Makkah", text: "With the Dhul Hulaifah stop planned in." },
    { href: "/airport-transfer/madinah-airport", label: "Landing at Madinah Airport?", text: "Airport arrivals and onward journeys." },
  ],
  related: [
    { href: "/distance/makkah-to-madinah-distance", label: "Makkah to Madinah distance" },
    { href: "/distance/madinah-to-jeddah-distance", label: "Madinah to Jeddah distance" },
    { href: "/cities/makkah", label: "Transfers in Makkah" },
  ],
};

export const MAKKAH_DIST_PAGES: Record<DistKey, DistPage> = {
  "jeddah-to-makkah-distance": JED_MKK_DIST,
  "makkah-to-jeddah-distance": MKK_JED_DIST,
  "makkah-to-madinah-distance": MKK_MED_DIST,
  "madinah-to-makkah-distance": MED_MKK_DIST,
};

const HARAM = { "@type": "Mosque", name: "Al-Masjid al-Haram", sameAs: "https://en.wikipedia.org/wiki/Great_Mosque_of_Mecca" };
const NABAWI = { "@type": "Mosque", name: "Al-Masjid an-Nabawi", sameAs: "https://en.wikipedia.org/wiki/Al-Masjid_an-Nabawi" };
const MAKKAH = { "@type": "City", name: "Makkah", sameAs: "https://en.wikipedia.org/wiki/Mecca" };
const MADINAH = { "@type": "City", name: "Madinah", sameAs: "https://en.wikipedia.org/wiki/Medina" };
const JEDDAH = { "@type": "City", name: "Jeddah", sameAs: "https://en.wikipedia.org/wiki/Jeddah" };
const JED = { "@type": "Airport", name: "King Abdulaziz International Airport", iataCode: "JED", sameAs: "https://en.wikipedia.org/wiki/King_Abdulaziz_International_Airport" };
const HHR = { "@type": "Thing", name: "Haramain High-Speed Railway", sameAs: "https://en.wikipedia.org/wiki/Haramain_high-speed_railway" };
const DHUL = { "@type": "Place", name: "Dhul Hulaifah (Abyar Ali)" };

/** WebPage.mentions per distance page. */
export const MAKKAH_DIST_MENTIONS: Record<DistKey, Record<string, unknown>[]> = {
  "jeddah-to-makkah-distance": [JEDDAH, MAKKAH, HARAM, JED, HHR],
  "makkah-to-jeddah-distance": [MAKKAH, JEDDAH, HARAM, JED],
  "makkah-to-madinah-distance": [MAKKAH, MADINAH, HARAM, NABAWI, HHR],
  "madinah-to-makkah-distance": [MADINAH, MAKKAH, NABAWI, HARAM, DHUL, HHR],
};

/** Primary image per distance page (the hero photo). */
export const MAKKAH_DIST_IMAGES: Record<DistKey, MPhoto> = {
  "jeddah-to-makkah-distance": MP.gate,
  "makkah-to-jeddah-distance": MP.jeddahCorniche,
  "makkah-to-madinah-distance": MP.aerial,
  "madinah-to-makkah-distance": MP.dhulHulaifah,
};
