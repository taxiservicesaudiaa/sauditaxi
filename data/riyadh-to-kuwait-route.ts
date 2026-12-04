import type { Faq } from "@/data/faqs";
import { RB_PHOTOS } from "@/data/riyadh-to-bahrain-route";

/**
 * /routes/riyadh-to-kuwait-city — copy for components/routes/RiyadhKuwaitRouteView.tsx (report 110).
 * Shared Kuwait photos and the fare are exported here and reused by /routes/kuwait-city-to-riyadh.
 *
 * Intent: "Riyadh to Kuwait by car / taxi: how far, how long, which border, how much, can I pay in KD?"
 * Angle: the destination: the road in three legs, the starting fare and Kuwait drop-offs by area.
 * Kept distinct from /routes/kuwait-city-to-riyadh (pickups across Kuwait, kilometre markers, entering Saudi Arabia,
 * Riyadh drop-offs).
 *
 * OWNER-CONFIRMED (4 Dec 2026): Riyadh → Kuwait: collected in Riyadh and driven to the Kuwait address (same car).
 * GMC Yukon / Chevrolet Tahoe, from 300 KD (≈3,650 SAR) one way, up to 7 passengers, both directions (owner, 5 Dec 2026: all fares are starting prices, always shown as "from"); other cars on
 * request. Included: fuel, tolls and cross-border insurance; vehicle-side border help and luggage help; free waiting
 * if the border is slow. Payment: to the driver at the end of the trip, in KWD or SAR.
 * NOT published: cancellation policy, English-speaking drivers (drivers speak Arabic and Urdu), border waiting times,
 * guaranteed arrival times, passenger visa help.
 *
 * Routing (OSRM, 4 Dec 2026), driving only: central Riyadh → Kuwait City 715.5 km / 456 min. Kuwait City → central
 *   Riyadh 714.2 km; from Salmiya 705.7; Jabriya 707.8; Salwa 701.1; KWI 709.3; Fahaheel 678.8; Mangaf 679.4;
 *   Jahra 709.0 km. Road sequence (Kuwait City → Riyadh): Kuwait Route 40 ≈105 km to the Nuwaiseeb / Al Khafji
 *   crossing; Highway 95 ≈104 km south past Al Khafji; road 603 ≈36 km to Al Nairyah; road 75 ≈192 km south;
 *   Highway 40 ≈256 km west into Riyadh. Riyadh → Kuwait uses the same roads in reverse.
 * Flights: KWI–RUH nonstop about 1 h 20 min (flightconnections, wingie; Dec 2026).
 * Time: Saudi Arabia and Kuwait are both UTC+3.
 */

export const R2K_PATH = "/routes/riyadh-to-kuwait-city";
export const R2K_REVIEWED = "2026-12-04";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const enwiki = (f: string) => `https://en.wikipedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BY2 = { licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" };
const BYSA2 = { licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/" };
const BYSA3 = { licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BY4 = { licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/" };
const BYSA4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

/** Kuwait photos (Wikimedia Commons / English Wikipedia), shared by both Riyadh⇄Kuwait pages. Credited on /image-credits. */
export const KUWAIT_PHOTOS = {
  towers: {
    src: "/images/kuwait/kuwait-towers-daylight.webp",
    alt: "The three Kuwait Towers against a clear blue sky, two with large blue-green spheres covered in a pattern of discs",
    caption: "The Kuwait Towers",
    w: 1000, h: 1474,
    credit: { title: "Kuwait Towers RB", author: "Richard Bartz", ...BYSA3, source: enwiki("Kuwait Towers RB.jpg") },
  },
  towersNight: {
    src: "/images/kuwait/kuwait-towers-night.webp",
    alt: "The Kuwait Towers lit gold and white at night, seen from below against a deep teal sky",
    caption: "The Kuwait Towers at night",
    w: 1000, h: 1777,
    credit: { title: "Kuwait Towers in night time by ©lensofasif, Kuwait City", author: "Lensofasif", ...BYSA4, source: enwiki("Kuwait Towers in night time by ©lensofasif, Kuwait City.jpg") },
  },
  skyline: {
    src: "/images/kuwait/kuwait-city-skyline-sharq.webp",
    alt: "Kuwait City's skyline of glass towers seen over low buildings and car parks in Sharq, with mosque minarets on the right",
    caption: "Kuwait City from Sharq",
    w: 1600, h: 1123,
    credit: { title: "Kuwait City Skyline 1", author: "Zairon", ...BY4, source: commons("Kuwait City Skyline 1.jpg") },
  },
  gulfRoad: {
    src: "/images/kuwait/kuwait-gulf-road-night-liberation-tower.webp",
    alt: "Light trails on a wide Kuwait City highway at night under tall street lights, with the Liberation Tower lit up in the distance",
    caption: "A Kuwait City highway at night, with the Liberation Tower beyond",
    w: 1600, h: 1200,
    credit: { title: "Kuwait highway", author: "Fawaz", ...BY2, source: commons("Kuwait highway.jpg") },
  },
  liberation: {
    src: "/images/kuwait/liberation-tower-kuwait-dusk.webp",
    alt: "The top of the Liberation Tower in Kuwait City glowing orange and red against a cloudy evening sky",
    caption: "The Liberation Tower, Kuwait City",
    w: 1000, h: 1500,
    credit: { title: "Liberation Tower. Kuwait", author: "Anielparur", ...BYSA4, source: enwiki("Liberation Tower. Kuwait.jpg") },
  },
  dasman: {
    src: "/images/kuwait/dasman-beach-kuwait-city.webp",
    alt: "A wide, empty sand beach at Dasman in Kuwait City, with a pier and the city's towers along the shore in the distance",
    caption: "Dasman beach, Kuwait City",
    w: 1600, h: 1067,
    credit: { title: "Playa Dasman, ciudad de Kuwait, Kuwait, 2024-08-12, DD 08", author: "Diego Delso", ...BYSA4, source: commons("Playa Dasman, ciudad de Kuwait, Kuwait, 2024-08-12, DD 08.jpg") },
  },
  seif: {
    src: "/images/kuwait/seif-palace-gate-kuwait.webp",
    alt: "A stone gateway and fountain in front of Seif Palace in Kuwait City, with the palace clock tower behind",
    caption: "Seif Palace, Kuwait City",
    w: 1600, h: 668,
    credit: { title: "Plaza Sief, ciudad de Kuwait, Kuwait, 2024-08-12, DD 45", author: "Diego Delso", ...BYSA4, source: commons("Plaza Sief, ciudad de Kuwait, Kuwait, 2024-08-12, DD 45.jpg") },
  },
  hamra: {
    src: "/images/kuwait/al-hamra-tower-kuwait.webp",
    alt: "The curved, sculpted face of Al Hamra Tower in Kuwait City catching the late afternoon light",
    caption: "Al Hamra Tower, Kuwait City",
    w: 1000, h: 1500,
    credit: { title: "Al Hamra Tower", author: "Rob Faulkner", ...BY2, source: enwiki("Al Hamra Tower.jpg") },
  },
  marina: {
    src: "/images/kuwait/souq-sharq-marina-kuwait.webp",
    alt: "Boats moored at the Souq Sharq marina in Kuwait City, with office towers rising behind the waterfront",
    caption: "Souq Sharq marina, Kuwait City",
    w: 1600, h: 993,
    credit: { title: "Kuwait City Souq Sharq Marina 09", author: "Zairon", ...BY4, source: commons("Kuwait City Souq Sharq Marina 09.jpg") },
  },
  mosque: {
    src: "/images/kuwait/grand-mosque-kuwait-city.webp",
    alt: "The sand-coloured Grand Mosque of Kuwait with its dome and minaret, palm trees in front and a white tower to the right",
    caption: "The Grand Mosque, Kuwait City",
    w: 1600, h: 1010,
    credit: { title: "Kuwait City Grand Mosque Exterior South Facade 6", author: "Zairon", ...BY4, source: commons("Kuwait City Grand Mosque Exterior South Facade 6.jpg") },
  },
  mubarakiya: {
    src: "/images/kuwait/souq-al-mubarakiya-night.webp",
    alt: "The covered entrance street of Souq Al-Mubarakiya in Kuwait City at night, decorated with lights and Kuwaiti flags",
    caption: "Souq Al-Mubarakiya at night",
    w: 1600, h: 1093,
    credit: { title: "Kuwait City Souq al-Mubarakeya at Night 01", author: "Zairon", ...BY4, source: commons("Kuwait City Souq al-Mubarakeya at Night 01.jpg") },
  },
  salmiya: {
    src: "/images/kuwait/salmiya-waterfront.webp",
    alt: "A domed white pavilion and a curved colonnade on the Salmiya waterfront, with palm trees and the Gulf beyond",
    caption: "The Salmiya waterfront",
    w: 1600, h: 1200,
    credit: { title: "The Salmiya waterfront", author: "Steve & Jem Copley", ...BYSA2, source: commons("The Salmiya waterfront.jpg") },
  },
  highway40: RB_PHOTOS.highway,
};

/** Owner-confirmed fare (4 Dec 2026): per vehicle, one way, the same in both directions. */
export const KUWAIT_FARE = {
  car: "GMC Yukon / Chevrolet Tahoe",
  kind: "Full-size SUV",
  price: "300 KD",
  amount: "300",
  sar: "about 3,650 SAR",
  pax: "Up to 7 passengers",
  pay: "Pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals.",
  other: "Need a different car? Ask, and we'll tell you what's possible for your date.",
};
export const KUWAIT_INCLUDED = [
  "The whole SUV for your group, with one driver from door to door",
  "Fuel and road tolls",
  "The car's cross-border insurance",
  "Help at the border with the car's papers and checks",
  "Help loading and unloading your luggage",
  "Waiting at no charge if the border is slow",
  "Stops for prayer, food and rest whenever you ask",
];

export const R2K = {
  h1: "Riyadh to Kuwait Taxi by Road",
  kicker: "Saudi Arabia → Kuwait · one SUV, one driver",
  intro:
    "We collect you anywhere in Riyadh and drive you to your address in Kuwait in the same car: about 715 km, crossing at Al Khafji and Nuwaiseeb. One GMC Yukon or Tahoe, from 300 KD for the car, paid to the driver when you arrive.",
  summary:
    "Riyadh to Kuwait City is about 715 km by road and takes around 7½ hours of driving, plus time at the border. The road runs east on Highway 40, north through the desert past Al Nairyah, then up the Gulf coast on Highway 95 to the Al Khafji and Nuwaiseeb crossing, about 105 km short of Kuwait City. A private GMC Yukon or Chevrolet Tahoe for up to 7 passengers costs from 300 KD (about 3,650 SAR) one way for the whole car, with fuel, tolls and the car's cross-border insurance included, and you pay the driver at the end in KD or riyals.",
  stats: [
    { k: "By road", v: "≈715 km", s: "central Riyadh to Kuwait City" },
    { k: "Driving", v: "About 7½ h", s: "plus time at the border" },
    { k: "Border", v: "Al Khafji → Nuwaiseeb", s: "Saudi exit, then Kuwaiti entry" },
    { k: "Clocks", v: "No change", s: "both countries are on UTC+3" },
  ],
  legs: {
    heading: "The road in three legs",
    intro: "Most of the trip is inside Saudi Arabia. Kuwait is only the last hour or so, once you're through the border.",
    items: [
      { n: "Leg 1", title: "East on Highway 40", km: 256, dist: "≈255 km · about 2½ h", text: "Out of Riyadh on the Dammam highway. Service stations are frequent here, so it's an easy place for a first coffee stop." },
      { n: "Leg 2", title: "North through the desert to the coast", km: 335, dist: "≈335 km · about 3¾ h", text: "The car turns north off Highway 40, through open desert to Al Nairyah, then meets the Gulf coast on Highway 95 and runs up past Al Khafji to the border." },
      { n: "Leg 3", title: "Into Kuwait", km: 105, dist: "≈105 km · about 1¼ h", text: "After Nuwaiseeb the road goes north through Ahmadi governorate, past Mangaf and Fahaheel, to Kuwait City and the areas around it." },
    ],
  },
  fare: {
    heading: "One car, one fare",
    intro: "The fare is for the car, not per person. It starts from 300 KD, and we confirm the exact fare for your date and addresses before you travel.",
  },
  border: {
    heading: "Crossing at Al Khafji and Nuwaiseeb",
    intro: "Two posts a short drive apart, on the coast road. You leave Saudi Arabia at Al Khafji, then enter Kuwait at Nuwaiseeb. You stay with the car the whole way.",
    steps: [
      { title: "Al Khafji: leaving Saudi Arabia", text: "Saudi passport control checks everyone's exit permission. The car's papers are checked at the same post." },
      { title: "Nuwaiseeb: entering Kuwait", text: "Kuwaiti immigration checks each passport and entry permission. The car's cross-border insurance and registration are checked before it drives on." },
    ],
    driver: ["Has the car's registration and cross-border insurance ready", "Deals with the car's checks at both posts", "Tells you which queue to join, and when", "Waits for you at no charge if processing is slow", "Drives on to your address in Kuwait"],
    you: ["Your passport and any Kuwait visa you need", "Saudi residents: a valid Iqama and an exit/re-entry visa if you're coming back", "Everyone's documents, children included, in a bag inside the car, not in the boot"],
    note: "Nobody can promise how long the border takes on a given day. Weekends and public holidays are usually busier.",
    sources: [
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
      { href: "https://kuwaitvisa.moi.gov.kw", label: "Kuwait Visa Portal (Ministry of Interior)" },
    ],
  },
  dropoffs: {
    heading: "Where in Kuwait?",
    intro: "We drive to the exact address: a home, a hotel, an office or the airport. Distances are from central Riyadh, measured on the road.",
    items: [
      { area: "Kuwait City", km: "≈715 km", text: "Sharq, Qibla, Dasman and the towers around the Gulf Road.", photo: "marina" as const },
      { area: "Salmiya", km: "≈705 km", text: "Apartments, hotels and the seafront along the Gulf.", photo: "salmiya" as const },
      { area: "Kuwait International Airport (KWI)", km: "≈710 km", text: "Drop-off at the terminal for a flight out of Kuwait.", photo: "gulfRoad" as const },
    ],
    more: [
      { area: "Jabriya and Hawalli", km: "≈708 km" },
      { area: "Salwa and Rumaithiya", km: "≈700 km" },
      { area: "Fahaheel and Mangaf", km: "≈680 km" },
      { area: "Jahra", km: "≈710 km" },
    ],
    note: "Fahaheel and Mangaf are the first big areas after the border, so they're the shortest drive.",
  },
  compare: {
    heading: "Drive or fly?",
    intro: "A flight from Riyadh to Kuwait is about 1 h 20 min in the air. Whether driving makes sense depends mostly on how many of you are going, and how much you're carrying.",
    rows: [
      { k: "Time in the air or on the road", car: "About 7½ h driving + the border", air: "About 1 h 20 min flying" },
      { k: "Airports", car: "None: door to door", air: "Getting to RUH, check-in, then a taxi from KWI" },
      { k: "Price", car: "From 300 KD for up to 7 people", air: "One ticket per person" },
      { k: "Luggage", car: "What fits in a full-size SUV", air: "Airline allowance per ticket" },
      { k: "Stops", car: "Whenever you ask", air: "None" },
    ],
  },
  travellers: {
    heading: "Who takes this drive",
    items: [
      { title: "Families visiting relatives", text: "Seven seats, the luggage in the back and stops when the children need them." },
      { title: "People moving between the two countries", text: "More bags than an airline allows, all in one car." },
      { title: "Business trips", text: "Leave Riyadh in the morning, reach a Kuwait City office in the afternoon, and work or rest on the way." },
      { title: "Groups travelling together", text: "One fare for the car instead of seven plane tickets and two airport taxis." },
    ],
  },
  contact: {
    heading: "Ask us anything, any time",
    text: "Chat with us on WhatsApp 24/7, call us any time, and email us about anything.",
  },
  booking: {
    heading: "Booking in four steps",
    items: [
      { title: "Send the details", text: "Riyadh pickup, Kuwait address, date and time, and how many people." },
      { title: "We confirm", text: "The car, the pickup time and your fare, from 300 KD." },
      { title: "Travel", text: "Your driver collects you and drives you all the way to Kuwait." },
      { title: "Pay on arrival", text: "Pay the driver at the end, in KD or riyals." },
    ],
  },
  cta: {
    heading: "Book Riyadh to Kuwait",
    text: "Tell us where to collect you in Riyadh and where you're going in Kuwait. We reply on WhatsApp or by email to confirm the car and the time.",
  },
};

export const R2K_FAQS: Faq[] = [
  { question: "How much is a taxi from Riyadh to Kuwait?", answer: "A private GMC Yukon or Chevrolet Tahoe from Riyadh to Kuwait starts from 300 KD (about 3,650 SAR) one way. That's for the whole car, for up to 7 passengers, with fuel, tolls and the car's cross-border insurance included. We confirm the exact fare before you travel." },
  { question: "How far is Riyadh from Kuwait City by road?", answer: "About 715 km from central Riyadh to Kuwait City. Fahaheel and Mangaf, in the south of Kuwait, are a little closer at about 680 km." },
  { question: "How long does the drive take?", answer: "Around 7½ hours of driving, plus whatever time the border takes and any stops you make. Most people should plan for 9 to 10 hours door to door." },
  { question: "Which border crossing do you use?", answer: "Al Khafji on the Saudi side and Nuwaiseeb on the Kuwaiti side, on the coast road. Nuwaiseeb is about 105 km south of Kuwait City." },
  { question: "Do I change cars at the border?", answer: "No. The same car and driver collect you in Riyadh and take you to your address in Kuwait." },
  { question: "Can I pay in Kuwaiti dinars?", answer: "Yes. You pay the driver at the end of the trip, in Kuwaiti dinars or Saudi riyals." },
  { question: "What if the border is slow?", answer: "Your driver waits with you, and there's no charge for the extra time at the border." },
  { question: "How many people and bags fit in the car?", answer: "The GMC Yukon or Tahoe seats up to 7 passengers. If you have a lot of luggage, tell us when you book so we can check it fits. Other cars are available on request." },
  { question: "What documents do I need to enter Kuwait?", answer: "A valid passport and any Kuwait visa your nationality needs; GCC citizens usually travel on their national ID. Saudi residents also need a valid Iqama and, if they're coming back, an exit/re-entry visa. Check the rules for every passenger before you travel." },
  { question: "Can we stop on the way?", answer: "Yes. Stop for prayer, food or a rest whenever you ask. We don't arrange overnight stays on the way." },
  { question: "Do you have child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Is there a time difference between Riyadh and Kuwait?", answer: "No. Saudi Arabia and Kuwait are both on UTC+3, so your watch stays the same." },
  { question: "Can you take me to Kuwait airport?", answer: "Yes. We can drop you at Kuwait International Airport (KWI), about 710 km from central Riyadh. Leave plenty of time for the border when you plan around a flight." },
  { question: "Which languages do the drivers speak?", answer: "Our drivers speak Arabic and Urdu." },
];
